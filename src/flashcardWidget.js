import { escapeHtml } from './utils.js';

const STORAGE_PREFIX = 'highyield_flashcards_v1::';
const deckDataCache = new Map();

const CATEGORY_LABELS = {
  'past-exam': 'ขสก. รุ่นพี่',
  'prof-focus': 'อาจารย์เน้น',
  'lab-spotter': 'Lab Spotter',
  predicted: 'เก็งออกใหม่',
};

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];

async function loadFlashcardDeckData(flashcardsPath) {
  if (deckDataCache.has(flashcardsPath)) {
    return deckDataCache.get(flashcardsPath);
  }
  const promise = fetch(flashcardsPath).then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  });
  deckDataCache.set(flashcardsPath, promise);
  return promise;
}

async function loadCombinedDeckData(flashcardsPath, localFlashcardsData) {
  let staticDeck = null;
  if (flashcardsPath) {
    try {
      staticDeck = await loadFlashcardDeckData(flashcardsPath);
    } catch (err) {
      if (!localFlashcardsData) throw err;
    }
  }

  if (!localFlashcardsData) return staticDeck;
  if (!staticDeck) return localFlashcardsData;

  const chMap = new Map();
  for (const ch of staticDeck.chapters || []) {
    if (ch?.id) chMap.set(ch.id, ch);
  }
  for (const ch of localFlashcardsData.chapters || []) {
    if (ch?.id) chMap.set(ch.id, ch);
  }

  const cardMap = new Map();
  for (const card of staticDeck.cards || []) {
    if (card?.id) cardMap.set(card.id, card);
  }
  for (const card of localFlashcardsData.cards || []) {
    if (card?.id) cardMap.set(card.id, card);
  }

  return {
    subjectSlug: staticDeck.subjectSlug || localFlashcardsData.subjectSlug,
    title: staticDeck.title || localFlashcardsData.title,
    subtitle: staticDeck.subtitle || localFlashcardsData.subtitle,
    chapters: Array.from(chMap.values()),
    cards: Array.from(cardMap.values()),
  };
}

