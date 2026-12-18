export const STORAGE_GEMINI_KEY = 'highyield_studio_gemini_key_v1';
export const STORAGE_STUDIO_PREFS = 'highyield_studio_prefs_v1';
export const MAX_TOTAL_ATTACHMENT_BYTES = 18 * 1024 * 1024;

export const MODEL_PRESETS = [
  {
    id: 'gemini-2.5-flash',
    label: 'Gemini 2.5 Flash (แนะนำ — เร็ว อ่าน PDF/รูปแม่น โควตาฟรีสูง)',
  },
  {
    id: 'gemini-2.5-pro',
    label: 'Gemini 2.5 Pro (วิเคราะห์เชิงลึก 2nd/3rd-order ซับซ้อน)',
  },
  {
    id: 'gemini-2.5-flash-lite',
    label: 'Gemini 2.5 Flash-Lite (เร็วสุด ประหยัดโควตา)',
  },
];

const VALID_CATEGORIES = new Set(['past-exam', 'prof-focus', 'lab-spotter', 'predicted']);

export function loadGeminiConfig() {
  if (typeof localStorage === 'undefined') {
    return { apiKey: '', model: 'gemini-2.5-flash', customModel: '' };
  }
  const apiKey = (localStorage.getItem(STORAGE_GEMINI_KEY) || '').trim();
  let prefs = { model: 'gemini-2.5-flash', customModel: '' };
  try {
    const raw = localStorage.getItem(STORAGE_STUDIO_PREFS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        prefs = {
          model: String(parsed.model || 'gemini-2.5-flash').trim() || 'gemini-2.5-flash',
          customModel: String(parsed.customModel || '').trim(),
        };
      }
    }
  } catch {
    // ignore storage corruption
  }
  return { apiKey, ...prefs };
}

export function saveGeminiConfig(cfg = {}) {
  if (typeof localStorage === 'undefined') return;
  if (typeof cfg.apiKey === 'string') {
    const cleanKey = cfg.apiKey.trim();
    if (cleanKey) localStorage.setItem(STORAGE_GEMINI_KEY, cleanKey);
    else localStorage.removeItem(STORAGE_GEMINI_KEY);
  }
  const current = loadGeminiConfig();
  const nextPrefs = {
    model: String(cfg.model ?? current.model ?? 'gemini-2.5-flash').trim() || 'gemini-2.5-flash',
    customModel: String(cfg.customModel ?? current.customModel ?? '').trim(),
  };
  localStorage.setItem(STORAGE_STUDIO_PREFS, JSON.stringify(nextPrefs));
}

export function clearGeminiConfig() {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_GEMINI_KEY);
  localStorage.removeItem(STORAGE_STUDIO_PREFS);
}

export function resolveEffectiveModel(cfg) {
  const custom = String(cfg?.customModel || '').trim();
  if (custom) return custom;
  return String(cfg?.model || 'gemini-2.5-flash').trim() || 'gemini-2.5-flash';
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = String(reader.result || '');
      const commaIdx = res.indexOf(',');
      resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
    };
    reader.onerror = () => reject(reader.error || new Error(`อ่านไฟล์ ${file.name} ไม่สำเร็จ`));
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error(`อ่านไฟล์ ${file.name} ไม่สำเร็จ`));
    reader.readAsText(file, 'utf-8');
  });
}

function resizeImageToJpegBase64(file, maxDimension = 1600, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width <= maxDimension && height <= maxDimension && file.size <= 1.2 * 1024 * 1024) {
          readFileAsBase64(file)
            .then((base64) =>
              resolve({
                mimeType: file.type || 'image/jpeg',
                base64,
                approxBytes: file.size,
              })
            )
            .catch(reject);
          return;
        }

        const scale = Math.min(1, maxDimension / Math.max(width, height));
        const targetW = Math.max(1, Math.round(width * scale));
        const targetH = Math.max(1, Math.round(height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas context unavailable');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const commaIdx = dataUrl.indexOf(',');
        const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
        const approxBytes = Math.ceil((base64.length * 3) / 4);
        resolve({
          mimeType: 'image/jpeg',
          base64,
          approxBytes,
        });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`ไม่สามารถโหลดรูปภาพ ${file.name} ได้`));
    };
    img.src = url;
  });
}

