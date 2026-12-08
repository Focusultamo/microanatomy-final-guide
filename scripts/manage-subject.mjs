import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRegistry } from './build-registry.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.resolve(__dirname, '..');
const subjectsRoot = path.join(webRoot, 'public', 'subjects');

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'raw_sources', 'web_reader', '.agents']);

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = 'true';
      }
    } else {
      positional.push(a);
    }
  }
  return { positional, flags };
}

function printUsage() {
  console.log(`Usage:
  node scripts/manage-subject.mjs list
  node scripts/manage-subject.mjs add --slug <slug> --title "<Title>" [--code "<Code>"] [--subtitle "..."] [--year "Year 2"] [--term "Final"] [--monogram "AB"] [--hue 192] [--from "/path/to/dir_or_md"]
  node scripts/manage-subject.mjs remove <slug>`);
}

function copyDirContents(srcDir, dstSubjectDir) {
  let mdCount = 0;
  let imgCount = 0;

  function walk(curDir) {
    for (const entry of fs.readdirSync(curDir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue;
      const srcPath = path.join(curDir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'graphify-out') {
          const gDst = path.join(dstSubjectDir, 'graphify');
          fs.mkdirSync(gDst, { recursive: true });
          for (const gf of ['GRAPH_REPORT.md', 'graph.json', 'graph.html']) {
            const gSrc = path.join(srcPath, gf);
            if (fs.existsSync(gSrc)) {
              fs.copyFileSync(gSrc, path.join(gDst, gf));
              if (gf.endsWith('.md')) mdCount++;
            }
          }
          continue;
        }
        walk(srcPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        const rel = path.relative(srcDir, srcPath).split(path.sep).join('/');
        if (ext === '.md') {
          const dst = path.join(dstSubjectDir, rel);
          fs.mkdirSync(path.dirname(dst), { recursive: true });
          fs.copyFileSync(srcPath, dst);
          mdCount++;
        } else if (rel === 'flashcards.json') {
          const dst = path.join(dstSubjectDir, 'flashcards.json');
          fs.mkdirSync(path.dirname(dst), { recursive: true });
          fs.copyFileSync(srcPath, dst);
        } else if (IMAGE_EXTS.has(ext)) {
          const imgRel = rel.replace(/^(?:assets\/images\/|images\/)/i, '');
          const dst = path.join(dstSubjectDir, 'images', imgRel);
          fs.mkdirSync(path.dirname(dst), { recursive: true });
          fs.copyFileSync(srcPath, dst);
          imgCount++;
        }
      }
    }
  }

  walk(srcDir);
  return { mdCount, imgCount };
}

const { positional, flags } = parseArgs(process.argv.slice(2));
const cmd = positional[0];

if (!cmd || cmd === '--help' || cmd === '-h') {
  printUsage();
  process.exit(0);
}

if (cmd === 'list') {
  const reg = buildRegistry();
  for (const s of reg.subjects) {
    const fcNote = s.hasFlashcards ? ` · ${s.stats.flashcards} flashcards` : '';
    console.log(`- ${s.slug} | ${s.code} | ${s.title} (${s.year} · ${s.term}) — ${s.stats.docs} docs, ${s.stats.images} images${fcNote}${s.hasGraph ? ' + Graph' : ''}`);
  }
  process.exit(0);
}

if (cmd === 'add') {
  const slug = (flags.slug || '').trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.error(`Error: invalid --slug "${slug}". Use lowercase letters, numbers, and hyphens only (e.g. pharmacology).`);
    process.exit(1);
  }
  const title = (flags.title || slug).trim();
  const code = (flags.code || slug.toUpperCase()).trim();
  const subtitle = (flags.subtitle || `High-Yield Exam Summary — ${code}`).trim();
  const description = (flags.description || `สรุปเนื้อหาเชิงลึกและเก็งข้อสอบวิชา ${title} (${code})`).trim();
  const year = (flags.year || 'Year 2').trim();
  const term = (flags.term || 'Final').trim();
  const monogram = (flags.monogram || slug.replace(/[^a-z0-9]/g, '').slice(0, 2).toUpperCase() || 'HY').slice(0, 3);
  const accentHue = Number.isFinite(Number(flags.hue)) ? Number(flags.hue) : 192;

  const subjDir = path.join(subjectsRoot, slug);
  fs.mkdirSync(subjDir, { recursive: true });

  const subjectJson = {
    slug,
    code,
    monogram,
    title,
    subtitle,
    description,
    year,
    term,
    accentHue,
    tags: [code, year, term],
    groupOrder: ['Core Overview', 'Summary Notes', 'Graphify Knowledge Graph'],
  };
  fs.writeFileSync(path.join(subjDir, 'subject.json'), JSON.stringify(subjectJson, null, 2), 'utf-8');

  let imported = { mdCount: 0, imgCount: 0 };
  if (flags.from) {
    const src = path.resolve(flags.from);
    if (!fs.existsSync(src)) {
      console.error(`Error: --from path does not exist: ${src}`);
      process.exit(1);
    }
    const stat = fs.statSync(src);
    if (stat.isFile() && src.toLowerCase().endsWith('.md')) {
      const dstName = `01_${path.basename(src)}`;
      fs.copyFileSync(src, path.join(subjDir, dstName));
      imported.mdCount = 1;
    } else if (stat.isDirectory()) {
      imported = copyDirContents(src, subjDir);
    }
  }

  if (imported.mdCount === 0) {
    const starterMd = `# ${title} (${code})\n\nสรุป High-Yield เตรียมสอบวิชา **${title}** (${year} · ${term})\n\n## 1. Exam Blueprint & High-Yield Overview\n\nเพิ่มหัวข้อ กลไก ตารางเปรียบเทียบ สมการ KaTeX และแผนภาพ Mermaid ในไฟล์ \`.md\` ภายใต้โฟลเดอร์ \`public/subjects/${slug}/\` แล้วรัน \`npm run build\` เพื่ออัปเดตหน้าเว็บได้เลยครับ\n`;
    fs.writeFileSync(path.join(subjDir, '01_overview.md'), starterMd, 'utf-8');
    imported.mdCount = 1;
  }

  console.log(`[manage-subject] Added subject "${slug}" (${imported.mdCount} md, ${imported.imgCount} images)`);
  buildRegistry();
  process.exit(0);
}

if (cmd === 'remove') {
  const slug = (positional[1] || flags.slug || '').trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.error(`Error: provide a valid subject slug to remove.`);
    process.exit(1);
  }
  const subjDir = path.join(subjectsRoot, slug);
  if (!fs.existsSync(subjDir)) {
    console.error(`Error: subject "${slug}" does not exist in public/subjects/`);
    process.exit(1);
  }
  fs.rmSync(subjDir, { recursive: true, force: true });
  console.log(`[manage-subject] Removed subject "${slug}"`);
  buildRegistry();
  process.exit(0);
}

printUsage();
process.exit(1);
