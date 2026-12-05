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
const outImages = path.join(subjectRoot, 'images');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(src, dst, skipIfExists = false) {
  if (skipIfExists && fs.existsSync(dst)) return;
  ensureDir(path.dirname(dst));
  fs.copyFileSync(src, dst);
}

function copyDirFiles(srcDir, dstDir, filterExt, skipIfExists = false) {
  if (!fs.existsSync(srcDir)) return [];
  ensureDir(dstDir);
  const copied = [];
  for (const name of fs.readdirSync(srcDir).sort()) {
    const src = path.join(srcDir, name);
    if (!fs.statSync(src).isFile()) continue;
    if (filterExt && !name.toLowerCase().endsWith(filterExt)) continue;
    copyFile(src, path.join(dstDir, name), skipIfExists);
    copied.push(name);
  }
  return copied;
}

ensureDir(subjectRoot);
ensureDir(outImages);

let docCount = 0;

const masterGuideSrc = path.join(artifactDir, 'Microanatomy_Final_High_Yield_Master_Guide.md');
if (fs.existsSync(masterGuideSrc)) {
  copyFile(masterGuideSrc, path.join(subjectRoot, 'master-guide.md'));
  docCount++;
}

const readmeSrc = path.join(repoRoot, 'README_MASTER_INDEX.md');
if (fs.existsSync(readmeSrc)) {
  copyFile(readmeSrc, path.join(subjectRoot, 'README_MASTER_INDEX.md'));
  docCount++;
}

docCount += copyDirFiles(
  path.join(repoRoot, 'summaries_dtan212_tissues'),
  path.join(subjectRoot, 'summaries_dtan212_tissues'),
  '.md'
).length;

docCount += copyDirFiles(
  path.join(repoRoot, 'youtube_transcripts_dtan212'),
  path.join(subjectRoot, 'youtube_transcripts_dtan212'),
  '.md'
).length;

docCount += copyDirFiles(
  path.join(repoRoot, 'summaries_dtan203_organs'),
  path.join(subjectRoot, 'summaries_dtan203_organs'),
  '.md'
).length;

const graphDir = path.join(repoRoot, 'graphify-out');
const outGraph = path.join(subjectRoot, 'graphify');
for (const fname of ['GRAPH_REPORT.md', 'graph.json', 'graph.html']) {
  const src = path.join(graphDir, fname);
  if (fs.existsSync(src)) {
    copyFile(src, path.join(outGraph, fname));
    if (fname.endsWith('.md')) docCount++;
  }
}

const artImgs = copyDirFiles(path.join(artifactDir, 'images'), path.join(outImages, 'artifact'), '.png', true);
const d212Imgs = copyDirFiles(path.join(repoRoot, 'assets', 'images', 'dtan212'), path.join(outImages, 'dtan212'), '.png', true);
const d203Imgs = copyDirFiles(path.join(repoRoot, 'assets', 'images', 'dtan203'), path.join(outImages, 'dtan203'), '.png', true);

console.log(
  `[sync-content] Synced microanatomy: ${docCount} docs, ${artImgs.length} artifact PNGs, ${d212Imgs.length} dtan212 PNGs, ${d203Imgs.length} dtan203 PNGs`
);