export async function processAttachmentFile(file) {
  if (!file) throw new Error('ไม่พบไฟล์ที่เลือก');
  const name = file.name || 'attachment';
  const lower = name.toLowerCase();
  const type = String(file.type || '').toLowerCase();

  if (type === 'application/pdf' || lower.endsWith('.pdf')) {
    if (file.size > MAX_TOTAL_ATTACHMENT_BYTES) {
      throw new Error(
        `ไฟล์ PDF "${name}" มีขนาดใหญ่เกิน ${(MAX_TOTAL_ATTACHMENT_BYTES / (1024 * 1024)).toFixed(0)} MB — แนะนำให้แบ่งช่วงหน้าหรือใช้ GitHub Actions Cloud Summarize`
      );
    }
    const base64 = await readFileAsBase64(file);
    return {
      id: `${name}-${file.size}-${Date.now()}`,
      name,
      kind: 'binary',
      mimeType: 'application/pdf',
      base64,
      rawBytes: file.size,
    };
  }

  if (type.startsWith('image/') || /\.(png|jpe?g|webp)$/.test(lower)) {
    const resized = await resizeImageToJpegBase64(file, 1600, 0.84);
    if (resized.approxBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
      throw new Error(`รูปภาพ "${name}" มีขนาดใหญ่เกินขีดจำกัด 18 MB`);
    }
    return {
      id: `${name}-${file.size}-${Date.now()}`,
      name,
      kind: 'binary',
      mimeType: resized.mimeType,
      base64: resized.base64,
      rawBytes: resized.approxBytes,
    };
  }

  if (type.startsWith('text/') || /\.(txt|md|markdown|csv|json)$/.test(lower)) {
    const text = await readFileAsText(file);
    if (text.length > 450_000) {
      throw new Error(`ไฟล์ข้อความ "${name}" ยาวเกิน 450,000 ตัวอักษร กรุณาตัดแบ่งเฉพาะบทที่ต้องการ`);
    }
    return {
      id: `${name}-${file.size}-${Date.now()}`,
      name,
      kind: 'text',
      mimeType: 'text/plain',
      text,
      rawBytes: file.size,
    };
  }

  throw new Error(`ยังไม่รองรับไฟล์ "${name}" (รองรับ PDF, PNG/JPG/WebP, TXT, MD, CSV, JSON)`);
}

