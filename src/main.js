import './styles.css';
import {
  escapeHtml,
  slugifyHeading,
  formatSeconds,
  debounce,
  createLruMap,
} from './utils.js';
import { loadLocalStudioData, mergeRegistryWithLocal } from './localSubjectsStore.js';

const STORAGE_THEME = 'highyield_theme';
const STORAGE_FONT = 'highyield_font_size';
const LEGACY_STORAGE_THEME = 'microanat_theme';
const LEGACY_STORAGE_FONT = 'microanat_font_size';

let rendererPromise = null;
function loadRenderer() {
  rendererPromise ??= import('./markdownRenderer.js');
  return rendererPromise;
}

let calendarPromise = null;
function loadStudyCalendar() {
  calendarPromise ??= import('./studyCalendar.js');
  return calendarPromise;
}

let studioPromise = null;
function loadAiStudio() {
  studioPromise ??= import('./aiStudio.js');
  return studioPromise;
}

const docCache = createLruMap(12);
let activeFetchController = null;
let toastTimer = null;

const state = {
  staticRegistry: null,
  registry: null,
  subjects: [],
  subjectBySlug: new Map(),
  graphIndexPromises: new Map(),
  viewMode: 'home', // 'home' | 'reader' | 'graph' | 'calendar' | 'studio'
  currentSubjectSlug: '',
  currentDocId: '',
  activeTermFilter: 'ALL',
  homeSearchQuery: '',
  sidebarSubjectQuery: '',
  libraryQuery: '',
  theme: 'light',
  fontSize: 17.5,
  sidebarOpen: window.innerWidth > 1024,
  ytVideoId: null,
  ytStartSec: 0,
  tocObserver: null,
};

