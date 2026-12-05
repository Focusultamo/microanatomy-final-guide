import { marked } from 'marked';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import mermaid from 'mermaid';

export const DEFAULT_YOUTUBE_TITLES = {
  iOqNTppesuU: 'Bone Tissue (2) [06/10/69] — @DTMU58',
  ELpIWtdwOnY: 'Blood Corpuscles [15/10/69] — @DTMU58',
  'asQR-8WuNM4': 'Hemopoietic Tissue [29/10/69] — @DTMU58',
  LgqG1MQAXa8: 'Muscle Tissue [04/11/69] — @DTMU58',
  zZE2nelugP8: 'Nervous Tissue Part 1 [11/11/69] — @DTMU58',
  DIKNBTYDWRA: 'Nervous Tissue Part 2 [13/11/69] — @DTMU58',
};

export function formatSeconds(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function rewriteMarkdownPaths(raw, context = {}) {
  const slug = context.subjectSlug || 'microanatomy';
  const subjectDocs = Array.isArray(context.subjectDocs) ? context.subjectDocs : [];
  let text = raw;

  // Artifact images -> ./subjects/<slug>/images/artifact/<file>
  text = text.replace(
    /(?:file:\/\/)?\/home\/antigravity\/\.gemini\/jetski\/brain\/v1\/default\/jetski_remote_agents_3p_devbox\/fd9fa1e8-4226-4c2f-ac14-3138c3540813\/images\/([A-Za-z0-9_.-]+)/g,
    `./subjects/${slug}/images/artifact/$1`
  );

  // Workspace images -> ./subjects/<slug>/images/<dtan212|dtan203>/<file>
  text = text.replace(
    /(?:file:\/\/\/home\/antigravity\/microanatomy_final\/|\.\.\/|\.\/)?assets\/images\/(dtan212|dtan203)\/([A-Za-z0-9_.-]+)/g,
    `./subjects/${slug}/images/$1/$2`
  );

  // Generic subject relative images: images/... or ../images/... or ./images/... (for any future subject)
  text = text.replace(
    /(!\[[^\]]*\]\()(?:\.\.\/|\.\/)?images\/([^)\s]+)\)/g,
    `$1./subjects/${slug}/images/$2)`
  );

  // Generic assets/images/... for future subjects
  text = text.replace(
    /(!\[[^\]]*\]\()(?:\.\.\/|\.\/)?assets\/images\/([^)\s]+)\)/g,
    `$1./subjects/${slug}/images/$2)`
  );

  // Master Guide & Index links -> #subject=<slug>&doc=<id>
  text = text.replace(
    /file:\/\/\/home\/antigravity\/\.gemini\/jetski\/brain\/v1\/default\/jetski_remote_agents_3p_devbox\/fd9fa1e8-4226-4c2f-ac14-3138c3540813\/Microanatomy_Final_High_Yield_Master_Guide\.md(?:#[^)\s]*)?/g,
    `#subject=${slug}&doc=master-guide`
  );
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/README_MASTER_INDEX\.md(?:#[^)\s]*)?/g,
    `#subject=${slug}&doc=master-index`
  );

  // DTAN212, DTAN203, YouTube verbal links -> #subject=<slug>&doc=<id>
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/summaries_dtan212_tissues\/([A-Za-z0-9_.-]+)\.md(?:#[^)\s]*)?/g,
    `#subject=${slug}&doc=dtan212-$1`
  );
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/summaries_dtan203_organs\/([A-Za-z0-9_.-]+)\.md(?:#[^)\s]*)?/g,
    `#subject=${slug}&doc=dtan203-$1`
  );
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/youtube_transcripts_dtan212\/([A-Za-z0-9_.-]+)\.md(?:#[^)\s]*)?/g,
    `#subject=${slug}&doc=yt-$1`
  );

  // Graphify report / html / wiki / json links
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/graphify-out\/GRAPH_REPORT\.md/g,
    `#subject=${slug}&doc=graphify-report`
  );
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/graphify-out\/graph\.html/g,
    `#subject=${slug}&doc=graph-viewer`
  );
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/graphify-out\/wiki\/index\.md/g,
    `#subject=${slug}&doc=graphify-report`
  );
  text = text.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/graphify-out\/graph\.json/g,
    `./subjects/${slug}/graphify/graph.json`
  );

  // Relative microanatomy folder links
  text = text.replace(/\((?:\.\.\/|\.\/)?summaries_dtan212_tissues\/([A-Za-z0-9_.-]+)\.md\)/g, `(#subject=${slug}&doc=dtan212-$1)`);
  text = text.replace(/\((?:\.\.\/|\.\/)?summaries_dtan203_organs\/([A-Za-z0-9_.-]+)\.md\)/g, `(#subject=${slug}&doc=dtan203-$1)`);
  text = text.replace(/\((?:\.\.\/|\.\/)?youtube_transcripts_dtan212\/([A-Za-z0-9_.-]+)\.md\)/g, `(#subject=${slug}&doc=yt-$1)`);
  text = text.replace(/\((?:\.\.\/|\.\/)?README_MASTER_INDEX\.md\)/g, `(#subject=${slug}&doc=master-index)`);

  // Generic relative .md links inside any subject -> resolve against subjectDocs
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
        return `${prefix}#subject=${slug}&doc=${hit.id})`;
      }
      return full;
    });
  }

  return text;
}