export function buildHighYieldPrompts(options = {}) {
  const {
    subjectCode = 'COURSE',
    subjectTitle = 'Dental / Medical Science',
    chapterTitle = 'Lecture Summary',
    chapterId = 'ch01',
    depth = 'standard',
    includeTables = true,
    includeMermaid = true,
    includeTraps = true,
    includeFlashcards = true,
    flashcardCount = 12,
    sourceText = '',
    extraInstructions = '',
    hasAttachments = false,
  } = options;

  const depthInstruction =
    depth === 'deep'
      ? 'ระดับความลึก: DEEP EXAM MASTER — ห้ามตัดรายละเอียดทางคลินิก, ความสัมพันธ์ทางกายวิภาค/พยาธิสภาพ, ค่าตัวเลข, เอนไซม์, กลไกออกฤทธิ์ หรือข้อยกเว้นใดๆ จากเอกสารต้นฉบับ'
      : depth === 'quick'
        ? 'ระดับความลึก: QUICK 1-PAGE REVIEW — กระชับเป็น Bullet, Keyword และจุดออกสอบหลักที่อ่านทบทวนได้ภายใน 5 นาที'
        : 'ระดับความลึก: STANDARD HIGH-YIELD — สมดุลระหว่างโครงสร้าง/กลไกครบถ้วนและความกระชับสำหรับอ่านทบทวนสอบบน iPad';

  const mermaidInstruction = includeMermaid
    ? `- ต้องมีแผนภาพ \`\`\`mermaid อย่างน้อย 1 แผนภาพ (ใช้เฉพาะ flowchart TD/LR หรือ stateDiagram-v2) เพื่อสรุปกลไก/ลำดับขั้น/การแบ่งกลุ่ม
  - **กฎสำคัญของ Mermaid:** ข้อความในโหนดที่มีวงเล็บ () [] หรือสัญลักษณ์พิเศษ **ต้องใส่เครื่องหมายคำพูด "..." ครอบเสมอ** เช่น A["Cranial Nerve IX (Glossopharyngeal)"] ห้ามเขียน HTML tag อย่าง <br> ใน label`
    : '- ไม่ต้องสร้างบล็อก Mermaid';

  const tableInstruction = includeTables
    ? '- ต้องมีตารางเปรียบเทียบ (Markdown Table) เมื่อมีการแยกความแตกต่างของโครงสร้าง ยา โรค กล้ามเนื้อ เส้นประสาท หรือกลไก'
    : '- ลดตารางเปรียบเทียบ เว้นแต่จำเป็นจริงๆ';

  const trapsInstruction = includeTraps
    ? `- เน้นจุดหลอกข้อสอบและข้อผิดพลาดที่พบบ่อยโดยใช้ GitHub Alert:
  > [!WARNING] จุดหลอกข้อสอบ (Exam Trap)
  และใช้ > [!TIP] เทคนิคจำเร็ว และ > [!IMPORTANT] จุดเน้นสำคัญ`
    : '- ใช้ > [!IMPORTANT] สำหรับจุดเน้นสำคัญ';

  const flashcardInstruction = includeFlashcards
    ? `
### รูปแบบส่วน Flashcards ท้ายเอกสาร (ต้องทำตามอย่างเคร่งครัด)
หลังจบบทความ Markdown แล้ว (อย่าเพิ่งปิดคำตอบ) ให้ต่อท้ายด้วยบล็อกข้อมูลแฟลชการ์ดเก็งข้อสอบจำนวน **${flashcardCount} ข้อ** คั่นด้วย tag ด้านล่างนี้ตรงตัว:

<!-- FLASHCARDS_JSON_START -->
\`\`\`json
[
  {
    "id": "${chapterId}-fc-1",
    "chapter": "${chapterId}",
    "category": "prof-focus",
    "priority": "ออกซ้ำสูง",
    "source": "สรุปประเด็นหลักจากสไลด์/เอกสารที่แนบ",
    "question": "คำถามประยุกต์ 2nd/3rd-order หรือจุดสำคัญจากบทเรียน",
    "hint": "คำใบ้สั้นๆ กระตุ้นการนึก",
    "choices": ["ตัวเลือก A", "ตัวเลือก B", "ตัวเลือก C", "ตัวเลือก D"],
    "correctIndex": 0,
    "answer": "สรุปคำตอบที่ถูกต้องแบบกระชับ",
    "explanation": "อธิบายเหตุผลและกลไกของคำตอบที่ถูก",
    "trap": "อธิบายจุดหลอกของตัวเลือกผิด (Distractor analysis)"
  }
]
\`\`\`
<!-- FLASHCARDS_JSON_END -->

ข้อกำหนดของ JSON:
- ต้องเป็น JSON Array ที่ parse ได้จริง ไม่มี trailing comma และใช้เครื่องหมายคำพูดคู่ "..." เสมอ
- \`category\` ต้องเป็นหนึ่งใน 4 ค่านี้เท่านั้น: "past-exam", "prof-focus", "lab-spotter", "predicted"
- \`choices\` ต้องมี 4 ข้อเสมอ และ \`correctIndex\` เป็นเลข 0, 1, 2 หรือ 3 ที่ตรงกับคำตอบที่ถูกจริง`
    : '- ไม่ต้องสร้างส่วน FLASHCARDS_JSON ท้ายเอกสาร';

  const systemPrompt = `คุณคืออาจารย์แพทย์/ทันตแพทย์ผู้เชี่ยวชาญในการสร้าง "High-Yield Exam Summary" สำหรับนักศึกษาทันตแพทย์/แพทย์ชั้นปี 2–3 เพื่อใช้อ่านทบทวนบน iPad

หลักการสำคัญ (Core Rules):
1. Grounding & Zero Hallucination: อ้างอิงข้อเท็จจริง ชื่อโครงสร้าง ตัวเลข เอนไซม์ ยา และกลไกจากสไลด์ PDF รูปภาพ และโน้ตที่ผู้ใช้นำมาให้เท่านั้น ห้ามแต่งข้อมูลหรือตัวเลขทางคลินิกขึ้นเอง หากส่วนใดไม่ปรากฏในเอกสารให้ระบุชัดเจนว่าเอกสารไม่ได้กล่าวถึง
2. ภาษาและคำศัพท์: อธิบายด้วยภาษาไทยที่อ่านลื่นเข้าใจง่ายเป็นกลไก แต่คงคำศัพท์เทคนิค ภาษาอังกฤษ ชื่อ Anatomical landmark ชื่อยา เอนไซม์ หรือ Receptor ไว้ในวงเล็บ/ทับศัพท์มาตรฐานอย่างครบถ้วน
3. ใช้ KaTeX inline $...$ หรือ block $$...$$ สำหรับสมการ/ค่าทางสรีรวิทยา/เภสัชจลนศาสตร์ และใช้ \`\\$\` ถ้าเป็นสัญลักษณ์เงิน
4. ${depthInstruction}
5. โครงสร้างบทความ Markdown:
   - เริ่มด้วย \`# ${chapterTitle}\`
   - \`> [!IMPORTANT]\` สรุป 3–5 ประเด็นที่ต้องจำได้ก่อนเข้าห้องสอบ (Executive High-Yield Takeaways)
   - เนื้อหาแยกหัวข้อชัดเจน (ใช้ \`##\` และ \`###\`) เน้นโครงสร้าง → หน้าที่/กลไก → ความสัมพันธ์ทางคลินิก
   - ${tableInstruction}
   - ${mermaidInstruction}
   - ${trapsInstruction}
   - ปิดท้ายบทความ Markdown ด้วยหัวข้อ \`## แนวข้อสอบจำลองและ Distractor Analysis\` อย่างน้อย 3 ข้อ (มีคำถาม โจทย์สถานการณ์ เฉลย และวิเคราะห์เหตุผลที่ตัวเลือกอื่นผิด)
6. ${flashcardInstruction}`;

  const promptParts = [
    `รายวิชา: ${subjectCode} — ${subjectTitle}`,
    `หัวข้อบทเรียน: ${chapterTitle} (chapter id: ${chapterId})`,
  ];

  if (extraInstructions.trim()) {
    promptParts.push(`คำสั่งเพิ่มเติมจากผู้ใช้:\n${extraInstructions.trim()}`);
  }

  if (sourceText.trim()) {
    promptParts.push(`เนื้อหา / โน้ต / สคริปต์จากผู้ใช้:\n---\n${sourceText.trim()}\n---`);
  } else if (hasAttachments) {
    promptParts.push('กรุณาวิเคราะห์และสรุปเนื้อหาจากไฟล์ PDF / รูปสไลด์ / เอกสารที่แนบมาทั้งหมดให้ครบทุกประเด็นสำคัญ');
  }

  promptParts.push('เริ่มสร้างเอกสารสรุป High-Yield ตามโครงสร้างที่กำหนดได้เลยครับ');

  return {
    systemPrompt,
    userPrompt: promptParts.join('\n\n'),
  };
}

