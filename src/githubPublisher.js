export const STORAGE_GITHUB_CFG = 'highyield_studio_github_cfg_v1';

export const DEFAULT_GITHUB_CONFIG = {
  owner: 'Focusultamo',
  repo: 'microanatomy-final-guide',
  branch: 'main',
  token: '',
  publishMode: 'direct', // 'direct' | 'pr'
};

export function loadGitHubConfig() {
  if (typeof localStorage === 'undefined') {
    return { ...DEFAULT_GITHUB_CONFIG };
  }
  try {
    const raw = localStorage.getItem(STORAGE_GITHUB_CFG);
    if (!raw) return { ...DEFAULT_GITHUB_CONFIG };
    const parsed = JSON.parse(raw);
    return {
      owner: String(parsed?.owner || DEFAULT_GITHUB_CONFIG.owner).trim() || DEFAULT_GITHUB_CONFIG.owner,
      repo: String(parsed?.repo || DEFAULT_GITHUB_CONFIG.repo).trim() || DEFAULT_GITHUB_CONFIG.repo,
      branch: String(parsed?.branch || DEFAULT_GITHUB_CONFIG.branch).trim() || DEFAULT_GITHUB_CONFIG.branch,
      token: String(parsed?.token || '').trim(),
      publishMode: parsed?.publishMode === 'pr' ? 'pr' : 'direct',
    };
  } catch {
    return { ...DEFAULT_GITHUB_CONFIG };
  }
}

export function saveGitHubConfig(cfg = {}) {
  if (typeof localStorage === 'undefined') return;
  const current = loadGitHubConfig();
  const next = {
    owner: String(cfg.owner ?? current.owner).trim() || DEFAULT_GITHUB_CONFIG.owner,
    repo: String(cfg.repo ?? current.repo).trim() || DEFAULT_GITHUB_CONFIG.repo,
    branch: String(cfg.branch ?? current.branch).trim() || DEFAULT_GITHUB_CONFIG.branch,
    token: typeof cfg.token === 'string' ? cfg.token.trim() : current.token,
    publishMode: (cfg.publishMode ?? current.publishMode) === 'pr' ? 'pr' : 'direct',
  };
  localStorage.setItem(STORAGE_GITHUB_CFG, JSON.stringify(next));
}

export function clearGitHubConfig() {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_GITHUB_CFG);
}

export function decodeBase64Utf8(b64) {
  const clean = String(b64 || '').replace(/\s+/g, '');
  if (!clean) return '';
  const bin = atob(clean);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8').decode(bytes);
}

export function mergeSubjectJson(existingMeta, { subject, doc, hasFlashcards = false }) {
  const existing = existingMeta && typeof existingMeta === 'object' ? { ...existingMeta } : {};
  const docOverrides = existing.docOverrides && typeof existing.docOverrides === 'object'
    ? { ...existing.docOverrides }
    : {};
  const folderGroups = existing.folderGroups && typeof existing.folderGroups === 'object'
    ? { ...existing.folderGroups }
    : {};
  const groupOrder = Array.isArray(existing.groupOrder) ? [...existing.groupOrder] : [];
  const quickLinks = Array.isArray(existing.quickLinks) ? [...existing.quickLinks] : [];

  const relPath = String(doc.relPath || `chapters/${doc.id}.md`).replace(/^\/+/, '');
  const groupName = String(doc.group || 'AI High-Yield Summaries').trim() || 'AI High-Yield Summaries';
  const topFolder = relPath.includes('/') ? relPath.split('/')[0] : '';

  if (topFolder && !folderGroups[topFolder]) {
    folderGroups[topFolder] = groupName;
  }
  if (!groupOrder.includes(groupName)) {
    groupOrder.push(groupName);
  }

  docOverrides[relPath] = {
    id: doc.id,
    shortTitle: doc.shortTitle || doc.title,
    group: groupName,
    badge: doc.badge || 'AI',
    order: doc.order ?? 900,
  };

  if (quickLinks.length < 4 && !quickLinks.some((q) => q.docId === doc.id)) {
    quickLinks.push({
      label: doc.shortTitle || doc.title,
      docId: doc.id,
    });
  }

  const tags = Array.isArray(existing.tags) && existing.tags.length
    ? existing.tags
    : Array.isArray(subject.tags) && subject.tags.length
      ? subject.tags
      : [subject.code || subject.slug];

  return {
    ...existing,
    slug: existing.slug || subject.slug,
    code: existing.code || subject.code || subject.slug.toUpperCase(),
    monogram: existing.monogram || subject.monogram || 'AI',
    title: existing.title || subject.title,
    subtitle: existing.subtitle || subject.subtitle || 'AI High-Yield Summary Deck',
    description:
      existing.description ||
      subject.description ||
      'สรุปเตรียมสอบเชิงลึกสร้างผ่าน AI High-Yield Studio',
    year: existing.year || subject.year || 'Year 2',
    term: existing.term || subject.term || 'Final',
    accentHue: Number.isFinite(existing.accentHue)
      ? existing.accentHue
      : Number.isFinite(subject.accentHue)
        ? subject.accentHue
        : 192,
    defaultDoc: existing.defaultDoc || doc.id,
    flashcardDocId: existing.flashcardDocId || (hasFlashcards ? doc.id : undefined),
    tags,
    groupOrder,
    folderGroups,
    docOverrides,
    quickLinks,
  };
}