const el = {
  app: document.getElementById('app'),
  metaTheme: document.getElementById('meta-theme-color'),
  progressFill: document.getElementById('reading-progress'),
  btnToggleSidebar: document.getElementById('btn-toggle-sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  btnHomeHub: document.getElementById('btn-home-hub'),
  activeDocTitle: document.getElementById('active-doc-title'),
  btnOpenStudio: document.getElementById('btn-open-studio'),
  btnOpenCalendar: document.getElementById('btn-open-calendar'),
  btnOpenSearch: document.getElementById('btn-open-search'),
  btnFontDec: document.getElementById('btn-font-dec'),
  btnFontInc: document.getElementById('btn-font-inc'),
  btnThemeToggle: document.getElementById('btn-theme-toggle'),
  btnPwaHelp: document.getElementById('btn-pwa-help'),

  tabSubjects: document.getElementById('tab-subjects'),
  tabLibrary: document.getElementById('tab-library'),
  tabToc: document.getElementById('tab-toc'),
  panelSubjects: document.getElementById('panel-subjects'),
  panelLibrary: document.getElementById('panel-library'),
  panelToc: document.getElementById('panel-toc'),

  btnSidebarHome: document.getElementById('btn-sidebar-home'),
  btnSidebarCalendar: document.getElementById('btn-sidebar-calendar'),
  btnSidebarStudio: document.getElementById('btn-sidebar-studio'),
  subjectSidebarFilter: document.getElementById('subject-sidebar-filter'),
  subjectsNavList: document.getElementById('subjects-nav-list'),
  subjectPanelBadge: document.getElementById('subject-panel-badge'),
  subjectPanelName: document.getElementById('subject-panel-name'),
  libraryFilter: document.getElementById('library-filter'),
  libraryList: document.getElementById('library-list'),
  tocDocBadge: document.getElementById('toc-doc-badge'),
  tocDocName: document.getElementById('toc-doc-name'),
  tocList: document.getElementById('toc-list'),

  readerMain: document.getElementById('reader-main'),
  homeView: document.getElementById('home-view'),
  btnHomeOpenStudio: document.getElementById('btn-home-open-studio'),
  btnHomeOpenCalendar: document.getElementById('btn-home-open-calendar'),
  homeSubtitle: document.getElementById('home-subtitle'),
  homeStatsBar: document.getElementById('home-stats-bar'),
  homeSubjectFilter: document.getElementById('home-subject-filter'),
  homeTermChips: document.getElementById('home-term-chips'),
  subjectGrid: document.getElementById('subject-grid'),

  readerContainer: document.getElementById('reader-container'),
  btnBackToHub: document.getElementById('btn-back-to-hub'),
  readerSubjectCode: document.getElementById('reader-subject-code'),
  readerSubjectName: document.getElementById('reader-subject-name'),
  btnEditLocalDoc: document.getElementById('btn-edit-local-doc'),
  btnOpenSubjectQuiz: document.getElementById('btn-open-subject-quiz'),
  btnOpenSubjectGraph: document.getElementById('btn-open-subject-graph'),
  docLoading: document.getElementById('doc-loading'),
  markdownContent: document.getElementById('markdown-content'),
  btnPrevDoc: document.getElementById('btn-prev-doc'),
  btnNextDoc: document.getElementById('btn-next-doc'),

  graphViewContainer: document.getElementById('graph-view-container'),
  graphViewHeading: document.getElementById('graph-view-heading'),
  graphExternalLink: document.getElementById('graph-external-link'),
  btnBackFromGraph: document.getElementById('btn-back-from-graph'),
  graphIframe: document.getElementById('graph-iframe'),
  calendarView: document.getElementById('calendar-view'),
  studioView: document.getElementById('studio-view'),

  ytModal: document.getElementById('yt-player-modal'),
  ytModalTitle: document.getElementById('yt-modal-title'),
  ytModalTime: document.getElementById('yt-modal-time'),
  ytExternalLink: document.getElementById('yt-external-link'),
  ytIframe: document.getElementById('yt-iframe'),
  btnYtRewind: document.getElementById('btn-yt-rewind'),
  btnYtForward: document.getElementById('btn-yt-forward'),
  btnYtClose: document.getElementById('btn-yt-close'),

  lightbox: document.getElementById('image-lightbox'),
  lightboxCaption: document.getElementById('lightbox-caption'),
  lightboxStage: document.getElementById('lightbox-stage'),
  btnLightboxClose: document.getElementById('btn-lightbox-close'),

  searchModal: document.getElementById('search-modal'),
  globalSearchInput: document.getElementById('global-search-input'),
  globalSearchResults: document.getElementById('global-search-results'),
  btnSearchClose: document.getElementById('btn-search-close'),

  pwaModal: document.getElementById('pwa-help-modal'),
  btnPwaClose: document.getElementById('btn-pwa-close'),
  swStatusText: document.getElementById('sw-status-text'),
  displayModeText: document.getElementById('display-mode-text'),
};

function resolvePublicPath(relPath) {
  const cleaned = String(relPath || '').replace(/^\.?\//, '');
  return `./${cleaned}`;
}

function showToast(message) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

function setHeaderBrand({ monogram, course, title }) {
  const brandMonogram = el.btnHomeHub?.querySelector('.brand-monogram');
  const brandCourse = el.btnHomeHub?.querySelector('.brand-course');
  if (brandMonogram && monogram) brandMonogram.textContent = monogram;
  if (brandCourse && course) brandCourse.textContent = course;
  if (el.activeDocTitle && title) el.activeDocTitle.textContent = title;
}

function applyTheme(nextTheme, rerender = true) {
  state.theme = nextTheme;
  document.documentElement.setAttribute('data-theme', nextTheme);
  localStorage.setItem(STORAGE_THEME, nextTheme);
  if (el.metaTheme) {
    el.metaTheme.setAttribute('content', nextTheme === 'dark' ? '#161a1e' : '#0F5C6E');
  }
  const mermaidTarget =
    state.viewMode === 'reader'
      ? el.markdownContent
      : state.viewMode === 'studio'
        ? el.studioView
        : null;
  if (rerender && mermaidTarget?.querySelector('.mermaid-card')) {
    loadRenderer()
      .then((mod) => mod.renderMermaidCards(mermaidTarget, nextTheme))
      .catch(() => {});
  }
}

function applyFontSize(nextSize) {
  const clamped = Math.min(22, Math.max(15, nextSize));
  state.fontSize = clamped;
  document.documentElement.style.setProperty('--reader-font-size', `${clamped}px`);
  localStorage.setItem(STORAGE_FONT, String(clamped));
}

function setSidebarOpen(open) {
  state.sidebarOpen = open;
  el.app.classList.toggle('sidebar-collapsed', !open);
  el.btnToggleSidebar?.setAttribute('aria-expanded', String(open));
}

function switchSidebarTab(tabName) {
  const tabs = [
    ['subjects', el.tabSubjects, el.panelSubjects],
    ['library', el.tabLibrary, el.panelLibrary],
    ['toc', el.tabToc, el.panelToc],
  ];
  for (const [name, btn, panel] of tabs) {
    const active = name === tabName;
    btn?.classList.toggle('is-active', active);
    btn?.setAttribute('aria-selected', String(active));
    panel?.classList.toggle('is-active', active);
  }
}

function getFocusedSubject() {
  return state.subjectBySlug.get(state.currentSubjectSlug) || state.subjects[0] || null;
}

function getSubjectTermLabel(subject) {
  const parts = [subject.year, subject.term].filter(Boolean);
  return parts.join(' · ') || 'General';
}

function preindexRegistry(registry) {
  const subjects = Array.isArray(registry?.subjects) ? registry.subjects : [];
  for (const subj of subjects) {
    subj._termLabel = getSubjectTermLabel(subj);
    const docTitles = (subj.docs || []).map((d) => `${d.title || ''} ${d.shortTitle || ''}`).join(' ');
    subj._searchHay = [
      subj.code,
      subj.title,
      subj.subtitle,
      subj.description,
      subj.year,
      subj.term,
      ...(subj.tags || []),
      docTitles,
    ]
      .join(' ')
      .toLowerCase();

    for (const doc of subj.docs || []) {
      doc._searchHay = `${doc.title || ''} ${doc.shortTitle || ''} ${doc.group || ''} ${doc.badge || ''}`.toLowerCase();
      for (const heading of doc.headings || []) {
        const text = String(heading.text || '');
        heading._textLower = text.toLowerCase();
        heading._slug = slugifyHeading(text);
      }
    }
  }
  return subjects;
}

async function reloadMergedSubjects({ refreshViews = false } = {}) {
  const localData = await loadLocalStudioData();
  const merged = mergeRegistryWithLocal(state.staticRegistry, localData);
  docCache.clear();
  state.registry = merged;
  state.subjects = preindexRegistry(merged);
  state.subjectBySlug = new Map(state.subjects.map((s) => [s.slug, s]));
  if (state.subjects.length && !state.subjectBySlug.has(state.currentSubjectSlug)) {
    state.currentSubjectSlug = state.subjects[0].slug;
  }

  renderSidebarSubjects();
  buildLibrarySidebar();
  if (refreshViews || state.viewMode === 'home') {
    renderHomeStatsBar();
    renderHomeTermChips();
    renderHomeGrid();
  }
  return state.subjects;
}

function findSubjectAndDocForLegacyDoc(docId) {
  for (const subj of state.subjects) {
    const found = (subj.docs || []).find((d) => d.id === docId);
    if (found) return { subjectSlug: subj.slug, docId: found.id };
  }
  const fallbackSubj = state.subjects[0];
  return {
    subjectSlug: fallbackSubj?.slug || '',
    docId: docId || fallbackSubj?.defaultDoc || fallbackSubj?.docs?.[0]?.id || '',
  };
}

function parseHashRoute() {
  const rawHash = window.location.hash.replace(/^#/, '').trim();
  if (!rawHash || rawHash === 'home' || rawHash === 'subjects') {
    return { mode: 'home' };
  }
  if (rawHash === 'calendar' || rawHash === 'schedule') {
    return { mode: 'calendar', date: '' };
  }
  if (rawHash === 'studio' || rawHash === 'ai-studio') {
    return { mode: 'studio', subjectSlug: '', docId: '' };
  }

  const params = new URLSearchParams(rawHash);
  const viewParam = params.get('view');
  if (viewParam === 'home') {
    return { mode: 'home' };
  }
  if (viewParam === 'calendar' || rawHash.startsWith('calendar&')) {
    return { mode: 'calendar', date: params.get('date') || '' };
  }
  if (viewParam === 'studio' || rawHash.startsWith('studio&')) {
    return {
      mode: 'studio',
      subjectSlug: params.get('subject') || '',
      docId: params.get('doc') || '',
    };
  }

  const subjectParam = params.get('subject');
  const docParam = params.get('doc') || '';
  const headingParam = params.get('h') || '';

  if (subjectParam) {
    if (viewParam === 'graph') {
      return { mode: 'graph', subjectSlug: subjectParam };
    }
    const subj = state.subjectBySlug.get(subjectParam);
    return {
      mode: 'reader',
      subjectSlug: subjectParam,
      docId: docParam || subj?.defaultDoc || subj?.docs?.[0]?.id || '',
      headingId: headingParam,
    };
  }

  if (docParam) {
    const legacy = findSubjectAndDocForLegacyDoc(docParam);
    return {
      mode: 'reader',
      subjectSlug: legacy.subjectSlug,
      docId: legacy.docId,
      headingId: headingParam,
    };
  }

  return { mode: 'home' };
}

function buildHashString(route) {
  if (!route || route.mode === 'home') return '#home';
  if (route.mode === 'calendar') {
    return route.date ? `#view=calendar&date=${encodeURIComponent(route.date)}` : '#calendar';
  }
  if (route.mode === 'studio') {
    if (route.subjectSlug || route.docId) {
      const sp = new URLSearchParams();
      sp.set('view', 'studio');
      if (route.subjectSlug) sp.set('subject', route.subjectSlug);
      if (route.docId) sp.set('doc', route.docId);
      return `#${sp.toString()}`;
    }
    return '#studio';
  }
  const params = new URLSearchParams();
  params.set('subject', route.subjectSlug);
  if (route.mode === 'graph') {
    params.set('view', 'graph');
    return `#${params.toString()}`;
  }
  if (route.docId) params.set('doc', route.docId);
  if (route.headingId) params.set('h', route.headingId);
  return `#${params.toString()}`;
}

function syncHashUrl(route, { replace = false } = {}) {
  const nextHash = buildHashString(route);
  if (window.location.hash === nextHash) return;
  if (replace) {
    history.replaceState(null, '', nextHash);
  } else {
    history.pushState(null, '', nextHash);
  }
}

function syncNavActiveStates() {
  el.btnSidebarHome?.classList.toggle('is-active', state.viewMode === 'home');
  el.btnSidebarCalendar?.classList.toggle('is-active', state.viewMode === 'calendar');
  el.btnOpenCalendar?.classList.toggle('is-active', state.viewMode === 'calendar');
  el.btnSidebarStudio?.classList.toggle('is-active', state.viewMode === 'studio');
  el.btnOpenStudio?.classList.toggle('is-active', state.viewMode === 'studio');
}

function renderSidebarSubjects() {
  syncNavActiveStates();
  if (!el.subjectsNavList) return;

  const q = state.sidebarSubjectQuery.trim().toLowerCase();
  const filtered = q
    ? state.subjects.filter((s) => s._searchHay.includes(q))
    : state.subjects;

  el.subjectsNavList.innerHTML = '';
  if (!filtered.length) {
    el.subjectsNavList.innerHTML = '<div class="empty-hint">ไม่พบรายวิชาที่ตรงกับคำค้น</div>';
    return;
  }

  const frag = document.createDocumentFragment();
  for (const subj of filtered) {
    const isActive =
      (state.viewMode === 'reader' || state.viewMode === 'graph') &&
      state.currentSubjectSlug === subj.slug;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `subject-nav-item ${isActive ? 'is-active' : ''}`;
    btn.style.setProperty('--subject-hue', String(subj.accentHue ?? 192));
    btn.innerHTML = `
      <span class="subject-nav-badge">${escapeHtml(subj.monogram || subj.code?.slice(0, 4) || 'SUB')}</span>
      <span class="subject-nav-body">
        <span class="subject-nav-title">${escapeHtml(subj.title)}</span>
        <span class="subject-nav-meta">${escapeHtml(subj.code)} · ${subj.stats?.docs ?? (subj.docs?.length || 0)} บทเรียน</span>
      </span>
    `;
    btn.addEventListener('click', () => {
      openSubject(subj.slug);
      if (window.innerWidth <= 1024) setSidebarOpen(false);
    });
    frag.appendChild(btn);
  }
  el.subjectsNavList.appendChild(frag);
}

function buildLibrarySidebar() {
  const subject = getFocusedSubject();
  if (!el.libraryList) return;

  if (!subject) {
    if (el.subjectPanelBadge) el.subjectPanelBadge.textContent = 'HY';
    if (el.subjectPanelName) el.subjectPanelName.textContent = 'ยังไม่มีรายวิชา';
    el.libraryList.innerHTML = '<div class="empty-hint">ยังไม่มีบทเรียนในคลัง</div>';
    return;
  }

  if (el.subjectPanelBadge) {
    el.subjectPanelBadge.textContent = subject.code || subject.monogram || 'SUB';
  }
  if (el.subjectPanelName) {
    el.subjectPanelName.textContent = subject.title || subject.slug;
  }

  const docs = [...(subject.docs || [])];
  if (subject.hasGraph) {
    docs.push({
      id: 'graph-viewer',
      title: 'Interactive Knowledge Graph',
      shortTitle: 'เปิด Knowledge Graph (graph.html)',
      group: 'Knowledge Graph',
      badge: 'VIZ',
      _searchHay: 'interactive knowledge graph graph.html viz',
    });
  }

  const q = state.libraryQuery.trim().toLowerCase();
  const groups = [];
  const byGroup = new Map();

  for (const doc of docs) {
    if (q && !(doc._searchHay || '').includes(q)) {
      continue;
    }
    const g = doc.group || 'บทเรียน';
    if (!byGroup.has(g)) {
      byGroup.set(g, []);
      groups.push(g);
    }
    byGroup.get(g).push(doc);
  }

  el.libraryList.innerHTML = '';
  if (!groups.length) {
    el.libraryList.innerHTML = '<div class="empty-hint">ไม่พบบทเรียนที่ตรงกับคำค้น</div>';
    return;
  }

  const frag = document.createDocumentFragment();
  for (const groupName of groups) {
    const gTitle = document.createElement('div');
    gTitle.className = 'library-group-title';
    gTitle.textContent = groupName;
    frag.appendChild(gTitle);

    for (const doc of byGroup.get(groupName)) {
      const isCurrentSubject = state.currentSubjectSlug === subject.slug;
      const isActive =
        isCurrentSubject &&
        ((state.viewMode === 'graph' && doc.id === 'graph-viewer') ||
          (state.viewMode === 'reader' && doc.id === state.currentDocId));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `library-item ${isActive ? 'is-active' : ''}`;
      btn.innerHTML = `<span class="library-badge">${escapeHtml(doc.badge || 'DOC')}</span><span>${escapeHtml(doc.shortTitle || doc.title)}</span>${
        doc.isLocal ? '<span class="local-badge-pill">AI</span>' : ''
      }`;
      btn.addEventListener('click', () => {
        if (doc.id === 'graph-viewer') {
          openSubjectGraph(subject.slug);
        } else {
          openDocument(subject.slug, doc.id);
        }
        if (window.innerWidth <= 1024) setSidebarOpen(false);
      });
      frag.appendChild(btn);
    }
  }
  el.libraryList.appendChild(frag);
}

function buildTocSidebar(tocItems) {
  el.tocList.innerHTML = '';
  if (state.tocObserver) {
    state.tocObserver.disconnect();
    state.tocObserver = null;
  }

  if (!tocItems.length) {
    el.tocList.innerHTML =
      '<div class="empty-hint">เลือกเปิดบทเรียนเพื่อแสดงสารบัญหัวข้อภายในหน้านี้</div>';
    return;
  }

  const frag = document.createDocumentFragment();
  const btnByHeadingId = new Map();
  for (const item of tocItems) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `toc-link level-${item.level}`;
    btn.textContent = item.text;
    btn.addEventListener('click', () => {
      const target = document.getElementById(item.id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        syncHashUrl(
          {
            mode: 'reader',
            subjectSlug: state.currentSubjectSlug,
            docId: state.currentDocId,
            headingId: item.id,
          },
          { replace: true }
        );
        if (window.innerWidth <= 1024) setSidebarOpen(false);
      }
    });
    btnByHeadingId.set(item.id, btn);
    frag.appendChild(btn);
  }
  el.tocList.appendChild(frag);

  const headingEls = tocItems.map((t) => document.getElementById(t.id)).filter(Boolean);
  if (headingEls.length && 'IntersectionObserver' in window) {
    state.tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const activeId = visible[0].target.id;
        btnByHeadingId.forEach((b, id) => b.classList.toggle('is-active', id === activeId));
      },
      {
        root: el.readerMain,
        rootMargin: '-10% 0px -75% 0px',
        threshold: 0,
      }
    );
    headingEls.forEach((h) => state.tocObserver.observe(h));
  }
}