function renderInlineAndBlockMath(source, katexHtmlStore) {
  let out = source;

  // Escape literal \$ before math detection
  out = out.replace(/\\\$/g, 'ESCAPEDDOLLARTOKEN');

  // Display math $$...$$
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
      katexHtmlStore.push(`<pre>${expr}</pre>`);
    }
    return `\n\nKATEXBLOCK${idx}TOKEN\n\n`;
  });

  // Inline math $...$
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
      katexHtmlStore.push(`<code>${expr}</code>`);
    }
    return `KATEXINLINE${idx}TOKEN`;
  });

  return out;
}

function parseInlineMarkdownWithMath(mdSnippet) {
  const katexStore = [];
  const inlineCodeStore = [];

  let work = mdSnippet.replace(/(`+)([^`\n]+?)\1/g, (m) => {
    const id = inlineCodeStore.length;
    inlineCodeStore.push(m);
    return `INLINECODECAP${id}TOKEN`;
  });

  work = renderInlineAndBlockMath(work, katexStore);
  work = work.replace(/INLINECODECAP(\d+)TOKEN/g, (_, i) => inlineCodeStore[Number(i)]);
  work = work.replace(/ESCAPEDDOLLARTOKEN/g, '$');

  let html = marked.parse(work, { gfm: true, breaks: false });
  html = html.replace(/(?:<p>)?KATEXBLOCK(\d+)TOKEN(?:<\/p>)?/g, (_, i) => katexStore[Number(i)]);
  html = html.replace(/KATEXINLINE(\d+)TOKEN/g, (_, i) => katexStore[Number(i)]);
  return html;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildCarouselHtml(rawBlock, carouselIdx) {
  const slideParts = rawBlock
    .split(/<!--\s*slide\s*-->/i)
    .map((s) => s.trim())
    .filter(Boolean);

  const slides = slideParts.map((part) => {
    let imgSrc = '';
    let imgAlt = '';
    const remainder = part.replace(/!\[([^\]]*)\]\(([^)]+)\)/, (_, alt, src) => {
      imgAlt = alt.trim();
      imgSrc = src.trim();
      return '';
    });
    const captionHtml = parseInlineMarkdownWithMath(remainder.trim());
    return { imgSrc, imgAlt, captionHtml };
  });

  if (!slides.length) return '';

  const first = slides[0];
  const thumbsHtml = slides
    .map(
      (s, i) => `
      <button type="button" class="carousel-thumb ${i === 0 ? 'is-active' : ''}" data-slide-idx="${i}" aria-label="ดูสไลด์ที่ ${i + 1}">
        <img src="${escapeHtml(s.imgSrc)}" alt="${escapeHtml(s.imgAlt || `Slide ${i + 1}`)}" loading="lazy" />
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
      <img class="carousel-main-img" src="${escapeHtml(first.imgSrc)}" alt="${escapeHtml(first.imgAlt)}" loading="eager" />
    </div>
    <div class="carousel-caption">${first.captionHtml}</div>
    <div class="carousel-thumbs">${thumbsHtml}</div>
  </section>`;
}