export function mergeFlashcardsJson(existingDeck, { subject, chapterMeta, cards = [] }) {
  const existing = existingDeck && typeof existingDeck === 'object' ? { ...existingDeck } : {};
  const existingChapters = Array.isArray(existing.chapters) ? [...existing.chapters] : [];
  const existingCards = Array.isArray(existing.cards) ? [...existing.cards] : [];

  const chMap = new Map();
  for (const ch of existingChapters) {
    if (ch && ch.id) chMap.set(ch.id, { id: ch.id, label: ch.label || ch.id });
  }
  if (chapterMeta && chapterMeta.id) {
    chMap.set(chapterMeta.id, {
      id: chapterMeta.id,
      label: chapterMeta.label || chapterMeta.id,
    });
  }

  const cardMap = new Map();
  for (const c of existingCards) {
    if (c && c.id) cardMap.set(c.id, c);
  }
  for (const c of cards) {
    if (c && c.id) cardMap.set(c.id, c);
  }

  return {
    subjectSlug: existing.subjectSlug || subject.slug,
    title: existing.title || `${subject.title} — Interactive Flashcard & Exam Recall Deck`,
    subtitle:
      existing.subtitle ||
      'แฟลชการ์ดเก็งข้อสอบจาก High-Yield Summary & AI Studio',
    chapters: Array.from(chMap.values()),
    cards: Array.from(cardMap.values()),
  };
}

async function ghRequest(cfg, apiPath, options = {}) {
  const token = String(cfg?.token || '').trim();
  if (!token) {
    throw new Error('ยังไม่ได้ตั้งค่า GitHub Personal Access Token (เปิดตั้งค่าเพื่อใส่ Token)');
  }
  const url = `https://api.github.com${apiPath}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  });

  if (res.status === 204) return null;
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!res.ok) {
    const msg = data?.message || `HTTP ${res.status}`;
    if (res.status === 401) {
      throw new Error('GitHub Token ไม่ถูกต้องหรือหมดอายุ (HTTP 401)');
    }
    if (res.status === 403) {
      throw new Error(`GitHub Token ไม่มีสิทธิ์เพียงพอ (${msg}) — ต้องมีสิทธิ์ Contents: Read and write`);
    }
    if (res.status === 404) {
      throw new Error(`ไม่พบ Repo/Branch หรือไฟล์ใน GitHub (${msg})`);
    }
    throw new Error(`GitHub API Error (${res.status}): ${msg}`);
  }
  return data;
}

async function fetchRepoJsonIfExists(cfg, filePath) {
  const { owner, repo, branch } = cfg;
  const encodedPath = filePath
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  const token = String(cfg?.token || '').trim();
  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
      repo
    )}/contents/${encodedPath}?ref=${encodeURIComponent(branch)}`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
    }
  );
  if (res.status === 404) return null;
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`โหลดไฟล์ ${filePath} ไม่สำเร็จ (HTTP ${res.status}): ${errText.slice(0, 140)}`);
  }
  const fileMeta = await res.json();
  let rawText = '';
  if (fileMeta?.content) {
    rawText = decodeBase64Utf8(fileMeta.content);
  } else if (fileMeta?.sha) {
    const blob = await ghRequest(
      cfg,
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/blobs/${encodeURIComponent(
        fileMeta.sha
      )}`
    );
    rawText = decodeBase64Utf8(blob?.content || '');
  }
  try {
    return rawText ? JSON.parse(rawText) : null;
  } catch {
    return null;
  }
}

export async function testGitHubConnection(cfg) {
  const owner = String(cfg?.owner || '').trim();
  const repo = String(cfg?.repo || '').trim();
  const token = String(cfg?.token || '').trim();
  if (!owner || !repo || !token) {
    return { ok: false, error: 'กรุณากรอก Owner, Repo และ GitHub Token ให้ครบ' };
  }
  try {
    const data = await ghRequest(
      { ...cfg, owner, repo, token },
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
    );
    const canPush = Boolean(data?.permissions?.push || data?.permissions?.admin || data?.permissions?.maintain);
    if (!canPush) {
      return {
        ok: false,
        error: `เชื่อมต่อ ${data.full_name} สำเร็จ แต่ Token นี้ไม่มีสิทธิ์เขียน (Contents: Read and write)`,
      };
    }
    return {
      ok: true,
      fullName: data.full_name,
      defaultBranch: data.default_branch,
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

async function createUtf8Blob(cfg, content) {
  const { owner, repo } = cfg;
  const res = await ghRequest(
    cfg,
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/blobs`,
    {
      method: 'POST',
      body: JSON.stringify({
        content: String(content),
        encoding: 'utf-8',
      }),
    }
  );
  return res.sha;
}