function renderHomeStatsBar() {
  if (!el.homeStatsBar) return;
  const totals = state.registry?.totals || {
    subjects: state.subjects.length,
    docs: state.subjects.reduce((acc, s) => acc + (s.docs?.length || 0), 0),
    images: state.subjects.reduce((acc, s) => acc + (s.stats?.images || 0), 0),
    flashcards: state.subjects.reduce((acc, s) => acc + (s.stats?.flashcards || 0), 0),
  };

  const flashcardsCount = totals.flashcards ?? 0;

  el.homeStatsBar.innerHTML = `
    <div class="stat-pill">
      <span class="stat-value">${totals.subjects}</span>
      <span class="stat-label">รายวิชาที่จัดเก็บแล้ว</span>
    </div>
    <div class="stat-pill">
      <span class="stat-value">${totals.docs}</span>
      <span class="stat-label">บทเรียน / เอกสารสรุป</span>
    </div>
    <div class="stat-pill">
      <span class="stat-value">${totals.images}</span>
      <span class="stat-label">ภาพสไลด์และไดอะแกรม</span>
    </div>
    ${
      flashcardsCount > 0
        ? `<div class="stat-pill">
      <span class="stat-value">${flashcardsCount}</span>
      <span class="stat-label">แฟลชการ์ดเก็งข้อสอบ</span>
    </div>`
        : ''
    }
  `;
}

