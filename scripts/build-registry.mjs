import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const subjectsRoot = path.join(webRoot, 'public', 'subjects');

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif']);

function walkFiles(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, baseDir));
    } else if (entry.isFile()) {
      results.push(path.relative(baseDir, fullPath).split(path.sep).join('/'));
    }
  }
  return results.sort();
}

function extractHeadings(mdText) {
  const lines = mdText.split(/\r?\n/);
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

function countWords(mdText) {
  const cleaned = mdText.replace(/```[\s\S]*?```/g, ' ').replace(/[#*`>|_\-\[\]()]/g, ' ').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function prettyName(name) {
  return name
    .replace(/\.md$/i, '')
    .replace(/^\d+[_-]?/, '')
    .replace(/[_-]+/g, ' ')
    .trim();
}

function makeDocId(relPath, idx) {
  const clean = relPath
    .replace(/\.md$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return clean || `doc-${idx + 1}`;
}

export function buildRegistry() {
  fs.mkdirSync(subjectsRoot, { recursive: true });
  const entries = fs
    .readdirSync(subjectsRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => d.name)
    .sort();

  const subjects = [];
  let totalDocs = 0;
  let totalImages = 0;

  for (const slug of entries) {
    const subjDir = path.join(subjectsRoot, slug);
    const metaPath = path.join(subjDir, 'subject.json');
    let meta = {};
    if (fs.existsSync(metaPath)) {
      meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
    }

    const allFiles = walkFiles(subjDir);
    const mdFiles = allFiles.filter((f) => f.toLowerCase().endsWith('.md'));
    const imageFiles = allFiles.filter((f) => IMAGE_EXTS.has(path.extname(f).toLowerCase()));

    const folderGroups = meta.folderGroups || {};
    const docOverrides = meta.docOverrides || {};
    const groupOrder = Array.isArray(meta.groupOrder) ? meta.groupOrder : [];

    const docs = [];
    const seenIds = new Set();

    mdFiles.forEach((relPath, idx) => {
      const fullPath = path.join(subjDir, relPath);
      const mdText = fs.readFileSync(fullPath, 'utf-8');
      const headings = extractHeadings(mdText);
      const h1 = headings.find((h) => h.level === 1)?.text || '';
      const ov = docOverrides[relPath] || {};

      let id = ov.id || makeDocId(relPath, idx);
      while (seenIds.has(id)) {
        id = `${id}-${idx + 1}`;
      }
      seenIds.add(id);

      const topFolder = relPath.includes('/') ? relPath.split('/')[0] : '';
      const inferredGroup = topFolder
        ? folderGroups[topFolder] || topFolder.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
        : 'Summary Notes';

      const baseName = path.basename(relPath, '.md');
      const numMatch = baseName.match(/^(\d+)/);
      const inferredBadge = numMatch ? numMatch[1].padStart(2, '0') : 'DOC';
      const inferredOrder = numMatch ? Number(numMatch[1]) : 500 + idx;

      docs.push({
        id,
        title: ov.title || h1 || prettyName(baseName) || baseName,
        shortTitle: ov.shortTitle || prettyName(baseName) || h1 || baseName,
        group: ov.group || inferredGroup,
        badge: ov.badge || inferredBadge,
        order: ov.order ?? inferredOrder,
        path: `./subjects/${slug}/${relPath}`,
        relPath,
        words: countWords(mdText),
        headings,
      });
    });

    docs.sort((a, b) => {
      const ga = groupOrder.indexOf(a.group);
      const gb = groupOrder.indexOf(b.group);
      const rankA = ga === -1 ? 999 : ga;
      const rankB = gb === -1 ? 999 : gb;
      if (rankA !== rankB) return rankA - rankB;
      if (a.group !== b.group) return a.group.localeCompare(b.group);
      if (a.order !== b.order) return a.order - b.order;
      return a.relPath.localeCompare(b.relPath);
    });

    const hasGraph = fs.existsSync(path.join(subjDir, 'graphify', 'graph.html'));
    const hasGraphJson = fs.existsSync(path.join(subjDir, 'graphify', 'graph.json'));

    const code = meta.code || slug.toUpperCase();
    const monogram =
      meta.monogram ||
      slug
        .replace(/[^a-zA-Z0-9]/g, '')
        .slice(0, 2)
        .toUpperCase() ||
      'HY';

    const defaultDoc =
      (meta.defaultDoc && docs.some((d) => d.id === meta.defaultDoc) && meta.defaultDoc) ||
      docs[0]?.id ||
      null;

    const subjectObj = {
      slug,
      code,
      monogram,
      title: meta.title || prettyName(slug),
      subtitle: meta.subtitle || '',
      description: meta.description || '',
      year: meta.year || 'Year 2',
      term: meta.term || 'Final',
      accentHue: Number.isFinite(meta.accentHue) ? meta.accentHue : 192,
      tags: Array.isArray(meta.tags) ? meta.tags : [code],
      defaultDoc,
      hasGraph,
      graphHtmlPath: hasGraph ? `./subjects/${slug}/graphify/graph.html` : null,
      graphJsonPath: hasGraphJson ? `./subjects/${slug}/graphify/graph.json` : null,
      quickLinks: Array.isArray(meta.quickLinks) ? meta.quickLinks : [],
      youtubeTitles: meta.youtubeTitles || {},
      stats: {
        docs: docs.length,
        images: imageFiles.length,
        words: docs.reduce((acc, d) => acc + d.words, 0),
      },
      docs,
    };

    subjects.push(subjectObj);
    totalDocs += docs.length;
    totalImages += imageFiles.length;
  }

  const registry = {
    generatedAt: new Date().toISOString(),
    platform: {
      title: 'High-Yield Summary',
      subtitle: 'คลังสรุปเตรียมสอบเชิงลึกทุกวิชา — อ่านง่ายบน iPad พร้อม KaTeX, Mermaid, Slides & Knowledge Graph',
    },
    totals: {
      subjects: subjects.length,
      docs: totalDocs,
      images: totalImages,
    },
    subjects,
  };

  const outPath = path.join(subjectsRoot, 'registry.json');
  fs.writeFileSync(outPath, JSON.stringify(registry, null, 2), 'utf-8');
  console.log(
    `[build-registry] Indexed ${subjects.length} subject(s), ${totalDocs} doc(s), ${totalImages} image(s) -> public/subjects/registry.json`
  );
  return registry;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  buildRegistry();
}
