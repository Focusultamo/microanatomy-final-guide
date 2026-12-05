import './styles.css';
import {
  renderMarkdownDocument,
  hydrateRenderedArticle,
  renderMermaidCards,
  formatSeconds,
} from './markdownRenderer.js';

const STORAGE_THEME = 'highyield_theme';
const STORAGE_FONT = 'highyield_font_size';
const LEGACY_STORAGE_THEME = 'microanat_theme';
const LEGACY_STORAGE_FONT = 'microanat_font_size';

const state = {
  registry: null,
  subjects: [],
  subjectBySlug: new Map(),
  graphIndexPromises: new Map(),
  viewMode: 'home', // 'home' | 'reader' | 'graph'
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
  ytOriginalHref: '',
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
  homeSubtitle: document.getElementById('home-subtitle'),
  homeStatsBar: document.getElementById('home-stats-bar'),
  homeSubjectFilter: document.getElementById('home-subject-filter'),
  homeTermChips: document.getElementById('home-term-chips'),
  subjectGrid: document.getElementById('subject-grid'),

  readerContainer: document.getElementById('reader-container'),
  btnBackToHub: document.getElementById('btn-back-to-hub'),
  readerSubjectCode: document.getElementById('reader-subject-code'),
  readerSubjectName: document.getElementById('reader-subject-name'),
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

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\w\u0E00-\u0E7F\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 64);
}

