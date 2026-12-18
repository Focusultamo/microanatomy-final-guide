import { escapeHtml, formatSeconds } from './utils.js';
import {
  buildSafeSlug,
  countMarkdownWords,
  loadLocalStudioData,
  saveLocalSubject,
  deleteLocalSubject,
  saveLocalDoc,
  deleteLocalDoc,
  markLocalDocPublished,
  exportStudioBackup,
  importStudioBackup,
} from './localSubjectsStore.js';
import {
  MODEL_PRESETS,
  MAX_TOTAL_ATTACHMENT_BYTES,
  loadGeminiConfig,
  saveGeminiConfig,
  clearGeminiConfig,
  resolveEffectiveModel,
  processAttachmentFile,
  buildHighYieldPrompts,
  testGeminiApiKey,
  streamGenerateSummary,
  parseAiStudioOutput,
  ensureFlashcardFence,
  sanitizeFlashcardList,
} from './aiStudioEngine.js';
import {
  loadGitHubConfig,
  saveGitHubConfig,
  clearGitHubConfig,
  testGitHubConnection,
  publishToGitHub,
  pollDeployWorkflowStatus,
  triggerCloudSummarizeWorkflow,
} from './githubPublisher.js';

let rendererPromise = null;
function loadRenderer() {
  rendererPromise ??= import('./markdownRenderer.js');
  return rendererPromise;
}

const STUDIO_HUE_OPTIONS = [
  { hue: 192, label: 'Deep Teal' },
  { hue: 28, label: 'Anatomy Amber' },
  { hue: 156, label: 'Emerald' },
  { hue: 268, label: 'Violet' },
  { hue: 352, label: 'Rose' },
];

function createEmptyDraft() {
  return {
    editingDocId: '',
    markdown: '',
    flashcards: [],
    chapterMeta: null,
    parseWarning: '',
    modelUsed: '',
    lastSavedKey: '',
    savedSubjectSlug: '',
    savedDocId: '',
  };
}

function buildManualTemplate({ subjectCode, subjectTitle, chapterTitle, chapterId, includeFlashcards }) {
  const safeCode = subjectCode || 'COURSE';
  const safeTitle = chapterTitle || 'หัวข้อสรุป High-Yield';
  const baseMd = `# ${safeTitle}

> **รายวิชา:** ${safeCode} — ${subjectTitle || 'High-Yield Study Atlas'}

> [!IMPORTANT]
> **สรุปแก่นออกสอบ (Executive Takeaways):**
> - จุดเน้นสำคัญข้อที่ 1
> - จุดเปรียบเทียบหรือกลไกหลัก
> - ค่าคงที่/สูตรคำนวณที่ต้องจำ

## 1. โครงสร้างและกลไกหลัก (Structure & Mechanism)

เขียนสรุปเนื้อหาหรือวาง Markdown จากโน้ตที่นี่ รองรับสมการ KaTeX เช่น $pH = pK_a + \\log\\frac{[A^-]}{[HA]}$

## 2. ตารางเปรียบเทียบ (Comparison Table)

| หัวข้อเปรียบเทียบ | กลุ่ม A | กลุ่ม B | จุดสังเกตข้อสอบ |
| :--- | :--- | :--- | :--- |
| ตัวอย่างที่ 1 | คุณสมบัติ A | คุณสมบัติ B | ข้อควรระวัง |

## 3. แผนภาพสรุปกลไก (Mermaid Diagram)

\`\`\`mermaid
flowchart TD
  A["Step 1: Stimulus / Input"] --> B["Step 2: Mechanism / Pathway"]
  B --> C["Step 3: Clinical Outcome"]
\`\`\`

> [!WARNING]
> **จุดหลอกข้อสอบ (Exam Trap):** ระบุประเด็นที่ตัวเลือกชอบสลับคำหรือออกหลอกบ่อย

## 4. แนวข้อสอบจำลอง & Distractor Analysis

1. **โจทย์ตัวอย่าง:** ระบุคำถามประยุกต์ที่เน้นความเข้าใจกลไก
   - **เฉลย:** ตัวเลือกที่ถูกต้องพร้อมเหตุผล
   - **ทำไมข้ออื่นผิด:** วิเคราะห์จุดตัดตัวเลือกหลอก`;

  if (!includeFlashcards) return baseMd;
  return ensureFlashcardFence(baseMd, { chapterId, shortTitle: safeTitle });
}

