const DB_NAME = 'highyield_studio_db_v1';
const DB_VERSION = 1;
const STORE_SUBJECTS = 'subjects';
const STORE_DOCS = 'docs';

const memorySubjects = new Map();
const memoryDocs = new Map();
let dbPromise = null;

function cloneDeep(obj) {
  if (typeof structuredClone === 'function') {
    return structuredClone(obj);
  }
  return JSON.parse(JSON.stringify(obj));
}

function stableShortHash(input) {
  let hash = 2166136261;
  const str = String(input || '');
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36).slice(0, 6);
}

export function buildSafeSlug(text, fallback = 'subject') {
  const normalized = String(text || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);

  if (normalized) return normalized;
  const safeFallback = String(fallback || 'subject')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
  return `${safeFallback}-${stableShortHash(text || Date.now())}`;
}

export function extractMarkdownHeadings(mdText) {
  const lines = String(mdText || '').split(/\r?\n/);
  const headings = [];
  let inCode = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```') || trimmed.startsWith('````')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = trimmed.match(/^(#{1,3})\s+(.+?)\s*$/);
    if (m) {
      headings.push({
        level: m[1].length,
        text: m[2].replace(/`/g, '').trim(),
      });
    }
  }
  return headings;
}

export function countMarkdownWords(mdText) {
  const cleaned = String(mdText || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*`>|_\-\[\]()]/g, ' ')
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function getDatabase() {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_SUBJECTS)) {
          db.createObjectStore(STORE_SUBJECTS, { keyPath: 'slug' });
        }
        if (!db.objectStoreNames.contains(STORE_DOCS)) {
          const docStore = db.createObjectStore(STORE_DOCS, { keyPath: 'key' });
          docStore.createIndex('bySubject', 'subjectSlug', { unique: false });
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onclose = () => {
          dbPromise = null;
        };
        resolve(db);
      };
      req.onerror = () => {
        dbPromise = null;
        resolve(null);
      };
    } catch {
      dbPromise = null;
      resolve(null);
    }
  });

  return dbPromise;
}

function reqToPromise(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB request error'));
  });
}

function txDonePromise(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('IndexedDB transaction error'));
    tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
  });
}

function normalizeSubjectInput(input = {}) {
  const title = String(input.title || '').trim() || 'Untitled Subject';
  const code = String(input.code || '').trim().toUpperCase() || 'SUBJ';
  const slug = buildSafeSlug(input.slug || `${code} ${title}`, 'subject');
  const monogram =
    String(input.monogram || '')
      .trim()
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, 4)
      .toUpperCase() ||
    code.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() ||
    'AI';

  const now = new Date().toISOString();
  return {
    slug,
    code,
    monogram,
    title,
    subtitle: String(input.subtitle || '').trim(),
    description: String(input.description || '').trim(),
    year: String(input.year || 'Year 2').trim() || 'Year 2',
    term: String(input.term || 'Final').trim() || 'Final',
    accentHue: Number.isFinite(Number(input.accentHue)) ? Number(input.accentHue) : 192,
    tags: Array.isArray(input.tags) && input.tags.length ? input.tags : [code, 'AI Summary'],
    createdAt: input.createdAt || now,
    updatedAt: now,
  };
}

function normalizeDocInput(input = {}) {
  const subjectSlug = buildSafeSlug(input.subjectSlug || 'subject', 'subject');
  const shortTitle = String(input.shortTitle || input.title || 'New Summary').trim();
  const markdown = String(input.markdown || '');
  const headings = extractMarkdownHeadings(markdown);
  const h1 = headings.find((h) => h.level === 1)?.text || '';
  const title = String(input.title || h1 || shortTitle).trim();
  const id = String(input.id || '').trim() || buildSafeSlug(shortTitle, 'doc');
  const badge = String(input.badge || 'AI').trim().slice(0, 8) || 'AI';
  const group = String(input.group || 'AI High-Yield Summaries').trim() || 'AI High-Yield Summaries';
  const relPath =
    String(input.relPath || '').trim() ||
    `chapters/${id}.md`;
  const flashcards = Array.isArray(input.flashcards) ? input.flashcards : [];
  const now = new Date().toISOString();

  return {
    key: `${subjectSlug}::${id}`,
    subjectSlug,
    id,
    title,
    shortTitle,
    group,
    badge,
    order: Number.isFinite(Number(input.order)) ? Number(input.order) : 900,
    relPath,
    markdown,
    words: countMarkdownWords(markdown),
    headings,
    chapterMeta: input.chapterMeta || {
      id: buildSafeSlug(id, 'ch'),
      label: shortTitle,
    },
    flashcards,
    modelUsed: String(input.modelUsed || '').trim(),
    sourceSummary: String(input.sourceSummary || '').trim(),
    publishedAt: input.publishedAt || null,
    publishedUrl: input.publishedUrl || '',
    publishedMode: input.publishedMode || '',
    createdAt: input.createdAt || now,
    updatedAt: now,
  };
}

export async function loadLocalStudioData() {
  const db = await getDatabase();
  if (!db) {
    return {
      subjects: Array.from(memorySubjects.values()).map(cloneDeep),
      docs: Array.from(memoryDocs.values()).map(cloneDeep),
    };
  }

  try {
    const tx = db.transaction([STORE_SUBJECTS, STORE_DOCS], 'readonly');
    const [subjects, docs] = await Promise.all([
      reqToPromise(tx.objectStore(STORE_SUBJECTS).getAll()),
      reqToPromise(tx.objectStore(STORE_DOCS).getAll()),
    ]);
    await txDonePromise(tx);
    return {
      subjects: Array.isArray(subjects) ? subjects : [],
      docs: Array.isArray(docs) ? docs : [],
    };
  } catch {
    return {
      subjects: Array.from(memorySubjects.values()).map(cloneDeep),
      docs: Array.from(memoryDocs.values()).map(cloneDeep),
    };
  }
}

export async function saveLocalSubject(subjectInput) {
  const record = normalizeSubjectInput(subjectInput);
  memorySubjects.set(record.slug, cloneDeep(record));

  const db = await getDatabase();
  if (!db) return record;

  try {
    const tx = db.transaction([STORE_SUBJECTS], 'readwrite');
    const store = tx.objectStore(STORE_SUBJECTS);
    const existing = await reqToPromise(store.get(record.slug));
    const merged = existing
      ? { ...existing, ...record, createdAt: existing.createdAt || record.createdAt }
      : record;
    store.put(merged);
    await txDonePromise(tx);
    memorySubjects.set(record.slug, cloneDeep(merged));
    return merged;
  } catch {
    return record;
  }
}

export async function deleteLocalSubject(slug) {
  const cleanSlug = String(slug || '').trim();
  if (!cleanSlug) return;

  memorySubjects.delete(cleanSlug);
  for (const [key, doc] of memoryDocs.entries()) {
    if (doc.subjectSlug === cleanSlug) memoryDocs.delete(key);
  }

  const db = await getDatabase();
  if (!db) return;

  try {
    const tx = db.transaction([STORE_SUBJECTS, STORE_DOCS], 'readwrite');
    tx.objectStore(STORE_SUBJECTS).delete(cleanSlug);
    const docsStore = tx.objectStore(STORE_DOCS);
    const idx = docsStore.index('bySubject');
    const related = await reqToPromise(idx.getAllKeys(cleanSlug));
    for (const key of related || []) {
      docsStore.delete(key);
    }
    await txDonePromise(tx);
  } catch {
    // fallback already cleared memory maps
  }
}

export async function saveLocalDoc(docInput) {
  const record = normalizeDocInput(docInput);
  memoryDocs.set(record.key, cloneDeep(record));

  const db = await getDatabase();
  if (!db) return record;

  try {
    const tx = db.transaction([STORE_DOCS], 'readwrite');
    const store = tx.objectStore(STORE_DOCS);
    const existing = await reqToPromise(store.get(record.key));
    const merged = existing
      ? {
          ...existing,
          ...record,
          createdAt: existing.createdAt || record.createdAt,
          publishedAt: record.publishedAt ?? existing.publishedAt ?? null,
          publishedUrl: record.publishedUrl || existing.publishedUrl || '',
          publishedMode: record.publishedMode || existing.publishedMode || '',
        }
      : record;
    store.put(merged);
    await txDonePromise(tx);
    memoryDocs.set(record.key, cloneDeep(merged));
    return merged;
  } catch {
    return record;
  }
}

export async function deleteLocalDoc(subjectSlug, docId) {
  const cleanSlug = String(subjectSlug || '').trim();
  const cleanId = String(docId || '').trim();
  const key = `${cleanSlug}::${cleanId}`;
  memoryDocs.delete(key);

  const db = await getDatabase();
  if (!db) return;

  try {
    const tx = db.transaction([STORE_DOCS], 'readwrite');
    tx.objectStore(STORE_DOCS).delete(key);
    await txDonePromise(tx);
  } catch {
    // ignore
  }
}

export async function markLocalDocPublished(subjectSlug, docId, publishInfo = {}) {
  const cleanSlug = String(subjectSlug || '').trim();
  const cleanId = String(docId || '').trim();
  const key = `${cleanSlug}::${cleanId}`;
  const now = new Date().toISOString();

  const mem = memoryDocs.get(key);
  if (mem) {
    mem.publishedAt = now;
    mem.publishedUrl = publishInfo.url || '';
    mem.publishedMode = publishInfo.mode || 'direct';
    mem.updatedAt = now;
  }

  const db = await getDatabase();
  if (!db) return mem || null;

  try {
    const tx = db.transaction([STORE_DOCS], 'readwrite');
    const store = tx.objectStore(STORE_DOCS);
    const existing = await reqToPromise(store.get(key));
    if (!existing) return mem || null;
    const updated = {
      ...existing,
      publishedAt: now,
      publishedUrl: publishInfo.url || existing.publishedUrl || '',
      publishedMode: publishInfo.mode || existing.publishedMode || 'direct',
      updatedAt: now,
    };
    store.put(updated);
    await txDonePromise(tx);
    memoryDocs.set(key, cloneDeep(updated));
    return updated;
  } catch {
    return mem || null;
  }
}

export async function exportStudioBackup() {
  const data = await loadLocalStudioData();
  return {
    schema: 'highyield_studio_backup_v1',
    exportedAt: new Date().toISOString(),
    subjects: data.subjects,
    docs: data.docs,
  };
}

export async function importStudioBackup(jsonData) {
  if (!jsonData || typeof jsonData !== 'object') {
    throw new Error('ไฟล์สำรองข้อมูลไม่ถูกต้อง (ต้องเป็น JSON Object)');
  }
  const incomingSubjects = Array.isArray(jsonData.subjects) ? jsonData.subjects : [];
  const incomingDocs = Array.isArray(jsonData.docs) ? jsonData.docs : [];
  if (!incomingSubjects.length && !incomingDocs.length) {
    throw new Error('ไม่พบข้อมูลรายวิชาหรือบทเรียนในไฟล์สำรองข้อมูล');
  }

  let savedSubjects = 0;
  let savedDocs = 0;

  for (const subj of incomingSubjects) {
    if (!subj || (!subj.slug && !subj.title)) continue;
    await saveLocalSubject(subj);
    savedSubjects += 1;
  }

  for (const doc of incomingDocs) {
    if (!doc || !doc.subjectSlug || typeof doc.markdown !== 'string') continue;
    await saveLocalDoc(doc);
    savedDocs += 1;
  }

  return { savedSubjects, savedDocs };
}

function buildLocalFlashcardsData(subjectSlug, subjectTitle, docs, staticHasFlashcards) {
  const chapters = [];
  const chapterIds = new Set();
  const cardMap = new Map();

  for (const doc of docs) {
    const cards = Array.isArray(doc.flashcards) ? doc.flashcards : [];
    if (!cards.length) continue;

    const chId = String(doc.chapterMeta?.id || doc.id || 'ai').trim();
    const chLabel = String(doc.chapterMeta?.label || doc.shortTitle || doc.title || chId).trim();
    if (!chapterIds.has(chId)) {
      chapterIds.add(chId);
      chapters.push({ id: chId, label: chLabel });
    }

    for (const rawCard of cards) {
      if (!rawCard || !rawCard.question) continue;
      const cardId = String(rawCard.id || `${chId}-fc-${cardMap.size + 1}`);
      cardMap.set(cardId, {
        ...rawCard,
        id: cardId,
        chapter: rawCard.chapter || chId,
      });
    }
  }

  if (!cardMap.size) return null;

  return {
    subjectSlug,
    title: `${subjectTitle} — Interactive Flashcard & Exam Recall Deck`,
    subtitle: staticHasFlashcards
      ? 'รวมแฟลชการ์ดเดิมของวิชานี้ + แฟลชการ์ดใหม่ที่สร้างจาก AI Summary Studio'
      : 'แฟลชการ์ดเก็งข้อสอบจาก AI Summary Studio (แตะเพื่อพลิกดูเฉลย & จุดหลอก หรือสลับโหมดช้อยส์ 4 ตัวเลือก)',
    chapters,
    cards: Array.from(cardMap.values()),
  };
}

export function mergeRegistryWithLocal(staticRegistry, localData = { subjects: [], docs: [] }) {
  const base = cloneDeep(
    staticRegistry || {
      generatedAt: new Date().toISOString(),
      platform: {
        title: 'High-Yield Summary',
        subtitle: 'คลังสรุปเตรียมสอบเชิงลึกทุกวิชา — อ่านง่ายบน iPad พร้อม AI Summary Studio, Flashcards, KaTeX & Mermaid',
      },
      totals: { subjects: 0, docs: 0, images: 0, flashcards: 0 },
      subjects: [],
    }
  );

  const staticSubjects = Array.isArray(base.subjects) ? base.subjects : [];
  const localSubjects = Array.isArray(localData?.subjects) ? localData.subjects : [];
  const localDocs = Array.isArray(localData?.docs) ? localData.docs : [];

  const localSubjectMap = new Map(localSubjects.map((s) => [s.slug, s]));
  const docsBySubject = new Map();
  for (const doc of localDocs) {
    if (!doc?.subjectSlug) continue;
    if (!docsBySubject.has(doc.subjectSlug)) {
      docsBySubject.set(doc.subjectSlug, []);
    }
    docsBySubject.get(doc.subjectSlug).push(doc);
  }

  const mergedSubjects = staticSubjects.map((subj) => {
    const subjLocalDocs = docsBySubject.get(subj.slug) || [];
    if (!subjLocalDocs.length) return subj;

    const cloned = cloneDeep(subj);
    const existingDocs = Array.isArray(cloned.docs) ? cloned.docs : [];
    const docById = new Map(existingDocs.map((d) => [d.id, d]));

    let newFlashcardCountEstimate = 0;
    for (const ldoc of subjLocalDocs) {
      const staticAlreadyHas = docById.has(ldoc.id);
      const docEntry = {
        id: ldoc.id,
        title: ldoc.title,
        shortTitle: ldoc.shortTitle,
        group: ldoc.group || 'AI High-Yield Summaries',
        badge: ldoc.badge || 'AI',
        order: ldoc.order ?? 900,
        path: `./subjects/${subj.slug}/${ldoc.relPath}`,
        relPath: ldoc.relPath,
        words: ldoc.words ?? countMarkdownWords(ldoc.markdown),
        headings: Array.isArray(ldoc.headings) ? ldoc.headings : extractMarkdownHeadings(ldoc.markdown),
        isLocal: true,
        localMarkdown: ldoc.markdown,
        publishedAt: ldoc.publishedAt || null,
        updatedAt: ldoc.updatedAt || null,
      };
      docById.set(ldoc.id, docEntry);

      if ((!staticAlreadyHas || !ldoc.publishedAt) && Array.isArray(ldoc.flashcards)) {
        newFlashcardCountEstimate += ldoc.flashcards.length;
      }
    }

    const mergedDocs = Array.from(docById.values());
    const localFlashcardsData = buildLocalFlashcardsData(
      cloned.slug,
      cloned.title,
      subjLocalDocs,
      Boolean(cloned.hasFlashcards)
    );

    const staticFlashcardsCount = cloned.stats?.flashcards ?? 0;
    const combinedFlashcardsCount = staticFlashcardsCount + newFlashcardCountEstimate;
    const firstDocWithCards = subjLocalDocs.find((d) => Array.isArray(d.flashcards) && d.flashcards.length);

    cloned.docs = mergedDocs;
    cloned.hasLocalDrafts = true;
    if (localFlashcardsData) {
      cloned.hasFlashcards = true;
      cloned.localFlashcardsData = localFlashcardsData;
      if (!cloned.flashcardDocId && firstDocWithCards) {
        cloned.flashcardDocId = firstDocWithCards.id;
      }
    }
    cloned.stats = {
      docs: mergedDocs.length,
      images: cloned.stats?.images ?? 0,
      words: mergedDocs.reduce((acc, d) => acc + (d.words || 0), 0),
      flashcards: combinedFlashcardsCount,
    };
    return cloned;
  });

  const existingSlugs = new Set(mergedSubjects.map((s) => s.slug));
  const newLocalSlugs = new Set([
    ...localSubjects.map((s) => s.slug),
    ...Array.from(docsBySubject.keys()),
  ]);

  for (const slug of newLocalSlugs) {
    if (existingSlugs.has(slug)) continue;
    const meta = localSubjectMap.get(slug) || normalizeSubjectInput({ slug, title: slug });
    const rawDocs = docsBySubject.get(slug) || [];
    const sortedDocs = [...rawDocs].sort((a, b) => {
      if ((a.order ?? 900) !== (b.order ?? 900)) return (a.order ?? 900) - (b.order ?? 900);
      return String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    });

    const docs = sortedDocs.map((ldoc) => ({
      id: ldoc.id,
      title: ldoc.title,
      shortTitle: ldoc.shortTitle,
      group: ldoc.group || 'AI High-Yield Summaries',
      badge: ldoc.badge || 'AI',
      order: ldoc.order ?? 900,
      path: `./subjects/${slug}/${ldoc.relPath}`,
      relPath: ldoc.relPath,
      words: ldoc.words ?? countMarkdownWords(ldoc.markdown),
      headings: Array.isArray(ldoc.headings) ? ldoc.headings : extractMarkdownHeadings(ldoc.markdown),
      isLocal: true,
      localMarkdown: ldoc.markdown,
      publishedAt: ldoc.publishedAt || null,
      updatedAt: ldoc.updatedAt || null,
    }));

    const localFlashcardsData = buildLocalFlashcardsData(slug, meta.title, sortedDocs, false);
    const firstDocWithCards = sortedDocs.find((d) => Array.isArray(d.flashcards) && d.flashcards.length);
    const flashcardsCount = localFlashcardsData?.cards?.length || 0;

    mergedSubjects.push({
      slug,
      code: meta.code || slug.toUpperCase(),
      monogram: meta.monogram || 'AI',
      title: meta.title || slug,
      subtitle: meta.subtitle || 'AI High-Yield Summary Deck',
      description:
        meta.description ||
        'สรุปเตรียมสอบเชิงลึกสร้างผ่าน AI Summary Studio พร้อมแผนภาพ ตาราง และ Interactive Flashcards',
      year: meta.year || 'Year 2',
      term: meta.term || 'Final',
      accentHue: Number.isFinite(meta.accentHue) ? meta.accentHue : 192,
      tags: Array.isArray(meta.tags) ? meta.tags : [meta.code || 'AI', 'AI Summary'],
      defaultDoc: docs[0]?.id || null,
      hasGraph: false,
      graphHtmlPath: null,
      graphJsonPath: null,
      searchNodesPath: null,
      hasFlashcards: flashcardsCount > 0,
      flashcardsPath: null,
      flashcardDocId: firstDocWithCards?.id || null,
      localFlashcardsData,
      isLocalSubject: true,
      hasLocalDrafts: true,
      quickLinks: docs.slice(0, 4).map((d) => ({ label: d.shortTitle, docId: d.id })),
      youtubeTitles: {},
      stats: {
        docs: docs.length,
        images: 0,
        words: docs.reduce((acc, d) => acc + (d.words || 0), 0),
        flashcards: flashcardsCount,
      },
      docs,
    });
  }

  base.subjects = mergedSubjects;
  base.totals = {
    subjects: mergedSubjects.length,
    docs: mergedSubjects.reduce((acc, s) => acc + (s.stats?.docs ?? (s.docs?.length || 0)), 0),
    images: mergedSubjects.reduce((acc, s) => acc + (s.stats?.images ?? 0), 0),
    flashcards: mergedSubjects.reduce((acc, s) => acc + (s.stats?.flashcards ?? 0), 0),
  };

  return base;
}