function resolvePublicPath(relPath) {
  const cleaned = String(relPath || '').replace(/^\.?\//, '');
  return `./${cleaned}`;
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
  if (rerender && state.viewMode === 'reader') {
    renderMermaidCards(el.markdownContent, nextTheme);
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
  return (
    state.subjectBySlug.get(state.currentSubjectSlug) ||
    state.subjects[0] ||
    null
  );
}

function getSubjectTermLabel(subject) {
  const parts = [subject.year, subject.term].filter(Boolean);
  return parts.join(' · ') || 'General';
}

function findSubjectAndDocForLegacyDoc(docId) {
  for (const subj of state.subjects) {
    const found = (subj.docs || []).find((d) => d.id === docId);
    if (found) return { subjectSlug: subj.slug, docId: found.id };
  }
  const fallbackSubj = state.subjectBySlug.get('microanatomy') || state.subjects[0];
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

  const params = new URLSearchParams(rawHash);
  const viewParam = params.get('view');
  if (viewParam === 'home') {
    return { mode: 'home' };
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

function renderSidebarSubjects() {
  if (el.btnSidebarHome) {
    el.btnSidebarHome.classList.toggle('is-active', state.viewMode === 'home');
  }
  if (!el.subjectsNavList) return;

  const q = state.sidebarSubjectQuery.trim().toLowerCase();
  const filtered = state.subjects.filter((s) => {
    if (!q) return true;
    const hay = [
      s.code,
      s.title,
      s.subtitle,
      s.year,
      s.term,
      ...(s.tags || []),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  el.subjectsNavList.innerHTML = '';
  if (!filtered.length) {
    el.subjectsNavList.innerHTML =
      '<div style="padding:14px 10px;color:var(--text-muted);font-size:13px;">ไม่พบรายวิชาที่ตรงกับคำค้น</div>';
    return;
  }

  for (const subj of filtered) {
    const isActive =
      state.viewMode !== 'home' && state.currentSubjectSlug === subj.slug;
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
    el.subjectsNavList.appendChild(btn);
  }
}

function buildLibrarySidebar() {
  const subject = getFocusedSubject();
  if (!el.libraryList) return;

  if (!subject) {
    if (el.subjectPanelBadge) el.subjectPanelBadge.textContent = 'HY';
    if (el.subjectPanelName) el.subjectPanelName.textContent = 'ยังไม่มีรายวิชา';
    el.libraryList.innerHTML =
      '<div style="padding:14px;color:var(--text-muted);font-size:13px;">ยังไม่มีบทเรียนในคลัง</div>';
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
    });
  }

  const q = state.libraryQuery.trim().toLowerCase();
  const groups = [];
  const byGroup = new Map();

  for (const doc of docs) {
    if (
      q &&
      !doc.shortTitle?.toLowerCase().includes(q) &&
      !doc.title?.toLowerCase().includes(q) &&
      !doc.group?.toLowerCase().includes(q) &&
      !doc.badge?.toLowerCase().includes(q)
    ) {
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
    el.libraryList.innerHTML =
      '<div style="padding:14px;color:var(--text-muted);font-size:13px;">ไม่พบบทเรียนที่ตรงกับคำค้น</div>';
    return;
  }

  for (const groupName of groups) {
    const gTitle = document.createElement('div');
    gTitle.className = 'library-group-title';
    gTitle.textContent = groupName;
    el.libraryList.appendChild(gTitle);

    for (const doc of byGroup.get(groupName)) {
      const isCurrentSubject = state.currentSubjectSlug === subject.slug;
      const isActive =
        isCurrentSubject &&
        ((state.viewMode === 'graph' && doc.id === 'graph-viewer') ||
          (state.viewMode === 'reader' && doc.id === state.currentDocId));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `library-item ${isActive ? 'is-active' : ''}`;
      btn.innerHTML = `<span class="library-badge">${escapeHtml(doc.badge || 'DOC')}</span><span>${escapeHtml(doc.shortTitle || doc.title)}</span>`;
      btn.addEventListener('click', () => {
        if (doc.id === 'graph-viewer') {
          openSubjectGraph(subject.slug);
        } else {
          openDocument(subject.slug, doc.id);
        }
        if (window.innerWidth <= 1024) setSidebarOpen(false);
      });
      el.libraryList.appendChild(btn);
    }
  }
}

function buildTocSidebar(tocItems) {
  el.tocList.innerHTML = '';
  if (state.tocObserver) {
    state.tocObserver.disconnect();
    state.tocObserver = null;
  }

  if (!tocItems.length) {
    el.tocList.innerHTML =
      '<div style="padding:12px;color:var(--text-muted);font-size:13px;">เลือกเปิดบทเรียนเพื่อแสดงสารบัญหัวข้อภายในหน้านี้</div>';
    return;
  }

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
    el.tocList.appendChild(btn);
  }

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
  };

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
  `;
}

function renderHomeTermChips() {
  if (!el.homeTermChips) return;
  const labels = Array.from(
    new Set(state.subjects.map((s) => getSubjectTermLabel(s)))
  );
  const options = [{ value: 'ALL', label: 'ทั้งหมด' }].concat(
    labels.map((label) => ({ value: label, label }))
  );

  el.homeTermChips.innerHTML = '';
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
    el.homeTermChips.appendChild(btn);
  }
}

function renderHomeGrid() {
  if (!el.subjectGrid) return;

  const q = state.homeSearchQuery.trim().toLowerCase();
  const filtered = state.subjects.filter((s) => {
    if (
      state.activeTermFilter !== 'ALL' &&
      getSubjectTermLabel(s) !== state.activeTermFilter
    ) {
      return false;
    }
    if (!q) return true;
    const hay = [
      s.code,
      s.title,
      s.subtitle,
      s.description,
      s.year,
      s.term,
      ...(s.tags || []),
      ...(s.docs || []).map((d) => `${d.title} ${d.shortTitle}`),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  el.subjectGrid.innerHTML = '';
  if (!filtered.length) {
    const empty = document.createElement('div');
    empty.className = 'hub-empty-state';
    empty.innerHTML = `
      <p style="margin:0 0 12px;">ไม่พบรายวิชาที่ตรงกับเงื่อนไขการค้นหา</p>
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

  for (const subj of filtered) {
    const card = document.createElement('article');
    card.className = 'subject-card';
    card.style.setProperty('--subject-hue', String(subj.accentHue ?? 192));

    const docsCount = subj.stats?.docs ?? (subj.docs?.length || 0);
    const imagesCount = subj.stats?.images ?? 0;
    const wordsCount = (subj.stats?.words ?? 0).toLocaleString();
    const quickLinks = (subj.quickLinks || []).slice(0, 4);

    card.innerHTML = `
      <div class="subject-card-head">
        <div class="subject-monogram">${escapeHtml(subj.monogram || subj.code?.slice(0, 4) || 'SUB')}</div>
        <div class="subject-meta-tags">
          <span class="subject-code-tag">${escapeHtml(subj.code || subj.slug)}</span>
          <span class="subject-term-tag">${escapeHtml(getSubjectTermLabel(subj))}</span>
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
      </div>
      <div class="subject-quick-links"></div>
      <div class="subject-card-cta">
        <button type="button" class="btn-primary btn-open-subject">เข้าอ่านสรุปวิชา →</button>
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
          openDocument(subj.slug, link.docId, '', { preferredTab: 'library' });
        });
        quickWrap.appendChild(chip);
      }
    }

    card.querySelector('.btn-open-subject')?.addEventListener('click', () => {
      openSubject(subj.slug);
    });
    card.querySelector('.btn-subject-graph-sm')?.addEventListener('click', () => {
      openSubjectGraph(subj.slug);
    });

    el.subjectGrid.appendChild(card);
  }
}

function openHomeView({ updateRoute = true, replaceRoute = false } = {}) {
  state.viewMode = 'home';

  if (el.homeView) el.homeView.hidden = false;
  if (el.readerContainer) el.readerContainer.hidden = true;
  if (el.graphViewContainer) el.graphViewContainer.hidden = true;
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
    if (subj.hasGraph) {
      openSubjectGraph(subj.slug);
    }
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

  const decoded = decodeURIComponent(headingQueryOrId).trim().toLowerCase();
  const slugCandidate = slugifyHeading(decoded);
  const headings = Array.from(el.markdownContent.querySelectorAll('h1, h2, h3'));
  return (
    headings.find((h) => h.id === slugCandidate) ||
    headings.find((h) => h.textContent.trim().toLowerCase().includes(decoded)) ||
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

  const switchedSubject = state.currentSubjectSlug !== subject.slug;
  state.viewMode = 'reader';
  state.currentSubjectSlug = subject.slug;
  state.currentDocId = doc.id;

  if (el.homeView) el.homeView.hidden = true;
  if (el.graphViewContainer) el.graphViewContainer.hidden = true;
  if (el.readerContainer) el.readerContainer.hidden = false;

  el.docLoading.hidden = false;
  el.docLoading.textContent = 'กำลังโหลดบทเรียนและวาดสมการ/แผนภาพ...';
  el.markdownContent.innerHTML = '';

  setHeaderBrand({
    monogram: subject.monogram || subject.code?.slice(0, 4) || 'HY',
    course: subject.code || subject.slug.toUpperCase(),
    title: doc.shortTitle || doc.title,
  });
  document.title = `${doc.shortTitle} · ${subject.code} — High-Yield Summary`;

  if (el.readerSubjectCode) el.readerSubjectCode.textContent = subject.code || subject.slug;
  if (el.readerSubjectName) el.readerSubjectName.textContent = subject.title;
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

  try {
    const res = await fetch(resolvePublicPath(doc.path));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rawMd = await res.text();

    // Guard against race conditions if user clicked another doc while fetching
    if (
      state.viewMode !== 'reader' ||
      state.currentSubjectSlug !== subject.slug ||
      state.currentDocId !== doc.id
    ) {
      return;
    }

    const { html } = renderMarkdownDocument(rawMd, {
      subjectSlug: subject.slug,
      subjectDocs: subject.docs || [],
      youtubeTitles: subject.youtubeTitles || {},
    });

    el.markdownContent.innerHTML = html;
    el.docLoading.hidden = true;

    const tocItems = await hydrateRenderedArticle(el.markdownContent, state.theme, {
      youtubeTitles: subject.youtubeTitles || {},
      onNavigateRoute: ({ subjectSlug: targetSubj, docId: targetDocId, headingId: targetHeading }) =>
        openDocument(targetSubj || subject.slug, targetDocId, targetHeading || ''),
      onPlayYouTube: openYouTubeModal,
      onZoomImage: openImageLightbox,
      onZoomSvg: openSvgLightbox,
    });

    buildTocSidebar(tocItems);
    updateChapterPager(subject, doc.id);

    if (headingId) {
      const targetEl = findHeadingTarget(headingId);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90);
      } else {
        el.readerMain.scrollTop = 0;
      }
    } else {
      el.readerMain.scrollTop = 0;
    }
  } catch (err) {
    el.docLoading.hidden = false;
    el.docLoading.innerHTML = `ไม่สามารถโหลดบทเรียนได้ (${escapeHtml(err.message)}) <br><br><button type="button" class="btn-secondary" onclick="location.hash='#home'">กลับหน้าหลักรวมวิชา</button>`;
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

function openYouTubeModal({ videoId, startSec, title, href }) {
  state.ytVideoId = videoId;
  state.ytStartSec = startSec;
  state.ytOriginalHref = href;

  el.ytModal.hidden = false;
  el.ytModalTitle.textContent = title || 'DTMU58 Lecture Recording';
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

async function getSubjectGraphNodes(subject) {
  if (!subject?.hasGraph || !subject.graphJsonPath) return [];
  if (!state.graphIndexPromises.has(subject.slug)) {
    const p = fetch(resolvePublicPath(subject.graphJsonPath))
      .then((r) => (r.ok ? r.json() : { nodes: [] }))
      .then((data) => (Array.isArray(data.nodes) ? data.nodes : []))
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
    el.globalSearchResults.innerHTML =
      `<div style="padding:14px;color:var(--text-muted);font-size:13.5px;">พิมพ์คำค้นเพื่อค้นหาข้ามทั้ง ${state.subjects.length} รายวิชา (เช่น Endochondral ossification, Vagina, Zone 3 หรือชื่อวิชา)</div>`;
    return;
  }

  const hits = [];

  for (const subj of state.subjects) {
    // 1. Subject card match
    const subjHay = `${subj.code} ${subj.title} ${subj.subtitle} ${subj.description || ''} ${(subj.tags || []).join(' ')}`.toLowerCase();
    if (subjHay.includes(q)) {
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

    // 2. Document titles & indexed headings inside each subject
    for (const doc of subj.docs || []) {
      const docHay = `${doc.title} ${doc.shortTitle} ${doc.group} ${doc.badge}`.toLowerCase();
      if (docHay.includes(q)) {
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
        if (String(heading.text || '').toLowerCase().includes(q)) {
          hits.push({
            subjectSlug: subj.slug,
            subjectCode: subj.code,
            title: heading.text,
            meta: `${doc.shortTitle} (${doc.badge})`,
            kind: `H${heading.level || 2}`,
            docId: doc.id,
            headingId: slugifyHeading(heading.text),
          });
        }
      }
    }
  }

  // 3. Lazy-loaded Graphify nodes across subjects (fill remaining slots up to 24)
  if (hits.length < 24) {
    const graphNodeArrays = await Promise.all(
      state.subjects.map(async (subj) => ({
        subj,
        nodes: await getSubjectGraphNodes(subj),
      }))
    );

    for (const { subj, nodes } of graphNodeArrays) {
      for (const n of nodes) {
        if (hits.length >= 26) break;
        const label = String(n.label || n.id || '');
        if (!label.toLowerCase().includes(q)) continue;
        const docId = resolveDocIdFromSourceFile(subj, n.source_file);
        const targetDoc = (subj.docs || []).find((d) => d.id === docId);
        hits.push({
          subjectSlug: subj.slug,
          subjectCode: subj.code,
          title: label,
          meta: `Concept (${targetDoc?.shortTitle || subj.title})`,
          kind: 'CONCEPT',
          docId,
          headingId: n.type === 'document_section' ? slugifyHeading(label) : '',
        });
      }
    }
  }

  const sliced = hits.slice(0, 24);
  if (!sliced.length) {
    el.globalSearchResults.innerHTML =
      '<div style="padding:14px;color:var(--text-muted);font-size:13.5px;">ไม่พบหัวข้อที่ตรงกับคำค้น ลองใช้คำภาษาอังกฤษสั้นๆ เช่น Zone 3, Sertoli, Purkinje</div>';
    return;
  }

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
    el.globalSearchResults.appendChild(btn);
  }
}

function registerServiceWorker() {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (el.displayModeText) {
    el.displayModeText.textContent = isStandalone ? 'Standalone App' : 'Browser Tab';
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        if (el.swStatusText) {
          el.swStatusText.textContent = reg.active
            ? 'พร้อมใช้งาน Offline (Active)'
            : 'ติดตั้ง Offline Cache สำเร็จ';
        }
      })
      .catch(() => {
        if (el.swStatusText) el.swStatusText.textContent = 'Offline Cache ปิดอยู่';
      });
  } else if (el.swStatusText) {
    el.swStatusText.textContent = 'เบราว์เซอร์นี้ไม่รองรับ Service Worker';
  }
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

  el.tabSubjects?.addEventListener('click', () => switchSidebarTab('subjects'));
  el.tabLibrary?.addEventListener('click', () => switchSidebarTab('library'));
  el.tabToc?.addEventListener('click', () => switchSidebarTab('toc'));

  el.subjectSidebarFilter?.addEventListener('input', (e) => {
    state.sidebarSubjectQuery = e.target.value;
    renderSidebarSubjects();
  });

  el.libraryFilter?.addEventListener('input', (e) => {
    state.libraryQuery = e.target.value;
    buildLibrarySidebar();
  });

  el.homeSubjectFilter?.addEventListener('input', (e) => {
    state.homeSearchQuery = e.target.value;
    renderHomeGrid();
  });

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
  el.globalSearchInput?.addEventListener('input', (e) => {
    runGlobalSearch(e.target.value);
  });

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
    if (!state.subjects.length) return;
    applyRouteFromLocation({ replaceRoute: true });
  });
}

function applyRouteFromLocation({ replaceRoute = false } = {}) {
  const route = parseHashRoute();
  if (route.mode === 'graph') {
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
    state.registry = registry;
    state.subjects = Array.isArray(registry.subjects) ? registry.subjects : [];
    state.subjectBySlug = new Map(state.subjects.map((s) => [s.slug, s]));
    if (state.subjects.length) {
      state.currentSubjectSlug = state.subjects[0].slug;
    }

    applyRouteFromLocation({ replaceRoute: true });
  } catch (err) {
    if (el.subjectGrid) {
      el.subjectGrid.innerHTML = `<div class="hub-empty-state">ไม่สามารถโหลดคลังรายวิชาจาก <code>./subjects/registry.json</code> ได้ (${escapeHtml(err.message)})</div>`;
    }
  }
}

init();
