# High-Yield Summary — Multi-Subject Study Atlas

Modular Progressive Web App (PWA) reader and subject hub for organizing high-yield exam summaries (Markdown, KaTeX math, Mermaid diagrams, slide carousels, YouTube timestamp pop-out player, and Graphify Knowledge Graphs).

Live site: https://focusultamo.github.io/microanatomy-final-guide/

## Platform Directory Layout

```text
public/subjects/
├── registry.json                # Auto-generated master index for Home Hub & search
└── <slug>/                      # One folder per subject (e.g., microanatomy/)
    ├── subject.json             # Metadata, monogram, accentHue, quickLinks, group rules
    ├── *.md                     # High-yield Markdown summaries & sub-folders
    ├── images/                  # Local images & diagrams referenced by Markdown
    └── graphify/                # Optional Graphify report, graph.json & graph.html
```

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

After editing or copying `.md` files manually into any `public/subjects/<slug>/` folder, regenerate `public/subjects/registry.json`:

```bash
npm run registry
```

## Development & Production Build

```bash
npm run dev -- --host 0.0.0.0 --port 5173
npm run build
```
