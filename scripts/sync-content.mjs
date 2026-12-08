import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(webRoot, '..');
const artifactDir = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/fd9fa1e8-4226-4c2f-ac14-3138c3540813';

if (!fs.existsSync(path.join(repoRoot, 'README_MASTER_INDEX.md'))) {
  console.log('[sync-content] Workspace sources absent; using committed public/ assets.');
  process.exit(0);
}

const subjectRoot = path.join(webRoot, 'public', 'subjects', 'microanatomy');
if (!fs.existsSync(path.join(subjectRoot, 'subject.json'))) {
  console.log('[sync-content] microanatomy not active in public/subjects; skipping.');
  process.exit(0);
}
const outImages = path.join(subjectRoot, 'images');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function normalizeMicroanatomyMarkdown(rawText) {
  let out = rawText;

  out = out.replace(
    /(?:file:\/\/)?\/home\/antigravity\/\.gemini\/jetski\/brain\/[^)\s]*\/images\/(ch0[1-5]_[A-Za-z0-9_.-]+)\.png/g,
    'images/dtan212/$1.webp'
  );
  out = out.replace(
    /(?:file:\/\/)?\/home\/antigravity\/\.gemini\/jetski\/brain\/[^)\s]*\/images\/(ch(?:08|09|1[0-4])_[A-Za-z0-9_.-]+)\.png/g,
    'images/dtan203/$1.webp'
  );
  out = out.replace(
    /(?:file:\/\/\/home\/antigravity\/microanatomy_final\/|\.\.\/|\.\/)?assets\/images\/(dtan212|dtan203)\/([A-Za-z0-9_.-]+)\.png/g,
    'images/$1/$2.webp'
  );
  out = out.replace(
    /file:\/\/\/home\/antigravity\/\.gemini\/[^)\s]*\/Microanatomy_Final_High_Yield_Master_Guide\.md(?:#[^)\s]*)?/g,
    'master-guide.md'
  );
  out = out.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/README_MASTER_INDEX\.md(?:#[^)\s]*)?/g,
    'README_MASTER_INDEX.md'
  );
  out = out.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/(summaries_dtan212_tissues|summaries_dtan203_organs|youtube_transcripts_dtan212)\/([A-Za-z0-9_.-]+\.md)(?:#[^)\s]*)?/g,
    '$1/$2'
  );
  out = out.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/graphify-out\/(?:GRAPH_REPORT\.md|wiki\/[A-Za-z0-9_.-]+\.md)/g,
    'graphify/GRAPH_REPORT.md'
  );
  out = out.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/graphify-out\/graph\.html/g,
    '#subject=microanatomy&view=graph'
  );
  out = out.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/graphify-out\/graph\.json/g,
    './subjects/microanatomy/graphify/graph.json'
  );
  out = out.replace(
    /file:\/\/\/home\/antigravity\/microanatomy_final\/raw_sources\/[^)\s]*\/([A-Za-z0-9_.-]+\.pdf)/g,
    '#raw-source:$1'
  );

  return out;
}

function copyFile(src, dst, { normalizeMd = false } = {}) {
  ensureDir(path.dirname(dst));
  if (normalizeMd) {
    const raw = fs.readFileSync(src, 'utf-8');
    fs.writeFileSync(dst, normalizeMicroanatomyMarkdown(raw), 'utf-8');
  } else {
    fs.copyFileSync(src, dst);
  }
}

function copyDirMarkdown(srcDir, dstDir) {
  if (!fs.existsSync(srcDir)) return 0;
  ensureDir(dstDir);
  let count = 0;
  for (const name of fs.readdirSync(srcDir).sort()) {
    const src = path.join(srcDir, name);
    if (!fs.statSync(src).isFile() || !name.toLowerCase().endsWith('.md')) continue;
    copyFile(src, path.join(dstDir, name), { normalizeMd: true });
    count++;
  }
  return count;
}

function copyDirImages(srcDir, dstDir) {
  if (!fs.existsSync(srcDir)) return 0;
  ensureDir(dstDir);
  let copied = 0;
  for (const name of fs.readdirSync(srcDir).sort()) {
    const src = path.join(srcDir, name);
    if (!fs.statSync(src).isFile() || !name.toLowerCase().endsWith('.png')) continue;
    const stem = name.replace(/\.png$/i, '');
    const dstWebp = path.join(dstDir, `${stem}.webp`);
    const dstPng = path.join(dstDir, name);
    if (fs.existsSync(dstWebp) || fs.existsSync(dstPng)) continue;
    copyFile(src, dstPng);
    copied++;
  }
  return copied;
}

ensureDir(subjectRoot);
ensureDir(outImages);

let docCount = 0;

const masterGuideSrc = path.join(artifactDir, 'Microanatomy_Final_High_Yield_Master_Guide.md');
if (fs.existsSync(masterGuideSrc)) {
  copyFile(masterGuideSrc, path.join(subjectRoot, 'master-guide.md'), { normalizeMd: true });
  docCount++;
}

const readmeSrc = path.join(repoRoot, 'README_MASTER_INDEX.md');
if (fs.existsSync(readmeSrc)) {
  copyFile(readmeSrc, path.join(subjectRoot, 'README_MASTER_INDEX.md'), { normalizeMd: true });
  docCount++;
}

docCount += copyDirMarkdown(
  path.join(repoRoot, 'summaries_dtan212_tissues'),
  path.join(subjectRoot, 'summaries_dtan212_tissues')
);
docCount += copyDirMarkdown(
  path.join(repoRoot, 'youtube_transcripts_dtan212'),
  path.join(subjectRoot, 'youtube_transcripts_dtan212')
);
docCount += copyDirMarkdown(
  path.join(repoRoot, 'summaries_dtan203_organs'),
  path.join(subjectRoot, 'summaries_dtan203_organs')
);

const graphDir = path.join(repoRoot, 'graphify-out');
const outGraph = path.join(subjectRoot, 'graphify');
for (const fname of ['GRAPH_REPORT.md', 'graph.json', 'graph.html']) {
  const src = path.join(graphDir, fname);
  if (fs.existsSync(src)) {
    copyFile(src, path.join(outGraph, fname), { normalizeMd: fname.endsWith('.md') });
    if (fname.endsWith('.md')) docCount++;
  }
}

const d212New = copyDirImages(path.join(repoRoot, 'assets', 'images', 'dtan212'), path.join(outImages, 'dtan212'));
const d203New = copyDirImages(path.join(repoRoot, 'assets', 'images', 'dtan203'), path.join(outImages, 'dtan203'));

console.log(
  `[sync-content] Synced microanatomy: ${docCount} normalized docs, ${d212New} new dtan212 PNG(s), ${d203New} new dtan203 PNG(s)`
);
