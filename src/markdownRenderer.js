import { marked } from 'marked';
import { escapeHtml, slugifyHeading, createLruMap, formatSeconds } from './utils.js';

export { formatSeconds };

let katexModulePromise = null;
let mermaidModulePromise = null;
let activeMermaidTheme = null;
let mermaidSeq = 0;

const mermaidSvgCache = createLruMap(80);

function hasMathSyntax(str) {
  return /\$\$[\s\S]+?\$\$|\$(?!\s)[^$\n]+?(?<!\s)\$/.test(str);
}

async function loadKatex() {
  katexModulePromise ??= Promise.all([
    import('katex'),
    import('katex/dist/katex.min.css'),
  ]).then(([mod]) => mod.default || mod);
  return katexModulePromise;
}

async function loadMermaid() {
  mermaidModulePromise ??= import('mermaid').then((mod) => mod.default || mod);
  return mermaidModulePromise;
}

export function rewriteMarkdownPaths(raw, context = {}) {
  const slug = context.subjectSlug || '';
  const subjectDocs = Array.isArray(context.subjectDocs) ? context.subjectDocs : [];
  let text = raw;

  // Subject relative image references -> ./subjects/<slug>/images/<file>
  text = text.replace(
    /(!\[[^\]]*\]\()(?:\.\.\/|\.\/)?(?:assets\/)?images\/([^)\s]+)\)/g,
    `$1./subjects/${slug}/images/$2)`
  );

  // Relative .md links inside a subject -> #subject=<slug>&doc=<id>[&h=<anchor>]
  if (subjectDocs.length) {
    text = text.replace(/(\[[^\]]+\]\()([^)\s#]+?\.md)(#[^)\s]*)?\)/g, (full, prefix, mdTarget, hashPart = '') => {
      if (/^(?:https?:|file:|#)/i.test(mdTarget)) return full;
      const cleaned = mdTarget.replace(/^(?:\.\.\/|\.\/)+/, '');
      const base = cleaned.split('/').pop();
      const hit =
        subjectDocs.find((d) => d.relPath === cleaned) ||
        subjectDocs.find((d) => d.relPath.endsWith(`/${cleaned}`)) ||
        subjectDocs.find((d) => d.relPath.split('/').pop() === base);
      if (hit) {
        const hAnchor = hashPart ? `&h=${encodeURIComponent(hashPart.slice(1))}` : '';
        return `${prefix}#subject=${slug}&doc=${hit.id}${hAnchor})`;
      }
      return full;
    });
  }

  return text;
}

async function renderInlineAndBlockMath(source, katexHtmlStore) {
  let out = source.replace(/\\\$/g, 'ESCAPEDDOLLARTOKEN');
  if (!hasMathSyntax(out)) {
    return out;
  }

  const katex = await loadKatex();

  out = out.replace(/\$\$\s*\n?([\s\S]+?)\n?\s*\$\$/g, (_, expr) => {
    const idx = katexHtmlStore.length;
    try {
      katexHtmlStore.push(
        katex.renderToString(expr.trim(), {
          displayMode: true,
          throwOnError: false,
          strict: false,
        })
      );
    } catch {
      katexHtmlStore.push(`<pre>${escapeHtml(expr)}</pre>`);
    }
    return `\n\nKATEXBLOCK${idx}TOKEN\n\n`;
  });

  out = out.replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (full, expr) => {
    if (/^\d[\d,.\s]*$/.test(expr.trim())) {
      return full;
    }
    const idx = katexHtmlStore.length;
    try {
      katexHtmlStore.push(
        katex.renderToString(expr, {
          displayMode: false,
          throwOnError: false,
          strict: false,
        })
      );
    } catch {
      katexHtmlStore.push(`<code>${escapeHtml(expr)}</code>`);
    }
    return `KATEXINLINE${idx}TOKEN`;
  });

  return out;
}