export async function publishToGitHub(cfg, { subject, doc, flashcards = [], chapterMeta = null }) {
  const owner = String(cfg?.owner || DEFAULT_GITHUB_CONFIG.owner).trim();
  const repo = String(cfg?.repo || DEFAULT_GITHUB_CONFIG.repo).trim();
  const branch = String(cfg?.branch || DEFAULT_GITHUB_CONFIG.branch).trim();
  const token = String(cfg?.token || '').trim();
  const publishMode = cfg?.publishMode === 'pr' ? 'pr' : 'direct';
  const cleanCfg = { owner, repo, branch, token, publishMode };

  if (!token) {
    throw new Error('กรุณาใส่ GitHub Fine-grained PAT ในหน้าตั้งค่าก่อน Publish');
  }

  const headRef = await ghRequest(
    cleanCfg,
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/ref/heads/${encodeURIComponent(
      branch
    )}`
  );
  const baseCommitSha = headRef?.object?.sha;
  if (!baseCommitSha) {
    throw new Error(`ไม่พบ branch "${branch}" ใน repository`);
  }

  const baseCommit = await ghRequest(
    cleanCfg,
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/commits/${encodeURIComponent(
      baseCommitSha
    )}`
  );
  const baseTreeSha = baseCommit?.tree?.sha;

  const subjBase = `public/subjects/${subject.slug}`;
  const subjectJsonPath = `${subjBase}/subject.json`;
  const docRelPath = String(doc.relPath || `chapters/${doc.id}.md`).replace(/^\/+/, '');
  const chapterPath = `${subjBase}/${docRelPath}`;
  const flashcardsPath = `${subjBase}/flashcards.json`;

  const [existingSubjectMeta, existingFlashcardsDeck] = await Promise.all([
    fetchRepoJsonIfExists(cleanCfg, subjectJsonPath),
    flashcards.length ? fetchRepoJsonIfExists(cleanCfg, flashcardsPath) : Promise.resolve(null),
  ]);

  const mergedSubject = mergeSubjectJson(existingSubjectMeta, {
    subject,
    doc,
    hasFlashcards: flashcards.length > 0 || Boolean(existingSubjectMeta?.flashcardDocId),
  });

  const treeEntries = [];
  const [subjectBlobSha, chapterBlobSha] = await Promise.all([
    createUtf8Blob(cleanCfg, `${JSON.stringify(mergedSubject, null, 2)}\n`),
    createUtf8Blob(cleanCfg, `${doc.markdown.trimEnd()}\n`),
  ]);

  treeEntries.push(
    { path: subjectJsonPath, mode: '100644', type: 'blob', sha: subjectBlobSha },
    { path: chapterPath, mode: '100644', type: 'blob', sha: chapterBlobSha }
  );

  if (flashcards.length > 0) {
    const mergedDeck = mergeFlashcardsJson(existingFlashcardsDeck, {
      subject: mergedSubject,
      chapterMeta: chapterMeta || doc.chapterMeta || { id: doc.id, label: doc.shortTitle },
      cards: flashcards,
    });
    const flashcardsBlobSha = await createUtf8Blob(
      cleanCfg,
      `${JSON.stringify(mergedDeck, null, 2)}\n`
    );
    treeEntries.push({
      path: flashcardsPath,
      mode: '100644',
      type: 'blob',
      sha: flashcardsBlobSha,
    });
  }

  const nextTree = await ghRequest(
    cleanCfg,
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/trees`,
    {
      method: 'POST',
      body: JSON.stringify({
        base_tree: baseTreeSha,
        tree: treeEntries,
      }),
    }
  );

  const commitTitle = `Add AI summary: ${mergedSubject.code} — ${doc.shortTitle || doc.title}`;
  const commit = await ghRequest(
    cleanCfg,
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/commits`,
    {
      method: 'POST',
      body: JSON.stringify({
        message: commitTitle,
        tree: nextTree.sha,
        parents: [baseCommitSha],
      }),
    }
  );

  const actionsUrl = `https://github.com/${owner}/${repo}/actions`;

  if (publishMode === 'pr') {
    const branchName = `ai-studio/${subject.slug}-${Date.now().toString(36)}`;
    await ghRequest(
      cleanCfg,
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/refs`,
      {
        method: 'POST',
        body: JSON.stringify({
          ref: `refs/heads/${branchName}`,
          sha: commit.sha,
        }),
      }
    );

    const pr = await ghRequest(
      cleanCfg,
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/pulls`,
      {
        method: 'POST',
        body: JSON.stringify({
          title: commitTitle,
          head: branchName,
          base: branch,
          body: [
            `สรุป High-Yield ที่สร้างจาก **AI Summary Studio**:`,
            `- วิชา: \`${mergedSubject.code}\` — ${mergedSubject.title} (\`${subject.slug}\`)`,
            `- บทเรียน: \`${docRelPath}\` (${doc.words ?? 0} words)`,
            `- Flashcards: ${flashcards.length} ข้อ`,
          ].join('\n'),
        }),
      }
    );

    return {
      mode: 'pr',
      prUrl: pr.html_url,
      prNumber: pr.number,
      commitSha: commit.sha,
      branchName,
      actionsUrl,
    };
  }

  await ghRequest(
    cleanCfg,
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/refs/heads/${encodeURIComponent(
      branch
    )}`,
    {
      method: 'PATCH',
      body: JSON.stringify({
        sha: commit.sha,
        force: false,
      }),
    }
  );

  return {
    mode: 'direct',
    commitSha: commit.sha,
    commitUrl: `https://github.com/${owner}/${repo}/commit/${commit.sha}`,
    actionsUrl,
  };
}

