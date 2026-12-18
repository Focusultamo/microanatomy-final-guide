import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRegistry } from './build-registry.mjs';
import { buildSafeSlug, countMarkdownWords } from '../src/localSubjectsStore.js';
import { buildHighYieldPrompts, parseAiStudioOutput } from '../src/aiStudioEngine.js';
import { mergeSubjectJson, mergeFlashcardsJson } from '../src/githubPublisher.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const subjectsRoot = path.join(webRoot, 'public', 'subjects');

async function main() {
  const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY secret in repository settings');
  }

  const rawSlug = String(process.env.INPUT_SUBJECT_SLUG || '').trim();
  const subjectCode = String(process.env.INPUT_SUBJECT_CODE || 'COURSE').trim().toUpperCase();
  const subjectTitle = String(process.env.INPUT_SUBJECT_TITLE || 'High-Yield Subject').trim();
  const chapterTitle = String(process.env.INPUT_CHAPTER_TITLE || 'AI Lecture Summary').trim();
  const chapterGroup = String(process.env.INPUT_CHAPTER_GROUP || 'AI High-Yield Summaries').trim() || 'AI High-Yield Summaries';
  const depth = String(process.env.INPUT_DEPTH || 'standard').trim() || 'standard';
  const flashcardCount = Math.max(0, Number(process.env.INPUT_FLASHCARD_COUNT || 12) || 0);
  const model = String(process.env.INPUT_MODEL || 'gemini-2.5-flash').trim() || 'gemini-2.5-flash';
  const sourceText = String(process.env.INPUT_SOURCE_TEXT || '').trim();
  const extraInstructions = String(process.env.INPUT_EXTRA_INSTRUCTIONS || '').trim();

  if (!sourceText) {
    throw new Error('INPUT_SOURCE_TEXT must not be empty');
  }

  const slug = buildSafeSlug(rawSlug || `${subjectCode} ${subjectTitle}`, 'subject');
  const docId = buildSafeSlug(chapterTitle, 'doc');
  const chapterId = buildSafeSlug(docId, 'ch');
  const relPath = `chapters/${docId}.md`;

  const { systemPrompt, userPrompt } = buildHighYieldPrompts({
    subjectCode,
    subjectTitle,
    chapterTitle,
    chapterId,
    depth,
    includeTables: true,
    includeMermaid: true,
    includeTraps: true,
    includeFlashcards: flashcardCount > 0,
    flashcardCount,
    sourceText,
    extraInstructions,
    hasAttachments: false,
  });

  console.log(`[generate-summary-ci] Calling Gemini model=${model} for ${slug}/${relPath}...`);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 16384,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API HTTP ${res.status}: ${errText.slice(0, 400)}`);
  }

  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const rawText = parts
    .filter((p) => p?.thought !== true && typeof p?.text === 'string')
    .map((p) => p.text)
    .join('');

  if (!rawText.trim()) {
    throw new Error('Gemini API returned empty content');
  }

  const parsed = parseAiStudioOutput(rawText, {
    chapterId,
    chapterLabel: chapterTitle,
    shortTitle: chapterTitle,
  });

  const subjDir = path.join(subjectsRoot, slug);
  const chapterFullPath = path.join(subjDir, relPath);
  fs.mkdirSync(path.dirname(chapterFullPath), { recursive: true });
  fs.writeFileSync(chapterFullPath, `${parsed.markdown.trimEnd()}\n`, 'utf-8');

  const subjectJsonPath = path.join(subjDir, 'subject.json');
  const existingSubjectMeta = fs.existsSync(subjectJsonPath)
    ? JSON.parse(fs.readFileSync(subjectJsonPath, 'utf-8'))
    : null;

  const subjectObj = {
    slug,
    code: subjectCode,
    title: subjectTitle,
  };
  const docObj = {
    id: docId,
    title: (parsed.markdown.match(/^#\s+(.+)$/m)?.[1] || chapterTitle).trim(),
    shortTitle: chapterTitle,
    group: chapterGroup,
    badge: 'AI',
    order: 900,
    relPath,
    words: countMarkdownWords(parsed.markdown),
  };

  const mergedSubject = mergeSubjectJson(existingSubjectMeta, {
    subject: subjectObj,
    doc: docObj,
    hasFlashcards: parsed.flashcards.length > 0 || Boolean(existingSubjectMeta?.flashcardDocId),
  });
  fs.writeFileSync(subjectJsonPath, `${JSON.stringify(mergedSubject, null, 2)}\n`, 'utf-8');

  if (parsed.flashcards.length > 0) {
    const flashcardsPath = path.join(subjDir, 'flashcards.json');
    const existingDeck = fs.existsSync(flashcardsPath)
      ? JSON.parse(fs.readFileSync(flashcardsPath, 'utf-8'))
      : null;
    const mergedDeck = mergeFlashcardsJson(existingDeck, {
      subject: mergedSubject,
      chapterMeta: parsed.chapterMeta,
      cards: parsed.flashcards,
    });
    fs.writeFileSync(flashcardsPath, `${JSON.stringify(mergedDeck, null, 2)}\n`, 'utf-8');
  }

  buildRegistry();
  console.log(
    `[generate-summary-ci] Wrote ${slug}/${relPath} (${docObj.words} words, ${parsed.flashcards.length} flashcards)`
  );
}

main().catch((err) => {
  console.error('[generate-summary-ci] Fatal error:', err);
  process.exit(1);
});