async function parseInlineMarkdownWithMath(mdSnippet) {
  const katexStore = [];
  const inlineCodeStore = [];

  let work = mdSnippet.replace(/(`+)([^`\n]+?)\1/g, (m) => {
    const id = inlineCodeStore.length;
    inlineCodeStore.push(m);
    return `INLINECODECAP${id}TOKEN`;
  });

  work = await renderInlineAndBlockMath(work, katexStore);
  work = work.replace(/INLINECODECAP(\d+)TOKEN/g, (_, i) => inlineCodeStore[Number(i)]);
  work = work.replace(/ESCAPEDDOLLARTOKEN/g, '$');

  let html = marked.parse(work, { gfm: true, breaks: false });
  html = html.replace(/(?:<p>)?KATEXBLOCK(\d+)TOKEN(?:<\/p>)?/g, (_, i) => katexStore[Number(i)]);
  html = html.replace(/KATEXINLINE(\d+)TOKEN/g, (_, i) => katexStore[Number(i)]);
  return html;
}

async function buildCarouselHtml(rawBlock, carouselIdx) {
  const slideParts = rawBlock
    .split(/<!--\s*slide\s*-->/i)
    .map((s) => s.trim())
    .filter(Boolean);

  const slides = await Promise.all(
    slideParts.map(async (part) => {
      let imgSrc = '';
      let imgAlt = '';
      const remainder = part.replace(/!\[([^\]]*)\]\(([^)]+)\)/, (_, alt, src) => {
        imgAlt = alt.trim();
        imgSrc = src.trim();
        return '';
      });
      const captionHtml = await parseInlineMarkdownWithMath(remainder.trim());
      return { imgSrc, imgAlt, captionHtml };
    })
  );

  if (!slides.length) return '';

  const first = slides[0];
  const thumbsHtml = slides
    .map(
      (s, i) => `
      <button type="button" class="carousel-thumb ${i === 0 ? 'is-active' : ''}" data-slide-idx="${i}" aria-label="ดูสไลด์ที่ ${i + 1}">
        <img src="${escapeHtml(s.imgSrc)}" alt="${escapeHtml(s.imgAlt || `Slide ${i + 1}`)}" loading="lazy" decoding="async" />
      </button>`
    )
    .join('');

  const encodedSlides = encodeURIComponent(JSON.stringify(slides));

  return `
  <section class="carousel-widget" data-carousel-index="${carouselIdx}" data-current="0" data-slides="${encodedSlides}" aria-label="Slide Preview Carousel">
    <div class="carousel-topbar">
      <span class="carousel-counter">สไลด์ 1 / ${slides.length}</span>
      <div class="carousel-nav-group">
        <button type="button" class="carousel-btn carousel-prev" aria-label="สไลด์ก่อนหน้า">◀ ก่อนหน้า</button>
        <button type="button" class="carousel-btn carousel-zoom" aria-label="ขยายภาพสไลด์">ขยายเต็มจอ</button>
        <button type="button" class="carousel-btn carousel-next" aria-label="สไลด์ถัดไป">ถัดไป ▶</button>
      </div>
    </div>
    <div class="carousel-stage">
      <img class="carousel-main-img" src="${escapeHtml(first.imgSrc)}" alt="${escapeHtml(first.imgAlt)}" loading="eager" decoding="async" />
    </div>
    <div class="carousel-caption">${first.captionHtml}</div>
    <div class="carousel-thumbs">${thumbsHtml}</div>
  </section>`;
}