function mapGeminiHttpError(status, bodyText) {
  if (status === 400) {
    return `คำขอไม่ถูกต้อง (HTTP 400): ${bodyText.slice(0, 220)}`;
  }
  if (status === 401 || status === 403) {
    return 'Gemini API Key ไม่ถูกต้อง ถูกระงับ หรือยังไม่ได้เปิดสิทธิ์ Generative Language API (HTTP 401/403)';
  }
  if (status === 404) {
    return 'ไม่พบชื่อ Model ที่เลือกใน Gemini API กรุณาลองใช้ gemini-2.5-flash (HTTP 404)';
  }
  if (status === 429) {
    return 'เกินขีดจำกัดโควตาการเรียก Gemini API (HTTP 429 Rate Limit) กรุณารอสักครู่แล้วลองใหม่ หรือสลับเป็น gemini-2.5-flash-lite';
  }
  return `Gemini API เกิดข้อผิดพลาด (HTTP ${status}): ${bodyText.slice(0, 240)}`;
}

export async function testGeminiApiKey(apiKey, model = 'gemini-2.5-flash') {
  const cleanKey = String(apiKey || '').trim();
  const cleanModel = String(model || 'gemini-2.5-flash').trim() || 'gemini-2.5-flash';
  if (!cleanKey) {
    return { ok: false, error: 'กรุณาใส่ Gemini API Key ก่อนทดสอบ' };
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cleanModel)}`;
  try {
    const res = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'x-goog-api-key': cleanKey,
      },
    });
    if (!res.ok) {
      const errText = await res.text();
      return { ok: false, error: mapGeminiHttpError(res.status, errText) };
    }
    const data = await res.json();
    return {
      ok: true,
      modelName: data.displayName || data.name || cleanModel,
      inputLimit: data.inputTokenLimit || null,
      outputLimit: data.outputTokenLimit || null,
    };
  } catch (err) {
    return { ok: false, error: `เชื่อมต่อ Gemini API ไม่ได้: ${err.message}` };
  }
}

export async function streamGenerateSummary({
  apiKey,
  model = 'gemini-2.5-flash',
  systemPrompt,
  userPrompt,
  attachments = [],
  signal,
  onChunk,
}) {
  const cleanKey = String(apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('ยังไม่ได้ตั้งค่า Gemini API Key (เปิดหน้าต่างตั้งค่า API & GitHub เพื่อกรอกคีย์)');
  }

  const userParts = [{ text: userPrompt }];
  let totalBinaryBytes = 0;

  for (const att of attachments) {
    if (att.kind === 'text' && att.text) {
      userParts.push({
        text: `\n[ไฟล์แนบข้อความ: ${att.name}]\n${att.text}\n`,
      });
    } else if (att.kind === 'binary' && att.base64) {
      totalBinaryBytes += att.rawBytes || 0;
      if (totalBinaryBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
        throw new Error('ขนาดไฟล์แนบรวมเกิน 18 MB กรุณาลดจำนวนไฟล์หรือแบ่งทำทีละบท');
      }
      userParts.push({
        inlineData: {
          mimeType: att.mimeType,
          data: att.base64,
        },
      });
    }
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:streamGenerateContent?alt=sse`;

  const res = await fetch(endpoint, {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': cleanKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: [
        {
          role: 'user',
          parts: userParts,
        },
      ],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 16384,
      },
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(mapGeminiHttpError(res.status, errBody));
  }

  if (!res.body) {
    throw new Error('เบราว์เซอร์ไม่รองรับ ReadableStream สำหรับรับผลลัพธ์แบบต่อเนื่อง');
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullText = '';

  const processEventLines = (lines) => {
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const parsed = JSON.parse(payload);
        const parts = parsed?.candidates?.[0]?.content?.parts || [];
        let delta = '';
        for (const part of parts) {
          if (part?.thought === true) continue;
          if (typeof part?.text === 'string') {
            delta += part.text;
          }
        }
        if (delta) {
          fullText += delta;
          onChunk?.(delta, fullText);
        }
      } catch {
        // Ignore partial or heartbeat JSON chunks
      }
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() || '';
    processEventLines(lines);
  }

  buffer += decoder.decode();
  if (buffer.trim()) {
    processEventLines(buffer.split(/\r?\n/));
  }

  if (!fullText.trim()) {
    throw new Error('AI ไม่ได้ส่งข้อความกลับมา กรุณาลองตรวจสอบไฟล์แนบหรือเปลี่ยนโมเดล');
  }

  return fullText;
}

