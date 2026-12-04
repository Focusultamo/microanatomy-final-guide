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

const outContent = path.join(webRoot, 'public', 'content');
const outImages = path.join(webRoot, 'public', 'images');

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

ensureDir(outContent);
ensureDir(outImages);

const catalogDocs = [];

// 1. Master Guide (primary view)
const masterGuideSrc = path.join(artifactDir, 'Microanatomy_Final_High_Yield_Master_Guide.md');
if (fs.existsSync(masterGuideSrc)) {
  copyFile(masterGuideSrc, path.join(outContent, 'master-guide.md'));
  const text = fs.readFileSync(masterGuideSrc, 'utf-8');
  catalogDocs.push({
    id: 'master-guide',
    title: 'Master High-Yield Guide (DTAN212 + DTAN203)',
    shortTitle: 'Master Guide (หน้าหลัก)',
    group: 'Core Overview',
    badge: 'MAIN',
    path: './content/master-guide.md',
    sourcePath: masterGuideSrc,
    headings: extractHeadings(text),
  });
}

// 2. README_MASTER_INDEX
const readmeSrc = path.join(repoRoot, 'README_MASTER_INDEX.md');
if (fs.existsSync(readmeSrc)) {
  copyFile(readmeSrc, path.join(outContent, 'README_MASTER_INDEX.md'));
  const text = fs.readFileSync(readmeSrc, 'utf-8');
  catalogDocs.push({
    id: 'master-index',
    title: 'Master Index & Source Directory (53 PDFs + YouTube)',
    shortTitle: 'สารบัญกลาง & แหล่งอ้างอิง',
    group: 'Core Overview',
    badge: 'INDEX',
    path: './content/README_MASTER_INDEX.md',
    sourcePath: readmeSrc,
    headings: extractHeadings(text),
  });
}

// 3. DTAN212 Tissues summaries
const dtan212Names = {
  '01_Bone_Tissue_and_Ossification.md': ['01', 'Bone Tissue & Ossification'],
  '02_Blood_Corpuscles.md': ['02', 'Blood Corpuscles'],
  '03_Hemopoiesis_and_Bone_Marrow.md': ['03', 'Hemopoiesis & Bone Marrow'],
  '04_Muscle_Tissue.md': ['04', 'Muscle Tissue'],
  '05_Nervous_Tissue.md': ['05', 'Nervous Tissue'],
  '06_DTAN212_Lab_Spotter_and_Mock_Exam.md': ['06', 'DTAN212 Lab Spotter & Mock (25 Q)'],
};

for (const name of copyDirFiles(path.join(repoRoot, 'summaries_dtan212_tissues'), path.join(outContent, 'summaries_dtan212_tissues'), '.md')) {
  const fullSrc = path.join(repoRoot, 'summaries_dtan212_tissues', name);
  const text = fs.readFileSync(fullSrc, 'utf-8');
  const [badge, shortTitle] = dtan212Names[name] || [name.slice(0, 2), name];
  catalogDocs.push({
    id: `dtan212-${name.replace(/\.md$/, '')}`,
    title: `DTAN212 — ${shortTitle}`,
    shortTitle,
    group: 'DTAN212 Tissues Final',
    badge,
    path: `./content/summaries_dtan212_tissues/${name}`,
    sourcePath: fullSrc,
    headings: extractHeadings(text),
  });
}

// 4. YouTube DTMU58 verbal notes
const ytNames = {
  '01_Bone_Lecture_Verbal_Notes.md': ['YT 01', 'Bone Tissue (2) Verbal Notes'],
  '02_Blood_Lecture_Verbal_Notes.md': ['YT 02', 'Blood Corpuscles Verbal Notes'],
  '03_Hemopoiesis_Lecture_Verbal_Notes.md': ['YT 03', 'Hemopoiesis Verbal Notes'],
  '04_Muscle_Lecture_Verbal_Notes.md': ['YT 04', 'Muscle Tissue Verbal Notes'],
  '05_Nervous_Part1_and_Part2_Verbal_Notes.md': ['YT 05', 'Nervous (Pt 1 & 2) Verbal Notes'],
};