export async function renderMarkdownDocument(rawMarkdown, context = {}) {
  let text = rewriteMarkdownPaths(rawMarkdown, context);

  const carouselBodies = [];
  const mermaidBlocks = [];
  const flashcardBlocks = [];
  const codeBlocks = [];
  const inlineCodeSpans = [];
  const katexStore = [];

  text = text.replace(/````carousel\s*\n([\s\S]*?)````/g, (_, body) => {
    const id = carouselBodies.length;
    carouselBodies.push(body);
    return `\n\nCAROUSELSLOT${id}TOKEN\n\n`;
  });

  text = text.replace(/```mermaid\s*\n([\s\S]*?)```/g, (_, body) => {
    const id = mermaidBlocks.length;
    mermaidBlocks.push(body.trim());
    return `\n\nMERMAIDSLOT${id}TOKEN\n\n`;
  });

  text = text.replace(/```flashcards\s*\n([\s\S]*?)```/g, (_, body) => {
    const id = flashcardBlocks.length;
    const cfg = {};
    for (const line of body.split(/\r?\n/)) {
      const m = line.match(/^\s*([a-zA-Z0-9_-]+)\s*:\s*(.+?)\s*$/);
      if (m) cfg[m[1]] = m[2];
    }
    flashcardBlocks.push(cfg);
    return `\n\nFLASHCARDSLOT${id}TOKEN\n\n`;
  });

  text = text.replace(/(?:````|```)[\s\S]*?(?:````|```)/g, (block) => {
    const id = codeBlocks.length;
    codeBlocks.push(block);
    return `\n\nCODEBLOCK${id}TOKEN\n\n`;
  });

  text = text.replace(/(`+)([^`\n]+?)\1/g, (span) => {
    const id = inlineCodeSpans.length;
    inlineCodeSpans.push(span);
    return `INLINECODE${id}TOKEN`;
  });

  text = await renderInlineAndBlockMath(text, katexStore);
  const carousels = await Promise.all(
    carouselBodies.map((body, idx) => buildCarouselHtml(body, idx))
  );

  text = text.replace(/INLINECODE(\d+)TOKEN/g, (_, i) => inlineCodeSpans[Number(i)]);
  text = text.replace(/CODEBLOCK(\d+)TOKEN/g, (_, i) => codeBlocks[Number(i)]);
  text = text.replace(/ESCAPEDDOLLARTOKEN/g, '$');

  let html = marked.parse(text, { gfm: true, breaks: false });

  html = html.replace(/(?:<p>)?CAROUSELSLOT(\d+)TOKEN(?:<\/p>)?/g, (_, i) => carousels[Number(i)] || '');
  html = html.replace(/(?:<p>)?MERMAIDSLOT(\d+)TOKEN(?:<\/p>)?/g, (_, i) => {
    const idx = Number(i);
    const rawDef = mermaidBlocks[idx] || '';
    return `
      <div class="mermaid-card" data-mermaid-idx="${idx}" data-mermaid-def="${escapeHtml(rawDef)}">
        <div class="mermaid-card-head">
          <span>แผนภาพสรุปกลไก (Mermaid Diagram)</span>
          <button type="button" class="mermaid-zoom-btn">ขยายเต็มจอ</button>
        </div>
        <div class="mermaid-svg-wrap"><div class="mermaid-loading">กำลังวาดแผนภาพ...</div></div>
      </div>`;
  });
  html = html.replace(/(?:<p>)?FLASHCARDSLOT(\d+)TOKEN(?:<\/p>)?/g, (_, i) => {
    const cfg = flashcardBlocks[Number(i)] || {};
    return `<section class="flashcard-deck-slot" data-fc-config="${escapeHtml(JSON.stringify(cfg))}" aria-label="Interactive Flashcard Quiz"><div class="fc-loading">กำลังโหลดแฟลชการ์ดเก็งข้อสอบ...</div></section>`;
  });
  html = html.replace(/(?:<p>)?KATEXBLOCK(\d+)TOKEN(?:<\/p>)?/g, (_, i) => katexStore[Number(i)] || '');
  html = html.replace(/KATEXINLINE(\d+)TOKEN/g, (_, i) => katexStore[Number(i)] || '');

  return { html };
}

function initMermaidTheme(mermaid, theme) {
  if (activeMermaidTheme === theme) return;
  activeMermaidTheme = theme;

  if (theme === 'dark') {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
      fontFamily: 'IBM Plex Sans Thai, system-ui, sans-serif',
      flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
      themeVariables: {
        background: '#1e242a',
        primaryColor: '#1b3b42',
        primaryTextColor: '#e6edf3',
        primaryBorderColor: '#47b8b0',
        lineColor: '#7fb3b8',
        secondaryColor: '#232a31',
        tertiaryColor: '#1a2026',
      },
    });
  } else {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      securityLevel: 'loose',
      fontFamily: 'IBM Plex Sans Thai, system-ui, sans-serif',
      flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
      themeVariables: {
        background: '#ffffff',
        primaryColor: '#e4f1f4',
        primaryTextColor: '#192830',
        primaryBorderColor: '#0f5c6e',
        lineColor: '#365864',
        secondaryColor: '#f3efe6',
        tertiaryColor: '#faf8f4',
      },
    });
  }
}