function renderHomeTermChips() {
  if (!el.homeTermChips) return;
  const labels = Array.from(new Set(state.subjects.map((s) => s._termLabel)));
  if (state.activeTermFilter !== 'ALL' && !labels.includes(state.activeTermFilter)) {
    state.activeTermFilter = 'ALL';
  }
  const options = [{ value: 'ALL', label: 'ทั้งหมด' }].concat(
    labels.map((label) => ({ value: label, label }))
  );

  el.homeTermChips.innerHTML = '';
  const frag = document.createDocumentFragment();
  for (const opt of options) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-chip ${state.activeTermFilter === opt.value ? 'is-active' : ''}`;
    btn.textContent = opt.label;
    btn.addEventListener('click', () => {
      state.activeTermFilter = opt.value;
      renderHomeTermChips();
      renderHomeGrid();
    });
    frag.appendChild(btn);
  }
  el.homeTermChips.appendChild(frag);
}

function renderHomeGrid() {
  if (!el.subjectGrid) return;

  const q = state.homeSearchQuery.trim().toLowerCase();
  const filtered = state.subjects.filter((s) => {
    if (state.activeTermFilter !== 'ALL' && s._termLabel !== state.activeTermFilter) {
      return false;
    }
    return !q || s._searchHay.includes(q);
  });

  el.subjectGrid.innerHTML = '';
  if (!filtered.length) {
    const empty = document.createElement('div');
    empty.className = 'hub-empty-state';
    empty.innerHTML = `
      <p>ไม่พบรายวิชาที่ตรงกับเงื่อนไขการค้นหา</p>
      <button type="button" class="btn-secondary" id="btn-reset-hub-filter">ล้างตัวกรองทั้งหมด</button>
    `;
    empty.querySelector('#btn-reset-hub-filter')?.addEventListener('click', () => {
      state.activeTermFilter = 'ALL';
      state.homeSearchQuery = '';
      if (el.homeSubjectFilter) el.homeSubjectFilter.value = '';
      renderHomeTermChips();
      renderHomeGrid();
    });
    el.subjectGrid.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  for (const subj of filtered) {
    const card = document.createElement('article');
    card.className = 'subject-card';
    card.style.setProperty('--subject-hue', String(subj.accentHue ?? 192));

    const docsCount = subj.stats?.docs ?? (subj.docs?.length || 0);
    const imagesCount = subj.stats?.images ?? 0;
    const wordsCount = (subj.stats?.words ?? 0).toLocaleString();
    const flashcardsCount = subj.stats?.flashcards ?? 0;
    const quickLinks = (subj.quickLinks || []).slice(0, 4);

    card.innerHTML = `
      <div class="subject-card-head">
        <div class="subject-monogram">${escapeHtml(subj.monogram || subj.code?.slice(0, 4) || 'SUB')}</div>
        <div class="subject-meta-tags">
          <span class="subject-code-tag">${escapeHtml(subj.code || subj.slug)}</span>
          <span class="subject-term-tag">${escapeHtml(subj._termLabel)}</span>
          ${subj.isLocalSubject || subj.hasLocalDrafts ? '<span class="local-badge-pill">AI Local</span>' : ''}
        </div>
      </div>
      <h2 class="subject-title">${escapeHtml(subj.title)}</h2>
      <p class="subject-subtitle">${escapeHtml(subj.subtitle || '')}</p>
      <p class="subject-desc">${escapeHtml(subj.description || 'คลิกเพื่อเปิดอ่านสรุปเนื้อหาครบทุกบทของรายวิชานี้')}</p>
      <div class="subject-card-stats">
        <span>${docsCount} บทเรียน</span>
        <span>·</span>
        <span>${imagesCount} ภาพ</span>
        <span>·</span>
        <span>${wordsCount} คำ</span>
        ${flashcardsCount > 0 ? `<span>·</span><span>${flashcardsCount} แฟลชการ์ด</span>` : ''}
      </div>
      <div class="subject-quick-links"></div>
      <div class="subject-card-cta">
        <button type="button" class="btn-primary btn-open-subject">เข้าอ่านสรุปวิชา →</button>
        ${subj.hasFlashcards && subj.flashcardDocId ? '<button type="button" class="btn-secondary btn-subject-quiz-sm">Flashcard Quiz</button>' : ''}
        ${subj.hasGraph ? '<button type="button" class="btn-secondary btn-subject-graph-sm">Knowledge Graph</button>' : ''}
      </div>
    `;

    const quickWrap = card.querySelector('.subject-quick-links');
    if (!quickLinks.length && quickWrap) {
      quickWrap.remove();
    } else if (quickWrap) {
      for (const link of quickLinks) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'quick-link-chip';
        chip.textContent = link.label;
        chip.addEventListener('click', () => {
          if (link.docId === 'graph-viewer') {
            openSubjectGraph(subj.slug);
          } else {
            openDocument(subj.slug, link.docId, '', { preferredTab: 'library' });
          }
        });
        quickWrap.appendChild(chip);
      }
    }

    card.querySelector('.btn-open-subject')?.addEventListener('click', () => openSubject(subj.slug));
    card.querySelector('.btn-subject-quiz-sm')?.addEventListener('click', () =>
      openDocument(subj.slug, subj.flashcardDocId, '', { preferredTab: 'library' })
    );
    card.querySelector('.btn-subject-graph-sm')?.addEventListener('click', () =>
      openSubjectGraph(subj.slug)
    );

    frag.appendChild(card);
  }
  el.subjectGrid.appendChild(frag);
}

function openHomeView({ updateRoute = true, replaceRoute = false } = {}) {
  state.viewMode = 'home';

  if (el.homeView) el.homeView.hidden = false;
  if (el.readerContainer) el.readerContainer.hidden = true;
  if (el.graphViewContainer) el.graphViewContainer.hidden = true;
  if (el.calendarView) el.calendarView.hidden = true;
  if (el.studioView) el.studioView.hidden = true;
  if (el.progressFill) el.progressFill.style.width = '0%';
  if (el.readerMain) el.readerMain.scrollTop = 0;

  const platformTitle = state.registry?.platform?.title || 'High-Yield Summary';
  const platformSubtitle =
    state.registry?.platform?.subtitle ||
    'ศูนย์รวมสรุปบทเรียน High-Yield สำหรับทบทวนสอบ เลือกรายวิชาเพื่อเปิดอ่านเนื้อหา แผนภาพ Mermaid สูตร KaTeX และ Knowledge Graph';
  if (el.homeSubtitle) el.homeSubtitle.textContent = platformSubtitle;

  setHeaderBrand({
    monogram: 'HY',
    course: 'STUDY ATLAS',
    title: 'คลังสรุปรวมทุกวิชา',
  });
  document.title = `${platformTitle} — Study Atlas`;

  if (el.tocDocBadge) el.tocDocBadge.textContent = 'HY';
  if (el.tocDocName) el.tocDocName.textContent = 'คลังสรุปทุกวิชา (Home Hub)';
  buildTocSidebar([]);
  renderSidebarSubjects();
  buildLibrarySidebar();
  switchSidebarTab('subjects');

  renderHomeStatsBar();
  renderHomeTermChips();
  renderHomeGrid();

  if (updateRoute) {
    syncHashUrl({ mode: 'home' }, { replace: replaceRoute });
  }
}

function openSubject(subjectSlug) {
  const subj = state.subjectBySlug.get(subjectSlug) || state.subjects[0];
  if (!subj) {
    openHomeView();
    return;
  }
  const targetDoc = subj.defaultDoc || subj.docs?.[0]?.id;
  if (!targetDoc) {
    if (subj.hasGraph) openSubjectGraph(subj.slug);
    return;
  }
  openDocument(subj.slug, targetDoc, '', { preferredTab: 'library' });
}

function updateChapterPager(subject, docId) {
  const docs = subject?.docs || [];
  const idx = docs.findIndex((d) => d.id === docId);
  const prevDoc = idx > 0 ? docs[idx - 1] : null;
  const nextDoc = idx >= 0 && idx < docs.length - 1 ? docs[idx + 1] : null;

  if (prevDoc) {
    el.btnPrevDoc.hidden = false;
    el.btnPrevDoc.innerHTML = `<span class="pager-dir">◀ บทก่อนหน้า</span><span class="pager-label">${escapeHtml(prevDoc.shortTitle)}</span>`;
    el.btnPrevDoc.onclick = () => openDocument(subject.slug, prevDoc.id);
  } else {
    el.btnPrevDoc.hidden = true;
  }

  if (nextDoc) {
    el.btnNextDoc.hidden = false;
    el.btnNextDoc.innerHTML = `<span class="pager-dir">บทถัดไป ▶</span><span class="pager-label">${escapeHtml(nextDoc.shortTitle)}</span>`;
    el.btnNextDoc.onclick = () => openDocument(subject.slug, nextDoc.id);
  } else {
    el.btnNextDoc.hidden = true;
  }
}

function findHeadingTarget(headingQueryOrId) {
  if (!headingQueryOrId) return null;
  const direct = document.getElementById(headingQueryOrId);
  if (direct) return direct;

  let decoded = headingQueryOrId;
  try {
    decoded = decodeURIComponent(headingQueryOrId);
  } catch {
    // keep raw string
  }
  const normalized = decoded.trim().toLowerCase();
  const slugCandidate = slugifyHeading(normalized);
  const headings = Array.from(el.markdownContent.querySelectorAll('h1, h2, h3'));
  return (
    headings.find((h) => h.id === slugCandidate) ||
    headings.find((h) => h.textContent.trim().toLowerCase().includes(normalized)) ||
    null
  );
}

async function openDocument(
  subjectSlug,
  docId,
  headingId = '',
  { updateRoute = true, replaceRoute = false, preferredTab = null } = {}
) {
  const subject = state.subjectBySlug.get(subjectSlug) || state.subjects[0];
  if (!subject) {
    openHomeView({ updateRoute: false });
    return;
  }

  if (docId === 'graph-viewer') {
    openSubjectGraph(subject.slug, { updateRoute, replaceRoute });
    return;
  }

  const doc =
    (subject.docs || []).find((d) => d.id === docId) ||
    (subject.docs || []).find((d) => d.id === subject.defaultDoc) ||
    subject.docs?.[0];

  if (!doc) {
    openHomeView();
    return;
  }

  if (activeFetchController) {
    activeFetchController.abort();
    activeFetchController = null;
  }

  const switchedSubject = state.currentSubjectSlug !== subject.slug;
  state.viewMode = 'reader';
  state.currentSubjectSlug = subject.slug;
  state.currentDocId = doc.id;

  if (el.homeView) el.homeView.hidden = true;
  if (el.graphViewContainer) el.graphViewContainer.hidden = true;
  if (el.calendarView) el.calendarView.hidden = true;
  if (el.studioView) el.studioView.hidden = true;
  if (el.readerContainer) el.readerContainer.hidden = false;

  setHeaderBrand({
    monogram: subject.monogram || subject.code?.slice(0, 4) || 'HY',
    course: subject.code || subject.slug.toUpperCase(),
    title: doc.shortTitle || doc.title,
  });
  document.title = `${doc.shortTitle} · ${subject.code} — High-Yield Summary`;

  if (el.readerSubjectCode) el.readerSubjectCode.textContent = subject.code || subject.slug;
  if (el.readerSubjectName) el.readerSubjectName.textContent = subject.title;
  if (el.btnEditLocalDoc) {
    const isLocalDoc = Boolean(doc.isLocal);
    el.btnEditLocalDoc.hidden = !isLocalDoc;
    el.btnEditLocalDoc.onclick = isLocalDoc
      ? () => openStudioView({ subjectSlug: subject.slug, docId: doc.id })
      : null;
  }
  if (el.btnOpenSubjectQuiz) {
    const showQuizBtn = Boolean(
      subject.hasFlashcards && subject.flashcardDocId && doc.id !== subject.flashcardDocId
    );
    el.btnOpenSubjectQuiz.hidden = !showQuizBtn;
    el.btnOpenSubjectQuiz.onclick = showQuizBtn
      ? () => openDocument(subject.slug, subject.flashcardDocId, '', { preferredTab: 'library' })
      : null;
  }
  if (el.btnOpenSubjectGraph) {
    el.btnOpenSubjectGraph.hidden = !subject.hasGraph;
    el.btnOpenSubjectGraph.onclick = () => openSubjectGraph(subject.slug);
  }

  if (el.tocDocBadge) el.tocDocBadge.textContent = doc.badge || 'DOC';
  if (el.tocDocName) el.tocDocName.textContent = doc.shortTitle || doc.title;

  renderSidebarSubjects();
  buildLibrarySidebar();
  if (preferredTab) {
    switchSidebarTab(preferredTab);
  } else if (switchedSubject || el.tabSubjects?.classList.contains('is-active')) {
    switchSidebarTab('library');
  }

  if (updateRoute) {
    syncHashUrl(
      {
        mode: 'reader',
        subjectSlug: subject.slug,
        docId: doc.id,
        headingId,
      },
      { replace: replaceRoute }
    );
  }

  const cacheKey = `${subject.slug}::${doc.id}`;
  const cachedHtml = docCache.get(cacheKey);
  if (!cachedHtml) {
    el.docLoading.hidden = false;
    el.docLoading.textContent = 'กำลังโหลดบทเรียนและวาดสมการ/แผนภาพ...';
    el.markdownContent.innerHTML = '';
  }

  const controller = new AbortController();
  activeFetchController = controller;

  try {
    const renderer = await loadRenderer();
    let html = cachedHtml;

    if (!html) {
      let rawMd = '';
      if (doc.isLocal && typeof doc.localMarkdown === 'string') {
        rawMd = doc.localMarkdown;
      } else {
        const res = await fetch(resolvePublicPath(doc.path), { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        rawMd = await res.text();
      }

      if (
        controller.signal.aborted ||
        state.viewMode !== 'reader' ||
        state.currentSubjectSlug !== subject.slug ||
        state.currentDocId !== doc.id
      ) {
        return;
      }

      const rendered = await renderer.renderMarkdownDocument(rawMd, {
        subjectSlug: subject.slug,
        subjectDocs: subject.docs || [],
        youtubeTitles: subject.youtubeTitles || {},
      });
      html = rendered.html;
      docCache.set(cacheKey, html);
    }

    if (
      controller.signal.aborted ||
      state.viewMode !== 'reader' ||
      state.currentSubjectSlug !== subject.slug ||
      state.currentDocId !== doc.id
    ) {
      return;
    }

    el.markdownContent.innerHTML = html;
    el.docLoading.hidden = true;

    await renderer.hydrateRenderedArticle(el.markdownContent, state.theme, {
      subjectSlug: subject.slug,
      flashcardsPath: subject.flashcardsPath ? resolvePublicPath(subject.flashcardsPath) : '',
      localFlashcardsData: subject.localFlashcardsData || null,
      youtubeTitles: subject.youtubeTitles || {},
      subjectTitle: subject.title,
      onTocReady: (tocItems) => {
        buildTocSidebar(tocItems);
        updateChapterPager(subject, doc.id);
        if (headingId) {
          const targetEl = findHeadingTarget(headingId);
          if (targetEl) {
            setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
          } else {
            el.readerMain.scrollTop = 0;
          }
        } else {
          el.readerMain.scrollTop = 0;
        }
      },
      onNavigateRoute: ({
        subjectSlug: targetSubj,
        docId: targetDocId,
        headingId: targetHeading,
        view,
      }) => {
        const nextSubj = targetSubj || subject.slug;
        if (view === 'graph') openSubjectGraph(nextSubj);
        else openDocument(nextSubj, targetDocId, targetHeading || '');
      },
      onNotify: showToast,
      onPlayYouTube: openYouTubeModal,
      onZoomImage: openImageLightbox,
      onZoomSvg: openSvgLightbox,
    });
  } catch (err) {
    if (err?.name === 'AbortError') return;
    el.docLoading.hidden = false;
    el.docLoading.innerHTML = '';
    const errWrap = document.createElement('div');
    errWrap.className = 'doc-error-box';
    const msgP = document.createElement('p');
    msgP.textContent = `ไม่สามารถโหลดบทเรียนได้ (${err.message})`;
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn-secondary';
    backBtn.textContent = 'กลับหน้าหลักรวมวิชา';
    backBtn.addEventListener('click', () => openHomeView());
    errWrap.append(msgP, backBtn);
    el.docLoading.appendChild(errWrap);
  }
}

function openSubjectGraph(
  subjectSlug,
  { updateRoute = true, replaceRoute = false } = {}
) {
  const subject = state.subjectBySlug.get(subjectSlug) || state.subjects[0];
  if (!subject || !subject.hasGraph || !subject.graphHtmlPath) {
    if (subject) openSubject(subject.slug);
    else openHomeView();
    return;
  }

  state.viewMode = 'graph';
  state.currentSubjectSlug = subject.slug;
  state.currentDocId = 'graph-viewer';

  if (el.homeView) el.homeView.hidden = true;
  if (el.readerContainer) el.readerContainer.hidden = true;
  if (el.calendarView) el.calendarView.hidden = true;
  if (el.studioView) el.studioView.hidden = true;
  if (el.graphViewContainer) el.graphViewContainer.hidden = false;
  if (el.progressFill) el.progressFill.style.width = '0%';

  setHeaderBrand({
    monogram: subject.monogram || subject.code?.slice(0, 4) || 'VIZ',
    course: subject.code || subject.slug.toUpperCase(),
    title: 'Knowledge Graph',
  });
  document.title = `Knowledge Graph · ${subject.code} — High-Yield Summary`;

  const graphUrl = resolvePublicPath(subject.graphHtmlPath);
  if (el.graphViewHeading) {
    el.graphViewHeading.textContent = `${subject.title} — Knowledge Graph`;
  }
  if (el.graphExternalLink) {
    el.graphExternalLink.href = graphUrl;
  }
  if (el.graphIframe && el.graphIframe.dataset.loadedSrc !== graphUrl) {
    el.graphIframe.dataset.loadedSrc = graphUrl;
    el.graphIframe.src = graphUrl;
  }
  if (el.btnBackFromGraph) {
    el.btnBackFromGraph.onclick = () =>
      openDocument(subject.slug, subject.defaultDoc || subject.docs?.[0]?.id || '');
  }

  if (el.tocDocBadge) el.tocDocBadge.textContent = 'VIZ';
  if (el.tocDocName) el.tocDocName.textContent = `${subject.code} Graph`;
  buildTocSidebar([]);
  renderSidebarSubjects();
  buildLibrarySidebar();

  if (updateRoute) {
    syncHashUrl(
      { mode: 'graph', subjectSlug: subject.slug },
      { replace: replaceRoute }
    );
  }
}

async function openCalendarView({
  date = '',
  updateRoute = true,
  replaceRoute = false,
} = {}) {
  if (activeFetchController) {
    activeFetchController.abort();
    activeFetchController = null;
  }

  state.viewMode = 'calendar';

  if (el.homeView) el.homeView.hidden = true;
  if (el.readerContainer) el.readerContainer.hidden = true;
  if (el.graphViewContainer) el.graphViewContainer.hidden = true;
  if (el.studioView) el.studioView.hidden = true;
  if (el.calendarView) el.calendarView.hidden = false;
  if (el.progressFill) el.progressFill.style.width = '0%';
  if (el.readerMain) el.readerMain.scrollTop = 0;

  setHeaderBrand({
    monogram: 'CAL',
    course: 'STUDY PLANNER',
    title: 'ตารางอ่านหนังสือ',
  });
  document.title = 'ตารางอ่านหนังสือ — High-Yield Summary';

  if (el.tocDocBadge) el.tocDocBadge.textContent = 'CAL';
  if (el.tocDocName) el.tocDocName.textContent = 'ตารางอ่านหนังสือ (ปฏิทิน)';
  buildTocSidebar([]);
  renderSidebarSubjects();
  switchSidebarTab('subjects');

  if (updateRoute) {
    syncHashUrl({ mode: 'calendar', date }, { replace: replaceRoute });
  }

  try {
    const calMod = await loadStudyCalendar();
    if (state.viewMode !== 'calendar') return;
    calMod.mountStudyCalendar(el.calendarView, {
      subjects: state.subjects,
      initialDate: date,
      onOpenDocument: (slug, docId) =>
        openDocument(slug, docId, '', { preferredTab: 'library' }),
      onBackHome: () => openHomeView(),
      onNotify: showToast,
      onDateChange: (nextDate) =>
        syncHashUrl({ mode: 'calendar', date: nextDate }, { replace: true }),
    });
  } catch (err) {
    if (el.calendarView) {
      el.calendarView.innerHTML = `<div class="doc-error-box"><p>ไม่สามารถเปิดหน้าตารางอ่านหนังสือได้ (${escapeHtml(err.message)})</p></div>`;
    }
  }
}

async function openStudioView({
  subjectSlug = '',
  docId = '',
  updateRoute = true,
  replaceRoute = false,
} = {}) {
  if (activeFetchController) {
    activeFetchController.abort();
    activeFetchController = null;
  }

  state.viewMode = 'studio';

  if (el.homeView) el.homeView.hidden = true;
  if (el.readerContainer) el.readerContainer.hidden = true;
  if (el.graphViewContainer) el.graphViewContainer.hidden = true;
  if (el.calendarView) el.calendarView.hidden = true;
  if (el.studioView) el.studioView.hidden = false;
  if (el.progressFill) el.progressFill.style.width = '0%';
  if (el.readerMain) el.readerMain.scrollTop = 0;

  setHeaderBrand({
    monogram: 'AI',
    course: 'SUMMARY STUDIO',
    title: 'สร้างสรุปด้วย AI',
  });
  document.title = 'AI High-Yield Summary Studio — High-Yield Summary';

  if (el.tocDocBadge) el.tocDocBadge.textContent = 'AI';
  if (el.tocDocName) el.tocDocName.textContent = 'AI High-Yield Summary Studio';
  buildTocSidebar([]);
  renderSidebarSubjects();
  switchSidebarTab('subjects');

  if (updateRoute) {
    syncHashUrl({ mode: 'studio', subjectSlug, docId }, { replace: replaceRoute });
  }

  try {
    const studioMod = await loadAiStudio();
    if (state.viewMode !== 'studio') return;
    await studioMod.mountAiStudio(el.studioView, {
      subjects: state.subjects,
      initialSubjectSlug: subjectSlug,
      initialDocId: docId,
      theme: state.theme,
      onLibraryChanged: () => reloadMergedSubjects({ refreshViews: false }),
      onOpenDocument: (slug, targetDocId) =>
        openDocument(slug, targetDocId, '', { preferredTab: 'library' }),
      onBackHome: () => openHomeView(),
      onNotify: showToast,
      onZoomImage: openImageLightbox,
      onZoomSvg: openSvgLightbox,
    });
  } catch (err) {
    if (el.studioView) {
      el.studioView.innerHTML = `<div class="doc-error-box"><p>ไม่สามารถเปิดหน้า AI Summary Studio ได้ (${escapeHtml(err.message)})</p></div>`;
    }
  }
}

function openYouTubeModal({ videoId, startSec, title }) {
  state.ytVideoId = videoId;
  state.ytStartSec = startSec;

  el.ytModal.hidden = false;
  el.ytModalTitle.textContent = title || 'Lecture Recording';
  updateYouTubePlayerFrame();
}

function updateYouTubePlayerFrame() {
  if (!state.ytVideoId) return;
  const t = Math.max(0, Math.floor(state.ytStartSec));
  el.ytModalTime.textContent = `เริ่มที่ ${formatSeconds(t)}`;
  el.ytExternalLink.href = `https://youtu.be/${state.ytVideoId}?t=${t}`;
  el.ytIframe.src = `https://www.youtube.com/embed/${state.ytVideoId}?start=${t}&autoplay=1&rel=0`;
}