for (const name of copyDirFiles(path.join(repoRoot, 'youtube_transcripts_dtan212'), path.join(outContent, 'youtube_transcripts_dtan212'), '.md')) {
  const fullSrc = path.join(repoRoot, 'youtube_transcripts_dtan212', name);
  const text = fs.readFileSync(fullSrc, 'utf-8');
  const [badge, shortTitle] = ytNames[name] || ['YT', name];
  catalogDocs.push({
    id: `yt-${name.replace(/\.md$/, '')}`,
    title: `@DTMU58 — ${shortTitle}`,
    shortTitle,
    group: '@DTMU58 YouTube Lectures',
    badge,
    path: `./content/youtube_transcripts_dtan212/${name}`,
    sourcePath: fullSrc,
    headings: extractHeadings(text),
  });
}

// 5. DTAN203 Organs summaries
const dtan203Names = {
  '08_GI_Tract_Esophagus_Stomach_Intestine.md': ['08', 'GI Tract (Esophagus–Intestine)'],
  '09_Pancreas_Liver_Gallbladder.md': ['09', 'Pancreas, Liver & Gallbladder'],
  '10_Urinary_System.md': ['10', 'Urinary System & Kidney'],
  '11_Female_Reproductive_System.md': ['11', 'Female Reproductive System'],
  '12_Male_Reproductive_System.md': ['12', 'Male Reproductive System'],
  '13_Organs_of_Special_Senses.md': ['13', 'Organs of Special Senses'],
  '14_Endocrine_Glands.md': ['14', 'Endocrine Glands'],
  '15_DTAN203_Lab_Final_Spotter_and_Mock_Exam.md': ['15', 'DTAN203 Labfinal 94p & Mock (20 Q)'],
};

for (const name of copyDirFiles(path.join(repoRoot, 'summaries_dtan203_organs'), path.join(outContent, 'summaries_dtan203_organs'), '.md')) {
  const fullSrc = path.join(repoRoot, 'summaries_dtan203_organs', name);
  const text = fs.readFileSync(fullSrc, 'utf-8');
  const [badge, shortTitle] = dtan203Names[name] || [name.slice(0, 2), name];
  catalogDocs.push({
    id: `dtan203-${name.replace(/\.md$/, '')}`,
    title: `DTAN203 — ${shortTitle}`,
    shortTitle,
    group: 'DTAN203 Organs Final',
    badge,
    path: `./content/summaries_dtan203_organs/${name}`,
    sourcePath: fullSrc,
    headings: extractHeadings(text),
  });
}

// 6. Graphify artifacts
const graphDir = path.join(repoRoot, 'graphify-out');
const outGraph = path.join(outContent, 'graphify');
for (const fname of ['GRAPH_REPORT.md', 'graph.json', 'graph.html']) {
  const src = path.join(graphDir, fname);
  if (fs.existsSync(src)) {
    copyFile(src, path.join(outGraph, fname));
  }
}
if (fs.existsSync(path.join(outGraph, 'GRAPH_REPORT.md'))) {
  const text = fs.readFileSync(path.join(outGraph, 'GRAPH_REPORT.md'), 'utf-8');
  catalogDocs.push({
    id: 'graphify-report',
    title: 'Graphify Knowledge Graph Audit Report',
    shortTitle: 'Graphify Audit Report',
    group: 'Graphify Knowledge Graph',
    badge: 'GRAPH',
    path: './content/graphify/GRAPH_REPORT.md',
    sourcePath: path.join(graphDir, 'GRAPH_REPORT.md'),
    headings: extractHeadings(text),
  });
}

// 7. Images (11 artifact + 96 workspace) - preserve optimized PNGs if already generated
const artImgs = copyDirFiles(path.join(artifactDir, 'images'), path.join(outImages, 'artifact'), '.png', true);
const d212Imgs = copyDirFiles(path.join(repoRoot, 'assets', 'images', 'dtan212'), path.join(outImages, 'dtan212'), '.png', true);
const d203Imgs = copyDirFiles(path.join(repoRoot, 'assets', 'images', 'dtan203'), path.join(outImages, 'dtan203'), '.png', true);

fs.writeFileSync(
  path.join(outContent, 'catalog.json'),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      docs: catalogDocs,
      counts: {
        docs: catalogDocs.length,
        artifactImages: artImgs.length,
        dtan212Images: d212Imgs.length,
        dtan203Images: d203Imgs.length,
      },
    },
    null,
    2
  ),
  'utf-8'
);

console.log(
  `[sync-content] Synced ${catalogDocs.length} docs, ${artImgs.length} artifact PNGs, ${d212Imgs.length} dtan212 PNGs, ${d203Imgs.length} dtan203 PNGs`
);