export async function renderMermaidCards(container, theme) {
  const cards = Array.from(container.querySelectorAll('.mermaid-card'));
  if (!cards.length) return;

  const pending = [];
  for (const card of cards) {
    const def = card.dataset.mermaidDef || '';
    const target = card.querySelector('.mermaid-svg-wrap');
    if (!def || !target) continue;

    const cacheKey = `${theme}::${def}`;
    const cachedSvg = mermaidSvgCache.get(cacheKey);
    if (cachedSvg) {
      target.innerHTML = cachedSvg;
    } else {
      pending.push({ def, target, cacheKey });
    }
  }

  if (!pending.length) return;

  const mermaid = await loadMermaid();
  initMermaidTheme(mermaid, theme);

  for (const item of pending) {
    try {
      const renderId = `mermaid-svg-${++mermaidSeq}`;
      const { svg } = await mermaid.render(renderId, item.def);
      mermaidSvgCache.set(item.cacheKey, svg);
      item.target.innerHTML = svg;
    } catch (err) {
      item.target.innerHTML = `<pre>${escapeHtml(item.def)}</pre><p class="mermaid-error-note">Mermaid parse note: ${escapeHtml(err?.message || String(err))}</p>`;
    }
  }
}

const ALERT_LABELS = {
  NOTE: 'หมายเหตุ (Note)',
  TIP: 'เทคนิคจำเร็ว (Tip)',
  IMPORTANT: 'จุดเน้นสำคัญ (Important)',
  WARNING: 'จุดหลอกข้อสอบ (Warning)',
  CAUTION: 'ระวังสับสน (Caution)',
};