function closeYouTubeModal() {
  el.ytModal.hidden = true;
  el.ytIframe.src = 'about:blank';
}

function openImageLightbox({ src, caption }) {
  el.lightbox.hidden = false;
  el.lightboxCaption.textContent = caption || 'Slide Image';
  el.lightboxStage.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(caption || 'Slide')}" />`;
}

function openSvgLightbox({ svgHtml, caption }) {
  el.lightbox.hidden = false;
  el.lightboxCaption.textContent = caption || 'Mermaid Diagram';
  el.lightboxStage.innerHTML = svgHtml;
}

function closeLightbox() {
  el.lightbox.hidden = true;
  el.lightboxStage.innerHTML = '';
}

async function getSubjectSearchNodes(subject) {
  const indexRel = subject?.searchNodesPath || (subject?.hasGraph ? subject.graphJsonPath : null);
  if (!indexRel) return [];

  if (!state.graphIndexPromises.has(subject.slug)) {
    const isFullGraph = !subject.searchNodesPath;
    const p = fetch(resolvePublicPath(indexRel))
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        const rawList = isFullGraph ? (Array.isArray(data?.nodes) ? data.nodes : []) : Array.isArray(data) ? data : [];
        return rawList.map((n) => {
          const label = String(n.l ?? n.label ?? n.id ?? '');
          return {
            label,
            labelLower: label.toLowerCase(),
            docId: n.d || (isFullGraph ? resolveDocIdFromSourceFile(subject, n.source_file) : ''),
            headingId: n.h ?? (n.type === 'document_section' ? slugifyHeading(label) : ''),
          };
        });
      })
      .catch(() => []);
    state.graphIndexPromises.set(subject.slug, p);
  }
  return state.graphIndexPromises.get(subject.slug);
}