export async function mountAiStudio(container, options = {}) {
  if (!container) return;

  if (typeof container._studioCleanup === 'function') {
    container._studioCleanup();
  }

  const staticAndMergedSubjects = Array.isArray(options.subjects) ? options.subjects : [];
  let localData = await loadLocalStudioData();

  const geminiCfg = loadGeminiConfig();
  const githubCfg = loadGitHubConfig();

  const hasInitialSubject = staticAndMergedSubjects.some(
    (s) => s.slug === options.initialSubjectSlug
  );
  const initialSubject = hasInitialSubject
    ? staticAndMergedSubjects.find((s) => s.slug === options.initialSubjectSlug)
    : staticAndMergedSubjects[0] || null;

  const studioState = {
    subjects: staticAndMergedSubjects,
    localData,
    settingsOpen: false,
    showGeminiKey: false,
    showGithubToken: false,
    geminiStatusMsg: null,
    githubStatusMsg: null,
    confirmClearKeys: false,
    confirmDeleteKey: '',

    targetMode: initialSubject ? 'existing' : 'new', // 'existing' | 'new'
    existingSlug: initialSubject?.slug || '',
    newSubject: {
      code: '',
      title: '',
      subtitle: '',
      year: 'Year 2',
      term: 'Final',
      accentHue: 192,
    },

    chapterShortTitle: '',
    chapterGroup: 'AI High-Yield Summaries',
    chapterBadge: 'AI',
    sourceText: '',
    extraInstructions: '',
    attachments: [],

    depth: 'standard',
    includeTables: true,
    includeMermaid: true,
    includeTraps: true,
    includeFlashcards: true,
    flashcardCount: 12,

    activeEditorTab: 'preview', // 'preview' | 'markdown' | 'flashcards'
    draft: createEmptyDraft(),
    flashcardJsonOpen: false,

    isGenerating: false,
    streamingText: '',
    streamError: '',
    isPublishing: false,
    publishResult: null,
    deployPollState: null,
    isCloudTriggering: false,
    cloudTriggerResult: null,
  };

  let activeAbortController = null;
  let deployPollTimer = null;
  let isUnmounted = false;

  container._studioCleanup = () => {
    isUnmounted = true;
    if (activeAbortController) {
      activeAbortController.abort();
      activeAbortController = null;
    }
    if (deployPollTimer) {
      clearInterval(deployPollTimer);
      deployPollTimer = null;
    }
  };

  function getActiveTargetSubjectInfo() {
    if (studioState.targetMode === 'existing') {
      const found = studioState.subjects.find((s) => s.slug === studioState.existingSlug);
      if (found) {
        return {
          slug: found.slug,
          code: found.code || found.slug.toUpperCase(),
          title: found.title,
          subtitle: found.subtitle || '',
          year: found.year || 'Year 2',
          term: found.term || 'Final',
          accentHue: found.accentHue ?? 192,
          isNew: false,
          staticExists: !found.isLocalSubject,
        };
      }
    }
    const code = studioState.newSubject.code.trim().toUpperCase() || 'NEW';
    const title = studioState.newSubject.title.trim() || 'Untitled Subject';
    return {
      slug: buildSafeSlug(`${code} ${title}`, 'subject'),
      code,
      title,
      subtitle: studioState.newSubject.subtitle.trim(),
      year: studioState.newSubject.year.trim() || 'Year 2',
      term: studioState.newSubject.term.trim() || 'Final',
      accentHue: Number(studioState.newSubject.accentHue) || 192,
      isNew: true,
      staticExists: false,
    };
  }

  function resolveChapterContext() {
    const shortTitle =
      studioState.chapterShortTitle.trim() ||
      (studioState.draft.markdown.match(/^#\s+(.+)$/m)?.[1] || '').trim() ||
      'High-Yield Summary';
    const docId = studioState.draft.editingDocId || buildSafeSlug(shortTitle, 'doc');
    const chapterId = studioState.draft.chapterMeta?.id || buildSafeSlug(docId, 'ch');
    return {
      shortTitle,
      docId,
      chapterId,
      chapterLabel: shortTitle,
      group: studioState.chapterGroup.trim() || 'AI High-Yield Summaries',
      badge: studioState.chapterBadge.trim() || 'AI',
    };
  }

  function loadDraftIntoEditor(docRecord) {
    if (!docRecord) return;
    const matchedSubj = studioState.subjects.find((s) => s.slug === docRecord.subjectSlug);
    const localSubj = studioState.localData.subjects.find((s) => s.slug === docRecord.subjectSlug);

    if (matchedSubj) {
      studioState.targetMode = 'existing';
      studioState.existingSlug = matchedSubj.slug;
    } else if (localSubj) {
      studioState.targetMode = 'new';
      studioState.newSubject = {
        code: localSubj.code || '',
        title: localSubj.title || '',
        subtitle: localSubj.subtitle || '',
        year: localSubj.year || 'Year 2',
        term: localSubj.term || 'Final',
        accentHue: localSubj.accentHue ?? 192,
      };
    }

    studioState.chapterShortTitle = docRecord.shortTitle || docRecord.title || '';
    studioState.chapterGroup = docRecord.group || 'AI High-Yield Summaries';
    studioState.chapterBadge = docRecord.badge || 'AI';
    studioState.draft = {
      editingDocId: docRecord.id,
      markdown: docRecord.markdown || '',
      flashcards: Array.isArray(docRecord.flashcards) ? [...docRecord.flashcards] : [],
      chapterMeta: docRecord.chapterMeta || { id: buildSafeSlug(docRecord.id, 'ch'), label: docRecord.shortTitle },
      parseWarning: '',
      modelUsed: docRecord.modelUsed || '',
      lastSavedKey: docRecord.key || '',
      savedSubjectSlug: docRecord.subjectSlug || '',
      savedDocId: docRecord.id || '',
    };
    studioState.publishResult = docRecord.publishedUrl
      ? {
          mode: docRecord.publishedMode || 'direct',
          commitUrl: docRecord.publishedMode === 'pr' ? '' : docRecord.publishedUrl,
          prUrl: docRecord.publishedMode === 'pr' ? docRecord.publishedUrl : '',
          actionsUrl: '',
        }
      : null;
    studioState.activeEditorTab = 'preview';
  }

  // Load initial doc if opened directly via "แก้ไข / Publish" from Reader
  if (options.initialSubjectSlug && options.initialDocId) {
    const initialLocal = localData.docs.find(
      (d) => d.subjectSlug === options.initialSubjectSlug && d.id === options.initialDocId
    );
    if (initialLocal) {
      loadDraftIntoEditor(initialLocal);
    }
  }

  async function refreshLocalAndMergedLibrary() {
    localData = await loadLocalStudioData();
    studioState.localData = localData;
    if (typeof options.onLibraryChanged === 'function') {
      const updatedSubjects = await options.onLibraryChanged();
      if (Array.isArray(updatedSubjects)) {
        studioState.subjects = updatedSubjects;
      }
    }
  }

  async function handleSaveToLocal({ silent = false } = {}) {
    const markdown = studioState.draft.markdown.trim();
    if (!markdown) {
      options.onNotify?.('ยังไม่มีเนื้อหา Markdown สำหรับบันทึก — กรุณาสร้างด้วย AI หรือสร้างร่างก่อน');
      return null;
    }

    const subjInfo = getActiveTargetSubjectInfo();
    if (studioState.targetMode === 'new' && !studioState.newSubject.title.trim()) {
      options.onNotify?.('กรุณากรอกชื่อวิชาใหม่ก่อนบันทึก');
      return null;
    }

    const chCtx = resolveChapterContext();
    let finalMarkdown = markdown;
    const flashcards = Array.isArray(studioState.draft.flashcards) ? studioState.draft.flashcards : [];
    if (flashcards.length > 0) {
      finalMarkdown = ensureFlashcardFence(finalMarkdown, {
        chapterId: chCtx.chapterId,
        shortTitle: chCtx.shortTitle,
      });
      studioState.draft.markdown = finalMarkdown;
    }

    if (subjInfo.isNew) {
      await saveLocalSubject({
        slug: subjInfo.slug,
        code: subjInfo.code,
        title: subjInfo.title,
        subtitle: subjInfo.subtitle,
        year: subjInfo.year,
        term: subjInfo.term,
        accentHue: subjInfo.accentHue,
      });
    }

    const savedDoc = await saveLocalDoc({
      subjectSlug: subjInfo.slug,
      id: chCtx.docId,
      title: (finalMarkdown.match(/^#\s+(.+)$/m)?.[1] || chCtx.shortTitle).trim(),
      shortTitle: chCtx.shortTitle,
      group: chCtx.group,
      badge: chCtx.badge,
      relPath: `chapters/${chCtx.docId}.md`,
      markdown: finalMarkdown,
      chapterMeta: {
        id: chCtx.chapterId,
        label: chCtx.chapterLabel,
      },
      flashcards,
      modelUsed: studioState.draft.modelUsed,
      sourceSummary: studioState.attachments.map((a) => a.name).join(', '),
    });

    studioState.draft.editingDocId = savedDoc.id;
    studioState.draft.lastSavedKey = savedDoc.key;
    studioState.draft.savedSubjectSlug = savedDoc.subjectSlug;
    studioState.draft.savedDocId = savedDoc.id;

    // If newly created subject was just saved, keep it selected under existing list on next refresh
    await refreshLocalAndMergedLibrary();
    studioState.targetMode = 'existing';
    studioState.existingSlug = savedDoc.subjectSlug;

    if (!silent) {
      options.onNotify?.(`บันทึก "${savedDoc.shortTitle}" ลงเครื่องเรียบร้อยแล้ว — เปิดอ่านได้ทันที!`);
    }
    render();
    return { savedDoc, subjInfo };
  }

  function startDeployPolling(ghCfg, commitSha) {
    if (deployPollTimer) clearInterval(deployPollTimer);
    let ticks = 0;
    studioState.deployPollState = {
      status: 'queued',
      conclusion: null,
      htmlUrl: `https://github.com/${ghCfg.owner}/${ghCfg.repo}/actions`,
    };
    renderStatusBarsOnly();

    const runCheck = async () => {
      if (isUnmounted) {
        clearInterval(deployPollTimer);
        deployPollTimer = null;
        return;
      }
      ticks += 1;
      const result = await pollDeployWorkflowStatus(ghCfg, commitSha);
      if (isUnmounted) return;
      if (result.unavailable) {
        studioState.deployPollState = { unavailable: true, htmlUrl: `https://github.com/${ghCfg.owner}/${ghCfg.repo}/actions` };
        clearInterval(deployPollTimer);
        deployPollTimer = null;
        renderStatusBarsOnly();
        return;
      }
      studioState.deployPollState = result;
      renderStatusBarsOnly();
      if (result.status === 'completed' || ticks >= 24) {
        clearInterval(deployPollTimer);
        deployPollTimer = null;
      }
    };

    runCheck();
    deployPollTimer = setInterval(runCheck, 5000);
  }

  function renderStatusBarsOnly() {
    const deployBox = container.querySelector('#studio-publish-status');
    if (!deployBox) return;
    deployBox.innerHTML = buildPublishStatusHtml();
  }

  function buildPublishStatusHtml() {
    if (!studioState.publishResult) return '';
    const pub = studioState.publishResult;
    if (pub.mode === 'pr' && pub.prUrl) {
      return `
        <div class="studio-alert studio-alert-ok">
          <strong>สร้าง Pull Request สำเร็จ!</strong>
          <span>รอ Merge PR เพื่อ Auto-Deploy ขึ้น GitHub Pages:</span>
          <a href="${escapeHtml(pub.prUrl)}" target="_blank" rel="noopener">เปิดดู PR #${escapeHtml(String(pub.prNumber || ''))} ↗</a>
        </div>
      `;
    }

    let deployBadge = 'กำลังส่งงานเข้าคิว GitHub Actions...';
    let deployClass = 'is-pending';
    const d = studioState.deployPollState;
    if (d?.unavailable) {
      deployBadge = 'Publish ขึ้น main สำเร็จ (เช็กคิว Auto-Deploy ได้ในแท็บ Actions)';
      deployClass = 'is-ok';
    } else if (d?.status === 'completed' && d?.conclusion === 'success') {
      deployBadge = 'Deploy ขึ้นเว็บจริง (GitHub Pages) เสร็จสมบูรณ์แล้ว! รีเฟรชหน้าเว็บเพื่อโหลดอัปเดตทุกเครื่อง';
      deployClass = 'is-ok';
    } else if (d?.status === 'completed') {
      deployBadge = `GitHub Actions จบด้วยสถานะ: ${d.conclusion || 'unknown'}`;
      deployClass = 'is-warn';
    } else if (d?.status === 'in_progress') {
      deployBadge = 'GitHub Actions กำลัง Build & Deploy ขึ้น GitHub Pages...';
    }

    const linkUrl = d?.htmlUrl || pub.actionsUrl || pub.commitUrl || '#';
    return `
      <div class="studio-alert studio-alert-ok">
        <div>
          <strong>Publish ขึ้น GitHub สำเร็จ!</strong>
          <div class="studio-deploy-line ${deployClass}">${escapeHtml(deployBadge)}</div>
        </div>
        <div class="studio-alert-links">
          ${pub.commitUrl ? `<a href="${escapeHtml(pub.commitUrl)}" target="_blank" rel="noopener">ดู Commit ↗</a>` : ''}
          ${linkUrl && linkUrl !== '#' ? `<a href="${escapeHtml(linkUrl)}" target="_blank" rel="noopener">ดู Deploy Actions ↗</a>` : ''}
        </div>
      </div>
    `;
  }

  async function handlePublishToGitHub() {
    const ghCfg = loadGitHubConfig();
    if (!ghCfg.token) {
      studioState.settingsOpen = true;
      options.onNotify?.('กรุณาใส่ GitHub Token ในหน้าตั้งค่าก่อน Publish');
      render();
      return;
    }

    const saved = await handleSaveToLocal({ silent: true });
    if (!saved) return;

    const { savedDoc, subjInfo } = saved;
    studioState.isPublishing = true;
    studioState.deployPollState = null;
    render();

    try {
      const result = await publishToGitHub(ghCfg, {
        subject: {
          slug: subjInfo.slug,
          code: subjInfo.code,
          title: subjInfo.title,
          subtitle: subjInfo.subtitle,
          year: subjInfo.year,
          term: subjInfo.term,
          accentHue: subjInfo.accentHue,
        },
        doc: savedDoc,
        flashcards: savedDoc.flashcards || [],
        chapterMeta: savedDoc.chapterMeta,
      });

      await markLocalDocPublished(savedDoc.subjectSlug, savedDoc.id, {
        mode: result.mode,
        url: result.prUrl || result.commitUrl || '',
      });
      await refreshLocalAndMergedLibrary();

      studioState.publishResult = result;
      options.onNotify?.(
        result.mode === 'pr'
          ? 'สร้าง Pull Request ขึ้น GitHub เรียบร้อยแล้ว!'
          : 'Publish ขึ้น GitHub main สำเร็จ! กำลัง Auto-Deploy ขึ้นเว็บ'
      );
      if (result.mode === 'direct' && result.commitSha) {
        startDeployPolling(ghCfg, result.commitSha);
      }
    } catch (err) {
      studioState.publishResult = null;
      options.onNotify?.(`Publish ไม่สำเร็จ: ${err.message}`);
      studioState.streamError = `Publish ไม่สำเร็จ: ${err.message}`;
    } finally {
      studioState.isPublishing = false;
      render();
    }
  }

  async function handleGenerateClick() {
    if (studioState.isGenerating) {
      activeAbortController?.abort();
      activeAbortController = null;
      studioState.isGenerating = false;
      render();
      return;
    }

    const currentGemini = loadGeminiConfig();
    if (!currentGemini.apiKey) {
      studioState.settingsOpen = true;
      options.onNotify?.('กรุณาใส่ Gemini API Key ในส่วนตั้งค่าด้านบนก่อนสั่งสรุปครับ');
      render();
      return;
    }

    if (!studioState.sourceText.trim() && !studioState.attachments.length) {
      options.onNotify?.('กรุณาแนบไฟล์ PDF / รูปสไลด์ หรือวางข้อความโน้ตก่อนสั่งสรุปครับ');
      return;
    }

    if (studioState.targetMode === 'new' && !studioState.newSubject.title.trim()) {
      options.onNotify?.('กรุณากรอกชื่อวิชาใหม่ก่อนสั่งสรุปครับ');
      return;
    }

    const subjInfo = getActiveTargetSubjectInfo();
    const chCtx = resolveChapterContext();
    const model = resolveEffectiveModel(currentGemini);

    const { systemPrompt, userPrompt } = buildHighYieldPrompts({
      subjectCode: subjInfo.code,
      subjectTitle: subjInfo.title,
      chapterTitle: chCtx.shortTitle,
      chapterId: chCtx.chapterId,
      depth: studioState.depth,
      includeTables: studioState.includeTables,
      includeMermaid: studioState.includeMermaid,
      includeTraps: studioState.includeTraps,
      includeFlashcards: studioState.includeFlashcards,
      flashcardCount: studioState.flashcardCount,
      sourceText: studioState.sourceText,
      extraInstructions: studioState.extraInstructions,
      hasAttachments: studioState.attachments.length > 0,
    });

    studioState.isGenerating = true;
    studioState.streamingText = '';
    studioState.streamError = '';
    studioState.publishResult = null;
    studioState.deployPollState = null;
    studioState.activeEditorTab = 'preview';

    const controller = new AbortController();
    activeAbortController = controller;
    render();

    const startedAt = Date.now();
    try {
      const fullRaw = await streamGenerateSummary({
        apiKey: currentGemini.apiKey,
        model,
        systemPrompt,
        userPrompt,
        attachments: studioState.attachments,
        signal: controller.signal,
        onChunk: (_delta, currentFull) => {
          studioState.streamingText = currentFull;
          const streamPre = container.querySelector('#studio-stream-live');
          const counterEl = container.querySelector('#studio-stream-counter');
          if (streamPre) {
            streamPre.textContent = currentFull;
            streamPre.scrollTop = streamPre.scrollHeight;
          }
          if (counterEl) {
            const elapsedSec = Math.max(1, Math.floor((Date.now() - startedAt) / 1000));
            counterEl.textContent = `กำลังสร้างสรุปด้วย ${model} · ${currentFull.length.toLocaleString()} ตัวอักษร (${formatSeconds(elapsedSec)})`;
          }
        },
      });

      const parsed = parseAiStudioOutput(fullRaw, {
        chapterId: chCtx.chapterId,
        chapterLabel: chCtx.chapterLabel,
        shortTitle: chCtx.shortTitle,
      });

      studioState.draft.markdown = parsed.markdown;
      studioState.draft.flashcards = parsed.flashcards;
      studioState.draft.chapterMeta = parsed.chapterMeta;
      studioState.draft.parseWarning = parsed.parseWarning;
      studioState.draft.modelUsed = model;
      if (!studioState.chapterShortTitle.trim()) {
        const extractedH1 = parsed.markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();
        if (extractedH1) studioState.chapterShortTitle = extractedH1;
      }

      options.onNotify?.(
        `สร้างสรุปเสร็จสิ้น! (${countMarkdownWords(parsed.markdown).toLocaleString()} คำ, ${parsed.flashcards.length} แฟลชการ์ด)`
      );
    } catch (err) {
      if (err?.name === 'AbortError') {
        if (studioState.streamingText.trim()) {
          const partialParsed = parseAiStudioOutput(studioState.streamingText, {
            chapterId: chCtx.chapterId,
            chapterLabel: chCtx.chapterLabel,
            shortTitle: chCtx.shortTitle,
          });
          studioState.draft.markdown = partialParsed.markdown;
          studioState.draft.flashcards = partialParsed.flashcards;
          studioState.draft.chapterMeta = partialParsed.chapterMeta;
        }
        options.onNotify?.('หยุดการสร้างสรุปชั่วคราวแล้ว');
      } else {
        studioState.streamError = err.message;
        options.onNotify?.(`สร้างสรุปไม่สำเร็จ: ${err.message}`);
      }
    } finally {
      activeAbortController = null;
      studioState.isGenerating = false;
      render();
    }
  }

  async function hydrateLivePreview() {
    const previewRoot = container.querySelector('#studio-preview-prose');
    if (!previewRoot) return;
    if (studioState.isGenerating) return;

    const md = studioState.draft.markdown.trim();
    if (!md) {
      previewRoot.innerHTML = `
        <div class="studio-preview-empty">
          <h3>ยังไม่มีพรีวิวบทสรุป</h3>
          <p>แนบไฟล์ PDF / รูปสไลด์ หรือวางโน้ตทางฝั่งซ้าย แล้วกด <strong>"✨ สร้างสรุป High-Yield ด้วย AI"</strong> หรือกด <strong>"📝 สร้างร่างเปล่า"</strong> เพื่อเริ่มเขียนเองได้ทันทีครับ</p>
        </div>
      `;
      return;
    }

    const subjInfo = getActiveTargetSubjectInfo();
    const chCtx = resolveChapterContext();
    const activeTheme = document.documentElement.getAttribute('data-theme') || options.theme || 'light';

    try {
      const renderer = await loadRenderer();
      const rendered = await renderer.renderMarkdownDocument(md, {
        subjectSlug: subjInfo.slug,
        subjectDocs: [],
        youtubeTitles: {},
      });
      if (isUnmounted) return;
      previewRoot.innerHTML = rendered.html;

      const flashcards = studioState.draft.flashcards || [];
      const localFlashcardsData = flashcards.length
        ? {
            subjectSlug: subjInfo.slug,
            title: `${subjInfo.code} — Preview Flashcard Deck`,
            subtitle: 'ทดสอบพลิกการ์ดและทำช้อยส์ได้ทันทีจากหน้าพรีวิว',
            chapters: [
              {
                id: chCtx.chapterId,
                label: chCtx.chapterLabel,
              },
            ],
            cards: flashcards,
          }
        : null;

      await renderer.hydrateRenderedArticle(previewRoot, activeTheme, {
        subjectSlug: subjInfo.slug,
        flashcardsPath: '',
        localFlashcardsData,
        youtubeTitles: {},
        subjectTitle: subjInfo.title,
        onNotify: options.onNotify,
        onZoomImage: options.onZoomImage,
        onZoomSvg: options.onZoomSvg,
      });
    } catch (err) {
      previewRoot.innerHTML = `<div class="doc-error-box"><p>พรีวิวเกิดข้อผิดพลาด: ${escapeHtml(err.message)}</p></div>`;
    }
  }

  function render() {
    const curGemini = loadGeminiConfig();
    const curGithub = loadGitHubConfig();
    const activeModel = resolveEffectiveModel(curGemini);
    const subjInfo = getActiveTargetSubjectInfo();
    const totalAttBytes = studioState.attachments.reduce((acc, a) => acc + (a.rawBytes || 0), 0);
    const wordCount = countMarkdownWords(studioState.draft.markdown);
    const cardsCount = studioState.draft.flashcards.length;
    const localDocsCount = studioState.localData.docs.length;
    const isPresetModel = MODEL_PRESETS.some((p) => p.id === curGemini.model);

    const subjectOptionsHtml = studioState.subjects
      .map(
        (s) =>
          `<option value="${escapeHtml(s.slug)}" ${
            s.slug === studioState.existingSlug ? 'selected' : ''
          }>[${escapeHtml(s.code || s.slug)}] ${escapeHtml(s.title)} (${escapeHtml(s.slug)})</option>`
      )
      .join('');

    const modelOptionsHtml = MODEL_PRESETS.map(
      (p) => `<option value="${escapeHtml(p.id)}" ${curGemini.model === p.id ? 'selected' : ''}>${escapeHtml(p.label)}</option>`
    ).join('');

    const hueSwatchesHtml = STUDIO_HUE_OPTIONS.map(
      (opt) => `
      <button
        type="button"
        class="cal-hue-swatch ${Number(studioState.newSubject.accentHue) === opt.hue ? 'is-active' : ''}"
        style="--swatch-hue:${opt.hue}"
        data-hue="${opt.hue}"
        title="${escapeHtml(opt.label)}"
        aria-label="${escapeHtml(opt.label)}"
      ></button>`
    ).join('');

    const attachmentsHtml = studioState.attachments.length
      ? `<div class="studio-att-list">
          ${studioState.attachments
            .map(
              (a) => `
              <span class="studio-att-chip">
                <span>${a.mimeType === 'application/pdf' ? '📄' : a.kind === 'binary' ? '🖼️' : '📝'}</span>
                <span class="studio-att-name">${escapeHtml(a.name)}</span>
                <span class="studio-att-size">${(a.rawBytes / 1024 / 1024 >= 0.1
                  ? `${(a.rawBytes / (1024 * 1024)).toFixed(2)} MB`
                  : `${Math.max(1, Math.round(a.rawBytes / 1024))} KB`)}</span>
                <button type="button" class="studio-att-remove" data-remove-att="${escapeHtml(a.id)}" aria-label="Remove ${escapeHtml(a.name)}">✕</button>
              </span>`
            )
            .join('')}
        </div>`
      : '';

    const settingsDrawerHtml = studioState.settingsOpen
      ? `
      <section id="studio-settings-drawer" class="studio-settings-drawer" aria-label="API and GitHub Settings">
        <div class="studio-settings-head">
          <div>
            <h2>ตั้งค่า AI Engine & GitHub Sync (บันทึกเฉพาะบนเบราว์เซอร์เครื่องนี้)</h2>
            <p>คีย์และโทเค็นทั้งหมดเก็บไว้ใน <code>localStorage</code> ของอุปกรณ์คุณเท่านั้น ไม่มีการส่งหรือฝังลงโค้ดสาธารณะ</p>
          </div>
          <button type="button" id="studio-btn-close-settings" class="btn-secondary">พับหน้าต่างตั้งค่า</button>
        </div>

        <div class="studio-settings-grid">
          <div class="studio-cfg-card">
            <div class="studio-cfg-title-row">
              <h3>1. Google Gemini API (BYOK)</h3>
              <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="studio-ext-link">รับ API Key ฟรี ↗</a>
            </div>
            <label class="studio-field">
              <span>Gemini API Key</span>
              <div class="studio-secret-row">
                <input
                  id="studio-gemini-key"
                  type="${studioState.showGeminiKey ? 'text' : 'password'}"
                  value="${escapeHtml(curGemini.apiKey)}"
                  placeholder="AIzaSy..."
                  autocomplete="off"
                />
                <button type="button" id="studio-toggle-gemini-vis" class="btn-secondary">${studioState.showGeminiKey ? 'ซ่อน' : 'แสดง'}</button>
              </div>
            </label>
            <div class="studio-form-row-2">
              <label class="studio-field">
                <span>Gemini Model</span>
                <select id="studio-model-select">
                  ${modelOptionsHtml}
                  ${!isPresetModel ? `<option value="${escapeHtml(curGemini.model)}" selected>${escapeHtml(curGemini.model)}</option>` : ''}
                </select>
              </label>
              <label class="studio-field">
                <span>Custom Model ID (ถ้าต้องการระบุเอง)</span>
                <input id="studio-custom-model" type="text" value="${escapeHtml(curGemini.customModel)}" placeholder="เช่น gemini-2.5-flash" />
              </label>
            </div>
            <div class="studio-cfg-actions">
              <button type="button" id="studio-btn-save-gemini" class="btn-primary">บันทึก Gemini Key</button>
              <button type="button" id="studio-btn-test-gemini" class="btn-secondary">ทดสอบการเชื่อมต่อ</button>
            </div>
            ${
              studioState.geminiStatusMsg
                ? `<div class="studio-inline-status ${studioState.geminiStatusMsg.ok ? 'is-ok' : 'is-err'}">${escapeHtml(
                    studioState.geminiStatusMsg.text
                  )}</div>`
                : ''
            }
          </div>

          <div class="studio-cfg-card">
            <div class="studio-cfg-title-row">
              <h3>2. GitHub Auto-Publish (ซิงก์ทุกเครื่อง)</h3>
              <a href="https://github.com/settings/tokens?type=beta" target="_blank" rel="noopener" class="studio-ext-link">สร้าง Fine-grained PAT ↗</a>
            </div>
            <p class="studio-help-note">
              สร้าง <strong>Fine-grained Personal Access Token</strong> เฉพาะ Repo นี้ โดยให้สิทธิ์
              <code>Contents: Read &amp; write</code> (จำเป็น), <code>Pull requests: Read &amp; write</code> (ถ้าเลือกโหมด PR), และ <code>Actions: Read &amp; write</code> (ดูสถานะ Deploy / สั่ง Cloud Run)
            </p>
            <div class="studio-form-row-3">
              <label class="studio-field">
                <span>Owner</span>
                <input id="studio-gh-owner" type="text" value="${escapeHtml(curGithub.owner)}" />
              </label>
              <label class="studio-field">
                <span>Repository</span>
                <input id="studio-gh-repo" type="text" value="${escapeHtml(curGithub.repo)}" />
              </label>
              <label class="studio-field">
                <span>Branch</span>
                <input id="studio-gh-branch" type="text" value="${escapeHtml(curGithub.branch)}" />
              </label>
            </div>
            <div class="studio-form-row-2">
              <label class="studio-field">
                <span>GitHub Token (Fine-grained PAT)</span>
                <div class="studio-secret-row">
                  <input
                    id="studio-github-token"
                    type="${studioState.showGithubToken ? 'text' : 'password'}"
                    value="${escapeHtml(curGithub.token)}"
                    placeholder="github_pat_..."
                    autocomplete="off"
                  />
                  <button type="button" id="studio-toggle-gh-vis" class="btn-secondary">${studioState.showGithubToken ? 'ซ่อน' : 'แสดง'}</button>
                </div>
              </label>
              <label class="studio-field">
                <span>โหมด Publish</span>
                <select id="studio-gh-mode">
                  <option value="direct" ${curGithub.publishMode === 'direct' ? 'selected' : ''}>Direct Commit → main (Auto-deploy ทันที)</option>
                  <option value="pr" ${curGithub.publishMode === 'pr' ? 'selected' : ''}>เปิด Pull Request ให้ตรวจก่อน Merge</option>
                </select>
              </label>
            </div>
            <div class="studio-cfg-actions">
              <button type="button" id="studio-btn-save-gh" class="btn-primary">บันทึก GitHub Config</button>
              <button type="button" id="studio-btn-test-gh" class="btn-secondary">ทดสอบสิทธิ์ Repo</button>
            </div>
            ${
              studioState.githubStatusMsg
                ? `<div class="studio-inline-status ${studioState.githubStatusMsg.ok ? 'is-ok' : 'is-err'}">${escapeHtml(
                    studioState.githubStatusMsg.text
                  )}</div>`
                : ''
            }
          </div>
        </div>

        <div class="studio-settings-foot">
          <span class="studio-foot-note">Storage keys: <code>highyield_studio_gemini_key_v1</code>, <code>highyield_studio_github_cfg_v1</code></span>
          <button type="button" id="studio-btn-clear-keys" class="btn-secondary studio-btn-danger">
            ${studioState.confirmClearKeys ? 'ยืนยัน: กดอีกครั้งเพื่อล้างคีย์ทั้งหมด' : 'ล้างคีย์ทั้งหมดออกจากเครื่อง'}
          </button>
        </div>
      </section>`
      : '';

    const subjectFormHtml =
      studioState.targetMode === 'existing'
        ? `
        <label class="studio-field">
          <span>เลือกรายวิชาปลายทาง (${studioState.subjects.length} วิชา)</span>
          <select id="studio-existing-subject">
            ${subjectOptionsHtml || '<option value="">ยังไม่มีรายวิชา — กรุณาสร้างวิชาใหม่</option>'}
          </select>
        </label>`
        : `
        <div class="studio-new-subj-box">
          <div class="studio-form-row-2">
            <label class="studio-field">
              <span>รหัสวิชา (Course Code)</span>
              <input id="studio-new-code" type="text" value="${escapeHtml(studioState.newSubject.code)}" placeholder="เช่น DTPH201" />
            </label>
            <label class="studio-field">
              <span>ชื่อวิชา (Subject Title)</span>
              <input id="studio-new-title" type="text" value="${escapeHtml(studioState.newSubject.title)}" placeholder="เช่น Dental Pharmacology" />
            </label>
          </div>
          <label class="studio-field">
            <span>คำอธิบายสั้น (Subtitle)</span>
            <input id="studio-new-subtitle" type="text" value="${escapeHtml(studioState.newSubject.subtitle)}" placeholder="เช่น Local Anesthetics, Analgesics & Antibiotics" />
          </label>
          <div class="studio-form-row-3">
            <label class="studio-field">
              <span>ชั้นปี</span>
              <input id="studio-new-year" type="text" value="${escapeHtml(studioState.newSubject.year)}" placeholder="Year 2" />
            </label>
            <label class="studio-field">
              <span>เทอม / สอบ</span>
              <input id="studio-new-term" type="text" value="${escapeHtml(studioState.newSubject.term)}" placeholder="Midterm / Final" />
            </label>
            <div class="studio-field">
              <span>สีประจำวิชา</span>
              <div class="cal-hue-row">${hueSwatchesHtml}</div>
            </div>
          </div>
        </div>`;

    const draftsListHtml = studioState.localData.docs.length
      ? studioState.localData.docs
          .slice()
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
          .map((doc) => {
            const subj = studioState.subjects.find((s) => s.slug === doc.subjectSlug);
            const subjCode = subj?.code || doc.subjectSlug.toUpperCase();
            const isDeletingThis = studioState.confirmDeleteKey === doc.key;
            return `
            <article class="studio-draft-item">
              <div class="studio-draft-main">
                <div class="studio-draft-badges">
                  <span class="studio-badge-code">${escapeHtml(subjCode)}</span>
                  <span class="studio-badge-doc">${escapeHtml(doc.badge || 'AI')}</span>
                  <span class="studio-badge-state ${doc.publishedAt ? 'is-published' : 'is-local'}">
                    ${doc.publishedAt ? 'Published ขึ้น GitHub แล้ว' : 'บันทึกในเครื่อง (Local Draft)'}
                  </span>
                </div>
                <h3>${escapeHtml(doc.shortTitle || doc.title)}</h3>
                <p>
                  ${(doc.words || countMarkdownWords(doc.markdown)).toLocaleString()} คำ ·
                  ${(doc.flashcards || []).length} แฟลชการ์ด ·
                  <code>${escapeHtml(doc.relPath)}</code>
                </p>
              </div>
              <div class="studio-draft-actions">
                <button type="button" class="btn-secondary" data-draft-open="${escapeHtml(doc.key)}">เปิดอ่าน</button>
                <button type="button" class="btn-secondary" data-draft-edit="${escapeHtml(doc.key)}">แก้ไข</button>
                <button type="button" class="btn-secondary studio-btn-danger" data-draft-delete="${escapeHtml(doc.key)}">
                  ${isDeletingThis ? 'ยืนยันลบ?' : 'ลบ'}
                </button>
              </div>
            </article>`;
          })
          .join('')
      : '<div class="empty-hint">ยังไม่มีบทสรุปที่สร้างจาก Studio บนอุปกรณ์นี้</div>';

    let rightPanelBodyHtml = '';
    if (studioState.isGenerating) {
      rightPanelBodyHtml = `
        <div class="studio-streaming-box">
          <div class="studio-stream-bar">
            <span class="studio-pulse-dot"></span>
            <span id="studio-stream-counter">กำลังเชื่อมต่อ ${escapeHtml(activeModel)}...</span>
          </div>
          <pre id="studio-stream-live" class="studio-stream-live">${escapeHtml(
            studioState.streamingText || 'กำลังส่งไฟล์และวิเคราะห์เนื้อหา...'
          )}</pre>
        </div>`;
    } else if (studioState.activeEditorTab === 'preview') {
      rightPanelBodyHtml = '<div id="studio-preview-prose" class="prose studio-preview-prose"></div>';
    } else if (studioState.activeEditorTab === 'markdown') {
      rightPanelBodyHtml = `
        <div class="studio-md-editor-wrap">
          <div class="studio-snippet-bar">
            <span>แทรกโครงสร้างด่วน:</span>
            <button type="button" class="studio-mini-btn" data-snippet="warning">+ จุดหลอกข้อสอบ</button>
            <button type="button" class="studio-mini-btn" data-snippet="table">+ ตารางเปรียบเทียบ</button>
            <button type="button" class="studio-mini-btn" data-snippet="mermaid">+ Mermaid Diagram</button>
            <button type="button" class="studio-mini-btn" data-snippet="flashcards">+ ช่อง Flashcard Quiz</button>
          </div>
          <textarea
            id="studio-md-editor"
            class="studio-md-editor"
            placeholder="เนื้อหา Markdown ของบทสรุป..."
          >${escapeHtml(studioState.draft.markdown)}</textarea>
        </div>`;
    } else {
      const cards = studioState.draft.flashcards || [];
      rightPanelBodyHtml = `
        <div class="studio-fc-inspector">
          <div class="studio-fc-inspector-head">
            <div>
              <strong>ชุดแฟลชการ์ดเก็งข้อสอบ (${cards.length} ใบ)</strong>
              <span>จะถูกฝังท้ายบทเรียนและรวมเข้าวิชา ${escapeHtml(subjInfo.code)} อัตโนมัติเมื่อบันทึก/Publish</span>
            </div>
            <div class="studio-fc-head-btns">
              <button type="button" id="studio-btn-add-card" class="btn-secondary">+ เพิ่มการ์ด 1 ข้อ</button>
              <button type="button" id="studio-btn-toggle-fc-json" class="btn-secondary">
                ${studioState.flashcardJsonOpen ? 'ซ่อน JSON ดิบ' : 'แก้ JSON ดิบ'}
              </button>
            </div>
          </div>

          ${
            studioState.flashcardJsonOpen
              ? `
              <div class="studio-fc-json-box">
                <textarea id="studio-fc-json-input" class="studio-fc-json-input">${escapeHtml(
                  JSON.stringify(cards, null, 2)
                )}</textarea>
                <button type="button" id="studio-btn-apply-fc-json" class="btn-primary">นำ JSON นี้มาใช้งาน</button>
              </div>`
              : ''
          }

          <div class="studio-fc-list">
            ${
              cards.length
                ? cards
                    .map(
                      (c, idx) => `
                  <div class="studio-fc-item">
                    <div class="studio-fc-item-top">
                      <span class="fc-priority-badge">#${idx + 1} · ${escapeHtml(c.category || 'predicted')}</span>
                      <button type="button" class="studio-mini-btn studio-btn-danger" data-del-card="${idx}">ลบข้อนี้</button>
                    </div>
                    <div class="studio-fc-q">${escapeHtml(c.question)}</div>
                    <div class="studio-fc-a"><strong>เฉลย:</strong> ${escapeHtml(c.answer)}</div>
                    ${c.trap ? `<div class="studio-fc-trap"><strong>จุดหลอก:</strong> ${escapeHtml(c.trap)}</div>` : ''}
                  </div>`
                    )
                    .join('')
                : '<div class="empty-hint">ยังไม่มีแฟลชการ์ดในร่างนี้ (เลือกเปิด "Interactive Flashcards" แล้วสั่ง AI สร้าง หรือกด "+ เพิ่มการ์ด 1 ข้อ")</div>'
            }
          </div>
        </div>`;
    }

    container.innerHTML = `
      <div class="studio-shell">
        <header class="studio-hero">
          <div class="studio-hero-top">
            <div>
              <div class="home-hero-eyebrow">HYBRID AI SUMMARY STUDIO · OPTION 3</div>
              <h1 class="studio-title">AI High-Yield Summary Studio</h1>
              <p class="studio-subtitle">
                อัปโหลดไฟล์ PDF สไลด์อาจารย์ รูปภาพ หรือโน้ต → ให้ AI สรุปโครงสร้าง กลไก ตาราง แผนภาพ Mermaid จุดหลอกข้อสอบ &amp; Interactive Flashcard → อ่านในเครื่องทันที หรือ Publish ขึ้น GitHub เพื่อ Auto-Deploy ทุกอุปกรณ์
              </p>
            </div>
            <div class="studio-hero-actions">
              <button type="button" id="studio-btn-open-settings" class="btn-secondary">
                ⚙ ตั้งค่า API &amp; GitHub
              </button>
              <button type="button" id="studio-btn-scroll-backup" class="btn-secondary">
                📦 สำรอง / กู้คืน (.json)
              </button>
              <button type="button" id="studio-btn-back-home" class="btn-secondary">
                ← กลับหน้าหลัก
              </button>
            </div>
          </div>

          <div class="studio-status-strip">
            <span class="studio-status-pill ${curGemini.apiKey ? 'is-ready' : 'is-warn'}">
              ${curGemini.apiKey ? `Gemini Key: พร้อมใช้ (${escapeHtml(activeModel)})` : 'Gemini Key: ยังไม่ตั้งค่า (กด ⚙ เพื่อกรอก)'}
            </span>
            <span class="studio-status-pill ${curGithub.token ? 'is-ready' : 'is-muted'}">
              ${curGithub.token ? `GitHub Publish: ${escapeHtml(curGithub.owner)}/${escapeHtml(curGithub.repo)}` : 'GitHub Token: โหมดบันทึกเฉพาะเครื่อง'}
            </span>
            <span class="studio-status-pill is-muted">
              บทสรุปในเครื่อง: ${localDocsCount} บท
            </span>
          </div>
        </header>

        ${settingsDrawerHtml}

        <div class="studio-workspace">
          <!-- Left Column: Generator Form -->
          <section class="studio-panel studio-form-card" aria-label="Source Input and AI Generator">
            <div class="studio-panel-head">
              <h2>1. เลือกวิชา &amp; ป้อนข้อมูลต้นฉบับ</h2>
              <span class="studio-target-preview">ปลายทาง: <code>${escapeHtml(subjInfo.slug)}</code></span>
            </div>

            <div class="studio-segmented" role="group" aria-label="Subject target mode">
              <button type="button" class="studio-seg-btn ${studioState.targetMode === 'existing' ? 'is-active' : ''}" data-target-mode="existing">
                เพิ่มบทเข้าวิชาที่มีอยู่
              </button>
              <button type="button" class="studio-seg-btn ${studioState.targetMode === 'new' ? 'is-active' : ''}" data-target-mode="new">
                + สร้างวิชาใหม่
              </button>
            </div>

            ${subjectFormHtml}

            <div class="studio-form-row-3">
              <label class="studio-field studio-field-wide">
                <span>ชื่อบทเรียน (Chapter Title)</span>
                <input
                  id="studio-chapter-title"
                  type="text"
                  value="${escapeHtml(studioState.chapterShortTitle)}"
                  placeholder="เช่น Local Anesthetics & Vasoconstrictors"
                />
              </label>
              <label class="studio-field">
                <span>ป้ายบท (Badge)</span>
                <input
                  id="studio-chapter-badge"
                  type="text"
                  value="${escapeHtml(studioState.chapterBadge)}"
                  placeholder="AI / 01"
                />
              </label>
            </div>

            <label class="studio-field">
              <span>หมวดหมู่ใน Sidebar (Group)</span>
              <input
                id="studio-chapter-group"
                type="text"
                value="${escapeHtml(studioState.chapterGroup)}"
                placeholder="AI High-Yield Summaries"
              />
            </label>

            <div class="studio-field">
              <div class="studio-label-row">
                <span>แนบไฟล์สไลด์ PDF / รูปภาพ / โน้ต</span>
                <span class="studio-size-meter">${(totalAttBytes / (1024 * 1024)).toFixed(2)} / ${(
                  MAX_TOTAL_ATTACHMENT_BYTES /
                  (1024 * 1024)
                ).toFixed(0)} MB</span>
              </div>
              <div id="studio-dropzone" class="studio-dropzone">
                <input
                  id="studio-file-input"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.markdown,.csv,.json"
                  multiple
                  hidden
                />
                <p>ลากไฟล์ PDF / รูปสไลด์มาวางที่นี่ หรือ <button type="button" id="studio-btn-pick-files" class="studio-link-btn">เลือกไฟล์จากเครื่อง</button></p>
                <small>รองรับ PDF เลคเชอร์อาจารย์, รูปถ่ายสไลด์ (PNG/JPG/WebP ปรับขนาดอัตโนมัติ), และไฟล์ข้อความ .txt / .md</small>
              </div>
              ${attachmentsHtml}
            </div>

            <label class="studio-field">
              <span>วางข้อความโน้ต / Transcript / แนวข้อสอบรุ่นพี่</span>
              <textarea
                id="studio-source-text"
                class="studio-source-text"
                placeholder="วางข้อความจากสไลด์ เลคเชอร์ หรือจุดที่อาจารย์เน้น (ใช้คู่กับไฟล์ PDF หรือใช้เดี่ยวๆ ได้)..."
              >${escapeHtml(studioState.sourceText)}</textarea>
            </label>

            <label class="studio-field">
              <span>คำสั่งพิเศษเพิ่มเติม (ไม่บังคับ)</span>
              <input
                id="studio-extra-instructions"
                type="text"
                value="${escapeHtml(studioState.extraInstructions)}"
                placeholder="เช่น เน้นจุดตัดช้อยส์ข้อสอบปี 57, เทียบโครงสร้าง 4 คอลัมน์"
              />
            </label>

            <div class="studio-options-box">
              <div class="studio-option-row">
                <span class="studio-opt-label">ความลึกการสรุป:</span>
                <div class="studio-chip-group">
                  <button type="button" class="fc-chip ${studioState.depth === 'standard' ? 'is-active' : ''}" data-depth="standard">Standard (พร้อมสอบ)</button>
                  <button type="button" class="fc-chip ${studioState.depth === 'deep' ? 'is-active' : ''}" data-depth="deep">Deep (ครบทุกจุด)</button>
                  <button type="button" class="fc-chip ${studioState.depth === 'quick' ? 'is-active' : ''}" data-depth="quick">Quick (1 หน้า)</button>
                </div>
              </div>

              <div class="studio-option-row">
                <span class="studio-opt-label">องค์ประกอบ High-Yield:</span>
                <div class="studio-chip-group">
                  <button type="button" class="fc-chip ${studioState.includeTables ? 'is-active' : ''}" data-toggle-opt="includeTables">ตารางเปรียบเทียบ</button>
                  <button type="button" class="fc-chip ${studioState.includeMermaid ? 'is-active' : ''}" data-toggle-opt="includeMermaid">แผนภาพ Mermaid</button>
                  <button type="button" class="fc-chip ${studioState.includeTraps ? 'is-active' : ''}" data-toggle-opt="includeTraps">จุดหลอกข้อสอบ</button>
                  <button type="button" class="fc-chip ${studioState.includeFlashcards ? 'is-active' : ''}" data-toggle-opt="includeFlashcards">Interactive Flashcards</button>
                </div>
              </div>

              ${
                studioState.includeFlashcards
                  ? `
                  <div class="studio-option-row">
                    <span class="studio-opt-label">จำนวนแฟลชการ์ด:</span>
                    <div class="studio-chip-group">
                      ${[8, 12, 16, 20]
                        .map(
                          (n) =>
                            `<button type="button" class="fc-chip ${
                              studioState.flashcardCount === n ? 'is-active' : ''
                            }" data-fc-count="${n}">${n} ใบ</button>`
                        )
                        .join('')}
                    </div>
                  </div>`
                  : ''
              }
            </div>

            <div class="studio-gen-ctas">
              <button
                type="button"
                id="studio-btn-generate"
                class="btn-primary studio-generate-btn ${studioState.isGenerating ? 'is-stop' : ''}"
              >
                ${studioState.isGenerating ? '⏹ หยุดสร้างสรุป' : '✨ สร้างสรุป High-Yield ด้วย AI'}
              </button>
              <button type="button" id="studio-btn-manual-draft" class="btn-secondary">
                📝 สร้างร่างเปล่า / วาง Markdown เอง
              </button>
            </div>

            <details class="studio-cloud-box">
              <summary>☁ ทางเลือกเพิ่มเติม: รันสรุปบน GitHub Actions (ใช้ Secret ใน Repo)</summary>
              <div class="studio-cloud-body">
                <p>
                  ส่งข้อความโน้ตด้านบนให้ GitHub Actions สรุปและ Build ขึ้นเว็บจริงทุกเครื่องอัตโนมัติ (ต้องตั้งค่า Repository Secret <code>GEMINI_API_KEY</code> และ Token ที่มีสิทธิ์ <code>Actions: Read &amp; write</code>)
                </p>
                <button
                  type="button"
                  id="studio-btn-cloud-trigger"
                  class="btn-secondary"
                  ${studioState.isCloudTriggering ? 'disabled' : ''}
                >
                  ${studioState.isCloudTriggering ? 'กำลังสั่งรัน Workflow...' : '☁ สั่งรัน AI Cloud Workflow บน GitHub'}
                </button>
                ${
                  studioState.cloudTriggerResult
                    ? `<div class="studio-inline-status is-ok">
                        ส่งคำสั่ง Cloud Summarize แล้ว — <a href="${escapeHtml(
                          studioState.cloudTriggerResult.actionsUrl
                        )}" target="_blank" rel="noopener">ดูความคืบหน้าใน GitHub Actions ↗</a>
                      </div>`
                    : ''
                }
              </div>
            </details>
          </section>

          <!-- Right Column: Live Preview & Publish -->
          <section class="studio-panel studio-editor-card" aria-label="Preview, Edit, and Publish">
            <div class="studio-editor-topbar">
              <div class="studio-editor-tabs" role="tablist">
                <button type="button" class="studio-tab-btn ${studioState.activeEditorTab === 'preview' ? 'is-active' : ''}" data-ed-tab="preview">
                  พรีวิวหน้าอ่านจริง
                </button>
                <button type="button" class="studio-tab-btn ${studioState.activeEditorTab === 'markdown' ? 'is-active' : ''}" data-ed-tab="markdown">
                  แก้ไข Markdown
                </button>
                <button type="button" class="studio-tab-btn ${studioState.activeEditorTab === 'flashcards' ? 'is-active' : ''}" data-ed-tab="flashcards">
                  แฟลชการ์ด (${cardsCount} ใบ)
                </button>
              </div>
              <div class="studio-editor-meta">
                <span>${wordCount.toLocaleString()} คำ</span>
                <span>·</span>
                <span>${cardsCount} การ์ด</span>
              </div>
            </div>

            ${
              studioState.streamError
                ? `<div class="studio-alert studio-alert-err">${escapeHtml(studioState.streamError)}</div>`
                : ''
            }
            ${
              studioState.draft.parseWarning
                ? `<div class="studio-alert studio-alert-warn">${escapeHtml(studioState.draft.parseWarning)}</div>`
                : ''
            }

            <div class="studio-editor-body">
              ${rightPanelBodyHtml}
            </div>

            <div id="studio-publish-status" class="studio-publish-status">
              ${buildPublishStatusHtml()}
            </div>

            <div class="studio-publish-bar">
              <button type="button" id="studio-btn-save-local" class="btn-primary">
                💾 บันทึกลงเว็บเครื่องนี้ (อ่านทันที)
              </button>
              <button
                type="button"
                id="studio-btn-publish-github"
                class="btn-secondary studio-btn-publish"
                ${studioState.isPublishing ? 'disabled' : ''}
              >
                ${studioState.isPublishing ? 'กำลัง Publish...' : '🚀 Publish ขึ้น GitHub (ซิงก์ทุกเครื่อง)'}
              </button>
              <button type="button" id="studio-btn-download-md" class="btn-secondary">
                ⬇ ดาวน์โหลด .md
              </button>
              ${
                studioState.draft.savedDocId
                  ? `<button type="button" id="studio-btn-open-saved-reader" class="btn-secondary">เปิดอ่านบทนี้ →</button>`
                  : ''
              }
            </div>
          </section>
        </div>

        <!-- Bottom Panel: Local Drafts & JSON Backup -->
        <section id="studio-drafts-panel" class="studio-panel studio-drafts-card" aria-label="Local Drafts and Backup">
          <div class="studio-drafts-head">
            <div>
              <h2>2. คลังบทสรุปในเครื่อง (IndexedDB) &amp; สำรองข้อมูล</h2>
              <p>บทสรุปที่บันทึกไว้จะแสดงรวมบนหน้าหลัก ค้นหาข้ามวิชา (⌘K) และเล่น Flashcard Quiz ได้ทันทีแม้ออฟไลน์</p>
            </div>
            <div class="studio-backup-actions">
              <button type="button" id="studio-btn-export-backup" class="btn-secondary">⬇ สำรองข้อมูล (.json)</button>
              <button type="button" id="studio-btn-import-backup" class="btn-secondary">⬆ กู้คืนจากไฟล์ (.json)</button>
              <input id="studio-backup-file-input" type="file" accept=".json,application/json" hidden />
            </div>
          </div>
          <div class="studio-drafts-list">
            ${draftsListHtml}
          </div>
        </section>
      </div>
    `;

    bindDomEvents();
    if (!studioState.isGenerating && studioState.activeEditorTab === 'preview') {
      hydrateLivePreview();
    }
  }

  function bindDomEvents() {
    container.querySelector('#studio-btn-back-home')?.addEventListener('click', () => {
      options.onBackHome?.();
    });

    container.querySelector('#studio-btn-open-settings')?.addEventListener('click', () => {
      studioState.settingsOpen = !studioState.settingsOpen;
      render();
    });

    container.querySelector('#studio-btn-close-settings')?.addEventListener('click', () => {
      studioState.settingsOpen = false;
      render();
    });

    container.querySelector('#studio-btn-scroll-backup')?.addEventListener('click', () => {
      container.querySelector('#studio-drafts-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Settings drawer events
    container.querySelector('#studio-toggle-gemini-vis')?.addEventListener('click', () => {
      studioState.showGeminiKey = !studioState.showGeminiKey;
      render();
    });
    container.querySelector('#studio-toggle-gh-vis')?.addEventListener('click', () => {
      studioState.showGithubToken = !studioState.showGithubToken;
      render();
    });

    const readSettingsInputsAndSaveGemini = () => {
      const apiKey = container.querySelector('#studio-gemini-key')?.value || '';
      const model = container.querySelector('#studio-model-select')?.value || 'gemini-2.5-flash';
      const customModel = container.querySelector('#studio-custom-model')?.value || '';
      saveGeminiConfig({ apiKey, model, customModel });
      return { apiKey: apiKey.trim(), model: customModel.trim() || model };
    };

    const readSettingsInputsAndSaveGh = () => {
      const owner = container.querySelector('#studio-gh-owner')?.value || '';
      const repo = container.querySelector('#studio-gh-repo')?.value || '';
      const branch = container.querySelector('#studio-gh-branch')?.value || 'main';
      const token = container.querySelector('#studio-github-token')?.value || '';
      const publishMode = container.querySelector('#studio-gh-mode')?.value || 'direct';
      saveGitHubConfig({ owner, repo, branch, token, publishMode });
      return loadGitHubConfig();
    };

    container.querySelector('#studio-btn-save-gemini')?.addEventListener('click', () => {
      const cfg = readSettingsInputsAndSaveGemini();
      studioState.geminiStatusMsg = cfg.apiKey
        ? { ok: true, text: `บันทึก Gemini API Key และโมเดล ${cfg.model} ลงเครื่องเรียบร้อยแล้ว` }
        : { ok: false, text: 'ล้าง Gemini API Key แล้ว' };
      options.onNotify?.('บันทึกการตั้งค่า Gemini เรียบร้อยแล้ว');
      render();
    });

    container.querySelector('#studio-btn-test-gemini')?.addEventListener('click', async () => {
      const cfg = readSettingsInputsAndSaveGemini();
      studioState.geminiStatusMsg = { ok: true, text: 'กำลังทดสอบ Gemini API Key...' };
      render();
      const res = await testGeminiApiKey(cfg.apiKey, cfg.model);
      studioState.geminiStatusMsg = res.ok
        ? { ok: true, text: `เชื่อมต่อสำเร็จ! พร้อมใช้งานโมเดล: ${res.modelName}` }
        : { ok: false, text: res.error };
      render();
    });

    container.querySelector('#studio-btn-save-gh')?.addEventListener('click', () => {
      const cfg = readSettingsInputsAndSaveGh();
      studioState.githubStatusMsg = {
        ok: true,
        text: `บันทึกค่า GitHub (${cfg.owner}/${cfg.repo} @ ${cfg.branch}) เรียบร้อยแล้ว`,
      };
      options.onNotify?.('บันทึกการตั้งค่า GitHub เรียบร้อยแล้ว');
      render();
    });

    container.querySelector('#studio-btn-test-gh')?.addEventListener('click', async () => {
      const cfg = readSettingsInputsAndSaveGh();
      studioState.githubStatusMsg = { ok: true, text: 'กำลังตรวจสอบสิทธิ์ Repository...' };
      render();
      const res = await testGitHubConnection(cfg);
      studioState.githubStatusMsg = res.ok
        ? { ok: true, text: `เชื่อมต่อ ${res.fullName} สำเร็จและมีสิทธิ์เขียนไฟล์!` }
        : { ok: false, text: res.error };
      render();
    });

    container.querySelector('#studio-btn-clear-keys')?.addEventListener('click', () => {
      if (!studioState.confirmClearKeys) {
        studioState.confirmClearKeys = true;
        render();
        return;
      }
      clearGeminiConfig();
      clearGitHubConfig();
      studioState.confirmClearKeys = false;
      studioState.geminiStatusMsg = null;
      studioState.githubStatusMsg = null;
      options.onNotify?.('ล้าง Gemini API Key และ GitHub Token ออกจากเครื่องแล้ว');
      render();
    });

    // Left panel inputs
    container.querySelectorAll('[data-target-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.targetMode = btn.dataset.targetMode;
        render();
      });
    });

    const updateTargetPreviewCode = () => {
      const elPreview = container.querySelector('.studio-target-preview code');
      if (elPreview) elPreview.textContent = getActiveTargetSubjectInfo().slug;
    };

    container.querySelector('#studio-existing-subject')?.addEventListener('change', (e) => {
      studioState.existingSlug = e.target.value;
      updateTargetPreviewCode();
    });

    container.querySelector('#studio-new-code')?.addEventListener('input', (e) => {
      studioState.newSubject.code = e.target.value;
      updateTargetPreviewCode();
    });
    container.querySelector('#studio-new-title')?.addEventListener('input', (e) => {
      studioState.newSubject.title = e.target.value;
      updateTargetPreviewCode();
    });
    container.querySelector('#studio-new-subtitle')?.addEventListener('input', (e) => {
      studioState.newSubject.subtitle = e.target.value;
    });
    container.querySelector('#studio-new-year')?.addEventListener('input', (e) => {
      studioState.newSubject.year = e.target.value;
    });
    container.querySelector('#studio-new-term')?.addEventListener('input', (e) => {
      studioState.newSubject.term = e.target.value;
    });

    container.querySelectorAll('.cal-hue-swatch[data-hue]').forEach((sw) => {
      sw.addEventListener('click', () => {
        studioState.newSubject.accentHue = Number(sw.dataset.hue) || 192;
        render();
      });
    });

    container.querySelector('#studio-chapter-title')?.addEventListener('input', (e) => {
      studioState.chapterShortTitle = e.target.value;
    });
    container.querySelector('#studio-chapter-badge')?.addEventListener('input', (e) => {
      studioState.chapterBadge = e.target.value;
    });
    container.querySelector('#studio-chapter-group')?.addEventListener('input', (e) => {
      studioState.chapterGroup = e.target.value;
    });
    container.querySelector('#studio-source-text')?.addEventListener('input', (e) => {
      studioState.sourceText = e.target.value;
    });
    container.querySelector('#studio-extra-instructions')?.addEventListener('input', (e) => {
      studioState.extraInstructions = e.target.value;
    });

    // File attachments + dropzone
    const fileInput = container.querySelector('#studio-file-input');
    const dropzone = container.querySelector('#studio-dropzone');
    const handleFiles = async (fileList) => {
      const files = Array.from(fileList || []);
      if (!files.length) return;
      for (const f of files) {
        try {
          const processed = await processAttachmentFile(f);
          const nextTotal =
            studioState.attachments.reduce((acc, a) => acc + (a.rawBytes || 0), 0) +
            (processed.kind === 'binary' ? processed.rawBytes : 0);
          if (processed.kind === 'binary' && nextTotal > MAX_TOTAL_ATTACHMENT_BYTES) {
            throw new Error('ขนาดไฟล์แนบรวมเกิน 18 MB');
          }
          studioState.attachments.push(processed);
        } catch (err) {
          options.onNotify?.(err.message);
        }
      }
      render();
    };

    container.querySelector('#studio-btn-pick-files')?.addEventListener('click', () => {
      fileInput?.click();
    });
    fileInput?.addEventListener('change', (e) => {
      handleFiles(e.target.files);
    });
    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone?.addEventListener('dragleave', () => {
      dropzone.classList.remove('is-dragover');
    });
    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      handleFiles(e.dataTransfer?.files);
    });

    container.querySelectorAll('[data-remove-att]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeAtt;
        studioState.attachments = studioState.attachments.filter((a) => a.id !== id);
        render();
      });
    });

    // High-yield generation options
    container.querySelectorAll('[data-depth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.depth = btn.dataset.depth;
        render();
      });
    });
    container.querySelectorAll('[data-toggle-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggleOpt;
        studioState[key] = !studioState[key];
        render();
      });
    });
    container.querySelectorAll('[data-fc-count]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.flashcardCount = Number(btn.dataset.fcCount) || 12;
        render();
      });
    });

    container.querySelector('#studio-btn-generate')?.addEventListener('click', handleGenerateClick);

    container.querySelector('#studio-btn-manual-draft')?.addEventListener('click', () => {
      const subjInfo = getActiveTargetSubjectInfo();
      const chCtx = resolveChapterContext();
      studioState.draft.markdown = buildManualTemplate({
        subjectCode: subjInfo.code,
        subjectTitle: subjInfo.title,
        chapterTitle: studioState.chapterShortTitle.trim() || chCtx.shortTitle,
        chapterId: chCtx.chapterId,
        includeFlashcards: studioState.includeFlashcards,
      });
      if (studioState.includeFlashcards && !studioState.draft.flashcards.length) {
        studioState.draft.chapterMeta = { id: chCtx.chapterId, label: chCtx.chapterLabel };
        studioState.draft.flashcards = [
          {
            id: `${chCtx.chapterId}-fc-1`,
            chapter: chCtx.chapterId,
            category: 'prof-focus',
            priority: 'ออกซ้ำสูง',
            source: 'Manual Studio Draft',
            question: `ประเด็นสำคัญที่สุดของ ${chCtx.shortTitle} คืออะไร?`,
            hint: 'ทบทวนจาก Executive Takeaways ด้านบน',
            choices: [
              'ตัวเลือก A (คำตอบที่ถูกต้อง)',
              'ตัวเลือก B (จุดหลอกที่ 1)',
              'ตัวเลือก C (จุดหลอกที่ 2)',
              'ตัวเลือก D (จุดหลอกที่ 3)',
            ],
            correctIndex: 0,
            answer: 'ตัวเลือก A (คำตอบที่ถูกต้อง)',
            explanation: 'แก้คำอธิบายเฉลยในแท็บแฟลชการ์ดได้ตามต้องการ',
            trap: 'ตัวเลือกอื่นเป็นข้อมูลที่สลับตำแหน่ง/กลไก',
          },
        ];
      }
      studioState.streamError = '';
      studioState.draft.parseWarning = '';
      studioState.activeEditorTab = 'markdown';
      render();
    });

    container.querySelector('#studio-btn-cloud-trigger')?.addEventListener('click', async () => {
      const ghCfg = loadGitHubConfig();
      const geminiCfg = loadGeminiConfig();
      const subjInfo = getActiveTargetSubjectInfo();
      const chCtx = resolveChapterContext();
      if (!studioState.sourceText.trim()) {
        options.onNotify?.('กรุณาวางข้อความโน้ตในช่องข้อความก่อนสั่ง Cloud Workflow');
        return;
      }
      studioState.isCloudTriggering = true;
      studioState.cloudTriggerResult = null;
      render();
      try {
        const res = await triggerCloudSummarizeWorkflow(ghCfg, {
          subject_slug: subjInfo.slug,
          subject_code: subjInfo.code,
          subject_title: subjInfo.title,
          chapter_title: chCtx.shortTitle,
          chapter_group: chCtx.group,
          depth: studioState.depth,
          flashcard_count: String(studioState.includeFlashcards ? studioState.flashcardCount : 0),
          model: resolveEffectiveModel(geminiCfg),
          source_text: studioState.sourceText,
          extra_instructions: studioState.extraInstructions,
        });
        studioState.cloudTriggerResult = res;
        options.onNotify?.('ส่งคำสั่ง Cloud Summarize ขึ้น GitHub Actions เรียบร้อยแล้ว!');
      } catch (err) {
        options.onNotify?.(err.message);
      } finally {
        studioState.isCloudTriggering = false;
        render();
      }
    });

    // Right panel tabs & editor
    container.querySelectorAll('[data-ed-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studioState.activeEditorTab = btn.dataset.edTab;
        render();
      });
    });

    const mdEditor = container.querySelector('#studio-md-editor');
    mdEditor?.addEventListener('input', (e) => {
      studioState.draft.markdown = e.target.value;
      const metaEl = container.querySelector('.studio-editor-meta');
      if (metaEl) {
        metaEl.innerHTML = `<span>${countMarkdownWords(studioState.draft.markdown).toLocaleString()} คำ</span><span>·</span><span>${studioState.draft.flashcards.length} การ์ด</span>`;
      }
    });

    container.querySelectorAll('[data-snippet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.snippet;
        const chCtx = resolveChapterContext();
        const snippets = {
          warning: '\n\n> [!WARNING]\n> **จุดหลอกข้อสอบ:** ระบุข้อควรระวังและจุดที่สลับกันบ่อย\n',
          table: '\n\n| โครงสร้าง / ยา | กลไกหลัก | จุดเด่นทางคลินิก |\n| :--- | :--- | :--- |\n| รายการที่ 1 | กลไก 1 | จุดเด่น 1 |\n',
          mermaid: '\n\n```mermaid\nflowchart TD\n  A["Step 1 (Input)"] --> B["Step 2 (Process)"]\n  B --> C["Step 3 (Result)"]\n```\n',
          flashcards: `\n\n\`\`\`flashcards\nchapter: ${chCtx.chapterId}\ntitle: Flashcard เก็งข้อสอบ — ${chCtx.shortTitle}\nsubtitle: แตะเพื่อพลิกดูเฉลย & จุดหลอก หรือสลับโหมดเลือกช้อยส์\n\`\`\`\n`,
        };
        const append = snippets[kind] || '';
        studioState.draft.markdown = `${studioState.draft.markdown.trimEnd()}${append}`;
        render();
      });
    });

    // Flashcard inspector
    container.querySelector('#studio-btn-toggle-fc-json')?.addEventListener('click', () => {
      studioState.flashcardJsonOpen = !studioState.flashcardJsonOpen;
      render();
    });

    container.querySelector('#studio-btn-apply-fc-json')?.addEventListener('click', () => {
      const rawJson = container.querySelector('#studio-fc-json-input')?.value || '[]';
      const chCtx = resolveChapterContext();
      try {
        const parsed = JSON.parse(rawJson);
        studioState.draft.flashcards = sanitizeFlashcardList(parsed, chCtx.chapterId);
        studioState.draft.chapterMeta = { id: chCtx.chapterId, label: chCtx.chapterLabel };
        studioState.draft.parseWarning = '';
        if (studioState.draft.flashcards.length && studioState.draft.markdown.trim()) {
          studioState.draft.markdown = ensureFlashcardFence(studioState.draft.markdown, {
            chapterId: chCtx.chapterId,
            shortTitle: chCtx.shortTitle,
          });
        }
        options.onNotify?.(`อัปเดตแฟลชการ์ด ${studioState.draft.flashcards.length} ข้อเรียบร้อยแล้ว`);
        render();
      } catch (err) {
        options.onNotify?.(`JSON ไม่ถูกต้อง: ${err.message}`);
      }
    });

    container.querySelector('#studio-btn-add-card')?.addEventListener('click', () => {
      const chCtx = resolveChapterContext();
      const nextIdx = studioState.draft.flashcards.length + 1;
      studioState.draft.chapterMeta = { id: chCtx.chapterId, label: chCtx.chapterLabel };
      studioState.draft.flashcards.push({
        id: `${chCtx.chapterId}-fc-${nextIdx}`,
        chapter: chCtx.chapterId,
        category: 'predicted',
        priority: 'ออกซ้ำสูง',
        source: 'AI Studio Custom',
        question: `คำถามข้อที่ ${nextIdx} (${chCtx.shortTitle})`,
        hint: 'คำใบ้สั้นๆ',
        choices: ['คำตอบ A (ถูก)', 'ตัวเลือก B', 'ตัวเลือก C', 'ตัวเลือก D'],
        correctIndex: 0,
        answer: 'คำตอบ A (ถูก)',
        explanation: 'คำอธิบายเฉลย',
        trap: 'จุดหลอกของตัวเลือกอื่น',
      });
      if (studioState.draft.markdown.trim()) {
        studioState.draft.markdown = ensureFlashcardFence(studioState.draft.markdown, {
          chapterId: chCtx.chapterId,
          shortTitle: chCtx.shortTitle,
        });
      }
      render();
    });

    container.querySelectorAll('[data-del-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delCard);
        studioState.draft.flashcards.splice(idx, 1);
        render();
      });
    });

    // Save / Publish / Download buttons
    container.querySelector('#studio-btn-save-local')?.addEventListener('click', () => {
      handleSaveToLocal();
    });
    container.querySelector('#studio-btn-publish-github')?.addEventListener('click', () => {
      handlePublishToGitHub();
    });
    container.querySelector('#studio-btn-download-md')?.addEventListener('click', () => {
      const md = studioState.draft.markdown.trim();
      if (!md) {
        options.onNotify?.('ยังไม่มีเนื้อหา Markdown ให้ดาวน์โหลด');
        return;
      }
      const chCtx = resolveChapterContext();
      const blob = new Blob([`${md}\n`], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${chCtx.docId}.md`;
      a.click();
      URL.revokeObjectURL(url);
    });
    container.querySelector('#studio-btn-open-saved-reader')?.addEventListener('click', () => {
      if (studioState.draft.savedSubjectSlug && studioState.draft.savedDocId) {
        options.onOpenDocument?.(studioState.draft.savedSubjectSlug, studioState.draft.savedDocId);
      }
    });

    // Drafts & Backup list
    container.querySelector('#studio-btn-export-backup')?.addEventListener('click', async () => {
      const backup = await exportStudioBackup();
      const blob = new Blob([`${JSON.stringify(backup, null, 2)}\n`], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `highyield-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      options.onNotify?.(`ส่งออกไฟล์สำรอง (${backup.docs.length} บทเรียน) เรียบร้อยแล้ว`);
    });

    const backupInput = container.querySelector('#studio-backup-file-input');
    container.querySelector('#studio-btn-import-backup')?.addEventListener('click', () => {
      backupInput?.click();
    });
    backupInput?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const res = await importStudioBackup(parsed);
        await refreshLocalAndMergedLibrary();
        options.onNotify?.(`กู้คืน ${res.savedSubjects} วิชา และ ${res.savedDocs} บทเรียน เรียบร้อยแล้ว`);
        render();
      } catch (err) {
        options.onNotify?.(`กู้คืนข้อมูลไม่สำเร็จ: ${err.message}`);
      } finally {
        e.target.value = '';
      }
    });

    container.querySelectorAll('[data-draft-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.draftOpen;
        const doc = studioState.localData.docs.find((d) => d.key === key);
        if (doc) options.onOpenDocument?.(doc.subjectSlug, doc.id);
      });
    });

    container.querySelectorAll('[data-draft-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.draftEdit;
        const doc = studioState.localData.docs.find((d) => d.key === key);
        if (doc) {
          loadDraftIntoEditor(doc);
          render();
          container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    container.querySelectorAll('[data-draft-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const key = btn.dataset.draftDelete;
        if (studioState.confirmDeleteKey !== key) {
          studioState.confirmDeleteKey = key;
          render();
          return;
        }
        const doc = studioState.localData.docs.find((d) => d.key === key);
        if (doc) {
          await deleteLocalDoc(doc.subjectSlug, doc.id);
          const freshLocal = await loadLocalStudioData();
          const remainingForSubj = freshLocal.docs.filter((d) => d.subjectSlug === doc.subjectSlug);
          const isLocalOnlySubj = freshLocal.subjects.some((s) => s.slug === doc.subjectSlug);
          if (isLocalOnlySubj && remainingForSubj.length === 0) {
            await deleteLocalSubject(doc.subjectSlug);
          }
          if (studioState.draft.lastSavedKey === key) {
            studioState.draft.lastSavedKey = '';
            studioState.draft.savedDocId = '';
            studioState.draft.savedSubjectSlug = '';
            studioState.draft.editingDocId = '';
          }
          studioState.confirmDeleteKey = '';
          await refreshLocalAndMergedLibrary();
          if (
            studioState.targetMode === 'existing' &&
            !studioState.subjects.some((s) => s.slug === studioState.existingSlug)
          ) {
            studioState.existingSlug = studioState.subjects[0]?.slug || '';
          }
          options.onNotify?.(`ลบ "${doc.shortTitle}" ออกจากเครื่องแล้ว`);
          render();
        }
      });
    });
  }

  render();
}
