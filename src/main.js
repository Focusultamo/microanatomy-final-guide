import './styles.css';
import {
  renderMarkdownDocument,
  hydrateRenderedArticle,
  renderMermaidCards,
  formatSeconds,
} from './markdownRenderer.js';

const STORAGE_THEME = 'microanat_theme';
const STORAGE_FONT = 'microanat_font_size';

const state = {
  catalog: [],
  currentDocId: 'master-guide',
  theme: 'light',
  fontSize: 17.5,
  sidebarOpen: window.innerWidth > 1024,
  graphIndexPromise: null,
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
  btnHomeDoc: document.getElementById('btn-home-doc'),
  activeDocTitle: document.getElementById('active-doc-title'),
  btnOpenSearch: document.getElementById('btn-open-search'),
  btnFontDec: document.getElementById('btn-font-dec'),
  btnFontInc: document.getElementById('btn-font-inc'),
  btnThemeToggle: document.getElementById('btn-theme-toggle'),
  btnPwaHelp: document.getElementById('btn-pwa-help'),
  tabToc: document.getElementById('tab-toc'),
  tabLibrary: document.getElementById('tab-library'),
  panelToc: document.getElementById('panel-toc'),
  panelLibrary: document.getElementById('panel-library'),
  tocDocBadge: document.getElementById('toc-doc-badge'),
  tocDocName: document.getElementById('toc-doc-name'),
  tocList: document.getElementById('toc-list'),
  libraryFilter: document.getElementById('library-filter'),
  libraryList: document.getElementById('library-list'),
  readerMain: document.getElementById('reader-main'),
  readerContainer: document.getElementById('reader-container'),
  docLoading: document.getElementById('doc-loading'),
  markdownContent: document.getElementById('markdown-content'),
  btnPrevDoc: document.getElementById('btn-prev-doc'),
  btnNextDoc: document.getElementById('btn-next-doc'),
  graphViewContainer: document.getElementById('graph-view-container'),
  graphIframe: document.getElementById('graph-iframe'),
  btnBackFromGraph: document.getElementById('btn-back-from-graph'),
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

function applyTheme(nextTheme, rerender = true) {
  state.theme = nextTheme;
  document.documentElement.setAttribute('data-theme', nextTheme);
  localStorage.setItem(STORAGE_THEME, nextTheme);
  if (el.metaTheme) {
    el.metaTheme.setAttribute('content', nextTheme === 'dark' ? '#161a1e' : '#0F5C6E');
  }
  if (rerender) {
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
  el.btnToggleSidebar.setAttribute('aria-expanded', String(open));
}

function switchSidebarTab(tabName) {
  const isToc = tabName === 'toc';
  el.tabToc.classList.toggle('is-active', isToc);
  el.tabLibrary.classList.toggle('is-active', !isToc);
  el.tabToc.setAttribute('aria-selected', String(isToc));
  el.tabLibrary.setAttribute('aria-selected', String(!isToc));
  el.panelToc.classList.toggle('is-active', isToc);
  el.panelLibrary.classList.toggle('is-active', !isToc);
}

function parseHashRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  const params = new URLSearchParams(hash);
  return {
    docId: params.get('doc') || 'master-guide',
    headingId: params.get('h') || '',
  };
}

function updateHash(docId, headingId = '') {
  const params = new URLSearchParams();
  params.set('doc', docId);
  if (headingId) params.set('h', headingId);
  history.replaceState(null, '', `#${params.toString()}`);
}

function buildLibrarySidebar(filterQuery = '') {
  const q = filterQuery.trim().toLowerCase();
  const docsWithGraph = [
    ...state.catalog,
    {
      id: 'graph-viewer',
      title: 'Interactive Knowledge Graph (1,180 Nodes)',
      shortTitle: 'เปิดกราฟโต้ตอบ (graph.html)',
      group: 'Graphify Knowledge Graph',
      badge: 'VIZ',
    },
  ];

  const groups = [];
  const byGroup = new Map();
  for (const doc of docsWithGraph) {
    if (
      q &&
      !doc.shortTitle.toLowerCase().includes(q) &&
      !doc.title.toLowerCase().includes(q) &&
      !doc.group.toLowerCase().includes(q)
    ) {
      continue;
    }
    if (!byGroup.has(doc.group)) {
      byGroup.set(doc.group, []);
      groups.push(doc.group);
    }
    byGroup.get(doc.group).push(doc);
  }

  el.libraryList.innerHTML = '';
  for (const groupName of groups) {
    const gTitle = document.createElement('div');
    gTitle.className = 'library-group-title';
    gTitle.textContent = groupName;
    el.libraryList.appendChild(gTitle);

    for (const doc of byGroup.get(groupName)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `library-item ${doc.id === state.currentDocId ? 'is-active' : ''}`;
      btn.innerHTML = `<span class="library-badge">${doc.badge}</span><span>${doc.shortTitle}</span>`;
      btn.addEventListener('click', () => {
        openDocument(doc.id);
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
    el.tocList.innerHTML = '<div style="padding:12px;color:var(--text-muted);font-size:13px;">ไม่มีหัวข้อย่อยในหน้านี้</div>';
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
        updateHash(state.currentDocId, item.id);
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

function updateChapterPager(docId) {
  const idx = state.catalog.findIndex((d) => d.id === docId);
  const prevDoc = idx > 0 ? state.catalog[idx - 1] : null;
  const nextDoc = idx >= 0 && idx < state.catalog.length - 1 ? state.catalog[idx + 1] : null;

  if (prevDoc) {
    el.btnPrevDoc.hidden = false;
    el.btnPrevDoc.innerHTML = `<span class="pager-dir">◀ บทก่อนหน้า</span><span class="pager-label">${prevDoc.shortTitle}</span>`;
    el.btnPrevDoc.onclick = () => openDocument(prevDoc.id);
  } else {
    el.btnPrevDoc.hidden = true;
  }

  if (nextDoc) {
    el.btnNextDoc.hidden = false;
    el.btnNextDoc.innerHTML = `<span class="pager-dir">บทถัดไป ▶</span><span class="pager-label">${nextDoc.shortTitle}</span>`;
    el.btnNextDoc.onclick = () => openDocument(nextDoc.id);
  } else {
    el.btnNextDoc.hidden = true;
  }
}

async function openDocument(docId, headingId = '') {
  state.currentDocId = docId;
  updateHash(docId, headingId);
  buildLibrarySidebar(el.libraryFilter.value);

  if (docId === 'graph-viewer') {
    el.readerContainer.hidden = true;
    el.graphViewContainer.hidden = false;
    el.activeDocTitle.textContent = 'Graphify Knowledge Graph';
    el.tocDocBadge.textContent = 'VIZ';
    el.tocDocName.textContent = 'Interactive Graph';
    el.tocList.innerHTML =
      '<div style="padding:12px;font-size:13px;color:var(--text-muted);line-height:1.6;">โหมดแผนภาพกราฟโต้ตอบแบบเต็มหน้าจอ — ค้นหาและคลิกสำรวจความสัมพันธ์ของโหนดทั้ง 1,180 โหนดได้โดยตรงในหน้าต่างด้านขวา</div>';
    if (!el.graphIframe.getAttribute('src')) {
      el.graphIframe.setAttribute('src', './content/graphify/graph.html');
    }
    return;
  }

  el.graphViewContainer.hidden = true;
  el.readerContainer.hidden = false;

  const doc = state.catalog.find((d) => d.id === docId) || state.catalog[0];
  if (!doc) return;

  el.activeDocTitle.textContent = doc.shortTitle;
  el.tocDocBadge.textContent = doc.badge;
  el.tocDocName.textContent = doc.shortTitle;
  el.docLoading.hidden = false;

  try {
    const resp = await fetch(doc.path);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const mdText = await resp.text();
    const { html } = renderMarkdownDocument(mdText);
    el.markdownContent.innerHTML = html;

    const tocItems = await hydrateRenderedArticle(el.markdownContent, state.theme, {
      onOpenDoc: (targetId) => openDocument(targetId),
      onPlayYouTube: (payload) => openYouTubeModal(payload),
      onZoomImage: ({ src, caption }) => openLightboxImg(src, caption),
      onZoomSvg: ({ svgHtml, caption }) => openLightboxSvg(svgHtml, caption),
    });

    buildTocSidebar(tocItems);
    updateChapterPager(doc.id);

    if (headingId) {
      const target = document.getElementById(headingId);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      } else {
        el.readerMain.scrollTop = 0;
      }
    } else {
      el.readerMain.scrollTop = 0;
    }
    updateProgressBar();
  } catch (err) {
    el.markdownContent.innerHTML = `<div class="callout callout-caution"><div class="callout-title">ไม่สามารถโหลดเอกสารได้</div><p>${err.message}</p></div>`;
  } finally {
    el.docLoading.hidden = true;
  }
}

function updateProgressBar() {
  const max = el.readerMain.scrollHeight - el.readerMain.clientHeight;
  if (max <= 0) {
    el.progressFill.style.width = '0%';
    return;
  }
  const pct = Math.min(100, Math.max(0, (el.readerMain.scrollTop / max) * 100));
  el.progressFill.style.width = `${pct.toFixed(1)}%`;
}

// YouTube Floating Modal Player
function openYouTubeModal({ videoId, startSec, title, originalHref }) {
  state.ytVideoId = videoId;
  state.ytStartSec = Number(startSec) || 0;
  state.ytOriginalHref = originalHref || `https://youtu.be/${videoId}?t=${state.ytStartSec}`;
  el.ytModalTitle.textContent = title || `@DTMU58 Lecture (${videoId})`;
  loadYouTubeIframe();
  el.ytModal.hidden = false;
}

function loadYouTubeIframe() {
  if (!state.ytVideoId) return;
  const s = Math.max(0, state.ytStartSec);
  el.ytModalTime.textContent = formatSeconds(s);
  el.ytExternalLink.href = `https://youtu.be/${state.ytVideoId}?t=${s}`;
  el.ytIframe.src = `https://www.youtube-nocookie.com/embed/${state.ytVideoId}?start=${s}&autoplay=1&rel=0`;
}

function closeYouTubeModal() {
  el.ytModal.hidden = true;
  el.ytIframe.src = '';
}

// Lightbox
function openLightboxImg(src, caption) {
  el.lightboxCaption.textContent = caption || 'Microanatomy Slide';
  el.lightboxStage.innerHTML = `<img src="${src}" alt="${caption || ''}" />`;
  el.lightbox.hidden = false;
}

function openLightboxSvg(svgHtml, caption) {
  el.lightboxCaption.textContent = caption || 'Diagram';
  el.lightboxStage.innerHTML = svgHtml;
  el.lightbox.hidden = false;
}

function closeLightbox() {
  el.lightbox.hidden = true;
  el.lightboxStage.innerHTML = '';
}

// Global Search (Headings across 22 docs + 1,180 Graphify Nodes)
async function ensureGraphNodesLoaded() {
  if (!state.graphIndexPromise) {
    state.graphIndexPromise = fetch('./content/graphify/graph.json')
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
  }
  return state.graphIndexPromise;
}

function sourceFileToDocId(sf) {
  if (!sf) return 'master-guide';
  if (sf === 'README_MASTER_INDEX.md') return 'master-index';
  if (sf.startsWith('summaries_dtan212_tissues/')) {
    return `dtan212-${sf.replace('summaries_dtan212_tissues/', '').replace(/\.md$/, '')}`;
  }
  if (sf.startsWith('summaries_dtan203_organs/')) {
    return `dtan203-${sf.replace('summaries_dtan203_organs/', '').replace(/\.md$/, '')}`;
  }
  if (sf.startsWith('youtube_transcripts_dtan212/')) {
    return `yt-${sf.replace('youtube_transcripts_dtan212/', '').replace(/\.md$/, '')}`;
  }
  return 'master-guide';
}

async function runGlobalSearch(query) {
  const q = query.trim().toLowerCase();
  el.globalSearchResults.innerHTML = '';
  const hits = [];

  // 1) Search doc titles & headings
  for (const doc of state.catalog) {
    if (!q || doc.title.toLowerCase().includes(q) || doc.shortTitle.toLowerCase().includes(q)) {
      hits.push({
        title: doc.title,
        meta: doc.group,
        kind: doc.badge,
        docId: doc.id,
        headingText: '',
      });
    }
    if (q) {
      for (const h of doc.headings || []) {
        if (h.text.toLowerCase().includes(q)) {
          hits.push({
            title: h.text,
            meta: doc.shortTitle,
            kind: `H${h.level}`,
            docId: doc.id,
            headingText: h.text,
          });
        }
      }
    }
  }

  // 2) Search Graphify knowledge graph nodes when query >= 2 chars
  if (q.length >= 2) {
    const graphData = await ensureGraphNodesLoaded();
    if (graphData && Array.isArray(graphData.nodes)) {
      let count = 0;
      for (const node of graphData.nodes) {
        if (count >= 12) break;
        const lbl = String(node.label || '');
        if (lbl.toLowerCase().includes(q)) {
          hits.push({
            title: lbl,
            meta: `${node.community_name || 'Graphify'} · ${node.source_file || ''}`,
            kind: 'GRAPH',
            docId: sourceFileToDocId(node.source_file),
            headingText: node.node_kind === 'heading' ? lbl : '',
          });
          count++;
        }
      }
    }
  }

  if (!hits.length) {
    el.globalSearchResults.innerHTML =
      '<div style="padding:18px;text-align:center;color:var(--text-muted);">ไม่พบหัวข้อที่ตรงกับคำค้นหา</div>';
    return;
  }

  for (const item of hits.slice(0, 28)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'search-hit';
    btn.innerHTML = `
      <div>
        <div class="search-hit-title">${item.title}</div>
        <div class="search-hit-meta">${item.meta}</div>
      </div>
      <span class="search-hit-kind">${item.kind}</span>`;
    btn.addEventListener('click', async () => {
      closeSearchModal();
      await openDocument(item.docId);
      if (item.headingText) {
        const headingEl = Array.from(el.markdownContent.querySelectorAll('h1, h2, h3')).find(
          (h) => h.textContent.replace(/`/g, '').trim() === item.headingText
        );
        if (headingEl) {
          headingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
    el.globalSearchResults.appendChild(btn);
  }
}

function openSearchModal() {
  el.searchModal.hidden = false;
  el.globalSearchInput.focus();
  runGlobalSearch(el.globalSearchInput.value);
}

function closeSearchModal() {
  el.searchModal.hidden = true;
}

function openPwaHelpModal() {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  el.displayModeText.textContent = isStandalone ? 'Standalone App (Installed)' : 'Browser Tab';
  el.pwaModal.hidden = false;
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    el.swStatusText.textContent = 'ไม่รองรับบนเบราว์เซอร์นี้';
    return;
  }
  navigator.serviceWorker
    .register('./sw.js')
    .then(() => {
      el.swStatusText.textContent = 'พร้อมใช้งาน & รองรับออฟไลน์ (Active)';
    })
    .catch((err) => {
      el.swStatusText.textContent = `ลงทะเบียนไม่สำเร็จ (${err.message})`;
    });
}

async function init() {
  // Restore theme & font size
  const savedTheme =
    localStorage.getItem(STORAGE_THEME) ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme, false);

  const savedFont = Number(localStorage.getItem(STORAGE_FONT));
  if (savedFont) applyFontSize(savedFont);
  else applyFontSize(17.5);

  setSidebarOpen(window.innerWidth > 1024);

  // Wire controls
  el.btnToggleSidebar.addEventListener('click', () => setSidebarOpen(!state.sidebarOpen));
  el.sidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));
  el.btnHomeDoc.addEventListener('click', () => openDocument('master-guide'));
  el.btnFontDec.addEventListener('click', () => applyFontSize(state.fontSize - 1));
  el.btnFontInc.addEventListener('click', () => applyFontSize(state.fontSize + 1));
  el.btnThemeToggle.addEventListener('click', () =>
    applyTheme(state.theme === 'dark' ? 'light' : 'dark')
  );

  el.tabToc.addEventListener('click', () => switchSidebarTab('toc'));
  el.tabLibrary.addEventListener('click', () => switchSidebarTab('library'));
  el.libraryFilter.addEventListener('input', (e) => buildLibrarySidebar(e.target.value));
  el.readerMain.addEventListener('scroll', updateProgressBar, { passive: true });
  el.btnBackFromGraph.addEventListener('click', () => openDocument('master-guide'));

  // YouTube modal controls
  el.btnYtClose.addEventListener('click', closeYouTubeModal);
  el.btnYtRewind.addEventListener('click', () => {
    state.ytStartSec = Math.max(0, state.ytStartSec - 10);
    loadYouTubeIframe();
  });
  el.btnYtForward.addEventListener('click', () => {
    state.ytStartSec += 10;
    loadYouTubeIframe();
  });

  // Lightbox controls
  el.btnLightboxClose.addEventListener('click', closeLightbox);
  el.lightbox.addEventListener('click', (e) => {
    if (e.target === el.lightbox || e.target === el.lightboxStage) closeLightbox();
  });

  // Search modal
  el.btnOpenSearch.addEventListener('click', openSearchModal);
  el.btnSearchClose.addEventListener('click', closeSearchModal);
  el.searchModal.addEventListener('click', (e) => {
    if (e.target === el.searchModal) closeSearchModal();
  });
  el.globalSearchInput.addEventListener('input', (e) => runGlobalSearch(e.target.value));

  // PWA modal
  el.btnPwaHelp.addEventListener('click', openPwaHelpModal);
  el.btnPwaClose.addEventListener('click', () => {
    el.pwaModal.hidden = true;
  });
  el.pwaModal.addEventListener('click', (e) => {
    if (e.target === el.pwaModal) el.pwaModal.hidden = true;
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if ((e.metaKey || e.ctrlKey) && e.key === '\\') {
      e.preventDefault();
      setSidebarOpen(!state.sidebarOpen);
    } else if (e.key === 'Escape') {
      closeSearchModal();
      closeLightbox();
      el.pwaModal.hidden = true;
    }
  });

  window.addEventListener('hashchange', () => {
    const { docId, headingId } = parseHashRoute();
    if (docId !== state.currentDocId) {
      openDocument(docId, headingId);
    }
  });

  // Load document catalog & initial route
  const catResp = await fetch('./content/catalog.json');
  const catData = await catResp.json();
  state.catalog = catData.docs || [];
  buildLibrarySidebar();

  const { docId, headingId } = parseHashRoute();
  await openDocument(docId, headingId);
  registerServiceWorker();
}

init();