export function renderMarkdownDocument(rawMarkdown, context = {}) {
  let text = rewriteMarkdownPaths(rawMarkdown, context);

  const carousels = [];
  const mermaidBlocks = [];
  const codeBlocks = [];
  const inlineCodeSpans = [];
  const katexStore = [];

  text = text.replace(/````carousel\s*\n([\s\S]*?)````/g, (_, body) => {
    const id = carousels.length;
    carousels.push(buildCarouselHtml(body, id));
    return `\n\nCAROUSELSLOT${id}TOKEN\n\n`;
  });

  text = text.replace(/```mermaid\s*\n([\s\S]*?)```/g, (_, body) => {
    const id = mermaidBlocks.length;
    mermaidBlocks.push(body.trim());
    return `\n\nMERMAIDSLOT${id}TOKEN\n\n`;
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

  text = renderInlineAndBlockMath(text, katexStore);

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
  html = html.replace(/(?:<p>)?KATEXBLOCK(\d+)TOKEN(?:<\/p>)?/g, (_, i) => katexStore[Number(i)] || '');
  html = html.replace(/KATEXINLINE(\d+)TOKEN/g, (_, i) => katexStore[Number(i)] || '');

  return { html };
}

function initMermaidTheme(theme) {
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

let mermaidSeq = 0;

export async function renderMermaidCards(container, theme) {
  const cards = Array.from(container.querySelectorAll('.mermaid-card'));
  if (!cards.length) return;
  initMermaidTheme(theme);

  for (const card of cards) {
    const def = card.dataset.mermaidDef || '';
    const target = card.querySelector('.mermaid-svg-wrap');
    if (!def || !target) continue;
    try {
      const renderId = `mermaid-svg-${++mermaidSeq}`;
      const { svg } = await mermaid.render(renderId, def);
      target.innerHTML = svg;
    } catch (err) {
      target.innerHTML = `<pre>${escapeHtml(def)}</pre><p style="color:var(--caution-border);font-size:12px;">Mermaid parse note: ${escapeHtml(err?.message || String(err))}</p>`;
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

export async function hydrateRenderedArticle(container, theme, callbacks) {
  const ytTitleMap = { ...DEFAULT_YOUTUBE_TITLES, ...(callbacks.youtubeTitles || {}) };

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

  // 3. Upgrade internal subject/doc links & YouTube timestamp pills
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
        });
      });
      continue;
    }

    if (href.startsWith('file://')) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const base = href.split('/').pop();
        alert(`ไฟล์ต้นฉบับ "${base}" ถูกสกัดและกลั่นเนื้อหาไว้ในบทสรุปทั้งหมดแล้วครับ (ดูไฟล์ต้นฉบับได้ที่คลังบนเครื่องเซิร์ฟเวอร์)`);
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
      pill.dataset.originalHref = href;
      pill.title = `เปิดคลิป ${ytTitleMap[videoId] || videoId} ที่เวลา ${formatSeconds(startSec)}`;

      const labelText = a.textContent.trim();
      pill.innerHTML = `<span class="yt-pill-icon">▶</span><span>${escapeHtml(labelText)}</span>`;
      pill.addEventListener('click', () => {
        callbacks.onPlayYouTube?.({
          videoId,
          startSec,
          title: ytTitleMap[videoId] || `Lecture Clip (${videoId})`,
          originalHref: href,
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
        callbacks.onZoomImage?.({ src: cur.imgSrc, caption: cur.imgAlt || `Slide ${Number(widget.dataset.current || 0) + 1}` });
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

  // 5. Make regular micrograph images zoomable
  const imgs = Array.from(container.querySelectorAll('img')).filter(
    (img) => !img.closest('.carousel-widget')
  );
  for (const img of imgs) {
    img.loading = 'lazy';
    img.addEventListener('click', () => {
      callbacks.onZoomImage?.({ src: img.src, caption: img.alt || 'Microanatomy Slide' });
    });
  }

  // 6. Build TOC headings with unique IDs
  const headings = Array.from(container.querySelectorAll('h1, h2, h3'));
  const usedIds = new Set();
  const tocItems = [];
  headings.forEach((h, index) => {
    const raw = h.textContent.trim();
    let slug = raw
      .toLowerCase()
      .replace(/[^\w\u0E00-\u0E7F\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 64);
    if (!slug) slug = `section-${index + 1}`;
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

  // 7. Render Mermaid diagrams & wire zoom buttons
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

  return tocItems;
}
