# High-Yield Summary — Multi-Subject Study Atlas

Modular Progressive Web App (PWA) reader and subject hub for organizing high-yield exam summaries (Markdown, lazy Interactive Flashcard Quiz, Study Schedule Calendar planner, lazy KaTeX math, lazy Mermaid diagrams, WebP slide carousels, YouTube timestamp pop-out player, and Graphify Knowledge Graphs).

Live site: https://focusultamo.github.io/microanatomy-final-guide/

## Platform Directory Layout

```text
public/subjects/
├── registry.json                # Minified master index for Home Hub & search
└── <slug>/                      # One folder per subject (e.g., dtan202-essential-gross/)
    ├── subject.json             # Metadata, monogram, accentHue, quickLinks, group rules, flashcardDocId
    ├── flashcards.json          # Optional interactive Flashcard & MCQ prediction bank
    ├── *.md                     # High-yield Markdown summaries & sub-folders
    ├── images/                  # WebP diagrams referenced by Markdown & flashcards.json
    └── graphify/                # Optional report, graph.json, search-nodes.json & graph.html
```

## Architecture & Performance Pipeline

- **Hybrid AI High-Yield Summary Studio (`#studio` + `src/aiStudio.js`)**: In-browser multimodal studio using BYOK Google Gemini API (`x-goog-api-key` + SSE streaming) to turn lecture PDFs, slide images, or notes into High-Yield summaries (comparison tables, KaTeX, Mermaid diagrams, exam traps, and interactive Flashcards). Results save immediately into browser **IndexedDB** (`src/localSubjectsStore.js`) with offline `.json` backup/restore, and can be published straight to GitHub (`src/githubPublisher.js`) in a single atomic commit or PR.
- **Automated GitHub Actions Deployment (`.github/workflows/`)**:
  - `deploy-pages.yml`: Automatically rebuilds `public/subjects/registry.json`, builds Vite production assets, and deploys `dist/` to `gh-pages` whenever `main` is updated.
  - `ai-summarize-cloud.yml` + `scripts/generate-summary-ci.mjs`: Optional `workflow_dispatch` cloud pipeline using repository secret `GEMINI_API_KEY` to summarize text inputs and deploy directly to `gh-pages`.
- **Study Schedule Calendar (`#calendar` + `src/studyCalendar.js`)**: Lazy-loaded interactive monthly planner allowing students to add, edit, mark completed, and delete study sessions (subject from platform or custom, date, topic/chapter deep link, and hours) persisted offline in `localStorage`.
- **Interactive Flashcard Quiz (`flashcards.json` + `src/flashcardWidget.js`)**: Embedded ` ```flashcards ` fences at the bottom of chapters and dedicated subject quiz docs lazy-load `flashcardWidget.js` (supporting both remote `flashcards.json` and inline local IndexedDB cards) with 3D flip cards, Quiz MCQ mode, chapter/source/starred/unmastered filters, diagram lightbox preview, swipe/keyboard shortcuts, and `localStorage` mastery tracking.
- **WebP Image Pipeline (`npm run optimize:images`)**: Resizes oversized diagrams (`>1600 px`), composites alpha onto white, converts PNG/JPG assets to WebP (`quality=85, method=6`), removes redundant raster copies, and rewrites `.md` image links to `.webp`.
- **Lazy Code Splitting & WOFF2-Only KaTeX**: `aiStudio.js`, `markdownRenderer.js`, `flashcardWidget.js`, `studyCalendar.js`, `katex`, and `mermaid` load dynamically on demand (keeping the entry JS bundle minimal). Build configuration strips legacy `.woff`/`.ttf` KaTeX font rules in favor of `.woff2` with `font-display: swap`.
- **Runtime Caching & Responsiveness**: `main.js` and `markdownRenderer.js` use LRU caches (12 rendered documents, 80 Mermaid SVGs), `AbortController` fetch cancellation, pre-indexed search haystacks, debounced filtering, and `sw.js` (`highyield-hub-v9`) with bounded media cache trimming (`120` items max).

## Managing Subjects

List all indexed subjects and rebuild `public/subjects/registry.json`:

```bash
npm run subject:list
```

Add a new subject (optionally importing a folder of Markdown/images/flashcards.json/graphify or a single `.md` file):

```bash
npm run subject:add -- \
  --slug pathology \
  --code "PATH301" \
  --title "Pathology" \
  --subtitle "Systemic & General Pathology High-Yield" \
  --year "Year 3" \
  --term "Final" \
  --hue 156 \
  --from "/path/to/pathology_notes"
```

Remove a subject by slug and rebuild the platform index:

```bash
npm run subject:remove -- pathology
```

After adding or updating images, chapters, `flashcards.json`, or `subject.json`, run:

```bash
npm run optimize:images
npm run sync
npm run registry
```

## Development & Production Build

```bash
npm run dev -- --host 0.0.0.0 --port 5173
npm run build
```