function resolveDocIdFromSourceFile(subject, sourceFile) {
  const norm = String(sourceFile || '').replace(/\\/g, '/').toLowerCase();
  if (!norm) return subject.defaultDoc || subject.docs?.[0]?.id || '';
  const match = (subject.docs || []).find((d) => {
    const rel = String(d.relPath || '').toLowerCase();
    return rel && (norm.endsWith(rel) || norm.includes(rel));
  });
  return match ? match.id : subject.defaultDoc || subject.docs?.[0]?.id || '';
}

async function runGlobalSearch(query) {
  const q = query.trim().toLowerCase();
  el.globalSearchResults.innerHTML = '';

  if (!q) {
    el.globalSearchResults.innerHTML = `<div class="empty-hint">พิมพ์คำค้นเพื่อค้นหาข้ามทั้ง ${state.subjects.length} รายวิชา (เช่น Stylopharyngeus, Cricothyroid, SCALP, Brachial plexus, Thoracic duct)</div>`;
    return;
  }

  const hits = [];

  for (const subj of state.subjects) {
    if (subj._searchHay.includes(q)) {
      hits.push({
        subjectSlug: subj.slug,
        subjectCode: subj.code,
        title: subj.title,
        meta: `${subj.subtitle || ''} · ${subj.stats?.docs ?? (subj.docs?.length || 0)} บทเรียน`,
        kind: 'SUBJECT',
        docId: subj.defaultDoc || subj.docs?.[0]?.id || '',
        headingId: '',
      });
    }

    for (const doc of subj.docs || []) {
      if (doc._searchHay.includes(q)) {
        hits.push({
          subjectSlug: subj.slug,
          subjectCode: subj.code,
          title: doc.shortTitle || doc.title,
          meta: `${doc.group} · ${doc.title}`,
          kind: doc.badge || 'DOC',
          docId: doc.id,
          headingId: '',
        });
      }

      for (const heading of doc.headings || []) {
        if (heading._textLower.includes(q)) {
          hits.push({
            subjectSlug: subj.slug,
            subjectCode: subj.code,
            title: heading.text,
            meta: `${doc.shortTitle} (${doc.badge})`,
            kind: `H${heading.level || 2}`,
            docId: doc.id,
            headingId: heading._slug,
          });
        }
      }
    }
  }

  if (hits.length < 24) {
    const graphNodeArrays = await Promise.all(
      state.subjects.map(async (subj) => ({
        subj,
        nodes: await getSubjectSearchNodes(subj),
      }))
    );

    if (el.globalSearchInput.value.trim().toLowerCase() !== q) {
      return;
    }

    for (const { subj, nodes } of graphNodeArrays) {
      for (const n of nodes) {
        if (hits.length >= 26) break;
        if (!n.labelLower.includes(q)) continue;
        const targetDoc = (subj.docs || []).find((d) => d.id === n.docId);
        hits.push({
          subjectSlug: subj.slug,
          subjectCode: subj.code,
          title: n.label,
          meta: `Concept (${targetDoc?.shortTitle || subj.title})`,
          kind: 'CONCEPT',
          docId: n.docId || subj.defaultDoc || '',
          headingId: n.headingId || '',
        });
      }
    }
  }

  const sliced = hits.slice(0, 24);
  if (!sliced.length) {
    el.globalSearchResults.innerHTML =
      '<div class="empty-hint">ไม่พบหัวข้อที่ตรงกับคำค้น ลองใช้คำภาษาอังกฤษสั้นๆ เช่น Stylopharyngeus, Cricothyroid, SCALP, Brachial</div>';
    return;
  }

  const frag = document.createDocumentFragment();
  for (const hit of sliced) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'search-hit';
    btn.innerHTML = `
      <div>
        <div class="search-hit-title">${escapeHtml(hit.title)}</div>
        <div class="search-hit-meta"><span class="search-hit-subject">${escapeHtml(hit.subjectCode)}</span>${escapeHtml(hit.meta)}</div>
      </div>
      <span class="search-hit-kind">${escapeHtml(hit.kind)}</span>
    `;
    btn.addEventListener('click', () => {
      el.searchModal.hidden = true;
      openDocument(hit.subjectSlug, hit.docId, hit.headingId || '', {
        preferredTab: 'library',
      });
    });
    frag.appendChild(btn);
  }
  el.globalSearchResults.appendChild(frag);
}