export async function hydrateRenderedArticle(container, theme, callbacks = {}) {
  const ytTitleMap = callbacks.youtubeTitles || {};
  const fallbackCaption = callbacks.subjectTitle || 'Study Slide';

  // 1. Transform GitHub Alert blockquotes
  const quotes = Array.from(container.querySelectorAll('blockquote'));
  for (const bq of quotes) {
    const firstP = bq.querySelector('p');
    if (!firstP) continue;
    const htmlStr = firstP.innerHTML.trim();
    const match = htmlStr.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:<br\s*\/?>|\s+)([\s\S]*)$/i);
    if (!match) continue;

    const kind = match[1].toUpperCase();
    const restHtml = match[2].trim();
    const aside = document.createElement('aside');
    aside.className = `callout callout-${kind.toLowerCase()}`;

    const titleDiv = document.createElement('div');
    titleDiv.className = 'callout-title';
    titleDiv.textContent = ALERT_LABELS[kind] || kind;
    aside.appendChild(titleDiv);

    if (restHtml) {
      firstP.innerHTML = restHtml;
    } else {
      firstP.remove();
    }
    while (bq.firstChild) {
      aside.appendChild(bq.firstChild);
    }
    bq.replaceWith(aside);
  }

  // 2. Wrap tables in horizontal scroll container
  const tables = Array.from(container.querySelectorAll('table'));
  for (const tbl of tables) {
    if (tbl.parentElement?.classList.contains('table-scroll')) continue;
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    tbl.parentNode.insertBefore(wrap, tbl);
    wrap.appendChild(tbl);
  }

  // 3. Upgrade internal links, raw source links & YouTube timestamp pills
  const links = Array.from(container.querySelectorAll('a[href]'));
  for (const a of links) {
    const href = a.getAttribute('href') || '';

    if (href.startsWith('#subject=') || href.startsWith('#doc=')) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const params = new URLSearchParams(href.replace(/^#/, ''));
        callbacks.onNavigateRoute?.({
          subjectSlug: params.get('subject') || '',
          docId: params.get('doc') || '',
          headingId: params.get('h') || '',
          view: params.get('view') || '',
        });
      });
      continue;
    }

    if (href.startsWith('#raw-source:') || href.startsWith('file://')) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const base = href.startsWith('#raw-source:')
          ? href.slice('#raw-source:'.length)
          : href.split('/').pop();
        callbacks.onNotify?.(`ไฟล์ต้นฉบับ "${base}" ถูกสกัดเนื้อหาไว้ในบทสรุปทั้งหมดแล้ว`);
      });
      continue;
    }

    const ytMatch = href.match(/^https?:\/\/(?:www\.)?youtu\.be\/([A-Za-z0-9_-]{11})(?:\?t=(\d+))?/i);
    if (ytMatch) {
      const videoId = ytMatch[1];
      const startSec = ytMatch[2] ? Number(ytMatch[2]) : 0;
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'yt-timestamp-pill';
      pill.dataset.videoId = videoId;
      pill.dataset.startSec = String(startSec);
      pill.title = `เปิดคลิป ${ytTitleMap[videoId] || videoId} ที่เวลา ${formatSeconds(startSec)}`;

      const labelText = a.textContent.trim();
      pill.innerHTML = `<span class="yt-pill-icon">▶</span><span>${escapeHtml(labelText)}</span>`;
      pill.addEventListener('click', () => {
        callbacks.onPlayYouTube?.({
          videoId,
          startSec,
          title: ytTitleMap[videoId] || `Lecture Clip (${videoId})`,
        });
      });
      a.replaceWith(pill);
      continue;
    }

    if (/^https?:\/\//i.test(href)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
  }

  // 4. Hydrate Carousels
  const widgets = Array.from(container.querySelectorAll('.carousel-widget'));
  for (const widget of widgets) {
    let slides = [];
    try {
      slides = JSON.parse(decodeURIComponent(widget.dataset.slides || '[]'));
    } catch {
      slides = [];
    }
    if (!slides.length) continue;

    const mainImg = widget.querySelector('.carousel-main-img');
    const captionEl = widget.querySelector('.carousel-caption');
    const counterEl = widget.querySelector('.carousel-counter');
    const prevBtn = widget.querySelector('.carousel-prev');
    const nextBtn = widget.querySelector('.carousel-next');
    const zoomBtn = widget.querySelector('.carousel-zoom');
    const stageEl = widget.querySelector('.carousel-stage');
    const thumbs = Array.from(widget.querySelectorAll('.carousel-thumb'));

    const showSlide = (idx) => {
      const targetIdx = (idx + slides.length) % slides.length;
      widget.dataset.current = String(targetIdx);
      const slide = slides[targetIdx];
      mainImg.src = slide.imgSrc;
      mainImg.alt = slide.imgAlt || `Slide ${targetIdx + 1}`;
      captionEl.innerHTML = slide.captionHtml;
      counterEl.textContent = `สไลด์ ${targetIdx + 1} / ${slides.length}`;
      thumbs.forEach((t, ti) => t.classList.toggle('is-active', ti === targetIdx));
    };

    prevBtn?.addEventListener('click', () => showSlide(Number(widget.dataset.current || 0) - 1));
    nextBtn?.addEventListener('click', () => showSlide(Number(widget.dataset.current || 0) + 1));
    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => showSlide(Number(thumb.dataset.slideIdx || 0)));
    });

    const openCurrentZoom = () => {
      const cur = slides[Number(widget.dataset.current || 0)];
      if (cur) {
        callbacks.onZoomImage?.({
          src: cur.imgSrc,
          caption: cur.imgAlt || `Slide ${Number(widget.dataset.current || 0) + 1}`,
        });
      }
    };
    zoomBtn?.addEventListener('click', openCurrentZoom);
    mainImg?.addEventListener('click', openCurrentZoom);

    let touchStartX = 0;
    stageEl?.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
      },
      { passive: true }
    );
    stageEl?.addEventListener(
      'touchend',
      (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(dx) >= 42) {
          showSlide(Number(widget.dataset.current || 0) + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );
  }

  // 5. Make article images lazy + async + zoomable, wrapped in Figure Cards and side-by-side visual pairs
  const PAIR_LEAD_RE = /^(?:คำอธิบาย|ชี้จุด|อ่านภาพ|ดูภาพ|จุดสังเกตในภาพ|ไล่ดูในภาพ|วิเคราะห์ภาพ|step-by-step)/i;
  const imgs = Array.from(container.querySelectorAll('img')).filter(
    (img) => !img.closest('.carousel-widget') && !img.closest('.flashcard-deck-slot')
  );
  for (const img of imgs) {
    img.loading = 'lazy';
    img.decoding = 'async';
    const captionText = img.alt || fallbackCaption;
    const openZoom = () => {
      callbacks.onZoomImage?.({ src: img.src, caption: captionText });
    };
    img.addEventListener('click', openZoom);

    const parent = img.parentElement;
    if (parent && parent.tagName === 'P') {
      const onlyThisImg = Array.from(parent.childNodes).every(
        (node) => node === img || (node.nodeType === 3 && !node.textContent.trim())
      );
      if (onlyThisImg) {
        const fig = document.createElement('figure');
        fig.className = 'study-figure';

        const mediaWrap = document.createElement('div');
        mediaWrap.className = 'study-figure-media';
        mediaWrap.appendChild(img);

        const figCap = document.createElement('figcaption');
        figCap.className = 'study-figcaption';
        const capSpan = document.createElement('span');
        capSpan.className = 'study-figcaption-text';
        capSpan.textContent = captionText;
        const zoomBtn = document.createElement('button');
        zoomBtn.type = 'button';
        zoomBtn.className = 'study-fig-zoom';
        zoomBtn.setAttribute('aria-label', 'ขยายภาพเต็มจอ');
        zoomBtn.textContent = 'ขยายภาพ';
        zoomBtn.addEventListener('click', openZoom);
        figCap.appendChild(capSpan);
        figCap.appendChild(zoomBtn);

        fig.appendChild(mediaWrap);
        fig.appendChild(figCap);
        parent.replaceWith(fig);

        // Smart Side-by-Side Pairing with immediate walkthrough caption + optional list
        const nextEl = fig.nextElementSibling;
        if (nextEl && nextEl.tagName === 'P' && PAIR_LEAD_RE.test(nextEl.textContent.trim())) {
          const pairSection = document.createElement('section');
          pairSection.className = 'visual-pair';
          const notesWrap = document.createElement('div');
          notesWrap.className = 'visual-pair-notes';

          fig.parentNode.insertBefore(pairSection, fig);
          pairSection.appendChild(fig);
          pairSection.appendChild(notesWrap);

          nextEl.classList.add('visual-pair-title');
          const afterLead = nextEl.nextElementSibling;
          notesWrap.appendChild(nextEl);

          if (afterLead && (afterLead.tagName === 'UL' || afterLead.tagName === 'OL')) {
            notesWrap.appendChild(afterLead);
          }
        }
      }
    }
  }

  // 6. Build TOC headings synchronously & notify immediately
  const headings = Array.from(container.querySelectorAll('h1, h2, h3'));
  const usedIds = new Set();
  const tocItems = [];
  headings.forEach((h, index) => {
    const raw = h.textContent.trim();
    if (h.tagName === 'H3' && /^(?:ขั้นที่|Step\s)/i.test(raw)) {
      h.classList.add('step-heading');
    }
    const slug = slugifyHeading(raw) || `section-${index + 1}`;
    let unique = slug;
    let suffix = 2;
    while (usedIds.has(unique)) {
      unique = `${slug}-${suffix++}`;
    }
    usedIds.add(unique);
    h.id = unique;
    tocItems.push({
      id: unique,
      level: Number(h.tagName.slice(1)),
      text: raw,
    });
  });

  callbacks.onTocReady?.(tocItems);

  // 7. Lazy-render Mermaid diagrams & wire zoom buttons
  await renderMermaidCards(container, theme);
  const mCards = Array.from(container.querySelectorAll('.mermaid-card'));
  for (const card of mCards) {
    const btn = card.querySelector('.mermaid-zoom-btn');
    const wrap = card.querySelector('.mermaid-svg-wrap');
    btn?.addEventListener('click', () => {
      const svgEl = wrap?.querySelector('svg');
      if (svgEl) {
        callbacks.onZoomSvg?.({ svgHtml: svgEl.outerHTML, caption: 'Mermaid Diagram' });
      }
    });
  }

  // 8. Lazy-load Interactive Flashcard Quiz decks
  if (
    container.querySelector('.flashcard-deck-slot') &&
    (callbacks.flashcardsPath || callbacks.localFlashcardsData)
  ) {
    const { mountFlashcardDecks } = await import('./flashcardWidget.js');
    await mountFlashcardDecks(container, {
      subjectSlug: callbacks.subjectSlug,
      flashcardsPath: callbacks.flashcardsPath,
      localFlashcardsData: callbacks.localFlashcardsData || null,
      onZoomImage: callbacks.onZoomImage,
      onNotify: callbacks.onNotify,
    });
  }

  return tocItems;
}