function readDeckProgress(subjectSlug) {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${subjectSlug}`);
    if (!raw) return { ratings: {}, stars: {} };
    const parsed = JSON.parse(raw);
    return {
      ratings: parsed?.ratings && typeof parsed.ratings === 'object' ? parsed.ratings : {},
      stars: parsed?.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
    };
  } catch {
    return { ratings: {}, stars: {} };
  }
}

function writeDeckProgress(subjectSlug, progress) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${subjectSlug}`, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

function resolveSubjectAsset(subjectSlug, relPath) {
  const cleanRel = String(relPath || '').replace(/^\.?\//, '');
  if (!cleanRel) return '';
  if (cleanRel.startsWith('./') || cleanRel.startsWith('http') || cleanRel.startsWith('subjects/')) {
    return cleanRel;
  }
  return `./subjects/${subjectSlug}/${cleanRel}`;
}

function shuffleCopy(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderSingleFlashcardDeck(slotEl, deckData, cfg, options) {
  const { subjectSlug, onZoomImage, onNotify } = options;
  const allCards = Array.isArray(deckData?.cards) ? deckData.cards : [];
  const chapters = Array.isArray(deckData?.chapters) ? deckData.chapters : [];
  const chapterLabelMap = new Map(chapters.map((c) => [c.id, c.label]));

  const defaultChapter = cfg.chapter && cfg.chapter !== 'all' ? cfg.chapter : 'all';
  const defaultCategory = cfg.category && CATEGORY_LABELS[cfg.category] ? cfg.category : 'all';
  const headingText = cfg.title || deckData?.title || 'Interactive Flashcard Quiz';
  const subtitleText =
    cfg.subtitle ||
    deckData?.subtitle ||
    'แตะเพื่อพลิกดูเฉลย & จุดหลอก หรือสลับเป็นโหมดเลือกช้อยส์ (กด Space เพื่อพลิก, ลูกศรซ้าย-ขวาเปลี่ยนข้อ)';

  const progress = readDeckProgress(subjectSlug);
  const quizAnswers = new Map();

  const localState = {
    mode: 'flashcard', // 'flashcard' | 'quiz'
    scope: defaultChapter === 'all' ? 'all' : 'chapter',
    chapterFilter: defaultChapter,
    categoryFilter: defaultCategory,
    shuffledOrder: null,
    cursor: 0,
    flipped: false,
    hintOpen: false,
    roundComplete: false,
  };

  function getScopedCards() {
    let list = allCards;
    if (defaultChapter !== 'all' && localState.scope === 'chapter') {
      list = list.filter((c) => c.chapter === defaultChapter);
    } else if (localState.chapterFilter !== 'all') {
      list = list.filter((c) => c.chapter === localState.chapterFilter);
    }
    return list;
  }

  function getFilteredCards() {
    let list = getScopedCards();
    if (localState.categoryFilter === 'unmastered') {
      list = list.filter((c) => progress.ratings[c.id] !== 'mastered');
    } else if (localState.categoryFilter === 'starred') {
      list = list.filter((c) => Boolean(progress.stars[c.id]));
    } else if (localState.categoryFilter !== 'all') {
      list = list.filter((c) => c.category === localState.categoryFilter);
    }

    if (localState.shuffledOrder) {
      const rank = new Map(localState.shuffledOrder.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999));
    }
    return list;
  }

  const root = document.createElement('div');
  root.className = 'fc-widget';
  root.tabIndex = 0;
  slotEl.innerHTML = '';
  slotEl.appendChild(root);

  let touchStartX = 0;
  let touchStartY = 0;

  function setCardFlip(flipped) {
    localState.flipped = flipped;
    const cardEl = root.querySelector('.fc-card');
    if (cardEl) {
      cardEl.classList.toggle('is-flipped', flipped);
    }
    const flipBtn = root.querySelector('.fc-btn-flip');
    if (flipBtn) {
      flipBtn.textContent = flipped ? 'พลิกกลับหน้าโจทย์' : 'พลิกดูเฉลย';
    }
  }

  function goToIndex(nextIdx) {
    const cards = getFilteredCards();
    if (!cards.length) return;
    localState.cursor = (nextIdx + cards.length) % cards.length;
    localState.flipped = false;
    localState.hintOpen = false;
    localState.roundComplete = false;
    render();
  }

  function applyRating(cardId, rating, { autoAdvance = true } = {}) {
    progress.ratings[cardId] = rating;
    writeDeckProgress(subjectSlug, progress);

    const cards = getFilteredCards();
    if (autoAdvance && cards.length > 0) {
      if (localState.cursor < cards.length - 1) {
        localState.cursor += 1;
        localState.flipped = false;
        localState.hintOpen = false;
        localState.roundComplete = false;
      } else {
        localState.roundComplete = true;
        localState.flipped = false;
      }
    }
    render();
  }

  function render() {
    const scopedCards = getScopedCards();
    const cards = getFilteredCards();
    if (localState.cursor >= cards.length) {
      localState.cursor = Math.max(0, cards.length - 1);
    }

    const totalScoped = scopedCards.length;
    const masteredCount = scopedCards.filter((c) => progress.ratings[c.id] === 'mastered').length;
    const reviewCount = scopedCards.filter((c) => progress.ratings[c.id] === 'again' || progress.ratings[c.id] === 'hard').length;
    const starredCount = scopedCards.filter((c) => Boolean(progress.stars[c.id])).length;
    const pct = totalScoped > 0 ? Math.round((masteredCount / totalScoped) * 100) : 0;

    const chapterCardsCount =
      defaultChapter !== 'all' ? allCards.filter((c) => c.chapter === defaultChapter).length : allCards.length;

    const currentCard = cards[localState.cursor] || null;
    const currentRating = currentCard ? progress.ratings[currentCard.id] || '' : '';
    const isStarred = currentCard ? Boolean(progress.stars[currentCard.id]) : false;
    const chosenIdx = currentCard ? quizAnswers.get(currentCard.id) : undefined;
    const imgUrl = currentCard?.image ? resolveSubjectAsset(subjectSlug, currentCard.image) : '';

    const scopeHtml =
      defaultChapter !== 'all'
        ? `
          <div class="fc-scope-group" role="group" aria-label="Scope selection">
            <button type="button" class="fc-chip ${localState.scope === 'chapter' ? 'is-active' : ''}" data-scope="chapter">
              เฉพาะบทนี้ (${chapterCardsCount} ใบ)
            </button>
            <button type="button" class="fc-chip ${localState.scope === 'all' ? 'is-active' : ''}" data-scope="all">
              รวมทุกบท (${allCards.length} ใบ)
            </button>
          </div>`
        : '';

    const chapterFilterHtml =
      defaultChapter === 'all' || localState.scope === 'all'
        ? `
          <div class="fc-chip-row fc-chapter-chips" role="group" aria-label="Filter by chapter">
            <button type="button" class="fc-chip ${localState.chapterFilter === 'all' ? 'is-active' : ''}" data-ch="all">
              ทุกบท (${allCards.length})
            </button>
            ${chapters
              .map(
                (ch) => `
              <button type="button" class="fc-chip ${localState.chapterFilter === ch.id ? 'is-active' : ''}" data-ch="${escapeHtml(ch.id)}">
                ${escapeHtml(ch.label)}
              </button>`
              )
              .join('')}
          </div>`
        : '';

    const categoryButtons = [
      ['all', `ทั้งหมด (${scopedCards.length})`],
      ['past-exam', 'ขสก. รุ่นพี่'],
      ['prof-focus', 'อาจารย์เน้น'],
      ['lab-spotter', 'Lab Spotter'],
      ['predicted', 'เก็งออกใหม่'],
      ['unmastered', 'ยังไม่แม่น'],
      ['starred', `★ ติดดาว (${starredCount})`],
    ];

    let cardStageHtml = '';
    if (!currentCard) {
      cardStageHtml = `
        <div class="fc-empty-state">
          <p>ไม่พบการ์ดคำถามในตัวกรองที่เลือก</p>
          <button type="button" class="btn-secondary fc-reset-filters-btn">แสดงการ์ดทั้งหมด</button>
        </div>`;
    } else {
      const catLabel = CATEGORY_LABELS[currentCard.category] || 'เก็งข้อสอบ';
      const chLabel = chapterLabelMap.get(currentCard.chapter) || currentCard.chapter;
      const counterStr = `${localState.cursor + 1} / ${cards.length}`;
      const choices = Array.isArray(currentCard.choices) ? currentCard.choices : [];
      const hasAnsweredQuiz = chosenIdx !== undefined;
      const quizIsRight = hasAnsweredQuiz && chosenIdx === currentCard.correctIndex;

      const frontInteractiveBody =
        localState.mode === 'flashcard'
          ? `
            <div class="fc-hint-wrap">
              <button type="button" class="fc-hint-toggle" aria-expanded="${localState.hintOpen}">
                ${localState.hintOpen ? 'ซ่อนคำใบ้' : '💡 ดูคำใบ้'}
              </button>
              ${localState.hintOpen ? `<div class="fc-hint-box">${escapeHtml(currentCard.hint)}</div>` : ''}
            </div>
            <div class="fc-tap-cue">แตะพื้นที่ว่างบนการ์ด หรือกด "พลิกดูเฉลย" เพื่อตรวจคำตอบ</div>`
          : `
            <div class="fc-choices-list" role="radiogroup" aria-label="Quiz choices">
              ${choices
                .map((choiceText, idx) => {
                  let cls = 'fc-choice-btn';
                  if (hasAnsweredQuiz) {
                    if (idx === currentCard.correctIndex) cls += ' is-correct';
                    else if (idx === chosenIdx) cls += ' is-wrong';
                    else cls += ' is-dimmed';
                  }
                  return `
                    <button type="button" class="${cls}" data-choice-idx="${idx}">
                      <span class="fc-choice-letter">${CHOICE_LETTERS[idx] || idx + 1}</span>
                      <span class="fc-choice-text">${escapeHtml(choiceText)}</span>
                    </button>`;
                })
                .join('')}
            </div>
            ${
              hasAnsweredQuiz
                ? `
              <div class="fc-quiz-feedback ${quizIsRight ? 'is-right' : 'is-wrong'}">
                <span>${quizIsRight ? '✓ ถูกต้อง! แม่นจุดเน้นข้อสอบนี้แล้ว' : `✕ ยังไม่ตรง — ข้อที่ถูกคือ ${CHOICE_LETTERS[currentCard.correctIndex]}`}</span>
                <button type="button" class="fc-flip-explain-btn">ดูเฉลยละเอียด & จุดหลอก →</button>
              </div>`
                : ''
            }`;

      cardStageHtml = `
        <div class="fc-scene">
          <div class="fc-card ${localState.flipped ? 'is-flipped' : ''}">
            <div class="fc-face fc-face-front">
              <div class="fc-card-topbar">
                <div class="fc-badges">
                  <span class="fc-cat-badge fc-cat-${escapeHtml(currentCard.category)}">${escapeHtml(catLabel)}</span>
                  <span class="fc-ch-badge">${escapeHtml(chLabel)}</span>
                  <span class="fc-priority-badge">${escapeHtml(currentCard.priority)}</span>
                </div>
                <div class="fc-top-actions">
                  <span class="fc-counter">${escapeHtml(counterStr)}</span>
                  <button type="button" class="fc-star-btn ${isStarred ? 'is-starred' : ''}" aria-label="${isStarred ? 'Unstar card' : 'Star card'}" title="ติดดาวทวนซ้ำ (ปุ่ม S)">
                    ${isStarred ? '★' : '☆'}
                  </button>
                </div>
              </div>

              <p class="fc-question-text">${escapeHtml(currentCard.question)}</p>

              ${
                imgUrl
                  ? `
                <div class="fc-diagram-row">
                  <button type="button" class="fc-img-preview-btn" data-zoom-src="${escapeHtml(imgUrl)}" data-zoom-cap="${escapeHtml(currentCard.question)}">
                    <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(chLabel)} anatomical diagram" loading="lazy" decoding="async" />
                    <span>ดูภาพประกอบแล็บ / ไดอะแกรม (ขยายเต็มจอ)</span>
                  </button>
                </div>`
                  : ''
              }

              ${frontInteractiveBody}
            </div>

            <div class="fc-face fc-face-back">
              <div class="fc-card-topbar">
                <div class="fc-badges">
                  <span class="fc-cat-badge fc-cat-${escapeHtml(currentCard.category)}">${escapeHtml(catLabel)}</span>
                  <span class="fc-ch-badge">${escapeHtml(chLabel)}</span>
                </div>
                <div class="fc-top-actions">
                  <span class="fc-counter">${escapeHtml(counterStr)}</span>
                  <button type="button" class="fc-star-btn ${isStarred ? 'is-starred' : ''}" aria-label="${isStarred ? 'Unstar card' : 'Star card'}" title="ติดดาวทวนซ้ำ">
                    ${isStarred ? '★' : '☆'}
                  </button>
                  <button type="button" class="fc-flip-back-btn">พลิกกลับ</button>
                </div>
              </div>

              <div class="fc-answer-box">
                <div class="fc-section-label">เฉลยคำตอบ (Answer)</div>
                <div class="fc-answer-text">${escapeHtml(currentCard.answer)}</div>
              </div>

              <div class="fc-explain-box">
                <div class="fc-section-label">กลไก & จุดเน้นอาจารย์ (Explanation)</div>
                <p>${escapeHtml(currentCard.explanation)}</p>
              </div>

              <div class="fc-trap-box">
                <div class="fc-section-label">⚠ ระวังตัวหลอกข้อสอบ (Exam Trap)</div>
                <p>${escapeHtml(currentCard.trap)}</p>
              </div>

              ${
                imgUrl
                  ? `
                <div class="fc-diagram-row">
                  <button type="button" class="fc-img-preview-btn" data-zoom-src="${escapeHtml(imgUrl)}" data-zoom-cap="${escapeHtml(currentCard.answer)}">
                    <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(chLabel)} diagram" loading="lazy" decoding="async" />
                    <span>เปิดดูภาพประกอบเพื่อทวนจุดปัก</span>
                  </button>
                </div>`
                  : ''
              }

              <div class="fc-source-line">อ้างอิง: ${escapeHtml(currentCard.source)}</div>

              <div class="fc-confidence-row" role="group" aria-label="Rate confidence">
                <button type="button" class="fc-rate-btn fc-rate-again ${currentRating === 'again' ? 'is-selected' : ''}" data-rate="again">
                  ยังไม่แม่น (ทวนซ้ำ)
                </button>
                <button type="button" class="fc-rate-btn fc-rate-hard ${currentRating === 'hard' ? 'is-selected' : ''}" data-rate="hard">
                  พอได้ (ไม่ชัวร์)
                </button>
                <button type="button" class="fc-rate-btn fc-rate-mastered ${currentRating === 'mastered' ? 'is-selected' : ''}" data-rate="mastered">
                  จำแม่นแล้ว ✓
                </button>
              </div>
            </div>
          </div>
        </div>`;
    }

    const completeBannerHtml = localState.roundComplete
      ? `
        <div class="fc-complete-banner">
          <div>
            <strong>จบรอบชุดนี้แล้ว!</strong>
            <span>จำแม่นแล้ว ${masteredCount} / ${totalScoped} ใบ (${pct}%) · คงเหลือทวนซ้ำ ${reviewCount} ใบ</span>
          </div>
          <div class="fc-complete-actions">
            ${reviewCount > 0 ? '<button type="button" class="btn-secondary fc-review-weak-btn">ทวนเฉพาะข้อที่ยังไม่แม่น</button>' : ''}
            <button type="button" class="btn-primary fc-restart-round-btn">เริ่มรอบใหม่</button>
          </div>
        </div>`
      : '';

    root.innerHTML = `
      <div class="fc-header">
        <div class="fc-title-wrap">
          <div class="fc-kicker">INTERACTIVE EXAM PREDICTION DECK</div>
          <h3 class="fc-heading">${escapeHtml(headingText)}</h3>
          <p class="fc-subtitle">${escapeHtml(subtitleText)}</p>
        </div>
        <div class="fc-mode-switch" role="tablist" aria-label="Quiz mode switcher">
          <button type="button" role="tab" aria-selected="${localState.mode === 'flashcard'}" class="fc-mode-btn ${localState.mode === 'flashcard' ? 'is-active' : ''}" data-mode="flashcard">
            โหมด Flashcard
          </button>
          <button type="button" role="tab" aria-selected="${localState.mode === 'quiz'}" class="fc-mode-btn ${localState.mode === 'quiz' ? 'is-active' : ''}" data-mode="quiz">
            โหมด Quiz (ช้อยส์)
          </button>
        </div>
      </div>

      <div class="fc-stats-strip">
        <div class="fc-stats-pills">
          <span class="fc-stat-pill is-mastered">จำแม่นแล้ว <strong>${masteredCount}</strong> / ${totalScoped}</span>
          <span class="fc-stat-pill is-review">ต้องทวนซ้ำ <strong>${reviewCount}</strong></span>
          <span class="fc-stat-pill is-star">ติดดาว <strong>${starredCount}</strong></span>
        </div>
        <div class="fc-progress-track" aria-label="Mastery progress ${pct}%">
          <div class="fc-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="fc-controls-bar">
        ${scopeHtml}
        <div class="fc-chip-row fc-filter-chips" role="group" aria-label="Filter flashcards by source">
          ${categoryButtons
            .map(
              ([val, label]) => `
            <button type="button" class="fc-chip ${localState.categoryFilter === val ? 'is-active' : ''}" data-cat="${escapeHtml(val)}">
              ${escapeHtml(label)}
            </button>`
            )
            .join('')}
        </div>
        ${chapterFilterHtml}
      </div>

      ${completeBannerHtml}
      ${cardStageHtml}

      <div class="fc-nav-bar">
        <div class="fc-nav-main">
          <button type="button" class="fc-nav-btn fc-btn-prev" ${cards.length <= 1 ? 'disabled' : ''}>◀ ก่อนหน้า</button>
          <button type="button" class="fc-nav-btn fc-btn-flip" ${!currentCard ? 'disabled' : ''}>${localState.flipped ? 'พลิกกลับหน้าโจทย์' : 'พลิกดูเฉลย'}</button>
          <button type="button" class="fc-nav-btn fc-btn-next" ${cards.length <= 1 ? 'disabled' : ''}>ถัดไป ▶</button>
        </div>
        <div class="fc-nav-utils">
          <button type="button" class="fc-util-btn fc-btn-shuffle ${localState.shuffledOrder ? 'is-active' : ''}">
            ${localState.shuffledOrder ? 'เรียงตามบท' : 'สุ่มลำดับ'}
          </button>
          <button type="button" class="fc-util-btn fc-btn-reset">รีเซ็ตคะแนน</button>
        </div>
      </div>
    `;

    bindWidgetInteractions(cards, currentCard);
  }

  function bindWidgetInteractions(cards, currentCard) {
    root.querySelectorAll('.fc-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        localState.mode = btn.dataset.mode === 'quiz' ? 'quiz' : 'flashcard';
        localState.flipped = false;
        render();
      });
    });

    root.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        localState.scope = btn.dataset.scope === 'all' ? 'all' : 'chapter';
        localState.chapterFilter = localState.scope === 'chapter' ? defaultChapter : 'all';
        localState.cursor = 0;
        localState.flipped = false;
        localState.hintOpen = false;
        localState.roundComplete = false;
        render();
      });
    });

    root.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        localState.categoryFilter = btn.dataset.cat || 'all';
        localState.cursor = 0;
        localState.flipped = false;
        localState.hintOpen = false;
        localState.roundComplete = false;
        render();
      });
    });

    root.querySelectorAll('[data-ch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        localState.chapterFilter = btn.dataset.ch || 'all';
        localState.cursor = 0;
        localState.flipped = false;
        localState.hintOpen = false;
        localState.roundComplete = false;
        render();
      });
    });

    root.querySelector('.fc-reset-filters-btn')?.addEventListener('click', () => {
      localState.categoryFilter = 'all';
      localState.chapterFilter = localState.scope === 'chapter' ? defaultChapter : 'all';
      localState.cursor = 0;
      render();
    });

    root.querySelectorAll('.fc-star-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!currentCard) return;
        progress.stars[currentCard.id] = !progress.stars[currentCard.id];
        if (!progress.stars[currentCard.id]) delete progress.stars[currentCard.id];
        writeDeckProgress(subjectSlug, progress);
        render();
      });
    });

    root.querySelector('.fc-hint-toggle')?.addEventListener('click', (e) => {
      e.stopPropagation();
      localState.hintOpen = !localState.hintOpen;
      render();
    });

    root.querySelectorAll('.fc-img-preview-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const src = btn.dataset.zoomSrc;
        const caption = btn.dataset.zoomCap || 'Diagram';
        if (src) onZoomImage?.({ src, caption });
      });
    });

    root.querySelectorAll('.fc-choice-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!currentCard) return;
        const idx = Number(btn.dataset.choiceIdx);
        const already = quizAnswers.has(currentCard.id);
        quizAnswers.set(currentCard.id, idx);
        if (!already && !progress.ratings[currentCard.id]) {
          progress.ratings[currentCard.id] = idx === currentCard.correctIndex ? 'mastered' : 'again';
          writeDeckProgress(subjectSlug, progress);
        }
        render();
      });
    });

    root.querySelector('.fc-flip-explain-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      setCardFlip(true);
    });

    root.querySelector('.fc-flip-back-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      setCardFlip(false);
    });

    root.querySelectorAll('.fc-rate-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!currentCard) return;
        const rate = btn.dataset.rate || 'hard';
        applyRating(currentCard.id, rate, { autoAdvance: true });
      });
    });

    const frontFace = root.querySelector('.fc-face-front');
    frontFace?.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select')) return;
      if (localState.mode === 'flashcard') {
        setCardFlip(!localState.flipped);
      }
    });

    const scene = root.querySelector('.fc-scene');
    scene?.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
        touchStartY = e.changedTouches[0]?.clientY || 0;
      },
      { passive: true }
    );
    scene?.addEventListener(
      'touchend',
      (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        const dy = (e.changedTouches[0]?.clientY || 0) - touchStartY;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) {
          goToIndex(localState.cursor + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );

    root.querySelector('.fc-btn-prev')?.addEventListener('click', () => goToIndex(localState.cursor - 1));
    root.querySelector('.fc-btn-next')?.addEventListener('click', () => goToIndex(localState.cursor + 1));
    root.querySelector('.fc-btn-flip')?.addEventListener('click', () => setCardFlip(!localState.flipped));

    root.querySelector('.fc-btn-shuffle')?.addEventListener('click', () => {
      if (localState.shuffledOrder) {
        localState.shuffledOrder = null;
      } else {
        localState.shuffledOrder = shuffleCopy(allCards.map((c) => c.id));
      }
      localState.cursor = 0;
      localState.flipped = false;
      localState.roundComplete = false;
      render();
    });

    root.querySelector('.fc-btn-reset')?.addEventListener('click', () => {
      progress.ratings = {};
      quizAnswers.clear();
      writeDeckProgress(subjectSlug, progress);
      localState.cursor = 0;
      localState.flipped = false;
      localState.roundComplete = false;
      onNotify?.('รีเซ็ตสถานะคะแนนแฟลชการ์ดรอบนี้เรียบร้อยแล้ว');
      render();
    });

    root.querySelector('.fc-review-weak-btn')?.addEventListener('click', () => {
      localState.categoryFilter = 'unmastered';
      localState.cursor = 0;
      localState.flipped = false;
      localState.roundComplete = false;
      render();
    });

    root.querySelector('.fc-restart-round-btn')?.addEventListener('click', () => {
      localState.cursor = 0;
      localState.flipped = false;
      localState.roundComplete = false;
      render();
    });

    if (!root.dataset.keysBound) {
      root.dataset.keysBound = 'true';
      root.addEventListener('keydown', (e) => {
        if (e.target.closest('input, textarea, select')) return;
        const activeCards = getFilteredCards();
        const card = activeCards[localState.cursor];
        if (e.key === ' ' && !e.target.closest('button, a')) {
          e.preventDefault();
          setCardFlip(!localState.flipped);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToIndex(localState.cursor + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToIndex(localState.cursor - 1);
        } else if (card && localState.flipped && (e.key === '1' || e.key === '2' || e.key === '3')) {
          const mapRate = { '1': 'again', '2': 'hard', '3': 'mastered' };
          applyRating(card.id, mapRate[e.key], { autoAdvance: true });
        } else if (card && e.key.toLowerCase() === 's') {
          progress.stars[card.id] = !progress.stars[card.id];
          if (!progress.stars[card.id]) delete progress.stars[card.id];
          writeDeckProgress(subjectSlug, progress);
          render();
        }
      });
    }
  }

  render();
}

export async function mountFlashcardDecks(container, options = {}) {
  const slots = Array.from(container.querySelectorAll('.flashcard-deck-slot'));
  if (!slots.length || (!options.flashcardsPath && !options.localFlashcardsData)) return;

  try {
    const deckData = await loadCombinedDeckData(options.flashcardsPath, options.localFlashcardsData);
    for (const slotEl of slots) {
      let cfg = {};
      try {
        cfg = JSON.parse(slotEl.dataset.fcConfig || '{}');
      } catch {
        cfg = {};
      }
      renderSingleFlashcardDeck(slotEl, deckData, cfg, options);
    }
  } catch (err) {
    for (const slotEl of slots) {
      slotEl.innerHTML = `<div class="fc-empty-state"><p>ไม่สามารถโหลดชุดแฟลชการ์ดได้ (${escapeHtml(err.message)})</p></div>`;
    }
  }
}