export function ensureFlashcardFence(markdownText, { chapterId = 'ch01', shortTitle = 'Summary' } = {}) {
  const md = String(markdownText || '').trim();
  if (!md) return '';
  if (/```flashcards\b/i.test(md)) return md;
  return `${md}\n\n---\n\n## Interactive Flashcard & Exam Recall Quiz\n\n\`\`\`flashcards\nchapter: ${chapterId}\ntitle: Flashcard เก็งข้อสอบ — ${shortTitle}\nsubtitle: แตะเพื่อพลิกดูเฉลยและจุดหลอก หรือสลับเป็นโหมดเลือกช้อยส์ 4 ตัวเลือก\n\`\`\``;
}

function stripTrailingJsonCommas(jsonText) {
  return jsonText
    .replace(/,\s*([}\]])/g, '$1')
    .trim();
}

export function sanitizeFlashcardList(rawCards, chapterId = 'ch01') {
  if (!Array.isArray(rawCards)) return [];
  const cleaned = [];

  for (let i = 0; i < rawCards.length; i += 1) {
    const item = rawCards[i];
    if (!item || typeof item !== 'object') continue;
    const question = String(item.question || '').trim();
    if (!question) continue;

    const categoryRaw = String(item.category || 'predicted').trim();
    const category = VALID_CATEGORIES.has(categoryRaw) ? categoryRaw : 'predicted';

    let choices = Array.isArray(item.choices)
      ? item.choices.map((c) => String(c || '').trim()).filter(Boolean)
      : [];
    while (choices.length < 4) {
      choices.push(`ตัวเลือก ${String.fromCharCode(65 + choices.length)}`);
    }
    choices = choices.slice(0, 4);

    let correctIndex = Number(item.correctIndex);
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      correctIndex = 0;
    }

    const answer = String(item.answer || choices[correctIndex] || '').trim();
    const explanation = String(item.explanation || '').trim() || `คำตอบที่ถูกต้องคือ ${answer}`;

    cleaned.push({
      id: `${chapterId}-fc-${i + 1}`,
      chapter: chapterId,
      category,
      priority: String(item.priority || 'ออกซ้ำสูง').trim(),
      source: String(item.source || 'AI High-Yield Studio').trim(),
      question,
      hint: String(item.hint || '').trim(),
      choices,
      correctIndex,
      answer,
      explanation,
      trap: String(item.trap || '').trim(),
    });
  }

  return cleaned;
}