function registerServiceWorker() {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (el.displayModeText) {
    el.displayModeText.textContent = isStandalone ? 'Standalone App' : 'Browser Tab';
  }

  const setSwStatus = (msg) => {
    if (el.swStatusText) el.swStatusText.textContent = msg;
  };

  if (!('serviceWorker' in navigator)) {
    setSwStatus('เบราว์เซอร์นี้ไม่รองรับ Service Worker');
    return;
  }

  navigator.serviceWorker
    .register('./sw.js')
    .then((reg) => {
      if (reg.active) {
        setSwStatus('พร้อมใช้งาน Offline (Active)');
      } else if (reg.installing) {
        setSwStatus('กำลังติดตั้ง Offline Cache...');
        reg.installing.addEventListener('statechange', (e) => {
          if (e.target.state === 'activated') {
            setSwStatus('พร้อมใช้งาน Offline (Active)');
          }
        });
      } else {
        setSwStatus('ติดตั้ง Offline Cache สำเร็จ');
      }
    })
    .catch(() => setSwStatus('Offline Cache ปิดอยู่'));

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    setSwStatus('พร้อมใช้งาน Offline (Updated)');
  });
}

function bindEvents() {
  el.btnToggleSidebar?.addEventListener('click', () => setSidebarOpen(!state.sidebarOpen));
  el.sidebarBackdrop?.addEventListener('click', () => setSidebarOpen(false));

  el.btnHomeHub?.addEventListener('click', () => openHomeView());
  el.btnSidebarHome?.addEventListener('click', () => {
    openHomeView();
    if (window.innerWidth <= 1024) setSidebarOpen(false);
  });
  el.btnBackToHub?.addEventListener('click', () => openHomeView());

  el.btnOpenStudio?.addEventListener('click', () => openStudioView());
  el.btnHomeOpenStudio?.addEventListener('click', () => openStudioView());
  el.btnSidebarStudio?.addEventListener('click', () => {
    openStudioView();
    if (window.innerWidth <= 1024) setSidebarOpen(false);
  });

  el.btnOpenCalendar?.addEventListener('click', () => openCalendarView());
  el.btnHomeOpenCalendar?.addEventListener('click', () => openCalendarView());
  el.btnSidebarCalendar?.addEventListener('click', () => {
    openCalendarView();
    if (window.innerWidth <= 1024) setSidebarOpen(false);
  });

  el.tabSubjects?.addEventListener('click', () => switchSidebarTab('subjects'));
  el.tabLibrary?.addEventListener('click', () => switchSidebarTab('library'));
  el.tabToc?.addEventListener('click', () => switchSidebarTab('toc'));

  el.subjectSidebarFilter?.addEventListener(
    'input',
    debounce((e) => {
      state.sidebarSubjectQuery = e.target.value;
      renderSidebarSubjects();
    }, 60)
  );

  el.libraryFilter?.addEventListener(
    'input',
    debounce((e) => {
      state.libraryQuery = e.target.value;
      buildLibrarySidebar();
    }, 60)
  );

  el.homeSubjectFilter?.addEventListener(
    'input',
    debounce((e) => {
      state.homeSearchQuery = e.target.value;
      renderHomeGrid();
    }, 60)
  );

  el.btnThemeToggle?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  el.btnFontDec?.addEventListener('click', () => applyFontSize(state.fontSize - 1));
  el.btnFontInc?.addEventListener('click', () => applyFontSize(state.fontSize + 1));

  el.btnYtRewind?.addEventListener('click', () => {
    state.ytStartSec = Math.max(0, state.ytStartSec - 10);
    updateYouTubePlayerFrame();
  });
  el.btnYtForward?.addEventListener('click', () => {
    state.ytStartSec += 10;
    updateYouTubePlayerFrame();
  });
  el.btnYtClose?.addEventListener('click', closeYouTubeModal);

  el.btnLightboxClose?.addEventListener('click', closeLightbox);
  el.lightbox?.addEventListener('click', (e) => {
    if (e.target === el.lightbox || e.target === el.lightboxStage) closeLightbox();
  });

  el.btnOpenSearch?.addEventListener('click', () => {
    el.searchModal.hidden = false;
    el.globalSearchInput.focus();
    runGlobalSearch(el.globalSearchInput.value);
  });
  el.btnSearchClose?.addEventListener('click', () => {
    el.searchModal.hidden = true;
  });
  el.searchModal?.addEventListener('click', (e) => {
    if (e.target === el.searchModal) el.searchModal.hidden = true;
  });
  el.globalSearchInput?.addEventListener(
    'input',
    debounce((e) => {
      runGlobalSearch(e.target.value);
    }, 120)
  );

  el.btnPwaHelp?.addEventListener('click', () => {
    el.pwaModal.hidden = false;
  });
  el.btnPwaClose?.addEventListener('click', () => {
    el.pwaModal.hidden = true;
  });
  el.pwaModal?.addEventListener('click', (e) => {
    if (e.target === el.pwaModal) el.pwaModal.hidden = true;
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      el.searchModal.hidden = false;
      el.globalSearchInput.focus();
      runGlobalSearch(el.globalSearchInput.value);
    } else if ((e.metaKey || e.ctrlKey) && e.key === '\\') {
      e.preventDefault();
      setSidebarOpen(!state.sidebarOpen);
    } else if (e.key === 'Escape') {
      if (!el.lightbox.hidden) closeLightbox();
      else if (!el.searchModal.hidden) el.searchModal.hidden = true;
      else if (!el.pwaModal.hidden) el.pwaModal.hidden = true;
      else if (!el.ytModal.hidden) closeYouTubeModal();
    }
  });

  el.readerMain?.addEventListener(
    'scroll',
    () => {
      if (state.viewMode !== 'reader') {
        el.progressFill.style.width = '0%';
        return;
      }
      const max = el.readerMain.scrollHeight - el.readerMain.clientHeight;
      const pct = max > 0 ? (el.readerMain.scrollTop / max) * 100 : 0;
      el.progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  window.addEventListener('hashchange', () => {
    if (!state.registry && !state.subjects.length) return;
    applyRouteFromLocation({ replaceRoute: true });
  });
}

function applyRouteFromLocation({ replaceRoute = false } = {}) {
  const route = parseHashRoute();
  if (route.mode === 'studio') {
    openStudioView({
      subjectSlug: route.subjectSlug,
      docId: route.docId,
      updateRoute: false,
    });
  } else if (route.mode === 'calendar') {
    openCalendarView({ date: route.date, updateRoute: false });
  } else if (route.mode === 'graph') {
    openSubjectGraph(route.subjectSlug, { updateRoute: false });
  } else if (route.mode === 'reader') {
    openDocument(route.subjectSlug, route.docId, route.headingId, {
      updateRoute: false,
      replaceRoute,
      preferredTab: 'library',
    });
  } else {
    openHomeView({ updateRoute: false });
  }
}

async function init() {
  const savedTheme =
    localStorage.getItem(STORAGE_THEME) ||
    localStorage.getItem(LEGACY_STORAGE_THEME);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'), false);

  const savedFont = Number(
    localStorage.getItem(STORAGE_FONT) ||
      localStorage.getItem(LEGACY_STORAGE_FONT) ||
      17.5
  );
  applyFontSize(Number.isFinite(savedFont) ? savedFont : 17.5);
  setSidebarOpen(window.innerWidth > 1024);

  bindEvents();
  registerServiceWorker();

  try {
    const res = await fetch('./subjects/registry.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const registry = await res.json();
    state.staticRegistry = registry;
    await reloadMergedSubjects();

    applyRouteFromLocation({ replaceRoute: true });

    const scheduleWarmup = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
    scheduleWarmup(() => {
      loadRenderer().catch(() => {});
    });
  } catch (err) {
    if (el.subjectGrid) {
      el.subjectGrid.innerHTML = `<div class="hub-empty-state">ไม่สามารถโหลดคลังรายวิชาจาก <code>./subjects/registry.json</code> ได้ (${escapeHtml(err.message)})</div>`;
    }
  }
}

init();
