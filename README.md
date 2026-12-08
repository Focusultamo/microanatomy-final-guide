# High-Yield Summary — Multi-Subject Study Atlas

Modular Progressive Web App (PWA) reader and subject hub for organizing high-yield exam summaries (Markdown, lazy KaTeX math, lazy Mermaid diagrams, WebP slide carousels, YouTube timestamp pop-out player, and Graphify Knowledge Graphs).

Live site: https://focusultamo.github.io/microanatomy-final-guide/

## Platform Directory Layout

```text
public/subjects/
├── registry.json                # Minified master index for Home Hub & search
└── <slug>/                      # One folder per subject (e.g., microanatomy/)
    ├── subject.json             # Metadata, monogram, accentHue, quickLinks, group rules
    ├── *.md                     # High-yield Markdown summaries & sub-folders
    ├── images/                  # WebP diagrams referenced by Markdown
    └── graphify/                # Optional report, graph.json, search-nodes.json & graph.html
```

## Architecture & Performance Pipeline

- **WebP Image Pipeline (`npm run optimize:images`)**: Resizes oversized diagrams (`>1600 px`), composites alpha onto white, converts PNG/JPG assets to WebP (`quality=85, method=6`), removes redundant raster copies, and rewrites `.md` image links to `.webp` (`145` diagrams compressed from `57.45 MB` to `23.01 MB`).
- **Lazy Code Splitting & WOFF2-Only KaTeX**: `markdownRenderer.js`, `katex`, and `mermaid` load dynamically on demand (keeping the entry JS bundle minimal). Build configuration strips legacy `.woff`/`.ttf` KaTeX font rules in favor of `.woff2` with `font-display: swap`.
- **Slim Graph Search (`graphify/search-nodes.json`)**: `npm run registry` emits a deduplicated, lightweight `search-nodes.json` (`114.6 KB`, `825` nodes) for instant `⌘K` / `Ctrl+K` cross-subject search without downloading the full `1.8 MB` `graph.json`.
- **Runtime Caching & Responsiveness**: `main.js` and `markdownRenderer.js` use LRU caches (12 rendered documents, 80 Mermaid SVGs), `AbortController` fetch cancellation, pre-indexed search haystacks, debounced filtering, and `sw.js` (`highyield-hub-v6`) with bounded media cache trimming (`120` items max).

## Managing Subjects

List all indexed subjects and rebuild `public/subjects/registry.json`:

```bash
npm run subject:list
```

Add a new subject (optionally importing a folder of Markdown/images/graphify or a single `.md` file):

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

After adding or updating images, chapters, or `subject.json`, run:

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