export function parseAiStudioOutput(rawText, options = {}) {
  const chapterId = String(options.chapterId || 'ch01').trim() || 'ch01';
  const shortTitle = String(options.shortTitle || options.chapterLabel || 'Summary').trim();
  const chapterLabel = String(options.chapterLabel || shortTitle).trim();
  const text = String(rawText || '');

  const startMarker = '<!-- FLASHCARDS_JSON_START -->';
  const endMarker = '<!-- FLASHCARDS_JSON_END -->';
  const startIdx = text.indexOf(startMarker);

  let markdownPart = text;
  let flashcards = [];
  let parseWarning = '';

  if (startIdx >= 0) {
    const afterStart = startIdx + startMarker.length;
    const endIdx = text.indexOf(endMarker, afterStart);
    markdownPart = text.slice(0, startIdx).trim();
    const jsonBlockRaw = endIdx >= 0 ? text.slice(afterStart, endIdx) : text.slice(afterStart);

    let unwrapped = jsonBlockRaw
      .replace(/^\s*```(?:json)?\s*/i, '')
      .replace(/\s*```\s*$/i, '')
      .trim();

    const firstBracket = unwrapped.indexOf('[');
    const lastBracket = unwrapped.lastIndexOf(']');
    if (firstBracket >= 0 && lastBracket > firstBracket) {
      unwrapped = unwrapped.slice(firstBracket, lastBracket + 1);
    }

    try {
      const parsed = JSON.parse(stripTrailingJsonCommas(unwrapped));
      flashcards = sanitizeFlashcardList(parsed, chapterId);
      if (!flashcards.length) {
        parseWarning = 'AI สร้าง JSON แฟลชการ์ดกลับมาแต่ไม่มีข้อที่ใช้ได้ (ยังบันทึกบทสรุปได้ตามปกติ)';
      }
    } catch (err) {
      parseWarning = `ไม่สามารถแปลง JSON แฟลชการ์ดอัตโนมัติได้ทั้งหมด (${err.message}) — คุณยังแก้ในแท็บแฟลชการ์ดหรือบันทึกสรุปได้`;
    }
  } else {
    markdownPart = text.trim();
  }

  if (flashcards.length > 0) {
    markdownPart = ensureFlashcardFence(markdownPart, { chapterId, shortTitle });
  }

  return {
    markdown: markdownPart,
    flashcards,
    chapterMeta: {
      id: chapterId,
      label: chapterLabel,
    },
    parseWarning,
  };
}