export async function pollDeployWorkflowStatus(cfg, commitSha) {
  const owner = String(cfg?.owner || DEFAULT_GITHUB_CONFIG.owner).trim();
  const repo = String(cfg?.repo || DEFAULT_GITHUB_CONFIG.repo).trim();
  const token = String(cfg?.token || '').trim();
  if (!token) return { unavailable: true };

  try {
    const res = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo
      )}/actions/workflows/deploy-pages.yml/runs?per_page=5`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${token}`,
          'X-GitHub-Api-Version': '2022-11-28',
        },
      }
    );

    if (res.status === 403 || res.status === 404) {
      return { unavailable: true };
    }
    if (!res.ok) return { unavailable: true };

    const data = await res.json();
    const runs = Array.isArray(data?.workflow_runs) ? data.workflow_runs : [];
    const match = runs.find((r) => r.head_sha === commitSha) || runs[0];
    if (!match) return { status: 'pending', conclusion: null, htmlUrl: `https://github.com/${owner}/${repo}/actions` };

    return {
      unavailable: false,
      id: match.id,
      status: match.status,
      conclusion: match.conclusion,
      htmlUrl: match.html_url,
    };
  } catch {
    return { unavailable: true };
  }
}

export async function triggerCloudSummarizeWorkflow(cfg, inputs = {}) {
  const owner = String(cfg?.owner || DEFAULT_GITHUB_CONFIG.owner).trim();
  const repo = String(cfg?.repo || DEFAULT_GITHUB_CONFIG.repo).trim();
  const branch = String(cfg?.branch || DEFAULT_GITHUB_CONFIG.branch).trim();
  const token = String(cfg?.token || '').trim();
  if (!token) {
    throw new Error('ต้องใส่ GitHub Token (ที่มีสิทธิ์ Actions: Read and write) เพื่อสั่งรัน GitHub Actions Workflow');
  }

  await ghRequest(
    { owner, repo, branch, token },
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
      repo
    )}/actions/workflows/ai-summarize-cloud.yml/dispatches`,
    {
      method: 'POST',
      body: JSON.stringify({
        ref: branch,
        inputs: {
          subject_slug: String(inputs.subject_slug || ''),
          subject_code: String(inputs.subject_code || ''),
          subject_title: String(inputs.subject_title || ''),
          chapter_title: String(inputs.chapter_title || ''),
          chapter_group: String(inputs.chapter_group || 'AI High-Yield Summaries'),
          depth: String(inputs.depth || 'standard'),
          flashcard_count: String(inputs.flashcard_count || '12'),
          model: String(inputs.model || 'gemini-2.5-flash'),
          source_text: String(inputs.source_text || '').slice(0, 60000),
          extra_instructions: String(inputs.extra_instructions || '').slice(0, 2000),
        },
      }),
    }
  );

  return {
    ok: true,
    actionsUrl: `https://github.com/${owner}/${repo}/actions/workflows/ai-summarize-cloud.yml`,
  };
}
