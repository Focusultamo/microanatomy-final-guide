const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./markdownRenderer-CYNfmWxz.js","./index-DZk3n5K0.js","./index-D3PgGQFP.css"])))=>i.map(i=>d[i]);
import{a as e,c as t,d as n,i as r,l as i,m as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./index-DZk3n5K0.js";var p=`highyield_studio_gemini_key_v1`,m=`highyield_studio_prefs_v1`,h=18874368,g=[{id:`gemini-2.5-flash`,label:`Gemini 2.5 Flash (แนะนำ — เร็ว อ่าน PDF/รูปแม่น โควตาฟรีสูง)`},{id:`gemini-2.5-pro`,label:`Gemini 2.5 Pro (วิเคราะห์เชิงลึก 2nd/3rd-order ซับซ้อน)`},{id:`gemini-2.5-flash-lite`,label:`Gemini 2.5 Flash-Lite (เร็วสุด ประหยัดโควตา)`}],_=new Set([`past-exam`,`prof-focus`,`lab-spotter`,`predicted`]);function v(){if(typeof localStorage>`u`)return{apiKey:``,model:`gemini-2.5-flash`,customModel:``};let e=(localStorage.getItem(`highyield_studio_gemini_key_v1`)||``).trim(),t={model:`gemini-2.5-flash`,customModel:``};try{let e=localStorage.getItem(m);if(e){let n=JSON.parse(e);n&&typeof n==`object`&&(t={model:String(n.model||`gemini-2.5-flash`).trim()||`gemini-2.5-flash`,customModel:String(n.customModel||``).trim()})}}catch{}return{apiKey:e,...t}}function y(e={}){if(typeof localStorage>`u`)return;if(typeof e.apiKey==`string`){let t=e.apiKey.trim();t?localStorage.setItem(p,t):localStorage.removeItem(p)}let t=v(),n={model:String(e.model??t.model??`gemini-2.5-flash`).trim()||`gemini-2.5-flash`,customModel:String(e.customModel??t.customModel??``).trim()};localStorage.setItem(m,JSON.stringify(n))}function b(){typeof localStorage<`u`&&(localStorage.removeItem(p),localStorage.removeItem(m))}function x(e){return String(e?.customModel||``).trim()||String(e?.model||`gemini-2.5-flash`).trim()||`gemini-2.5-flash`}function S(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=String(r.result||``),n=e.indexOf(`,`);t(n>=0?e.slice(n+1):e)},r.onerror=()=>n(r.error||Error(`อ่านไฟล์ ${e.name} ไม่สำเร็จ`)),r.readAsDataURL(e)})}function C(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result||``)),r.onerror=()=>n(r.error||Error(`อ่านไฟล์ ${e.name} ไม่สำเร็จ`)),r.readAsText(e,`utf-8`)})}function w(e,t=1600,n=.84){return new Promise((r,i)=>{let a=URL.createObjectURL(e),o=new Image;o.onload=()=>{try{URL.revokeObjectURL(a);let{width:s,height:c}=o;if(s<=t&&c<=t&&e.size<=1258291.2){S(e).then(t=>r({mimeType:e.type||`image/jpeg`,base64:t,approxBytes:e.size})).catch(i);return}let l=Math.min(1,t/Math.max(s,c)),u=Math.max(1,Math.round(s*l)),d=Math.max(1,Math.round(c*l)),f=document.createElement(`canvas`);f.width=u,f.height=d;let p=f.getContext(`2d`);if(!p)throw Error(`Canvas context unavailable`);p.fillStyle=`#ffffff`,p.fillRect(0,0,u,d),p.drawImage(o,0,0,u,d);let m=f.toDataURL(`image/jpeg`,n),h=m.indexOf(`,`),g=h>=0?m.slice(h+1):m;r({mimeType:`image/jpeg`,base64:g,approxBytes:Math.ceil(g.length*3/4)})}catch(e){i(e)}},o.onerror=()=>{URL.revokeObjectURL(a),i(Error(`ไม่สามารถโหลดรูปภาพ ${e.name} ได้`))},o.src=a})}async function T(e){if(!e)throw Error(`ไม่พบไฟล์ที่เลือก`);let t=e.name||`attachment`,n=t.toLowerCase(),r=String(e.type||``).toLowerCase();if(r===`application/pdf`||n.endsWith(`.pdf`)){if(e.size>18874368)throw Error(`ไฟล์ PDF "${t}" มีขนาดใหญ่เกิน ${(h/1048576).toFixed(0)} MB — แนะนำให้แบ่งช่วงหน้าหรือใช้ GitHub Actions Cloud Summarize`);let n=await S(e);return{id:`${t}-${e.size}-${Date.now()}`,name:t,kind:`binary`,mimeType:`application/pdf`,base64:n,rawBytes:e.size}}if(r.startsWith(`image/`)||/\.(png|jpe?g|webp)$/.test(n)){let n=await w(e,1600,.84);if(n.approxBytes>18874368)throw Error(`รูปภาพ "${t}" มีขนาดใหญ่เกินขีดจำกัด 18 MB`);return{id:`${t}-${e.size}-${Date.now()}`,name:t,kind:`binary`,mimeType:n.mimeType,base64:n.base64,rawBytes:n.approxBytes}}if(r.startsWith(`text/`)||/\.(txt|md|markdown|csv|json)$/.test(n)){let n=await C(e);if(n.length>45e4)throw Error(`ไฟล์ข้อความ "${t}" ยาวเกิน 450,000 ตัวอักษร กรุณาตัดแบ่งเฉพาะบทที่ต้องการ`);return{id:`${t}-${e.size}-${Date.now()}`,name:t,kind:`text`,mimeType:`text/plain`,text:n,rawBytes:e.size}}throw Error(`ยังไม่รองรับไฟล์ "${t}" (รองรับ PDF, PNG/JPG/WebP, TXT, MD, CSV, JSON)`)}function E(e={}){let{subjectCode:t=`COURSE`,subjectTitle:n=`Dental / Medical Science`,chapterTitle:r=`Lecture Summary`,chapterId:i=`ch01`,depth:a=`standard`,includeTables:o=!0,includeMermaid:s=!0,includeTraps:c=!0,includeFlashcards:l=!0,flashcardCount:u=12,sourceText:d=``,extraInstructions:f=``,hasAttachments:p=!1}=e,m=`คุณคืออาจารย์แพทย์/ทันตแพทย์ผู้เชี่ยวชาญในการสร้าง "High-Yield Exam Summary" สำหรับนักศึกษาทันตแพทย์/แพทย์ชั้นปี 2–3 เพื่อใช้อ่านทบทวนบน iPad

หลักการสำคัญ (Core Rules):
1. Grounding & Zero Hallucination: อ้างอิงข้อเท็จจริง ชื่อโครงสร้าง ตัวเลข เอนไซม์ ยา และกลไกจากสไลด์ PDF รูปภาพ และโน้ตที่ผู้ใช้นำมาให้เท่านั้น ห้ามแต่งข้อมูลหรือตัวเลขทางคลินิกขึ้นเอง หากส่วนใดไม่ปรากฏในเอกสารให้ระบุชัดเจนว่าเอกสารไม่ได้กล่าวถึง
2. ภาษาและคำศัพท์: อธิบายด้วยภาษาไทยที่อ่านลื่นเข้าใจง่ายเป็นกลไก แต่คงคำศัพท์เทคนิค ภาษาอังกฤษ ชื่อ Anatomical landmark ชื่อยา เอนไซม์ หรือ Receptor ไว้ในวงเล็บ/ทับศัพท์มาตรฐานอย่างครบถ้วน
3. ใช้ KaTeX inline $...$ หรือ block $$...$$ สำหรับสมการ/ค่าทางสรีรวิทยา/เภสัชจลนศาสตร์ และใช้ \`\\$\` ถ้าเป็นสัญลักษณ์เงิน
4. ${a===`deep`?`ระดับความลึก: DEEP EXAM MASTER — ห้ามตัดรายละเอียดทางคลินิก, ความสัมพันธ์ทางกายวิภาค/พยาธิสภาพ, ค่าตัวเลข, เอนไซม์, กลไกออกฤทธิ์ หรือข้อยกเว้นใดๆ จากเอกสารต้นฉบับ`:a===`quick`?`ระดับความลึก: QUICK 1-PAGE REVIEW — กระชับเป็น Bullet, Keyword และจุดออกสอบหลักที่อ่านทบทวนได้ภายใน 5 นาที`:`ระดับความลึก: STANDARD HIGH-YIELD — สมดุลระหว่างโครงสร้าง/กลไกครบถ้วนและความกระชับสำหรับอ่านทบทวนสอบบน iPad`}
5. โครงสร้างบทความ Markdown:
   - เริ่มด้วย \`# ${r}\`
   - \`> [!IMPORTANT]\` สรุป 3–5 ประเด็นที่ต้องจำได้ก่อนเข้าห้องสอบ (Executive High-Yield Takeaways)
   - เนื้อหาแยกหัวข้อชัดเจน (ใช้ \`##\` และ \`###\`) เน้นโครงสร้าง → หน้าที่/กลไก → ความสัมพันธ์ทางคลินิก
   - ${o?`- ต้องมีตารางเปรียบเทียบ (Markdown Table) เมื่อมีการแยกความแตกต่างของโครงสร้าง ยา โรค กล้ามเนื้อ เส้นประสาท หรือกลไก`:`- ลดตารางเปรียบเทียบ เว้นแต่จำเป็นจริงๆ`}
   - ${s?'- ต้องมีแผนภาพ ```mermaid อย่างน้อย 1 แผนภาพ (ใช้เฉพาะ flowchart TD/LR หรือ stateDiagram-v2) เพื่อสรุปกลไก/ลำดับขั้น/การแบ่งกลุ่ม\n  - **กฎสำคัญของ Mermaid:** ข้อความในโหนดที่มีวงเล็บ () [] หรือสัญลักษณ์พิเศษ **ต้องใส่เครื่องหมายคำพูด "..." ครอบเสมอ** เช่น A["Cranial Nerve IX (Glossopharyngeal)"] ห้ามเขียน HTML tag อย่าง <br> ใน label':`- ไม่ต้องสร้างบล็อก Mermaid`}
   - ${c?`- เน้นจุดหลอกข้อสอบและข้อผิดพลาดที่พบบ่อยโดยใช้ GitHub Alert:
  > [!WARNING] จุดหลอกข้อสอบ (Exam Trap)
  และใช้ > [!TIP] เทคนิคจำเร็ว และ > [!IMPORTANT] จุดเน้นสำคัญ`:`- ใช้ > [!IMPORTANT] สำหรับจุดเน้นสำคัญ`}
   - ปิดท้ายบทความ Markdown ด้วยหัวข้อ \`## แนวข้อสอบจำลองและ Distractor Analysis\` อย่างน้อย 3 ข้อ (มีคำถาม โจทย์สถานการณ์ เฉลย และวิเคราะห์เหตุผลที่ตัวเลือกอื่นผิด)
6. ${l?`
### รูปแบบส่วน Flashcards ท้ายเอกสาร (ต้องทำตามอย่างเคร่งครัด)
หลังจบบทความ Markdown แล้ว (อย่าเพิ่งปิดคำตอบ) ให้ต่อท้ายด้วยบล็อกข้อมูลแฟลชการ์ดเก็งข้อสอบจำนวน **${u} ข้อ** คั่นด้วย tag ด้านล่างนี้ตรงตัว:

<!-- FLASHCARDS_JSON_START -->
\`\`\`json
[
  {
    "id": "${i}-fc-1",
    "chapter": "${i}",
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
- \`choices\` ต้องมี 4 ข้อเสมอ และ \`correctIndex\` เป็นเลข 0, 1, 2 หรือ 3 ที่ตรงกับคำตอบที่ถูกจริง`:`- ไม่ต้องสร้างส่วน FLASHCARDS_JSON ท้ายเอกสาร`}`,h=[`รายวิชา: ${t} — ${n}`,`หัวข้อบทเรียน: ${r} (chapter id: ${i})`];return f.trim()&&h.push(`คำสั่งเพิ่มเติมจากผู้ใช้:\n${f.trim()}`),d.trim()?h.push(`เนื้อหา / โน้ต / สคริปต์จากผู้ใช้:\n---\n${d.trim()}\n---`):p&&h.push(`กรุณาวิเคราะห์และสรุปเนื้อหาจากไฟล์ PDF / รูปสไลด์ / เอกสารที่แนบมาทั้งหมดให้ครบทุกประเด็นสำคัญ`),h.push(`เริ่มสร้างเอกสารสรุป High-Yield ตามโครงสร้างที่กำหนดได้เลยครับ`),{systemPrompt:m,userPrompt:h.join(`

`)}}function D(e,t){return e===400?`คำขอไม่ถูกต้อง (HTTP 400): ${t.slice(0,220)}`:e===401||e===403?`Gemini API Key ไม่ถูกต้อง ถูกระงับ หรือยังไม่ได้เปิดสิทธิ์ Generative Language API (HTTP 401/403)`:e===404?`ไม่พบชื่อ Model ที่เลือกใน Gemini API กรุณาลองใช้ gemini-2.5-flash (HTTP 404)`:e===429?`เกินขีดจำกัดโควตาการเรียก Gemini API (HTTP 429 Rate Limit) กรุณารอสักครู่แล้วลองใหม่ หรือสลับเป็น gemini-2.5-flash-lite`:`Gemini API เกิดข้อผิดพลาด (HTTP ${e}): ${t.slice(0,240)}`}async function O(e,t=`gemini-2.5-flash`){let n=String(e||``).trim(),r=String(t||`gemini-2.5-flash`).trim()||`gemini-2.5-flash`;if(!n)return{ok:!1,error:`กรุณาใส่ Gemini API Key ก่อนทดสอบ`};let i=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(r)}`;try{let e=await fetch(i,{method:`GET`,headers:{"x-goog-api-key":n}});if(!e.ok){let t=await e.text();return{ok:!1,error:D(e.status,t)}}let t=await e.json();return{ok:!0,modelName:t.displayName||t.name||r,inputLimit:t.inputTokenLimit||null,outputLimit:t.outputTokenLimit||null}}catch(e){return{ok:!1,error:`เชื่อมต่อ Gemini API ไม่ได้: ${e.message}`}}}async function k({apiKey:e,model:t=`gemini-2.5-flash`,systemPrompt:n,userPrompt:r,attachments:i=[],signal:a,onChunk:o}){let s=String(e||``).trim();if(!s)throw Error(`ยังไม่ได้ตั้งค่า Gemini API Key (เปิดหน้าต่างตั้งค่า API & GitHub เพื่อกรอกคีย์)`);let c=[{text:r}],l=0;for(let e of i)if(e.kind===`text`&&e.text)c.push({text:`\n[ไฟล์แนบข้อความ: ${e.name}]\n${e.text}\n`});else if(e.kind===`binary`&&e.base64){if(l+=e.rawBytes||0,l>18874368)throw Error(`ขนาดไฟล์แนบรวมเกิน 18 MB กรุณาลดจำนวนไฟล์หรือแบ่งทำทีละบท`);c.push({inlineData:{mimeType:e.mimeType,data:e.base64}})}let u=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(t)}:streamGenerateContent?alt=sse`,d=await fetch(u,{method:`POST`,signal:a,headers:{"Content-Type":`application/json`,"x-goog-api-key":s},body:JSON.stringify({systemInstruction:{parts:[{text:n}]},contents:[{role:`user`,parts:c}],generationConfig:{temperature:.3,maxOutputTokens:16384}})});if(!d.ok){let e=await d.text();throw Error(D(d.status,e))}if(!d.body)throw Error(`เบราว์เซอร์ไม่รองรับ ReadableStream สำหรับรับผลลัพธ์แบบต่อเนื่อง`);let f=d.body.getReader(),p=new TextDecoder(`utf-8`),m=``,h=``,g=e=>{for(let t of e){let e=t.trim();if(!e.startsWith(`data:`))continue;let n=e.slice(5).trim();if(n&&n!==`[DONE]`)try{let e=JSON.parse(n)?.candidates?.[0]?.content?.parts||[],t=``;for(let n of e)n?.thought!==!0&&typeof n?.text==`string`&&(t+=n.text);t&&(h+=t,o?.(t,h))}catch{}}};for(;;){let{done:e,value:t}=await f.read();if(e)break;m+=p.decode(t,{stream:!0});let n=m.split(/\r?\n/);m=n.pop()||``,g(n)}if(m+=p.decode(),m.trim()&&g(m.split(/\r?\n/)),!h.trim())throw Error(`AI ไม่ได้ส่งข้อความกลับมา กรุณาลองตรวจสอบไฟล์แนบหรือเปลี่ยนโมเดล`);return h}function A(e,{chapterId:t=`ch01`,shortTitle:n=`Summary`}={}){let r=String(e||``).trim();return r?/```flashcards\b/i.test(r)?r:`${r}\n\n---\n\n## Interactive Flashcard & Exam Recall Quiz\n\n\`\`\`flashcards\nchapter: ${t}\ntitle: Flashcard เก็งข้อสอบ — ${n}\nsubtitle: แตะเพื่อพลิกดูเฉลยและจุดหลอก หรือสลับเป็นโหมดเลือกช้อยส์ 4 ตัวเลือก\n\`\`\``:``}function j(e){return e.replace(/,\s*([}\]])/g,`$1`).trim()}function M(e,t=`ch01`){if(!Array.isArray(e))return[];let n=[];for(let r=0;r<e.length;r+=1){let i=e[r];if(!i||typeof i!=`object`)continue;let a=String(i.question||``).trim();if(!a)continue;let o=String(i.category||`predicted`).trim(),s=_.has(o)?o:`predicted`,c=Array.isArray(i.choices)?i.choices.map(e=>String(e||``).trim()).filter(Boolean):[];for(;c.length<4;)c.push(`ตัวเลือก ${String.fromCharCode(65+c.length)}`);c=c.slice(0,4);let l=Number(i.correctIndex);(!Number.isInteger(l)||l<0||l>3)&&(l=0);let u=String(i.answer||c[l]||``).trim(),d=String(i.explanation||``).trim()||`คำตอบที่ถูกต้องคือ ${u}`;n.push({id:`${t}-fc-${r+1}`,chapter:t,category:s,priority:String(i.priority||`ออกซ้ำสูง`).trim(),source:String(i.source||`AI High-Yield Studio`).trim(),question:a,hint:String(i.hint||``).trim(),choices:c,correctIndex:l,answer:u,explanation:d,trap:String(i.trap||``).trim()})}return n}function N(e,t={}){let n=String(t.chapterId||`ch01`).trim()||`ch01`,r=String(t.shortTitle||t.chapterLabel||`Summary`).trim(),i=String(t.chapterLabel||r).trim(),a=String(e||``),o=a.indexOf(`<!-- FLASHCARDS_JSON_START -->`),s=a,c=[],l=``;if(o>=0){let e=o+30,t=a.indexOf(`<!-- FLASHCARDS_JSON_END -->`,e);s=a.slice(0,o).trim();let r=(t>=0?a.slice(e,t):a.slice(e)).replace(/^\s*```(?:json)?\s*/i,``).replace(/\s*```\s*$/i,``).trim(),i=r.indexOf(`[`),u=r.lastIndexOf(`]`);i>=0&&u>i&&(r=r.slice(i,u+1));try{c=M(JSON.parse(j(r)),n),c.length||(l=`AI สร้าง JSON แฟลชการ์ดกลับมาแต่ไม่มีข้อที่ใช้ได้ (ยังบันทึกบทสรุปได้ตามปกติ)`)}catch(e){l=`ไม่สามารถแปลง JSON แฟลชการ์ดอัตโนมัติได้ทั้งหมด (${e.message}) — คุณยังแก้ในแท็บแฟลชการ์ดหรือบันทึกสรุปได้`}}else s=a.trim();return c.length>0&&(s=A(s,{chapterId:n,shortTitle:r})),{markdown:s,flashcards:c,chapterMeta:{id:n,label:i},parseWarning:l}}var P=`highyield_studio_github_cfg_v1`,F={owner:`Focusultamo`,repo:`microanatomy-final-guide`,branch:`main`,token:``,publishMode:`direct`};function I(){if(typeof localStorage>`u`)return{...F};try{let e=localStorage.getItem(P);if(!e)return{...F};let t=JSON.parse(e);return{owner:String(t?.owner||F.owner).trim()||F.owner,repo:String(t?.repo||F.repo).trim()||F.repo,branch:String(t?.branch||F.branch).trim()||F.branch,token:String(t?.token||``).trim(),publishMode:t?.publishMode===`pr`?`pr`:`direct`}}catch{return{...F}}}function ee(e={}){if(typeof localStorage>`u`)return;let t=I(),n={owner:String(e.owner??t.owner).trim()||F.owner,repo:String(e.repo??t.repo).trim()||F.repo,branch:String(e.branch??t.branch).trim()||F.branch,token:typeof e.token==`string`?e.token.trim():t.token,publishMode:(e.publishMode??t.publishMode)===`pr`?`pr`:`direct`};localStorage.setItem(P,JSON.stringify(n))}function L(){typeof localStorage<`u`&&localStorage.removeItem(P)}function R(e){let t=String(e||``).replace(/\s+/g,``);if(!t)return``;let n=atob(t),r=Uint8Array.from(n,e=>e.charCodeAt(0));return new TextDecoder(`utf-8`).decode(r)}function z(e,{subject:t,doc:n,hasFlashcards:r=!1}){let i=e&&typeof e==`object`?{...e}:{},a=i.docOverrides&&typeof i.docOverrides==`object`?{...i.docOverrides}:{},o=i.folderGroups&&typeof i.folderGroups==`object`?{...i.folderGroups}:{},s=Array.isArray(i.groupOrder)?[...i.groupOrder]:[],c=Array.isArray(i.quickLinks)?[...i.quickLinks]:[],l=String(n.relPath||`chapters/${n.id}.md`).replace(/^\/+/,``),u=String(n.group||`AI High-Yield Summaries`).trim()||`AI High-Yield Summaries`,d=l.includes(`/`)?l.split(`/`)[0]:``;d&&!o[d]&&(o[d]=u),s.includes(u)||s.push(u),a[l]={id:n.id,shortTitle:n.shortTitle||n.title,group:u,badge:n.badge||`AI`,order:n.order??900},c.length<4&&!c.some(e=>e.docId===n.id)&&c.push({label:n.shortTitle||n.title,docId:n.id});let f=Array.isArray(i.tags)&&i.tags.length?i.tags:Array.isArray(t.tags)&&t.tags.length?t.tags:[t.code||t.slug];return{...i,slug:i.slug||t.slug,code:i.code||t.code||t.slug.toUpperCase(),monogram:i.monogram||t.monogram||`AI`,title:i.title||t.title,subtitle:i.subtitle||t.subtitle||`AI High-Yield Summary Deck`,description:i.description||t.description||`สรุปเตรียมสอบเชิงลึกสร้างผ่าน AI High-Yield Studio`,year:i.year||t.year||`Year 2`,term:i.term||t.term||`Final`,accentHue:Number.isFinite(i.accentHue)?i.accentHue:Number.isFinite(t.accentHue)?t.accentHue:192,defaultDoc:i.defaultDoc||n.id,flashcardDocId:i.flashcardDocId||(r?n.id:void 0),tags:f,groupOrder:s,folderGroups:o,docOverrides:a,quickLinks:c}}function B(e,{subject:t,chapterMeta:n,cards:r=[]}){let i=e&&typeof e==`object`?{...e}:{},a=Array.isArray(i.chapters)?[...i.chapters]:[],o=Array.isArray(i.cards)?[...i.cards]:[],s=new Map;for(let e of a)e&&e.id&&s.set(e.id,{id:e.id,label:e.label||e.id});n&&n.id&&s.set(n.id,{id:n.id,label:n.label||n.id});let c=new Map;for(let e of o)e&&e.id&&c.set(e.id,e);for(let e of r)e&&e.id&&c.set(e.id,e);return{subjectSlug:i.subjectSlug||t.slug,title:i.title||`${t.title} — Interactive Flashcard & Exam Recall Deck`,subtitle:i.subtitle||`แฟลชการ์ดเก็งข้อสอบจาก High-Yield Summary & AI Studio`,chapters:Array.from(s.values()),cards:Array.from(c.values())}}async function V(e,t,n={}){let r=String(e?.token||``).trim();if(!r)throw Error(`ยังไม่ได้ตั้งค่า GitHub Personal Access Token (เปิดตั้งค่าเพื่อใส่ Token)`);let i=`https://api.github.com${t}`,a=await fetch(i,{...n,headers:{Accept:`application/vnd.github+json`,Authorization:`Bearer ${r}`,"X-GitHub-Api-Version":`2022-11-28`,...n.body?{"Content-Type":`application/json`}:{},...n.headers||{}}});if(a.status===204)return null;let o=await a.text(),s=null;try{s=o?JSON.parse(o):null}catch{s={message:o}}if(!a.ok){let e=s?.message||`HTTP ${a.status}`;throw a.status===401?Error(`GitHub Token ไม่ถูกต้องหรือหมดอายุ (HTTP 401)`):a.status===403?Error(`GitHub Token ไม่มีสิทธิ์เพียงพอ (${e}) — ต้องมีสิทธิ์ Contents: Read and write`):a.status===404?Error(`ไม่พบ Repo/Branch หรือไฟล์ใน GitHub (${e})`):Error(`GitHub API Error (${a.status}): ${e}`)}return s}async function H(e,t){let{owner:n,repo:r,branch:i}=e,a=t.split(`/`).map(e=>encodeURIComponent(e)).join(`/`),o=String(e?.token||``).trim(),s=await fetch(`https://api.github.com/repos/${encodeURIComponent(n)}/${encodeURIComponent(r)}/contents/${a}?ref=${encodeURIComponent(i)}`,{headers:{Accept:`application/vnd.github+json`,Authorization:`Bearer ${o}`,"X-GitHub-Api-Version":`2022-11-28`}});if(s.status===404)return null;if(!s.ok){let e=await s.text();throw Error(`โหลดไฟล์ ${t} ไม่สำเร็จ (HTTP ${s.status}): ${e.slice(0,140)}`)}let c=await s.json(),l=``;c?.content?l=R(c.content):c?.sha&&(l=R((await V(e,`/repos/${encodeURIComponent(n)}/${encodeURIComponent(r)}/git/blobs/${encodeURIComponent(c.sha)}`))?.content||``));try{return l?JSON.parse(l):null}catch{return null}}async function U(e){let t=String(e?.owner||``).trim(),n=String(e?.repo||``).trim(),r=String(e?.token||``).trim();if(!t||!n||!r)return{ok:!1,error:`กรุณากรอก Owner, Repo และ GitHub Token ให้ครบ`};try{let i=await V({...e,owner:t,repo:n,token:r},`/repos/${encodeURIComponent(t)}/${encodeURIComponent(n)}`);return i?.permissions?.push||i?.permissions?.admin||i?.permissions?.maintain?{ok:!0,fullName:i.full_name,defaultBranch:i.default_branch}:{ok:!1,error:`เชื่อมต่อ ${i.full_name} สำเร็จ แต่ Token นี้ไม่มีสิทธิ์เขียน (Contents: Read and write)`}}catch(e){return{ok:!1,error:e.message}}}async function W(e,t){let{owner:n,repo:r}=e;return(await V(e,`/repos/${encodeURIComponent(n)}/${encodeURIComponent(r)}/git/blobs`,{method:`POST`,body:JSON.stringify({content:String(t),encoding:`utf-8`})})).sha}async function G(e,{subject:t,doc:n,flashcards:r=[],chapterMeta:i=null}){let a=String(e?.owner||F.owner).trim(),o=String(e?.repo||F.repo).trim(),s=String(e?.branch||F.branch).trim(),c=String(e?.token||``).trim(),l=e?.publishMode===`pr`?`pr`:`direct`,u={owner:a,repo:o,branch:s,token:c,publishMode:l};if(!c)throw Error(`กรุณาใส่ GitHub Fine-grained PAT ในหน้าตั้งค่าก่อน Publish`);let d=(await V(u,`/repos/${encodeURIComponent(a)}/${encodeURIComponent(o)}/git/ref/heads/${encodeURIComponent(s)}`))?.object?.sha;if(!d)throw Error(`ไม่พบ branch "${s}" ใน repository`);let f=(await V(u,`/repos/${encodeURIComponent(a)}/${encodeURIComponent(o)}/git/commits/${encodeURIComponent(d)}`))?.tree?.sha,p=`public/subjects/${t.slug}`,m=`${p}/subject.json`,h=String(n.relPath||`chapters/${n.id}.md`).replace(/^\/+/,``),g=`${p}/${h}`,_=`${p}/flashcards.json`,[v,y]=await Promise.all([H(u,m),r.length?H(u,_):Promise.resolve(null)]),b=z(v,{subject:t,doc:n,hasFlashcards:r.length>0||!!v?.flashcardDocId}),x=[],[S,C]=await Promise.all([W(u,`${JSON.stringify(b,null,2)}\n`),W(u,`${n.markdown.trimEnd()}\n`)]);if(x.push({path:m,mode:`100644`,type:`blob`,sha:S},{path:g,mode:`100644`,type:`blob`,sha:C}),r.length>0){let e=B(y,{subject:b,chapterMeta:i||n.chapterMeta||{id:n.id,label:n.shortTitle},cards:r}),t=await W(u,`${JSON.stringify(e,null,2)}\n`);x.push({path:_,mode:`100644`,type:`blob`,sha:t})}let w=await V(u,`/repos/${encodeURIComponent(a)}/${encodeURIComponent(o)}/git/trees`,{method:`POST`,body:JSON.stringify({base_tree:f,tree:x})}),T=`Add AI summary: ${b.code} — ${n.shortTitle||n.title}`,E=await V(u,`/repos/${encodeURIComponent(a)}/${encodeURIComponent(o)}/git/commits`,{method:`POST`,body:JSON.stringify({message:T,tree:w.sha,parents:[d]})}),D=`https://github.com/${a}/${o}/actions`;if(l===`pr`){let e=`ai-studio/${t.slug}-${Date.now().toString(36)}`;await V(u,`/repos/${encodeURIComponent(a)}/${encodeURIComponent(o)}/git/refs`,{method:`POST`,body:JSON.stringify({ref:`refs/heads/${e}`,sha:E.sha})});let i=await V(u,`/repos/${encodeURIComponent(a)}/${encodeURIComponent(o)}/pulls`,{method:`POST`,body:JSON.stringify({title:T,head:e,base:s,body:[`สรุป High-Yield ที่สร้างจาก **AI Summary Studio**:`,`- วิชา: \`${b.code}\` — ${b.title} (\`${t.slug}\`)`,`- บทเรียน: \`${h}\` (${n.words??0} words)`,`- Flashcards: ${r.length} ข้อ`].join(`
`)})});return{mode:`pr`,prUrl:i.html_url,prNumber:i.number,commitSha:E.sha,branchName:e,actionsUrl:D}}return await V(u,`/repos/${encodeURIComponent(a)}/${encodeURIComponent(o)}/git/refs/heads/${encodeURIComponent(s)}`,{method:`PATCH`,body:JSON.stringify({sha:E.sha,force:!1})}),{mode:`direct`,commitSha:E.sha,commitUrl:`https://github.com/${a}/${o}/commit/${E.sha}`,actionsUrl:D}}async function K(e,t){let n=String(e?.owner||F.owner).trim(),r=String(e?.repo||F.repo).trim(),i=String(e?.token||``).trim();if(!i)return{unavailable:!0};try{let e=await fetch(`https://api.github.com/repos/${encodeURIComponent(n)}/${encodeURIComponent(r)}/actions/workflows/deploy-pages.yml/runs?per_page=5`,{headers:{Accept:`application/vnd.github+json`,Authorization:`Bearer ${i}`,"X-GitHub-Api-Version":`2022-11-28`}});if(e.status===403||e.status===404||!e.ok)return{unavailable:!0};let a=await e.json(),o=Array.isArray(a?.workflow_runs)?a.workflow_runs:[],s=o.find(e=>e.head_sha===t)||o[0];return s?{unavailable:!1,id:s.id,status:s.status,conclusion:s.conclusion,htmlUrl:s.html_url}:{status:`pending`,conclusion:null,htmlUrl:`https://github.com/${n}/${r}/actions`}}catch{return{unavailable:!0}}}async function q(e,t={}){let n=String(e?.owner||F.owner).trim(),r=String(e?.repo||F.repo).trim(),i=String(e?.branch||F.branch).trim(),a=String(e?.token||``).trim();if(!a)throw Error(`ต้องใส่ GitHub Token (ที่มีสิทธิ์ Actions: Read and write) เพื่อสั่งรัน GitHub Actions Workflow`);return await V({owner:n,repo:r,branch:i,token:a},`/repos/${encodeURIComponent(n)}/${encodeURIComponent(r)}/actions/workflows/ai-summarize-cloud.yml/dispatches`,{method:`POST`,body:JSON.stringify({ref:i,inputs:{subject_slug:String(t.subject_slug||``),subject_code:String(t.subject_code||``),subject_title:String(t.subject_title||``),chapter_title:String(t.chapter_title||``),chapter_group:String(t.chapter_group||`AI High-Yield Summaries`),depth:String(t.depth||`standard`),flashcard_count:String(t.flashcard_count||`12`),model:String(t.model||`gemini-2.5-flash`),source_text:String(t.source_text||``).slice(0,6e4),extra_instructions:String(t.extra_instructions||``).slice(0,2e3)}})}),{ok:!0,actionsUrl:`https://github.com/${n}/${r}/actions/workflows/ai-summarize-cloud.yml`}}var J=null;function Y(){return J??=d(()=>import(`./markdownRenderer-CYNfmWxz.js`),__vite__mapDeps([0,1,2]),import.meta.url),J}var X=[{hue:192,label:`Deep Teal`},{hue:28,label:`Anatomy Amber`},{hue:156,label:`Emerald`},{hue:268,label:`Violet`},{hue:352,label:`Rose`}];function Z(){return{editingDocId:``,markdown:``,flashcards:[],chapterMeta:null,parseWarning:``,modelUsed:``,lastSavedKey:``,savedSubjectSlug:``,savedDocId:``}}function te({subjectCode:e,subjectTitle:t,chapterTitle:n,chapterId:r,includeFlashcards:i}){let a=e||`COURSE`,o=n||`หัวข้อสรุป High-Yield`,s=`# ${o}

> **รายวิชา:** ${a} — ${t||`High-Yield Study Atlas`}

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
   - **ทำไมข้ออื่นผิด:** วิเคราะห์จุดตัดตัวเลือกหลอก`;return i?A(s,{chapterId:r,shortTitle:o}):s}async function Q(d,p={}){if(!d)return;typeof d._studioCleanup==`function`&&d._studioCleanup();let m=Array.isArray(p.subjects)?p.subjects:[],_=await t();v(),I();let S=m.some(e=>e.slug===p.initialSubjectSlug)?m.find(e=>e.slug===p.initialSubjectSlug):m[0]||null,C={subjects:m,localData:_,settingsOpen:!1,showGeminiKey:!1,showGithubToken:!1,geminiStatusMsg:null,githubStatusMsg:null,confirmClearKeys:!1,confirmDeleteKey:``,targetMode:S?`existing`:`new`,existingSlug:S?.slug||``,newSubject:{code:``,title:``,subtitle:``,year:`Year 2`,term:`Final`,accentHue:192},chapterShortTitle:``,chapterGroup:`AI High-Yield Summaries`,chapterBadge:`AI`,sourceText:``,extraInstructions:``,attachments:[],depth:`standard`,includeTables:!0,includeMermaid:!0,includeTraps:!0,includeFlashcards:!0,flashcardCount:12,activeEditorTab:`preview`,draft:Z(),flashcardJsonOpen:!1,isGenerating:!1,streamingText:``,streamError:``,isPublishing:!1,publishResult:null,deployPollState:null,isCloudTriggering:!1,cloudTriggerResult:null},w=null,D=null,j=!1;d._studioCleanup=()=>{j=!0,w&&=(w.abort(),null),D&&=(clearInterval(D),null)};function P(){if(C.targetMode===`existing`){let e=C.subjects.find(e=>e.slug===C.existingSlug);if(e)return{slug:e.slug,code:e.code||e.slug.toUpperCase(),title:e.title,subtitle:e.subtitle||``,year:e.year||`Year 2`,term:e.term||`Final`,accentHue:e.accentHue??192,isNew:!1,staticExists:!e.isLocalSubject}}let e=C.newSubject.code.trim().toUpperCase()||`NEW`,t=C.newSubject.title.trim()||`Untitled Subject`;return{slug:o(`${e} ${t}`,`subject`),code:e,title:t,subtitle:C.newSubject.subtitle.trim(),year:C.newSubject.year.trim()||`Year 2`,term:C.newSubject.term.trim()||`Final`,accentHue:Number(C.newSubject.accentHue)||192,isNew:!0,staticExists:!1}}function F(){let e=C.chapterShortTitle.trim()||(C.draft.markdown.match(/^#\s+(.+)$/m)?.[1]||``).trim()||`High-Yield Summary`,t=C.draft.editingDocId||o(e,`doc`);return{shortTitle:e,docId:t,chapterId:C.draft.chapterMeta?.id||o(t,`ch`),chapterLabel:e,group:C.chapterGroup.trim()||`AI High-Yield Summaries`,badge:C.chapterBadge.trim()||`AI`}}function R(e){if(!e)return;let t=C.subjects.find(t=>t.slug===e.subjectSlug),n=C.localData.subjects.find(t=>t.slug===e.subjectSlug);t?(C.targetMode=`existing`,C.existingSlug=t.slug):n&&(C.targetMode=`new`,C.newSubject={code:n.code||``,title:n.title||``,subtitle:n.subtitle||``,year:n.year||`Year 2`,term:n.term||`Final`,accentHue:n.accentHue??192}),C.chapterShortTitle=e.shortTitle||e.title||``,C.chapterGroup=e.group||`AI High-Yield Summaries`,C.chapterBadge=e.badge||`AI`,C.draft={editingDocId:e.id,markdown:e.markdown||``,flashcards:Array.isArray(e.flashcards)?[...e.flashcards]:[],chapterMeta:e.chapterMeta||{id:o(e.id,`ch`),label:e.shortTitle},parseWarning:``,modelUsed:e.modelUsed||``,lastSavedKey:e.key||``,savedSubjectSlug:e.subjectSlug||``,savedDocId:e.id||``},C.publishResult=e.publishedUrl?{mode:e.publishedMode||`direct`,commitUrl:e.publishedMode===`pr`?``:e.publishedUrl,prUrl:e.publishedMode===`pr`?e.publishedUrl:``,actionsUrl:``}:null,C.activeEditorTab=`preview`}if(p.initialSubjectSlug&&p.initialDocId){let e=_.docs.find(e=>e.subjectSlug===p.initialSubjectSlug&&e.id===p.initialDocId);e&&R(e)}async function z(){if(_=await t(),C.localData=_,typeof p.onLibraryChanged==`function`){let e=await p.onLibraryChanged();Array.isArray(e)&&(C.subjects=e)}}async function B({silent:e=!1}={}){let t=C.draft.markdown.trim();if(!t)return p.onNotify?.(`ยังไม่มีเนื้อหา Markdown สำหรับบันทึก — กรุณาสร้างด้วย AI หรือสร้างร่างก่อน`),null;let r=P();if(C.targetMode===`new`&&!C.newSubject.title.trim())return p.onNotify?.(`กรุณากรอกชื่อวิชาใหม่ก่อนบันทึก`),null;let i=F(),a=t,o=Array.isArray(C.draft.flashcards)?C.draft.flashcards:[];o.length>0&&(a=A(a,{chapterId:i.chapterId,shortTitle:i.shortTitle}),C.draft.markdown=a),r.isNew&&await n({slug:r.slug,code:r.code,title:r.title,subtitle:r.subtitle,year:r.year,term:r.term,accentHue:r.accentHue});let s=await f({subjectSlug:r.slug,id:i.docId,title:(a.match(/^#\s+(.+)$/m)?.[1]||i.shortTitle).trim(),shortTitle:i.shortTitle,group:i.group,badge:i.badge,relPath:`chapters/${i.docId}.md`,markdown:a,chapterMeta:{id:i.chapterId,label:i.chapterLabel},flashcards:o,modelUsed:C.draft.modelUsed,sourceSummary:C.attachments.map(e=>e.name).join(`, `)});return C.draft.editingDocId=s.id,C.draft.lastSavedKey=s.key,C.draft.savedSubjectSlug=s.subjectSlug,C.draft.savedDocId=s.id,await z(),C.targetMode=`existing`,C.existingSlug=s.subjectSlug,e||p.onNotify?.(`บันทึก "${s.shortTitle}" ลงเครื่องเรียบร้อยแล้ว — เปิดอ่านได้ทันที!`),$(),{savedDoc:s,subjInfo:r}}function V(e,t){D&&clearInterval(D);let n=0;C.deployPollState={status:`queued`,conclusion:null,htmlUrl:`https://github.com/${e.owner}/${e.repo}/actions`},H();let r=async()=>{if(j){clearInterval(D),D=null;return}n+=1;let r=await K(e,t);j||(r.unavailable?(C.deployPollState={unavailable:!0,htmlUrl:`https://github.com/${e.owner}/${e.repo}/actions`},clearInterval(D),D=null,H()):(C.deployPollState=r,H(),(r.status===`completed`||n>=24)&&(clearInterval(D),D=null)))};r(),D=setInterval(r,5e3)}function H(){let e=d.querySelector(`#studio-publish-status`);e&&(e.innerHTML=W())}function W(){if(!C.publishResult)return``;let e=C.publishResult;if(e.mode===`pr`&&e.prUrl)return`
        <div class="studio-alert studio-alert-ok">
          <strong>สร้าง Pull Request สำเร็จ!</strong>
          <span>รอ Merge PR เพื่อ Auto-Deploy ขึ้น GitHub Pages:</span>
          <a href="${c(e.prUrl)}" target="_blank" rel="noopener">เปิดดู PR #${c(String(e.prNumber||``))} ↗</a>
        </div>
      `;let t=`กำลังส่งงานเข้าคิว GitHub Actions...`,n=`is-pending`,r=C.deployPollState;r?.unavailable?(t=`Publish ขึ้น main สำเร็จ (เช็กคิว Auto-Deploy ได้ในแท็บ Actions)`,n=`is-ok`):r?.status===`completed`&&r?.conclusion===`success`?(t=`Deploy ขึ้นเว็บจริง (GitHub Pages) เสร็จสมบูรณ์แล้ว! รีเฟรชหน้าเว็บเพื่อโหลดอัปเดตทุกเครื่อง`,n=`is-ok`):r?.status===`completed`?(t=`GitHub Actions จบด้วยสถานะ: ${r.conclusion||`unknown`}`,n=`is-warn`):r?.status===`in_progress`&&(t=`GitHub Actions กำลัง Build & Deploy ขึ้น GitHub Pages...`);let i=r?.htmlUrl||e.actionsUrl||e.commitUrl||`#`;return`
      <div class="studio-alert studio-alert-ok">
        <div>
          <strong>Publish ขึ้น GitHub สำเร็จ!</strong>
          <div class="studio-deploy-line ${n}">${c(t)}</div>
        </div>
        <div class="studio-alert-links">
          ${e.commitUrl?`<a href="${c(e.commitUrl)}" target="_blank" rel="noopener">ดู Commit ↗</a>`:``}
          ${i&&i!==`#`?`<a href="${c(i)}" target="_blank" rel="noopener">ดู Deploy Actions ↗</a>`:``}
        </div>
      </div>
    `}async function J(){let e=I();if(!e.token){C.settingsOpen=!0,p.onNotify?.(`กรุณาใส่ GitHub Token ในหน้าตั้งค่าก่อน Publish`),$();return}let t=await B({silent:!0});if(!t)return;let{savedDoc:n,subjInfo:r}=t;C.isPublishing=!0,C.deployPollState=null,$();try{let t=await G(e,{subject:{slug:r.slug,code:r.code,title:r.title,subtitle:r.subtitle,year:r.year,term:r.term,accentHue:r.accentHue},doc:n,flashcards:n.flashcards||[],chapterMeta:n.chapterMeta});await i(n.subjectSlug,n.id,{mode:t.mode,url:t.prUrl||t.commitUrl||``}),await z(),C.publishResult=t,p.onNotify?.(t.mode===`pr`?`สร้าง Pull Request ขึ้น GitHub เรียบร้อยแล้ว!`:`Publish ขึ้น GitHub main สำเร็จ! กำลัง Auto-Deploy ขึ้นเว็บ`),t.mode===`direct`&&t.commitSha&&V(e,t.commitSha)}catch(e){C.publishResult=null,p.onNotify?.(`Publish ไม่สำเร็จ: ${e.message}`),C.streamError=`Publish ไม่สำเร็จ: ${e.message}`}finally{C.isPublishing=!1,$()}}async function Q(){if(C.isGenerating){w?.abort(),w=null,C.isGenerating=!1,$();return}let e=v();if(!e.apiKey){C.settingsOpen=!0,p.onNotify?.(`กรุณาใส่ Gemini API Key ในส่วนตั้งค่าด้านบนก่อนสั่งสรุปครับ`),$();return}if(!C.sourceText.trim()&&!C.attachments.length){p.onNotify?.(`กรุณาแนบไฟล์ PDF / รูปสไลด์ หรือวางข้อความโน้ตก่อนสั่งสรุปครับ`);return}if(C.targetMode===`new`&&!C.newSubject.title.trim()){p.onNotify?.(`กรุณากรอกชื่อวิชาใหม่ก่อนสั่งสรุปครับ`);return}let t=P(),n=F(),r=x(e),{systemPrompt:i,userPrompt:o}=E({subjectCode:t.code,subjectTitle:t.title,chapterTitle:n.shortTitle,chapterId:n.chapterId,depth:C.depth,includeTables:C.includeTables,includeMermaid:C.includeMermaid,includeTraps:C.includeTraps,includeFlashcards:C.includeFlashcards,flashcardCount:C.flashcardCount,sourceText:C.sourceText,extraInstructions:C.extraInstructions,hasAttachments:C.attachments.length>0});C.isGenerating=!0,C.streamingText=``,C.streamError=``,C.publishResult=null,C.deployPollState=null,C.activeEditorTab=`preview`;let s=new AbortController;w=s,$();let c=Date.now();try{let t=N(await k({apiKey:e.apiKey,model:r,systemPrompt:i,userPrompt:o,attachments:C.attachments,signal:s.signal,onChunk:(e,t)=>{C.streamingText=t;let n=d.querySelector(`#studio-stream-live`),i=d.querySelector(`#studio-stream-counter`);if(n&&(n.textContent=t,n.scrollTop=n.scrollHeight),i){let e=Math.max(1,Math.floor((Date.now()-c)/1e3));i.textContent=`กำลังสร้างสรุปด้วย ${r} · ${t.length.toLocaleString()} ตัวอักษร (${a(e)})`}}}),{chapterId:n.chapterId,chapterLabel:n.chapterLabel,shortTitle:n.shortTitle});if(C.draft.markdown=t.markdown,C.draft.flashcards=t.flashcards,C.draft.chapterMeta=t.chapterMeta,C.draft.parseWarning=t.parseWarning,C.draft.modelUsed=r,!C.chapterShortTitle.trim()){let e=t.markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();e&&(C.chapterShortTitle=e)}p.onNotify?.(`สร้างสรุปเสร็จสิ้น! (${l(t.markdown).toLocaleString()} คำ, ${t.flashcards.length} แฟลชการ์ด)`)}catch(e){if(e?.name===`AbortError`){if(C.streamingText.trim()){let e=N(C.streamingText,{chapterId:n.chapterId,chapterLabel:n.chapterLabel,shortTitle:n.shortTitle});C.draft.markdown=e.markdown,C.draft.flashcards=e.flashcards,C.draft.chapterMeta=e.chapterMeta}p.onNotify?.(`หยุดการสร้างสรุปชั่วคราวแล้ว`)}else C.streamError=e.message,p.onNotify?.(`สร้างสรุปไม่สำเร็จ: ${e.message}`)}finally{w=null,C.isGenerating=!1,$()}}async function ne(){let e=d.querySelector(`#studio-preview-prose`);if(!e||C.isGenerating)return;let t=C.draft.markdown.trim();if(!t){e.innerHTML=`
        <div class="studio-preview-empty">
          <h3>ยังไม่มีพรีวิวบทสรุป</h3>
          <p>แนบไฟล์ PDF / รูปสไลด์ หรือวางโน้ตทางฝั่งซ้าย แล้วกด <strong>"✨ สร้างสรุป High-Yield ด้วย AI"</strong> หรือกด <strong>"📝 สร้างร่างเปล่า"</strong> เพื่อเริ่มเขียนเองได้ทันทีครับ</p>
        </div>
      `;return}let n=P(),r=F(),i=document.documentElement.getAttribute(`data-theme`)||p.theme||`light`;try{let a=await Y(),o=await a.renderMarkdownDocument(t,{subjectSlug:n.slug,subjectDocs:[],youtubeTitles:{}});if(j)return;e.innerHTML=o.html;let s=C.draft.flashcards||[],c=s.length?{subjectSlug:n.slug,title:`${n.code} — Preview Flashcard Deck`,subtitle:`ทดสอบพลิกการ์ดและทำช้อยส์ได้ทันทีจากหน้าพรีวิว`,chapters:[{id:r.chapterId,label:r.chapterLabel}],cards:s}:null;await a.hydrateRenderedArticle(e,i,{subjectSlug:n.slug,flashcardsPath:``,localFlashcardsData:c,youtubeTitles:{},subjectTitle:n.title,onNotify:p.onNotify,onZoomImage:p.onZoomImage,onZoomSvg:p.onZoomSvg})}catch(t){e.innerHTML=`<div class="doc-error-box"><p>พรีวิวเกิดข้อผิดพลาด: ${c(t.message)}</p></div>`}}function $(){let e=v(),t=I(),n=x(e),r=P(),i=C.attachments.reduce((e,t)=>e+(t.rawBytes||0),0),a=l(C.draft.markdown),o=C.draft.flashcards.length,s=C.localData.docs.length,u=g.some(t=>t.id===e.model),f=C.subjects.map(e=>`<option value="${c(e.slug)}" ${e.slug===C.existingSlug?`selected`:``}>[${c(e.code||e.slug)}] ${c(e.title)} (${c(e.slug)})</option>`).join(``),p=g.map(t=>`<option value="${c(t.id)}" ${e.model===t.id?`selected`:``}>${c(t.label)}</option>`).join(``),m=X.map(e=>`
      <button
        type="button"
        class="cal-hue-swatch ${Number(C.newSubject.accentHue)===e.hue?`is-active`:``}"
        style="--swatch-hue:${e.hue}"
        data-hue="${e.hue}"
        title="${c(e.label)}"
        aria-label="${c(e.label)}"
      ></button>`).join(``),_=C.attachments.length?`<div class="studio-att-list">
          ${C.attachments.map(e=>`
              <span class="studio-att-chip">
                <span>${e.mimeType===`application/pdf`?`📄`:e.kind===`binary`?`🖼️`:`📝`}</span>
                <span class="studio-att-name">${c(e.name)}</span>
                <span class="studio-att-size">${e.rawBytes/1024/1024>=.1?`${(e.rawBytes/1048576).toFixed(2)} MB`:`${Math.max(1,Math.round(e.rawBytes/1024))} KB`}</span>
                <button type="button" class="studio-att-remove" data-remove-att="${c(e.id)}" aria-label="Remove ${c(e.name)}">✕</button>
              </span>`).join(``)}
        </div>`:``,y=C.settingsOpen?`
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
                  type="${C.showGeminiKey?`text`:`password`}"
                  value="${c(e.apiKey)}"
                  placeholder="AIzaSy..."
                  autocomplete="off"
                />
                <button type="button" id="studio-toggle-gemini-vis" class="btn-secondary">${C.showGeminiKey?`ซ่อน`:`แสดง`}</button>
              </div>
            </label>
            <div class="studio-form-row-2">
              <label class="studio-field">
                <span>Gemini Model</span>
                <select id="studio-model-select">
                  ${p}
                  ${u?``:`<option value="${c(e.model)}" selected>${c(e.model)}</option>`}
                </select>
              </label>
              <label class="studio-field">
                <span>Custom Model ID (ถ้าต้องการระบุเอง)</span>
                <input id="studio-custom-model" type="text" value="${c(e.customModel)}" placeholder="เช่น gemini-2.5-flash" />
              </label>
            </div>
            <div class="studio-cfg-actions">
              <button type="button" id="studio-btn-save-gemini" class="btn-primary">บันทึก Gemini Key</button>
              <button type="button" id="studio-btn-test-gemini" class="btn-secondary">ทดสอบการเชื่อมต่อ</button>
            </div>
            ${C.geminiStatusMsg?`<div class="studio-inline-status ${C.geminiStatusMsg.ok?`is-ok`:`is-err`}">${c(C.geminiStatusMsg.text)}</div>`:``}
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
                <input id="studio-gh-owner" type="text" value="${c(t.owner)}" />
              </label>
              <label class="studio-field">
                <span>Repository</span>
                <input id="studio-gh-repo" type="text" value="${c(t.repo)}" />
              </label>
              <label class="studio-field">
                <span>Branch</span>
                <input id="studio-gh-branch" type="text" value="${c(t.branch)}" />
              </label>
            </div>
            <div class="studio-form-row-2">
              <label class="studio-field">
                <span>GitHub Token (Fine-grained PAT)</span>
                <div class="studio-secret-row">
                  <input
                    id="studio-github-token"
                    type="${C.showGithubToken?`text`:`password`}"
                    value="${c(t.token)}"
                    placeholder="github_pat_..."
                    autocomplete="off"
                  />
                  <button type="button" id="studio-toggle-gh-vis" class="btn-secondary">${C.showGithubToken?`ซ่อน`:`แสดง`}</button>
                </div>
              </label>
              <label class="studio-field">
                <span>โหมด Publish</span>
                <select id="studio-gh-mode">
                  <option value="direct" ${t.publishMode===`direct`?`selected`:``}>Direct Commit → main (Auto-deploy ทันที)</option>
                  <option value="pr" ${t.publishMode===`pr`?`selected`:``}>เปิด Pull Request ให้ตรวจก่อน Merge</option>
                </select>
              </label>
            </div>
            <div class="studio-cfg-actions">
              <button type="button" id="studio-btn-save-gh" class="btn-primary">บันทึก GitHub Config</button>
              <button type="button" id="studio-btn-test-gh" class="btn-secondary">ทดสอบสิทธิ์ Repo</button>
            </div>
            ${C.githubStatusMsg?`<div class="studio-inline-status ${C.githubStatusMsg.ok?`is-ok`:`is-err`}">${c(C.githubStatusMsg.text)}</div>`:``}
          </div>
        </div>

        <div class="studio-settings-foot">
          <span class="studio-foot-note">Storage keys: <code>highyield_studio_gemini_key_v1</code>, <code>highyield_studio_github_cfg_v1</code></span>
          <button type="button" id="studio-btn-clear-keys" class="btn-secondary studio-btn-danger">
            ${C.confirmClearKeys?`ยืนยัน: กดอีกครั้งเพื่อล้างคีย์ทั้งหมด`:`ล้างคีย์ทั้งหมดออกจากเครื่อง`}
          </button>
        </div>
      </section>`:``,b=C.targetMode===`existing`?`
        <label class="studio-field">
          <span>เลือกรายวิชาปลายทาง (${C.subjects.length} วิชา)</span>
          <select id="studio-existing-subject">
            ${f||`<option value="">ยังไม่มีรายวิชา — กรุณาสร้างวิชาใหม่</option>`}
          </select>
        </label>`:`
        <div class="studio-new-subj-box">
          <div class="studio-form-row-2">
            <label class="studio-field">
              <span>รหัสวิชา (Course Code)</span>
              <input id="studio-new-code" type="text" value="${c(C.newSubject.code)}" placeholder="เช่น DTPH201" />
            </label>
            <label class="studio-field">
              <span>ชื่อวิชา (Subject Title)</span>
              <input id="studio-new-title" type="text" value="${c(C.newSubject.title)}" placeholder="เช่น Dental Pharmacology" />
            </label>
          </div>
          <label class="studio-field">
            <span>คำอธิบายสั้น (Subtitle)</span>
            <input id="studio-new-subtitle" type="text" value="${c(C.newSubject.subtitle)}" placeholder="เช่น Local Anesthetics, Analgesics & Antibiotics" />
          </label>
          <div class="studio-form-row-3">
            <label class="studio-field">
              <span>ชั้นปี</span>
              <input id="studio-new-year" type="text" value="${c(C.newSubject.year)}" placeholder="Year 2" />
            </label>
            <label class="studio-field">
              <span>เทอม / สอบ</span>
              <input id="studio-new-term" type="text" value="${c(C.newSubject.term)}" placeholder="Midterm / Final" />
            </label>
            <div class="studio-field">
              <span>สีประจำวิชา</span>
              <div class="cal-hue-row">${m}</div>
            </div>
          </div>
        </div>`,S=C.localData.docs.length?C.localData.docs.slice().sort((e,t)=>String(t.updatedAt||``).localeCompare(String(e.updatedAt||``))).map(e=>{let t=C.subjects.find(t=>t.slug===e.subjectSlug)?.code||e.subjectSlug.toUpperCase(),n=C.confirmDeleteKey===e.key;return`
            <article class="studio-draft-item">
              <div class="studio-draft-main">
                <div class="studio-draft-badges">
                  <span class="studio-badge-code">${c(t)}</span>
                  <span class="studio-badge-doc">${c(e.badge||`AI`)}</span>
                  <span class="studio-badge-state ${e.publishedAt?`is-published`:`is-local`}">
                    ${e.publishedAt?`Published ขึ้น GitHub แล้ว`:`บันทึกในเครื่อง (Local Draft)`}
                  </span>
                </div>
                <h3>${c(e.shortTitle||e.title)}</h3>
                <p>
                  ${(e.words||l(e.markdown)).toLocaleString()} คำ ·
                  ${(e.flashcards||[]).length} แฟลชการ์ด ·
                  <code>${c(e.relPath)}</code>
                </p>
              </div>
              <div class="studio-draft-actions">
                <button type="button" class="btn-secondary" data-draft-open="${c(e.key)}">เปิดอ่าน</button>
                <button type="button" class="btn-secondary" data-draft-edit="${c(e.key)}">แก้ไข</button>
                <button type="button" class="btn-secondary studio-btn-danger" data-draft-delete="${c(e.key)}">
                  ${n?`ยืนยันลบ?`:`ลบ`}
                </button>
              </div>
            </article>`}).join(``):`<div class="empty-hint">ยังไม่มีบทสรุปที่สร้างจาก Studio บนอุปกรณ์นี้</div>`,w=``;if(C.isGenerating)w=`
        <div class="studio-streaming-box">
          <div class="studio-stream-bar">
            <span class="studio-pulse-dot"></span>
            <span id="studio-stream-counter">กำลังเชื่อมต่อ ${c(n)}...</span>
          </div>
          <pre id="studio-stream-live" class="studio-stream-live">${c(C.streamingText||`กำลังส่งไฟล์และวิเคราะห์เนื้อหา...`)}</pre>
        </div>`;else if(C.activeEditorTab===`preview`)w=`<div id="studio-preview-prose" class="prose studio-preview-prose"></div>`;else if(C.activeEditorTab===`markdown`)w=`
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
          >${c(C.draft.markdown)}</textarea>
        </div>`;else{let e=C.draft.flashcards||[];w=`
        <div class="studio-fc-inspector">
          <div class="studio-fc-inspector-head">
            <div>
              <strong>ชุดแฟลชการ์ดเก็งข้อสอบ (${e.length} ใบ)</strong>
              <span>จะถูกฝังท้ายบทเรียนและรวมเข้าวิชา ${c(r.code)} อัตโนมัติเมื่อบันทึก/Publish</span>
            </div>
            <div class="studio-fc-head-btns">
              <button type="button" id="studio-btn-add-card" class="btn-secondary">+ เพิ่มการ์ด 1 ข้อ</button>
              <button type="button" id="studio-btn-toggle-fc-json" class="btn-secondary">
                ${C.flashcardJsonOpen?`ซ่อน JSON ดิบ`:`แก้ JSON ดิบ`}
              </button>
            </div>
          </div>

          ${C.flashcardJsonOpen?`
              <div class="studio-fc-json-box">
                <textarea id="studio-fc-json-input" class="studio-fc-json-input">${c(JSON.stringify(e,null,2))}</textarea>
                <button type="button" id="studio-btn-apply-fc-json" class="btn-primary">นำ JSON นี้มาใช้งาน</button>
              </div>`:``}

          <div class="studio-fc-list">
            ${e.length?e.map((e,t)=>`
                  <div class="studio-fc-item">
                    <div class="studio-fc-item-top">
                      <span class="fc-priority-badge">#${t+1} · ${c(e.category||`predicted`)}</span>
                      <button type="button" class="studio-mini-btn studio-btn-danger" data-del-card="${t}">ลบข้อนี้</button>
                    </div>
                    <div class="studio-fc-q">${c(e.question)}</div>
                    <div class="studio-fc-a"><strong>เฉลย:</strong> ${c(e.answer)}</div>
                    ${e.trap?`<div class="studio-fc-trap"><strong>จุดหลอก:</strong> ${c(e.trap)}</div>`:``}
                  </div>`).join(``):`<div class="empty-hint">ยังไม่มีแฟลชการ์ดในร่างนี้ (เลือกเปิด "Interactive Flashcards" แล้วสั่ง AI สร้าง หรือกด "+ เพิ่มการ์ด 1 ข้อ")</div>`}
          </div>
        </div>`}d.innerHTML=`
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
            <span class="studio-status-pill ${e.apiKey?`is-ready`:`is-warn`}">
              ${e.apiKey?`Gemini Key: พร้อมใช้ (${c(n)})`:`Gemini Key: ยังไม่ตั้งค่า (กด ⚙ เพื่อกรอก)`}
            </span>
            <span class="studio-status-pill ${t.token?`is-ready`:`is-muted`}">
              ${t.token?`GitHub Publish: ${c(t.owner)}/${c(t.repo)}`:`GitHub Token: โหมดบันทึกเฉพาะเครื่อง`}
            </span>
            <span class="studio-status-pill is-muted">
              บทสรุปในเครื่อง: ${s} บท
            </span>
          </div>
        </header>

        ${y}

        <div class="studio-workspace">
          <!-- Left Column: Generator Form -->
          <section class="studio-panel studio-form-card" aria-label="Source Input and AI Generator">
            <div class="studio-panel-head">
              <h2>1. เลือกวิชา &amp; ป้อนข้อมูลต้นฉบับ</h2>
              <span class="studio-target-preview">ปลายทาง: <code>${c(r.slug)}</code></span>
            </div>

            <div class="studio-segmented" role="group" aria-label="Subject target mode">
              <button type="button" class="studio-seg-btn ${C.targetMode===`existing`?`is-active`:``}" data-target-mode="existing">
                เพิ่มบทเข้าวิชาที่มีอยู่
              </button>
              <button type="button" class="studio-seg-btn ${C.targetMode===`new`?`is-active`:``}" data-target-mode="new">
                + สร้างวิชาใหม่
              </button>
            </div>

            ${b}

            <div class="studio-form-row-3">
              <label class="studio-field studio-field-wide">
                <span>ชื่อบทเรียน (Chapter Title)</span>
                <input
                  id="studio-chapter-title"
                  type="text"
                  value="${c(C.chapterShortTitle)}"
                  placeholder="เช่น Local Anesthetics & Vasoconstrictors"
                />
              </label>
              <label class="studio-field">
                <span>ป้ายบท (Badge)</span>
                <input
                  id="studio-chapter-badge"
                  type="text"
                  value="${c(C.chapterBadge)}"
                  placeholder="AI / 01"
                />
              </label>
            </div>

            <label class="studio-field">
              <span>หมวดหมู่ใน Sidebar (Group)</span>
              <input
                id="studio-chapter-group"
                type="text"
                value="${c(C.chapterGroup)}"
                placeholder="AI High-Yield Summaries"
              />
            </label>

            <div class="studio-field">
              <div class="studio-label-row">
                <span>แนบไฟล์สไลด์ PDF / รูปภาพ / โน้ต</span>
                <span class="studio-size-meter">${(i/1048576).toFixed(2)} / ${(h/1048576).toFixed(0)} MB</span>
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
              ${_}
            </div>

            <label class="studio-field">
              <span>วางข้อความโน้ต / Transcript / แนวข้อสอบรุ่นพี่</span>
              <textarea
                id="studio-source-text"
                class="studio-source-text"
                placeholder="วางข้อความจากสไลด์ เลคเชอร์ หรือจุดที่อาจารย์เน้น (ใช้คู่กับไฟล์ PDF หรือใช้เดี่ยวๆ ได้)..."
              >${c(C.sourceText)}</textarea>
            </label>

            <label class="studio-field">
              <span>คำสั่งพิเศษเพิ่มเติม (ไม่บังคับ)</span>
              <input
                id="studio-extra-instructions"
                type="text"
                value="${c(C.extraInstructions)}"
                placeholder="เช่น เน้นจุดตัดช้อยส์ข้อสอบปี 57, เทียบโครงสร้าง 4 คอลัมน์"
              />
            </label>

            <div class="studio-options-box">
              <div class="studio-option-row">
                <span class="studio-opt-label">ความลึกการสรุป:</span>
                <div class="studio-chip-group">
                  <button type="button" class="fc-chip ${C.depth===`standard`?`is-active`:``}" data-depth="standard">Standard (พร้อมสอบ)</button>
                  <button type="button" class="fc-chip ${C.depth===`deep`?`is-active`:``}" data-depth="deep">Deep (ครบทุกจุด)</button>
                  <button type="button" class="fc-chip ${C.depth===`quick`?`is-active`:``}" data-depth="quick">Quick (1 หน้า)</button>
                </div>
              </div>

              <div class="studio-option-row">
                <span class="studio-opt-label">องค์ประกอบ High-Yield:</span>
                <div class="studio-chip-group">
                  <button type="button" class="fc-chip ${C.includeTables?`is-active`:``}" data-toggle-opt="includeTables">ตารางเปรียบเทียบ</button>
                  <button type="button" class="fc-chip ${C.includeMermaid?`is-active`:``}" data-toggle-opt="includeMermaid">แผนภาพ Mermaid</button>
                  <button type="button" class="fc-chip ${C.includeTraps?`is-active`:``}" data-toggle-opt="includeTraps">จุดหลอกข้อสอบ</button>
                  <button type="button" class="fc-chip ${C.includeFlashcards?`is-active`:``}" data-toggle-opt="includeFlashcards">Interactive Flashcards</button>
                </div>
              </div>

              ${C.includeFlashcards?`
                  <div class="studio-option-row">
                    <span class="studio-opt-label">จำนวนแฟลชการ์ด:</span>
                    <div class="studio-chip-group">
                      ${[8,12,16,20].map(e=>`<button type="button" class="fc-chip ${C.flashcardCount===e?`is-active`:``}" data-fc-count="${e}">${e} ใบ</button>`).join(``)}
                    </div>
                  </div>`:``}
            </div>

            <div class="studio-gen-ctas">
              <button
                type="button"
                id="studio-btn-generate"
                class="btn-primary studio-generate-btn ${C.isGenerating?`is-stop`:``}"
              >
                ${C.isGenerating?`⏹ หยุดสร้างสรุป`:`✨ สร้างสรุป High-Yield ด้วย AI`}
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
                  ${C.isCloudTriggering?`disabled`:``}
                >
                  ${C.isCloudTriggering?`กำลังสั่งรัน Workflow...`:`☁ สั่งรัน AI Cloud Workflow บน GitHub`}
                </button>
                ${C.cloudTriggerResult?`<div class="studio-inline-status is-ok">
                        ส่งคำสั่ง Cloud Summarize แล้ว — <a href="${c(C.cloudTriggerResult.actionsUrl)}" target="_blank" rel="noopener">ดูความคืบหน้าใน GitHub Actions ↗</a>
                      </div>`:``}
              </div>
            </details>
          </section>

          <!-- Right Column: Live Preview & Publish -->
          <section class="studio-panel studio-editor-card" aria-label="Preview, Edit, and Publish">
            <div class="studio-editor-topbar">
              <div class="studio-editor-tabs" role="tablist">
                <button type="button" class="studio-tab-btn ${C.activeEditorTab===`preview`?`is-active`:``}" data-ed-tab="preview">
                  พรีวิวหน้าอ่านจริง
                </button>
                <button type="button" class="studio-tab-btn ${C.activeEditorTab===`markdown`?`is-active`:``}" data-ed-tab="markdown">
                  แก้ไข Markdown
                </button>
                <button type="button" class="studio-tab-btn ${C.activeEditorTab===`flashcards`?`is-active`:``}" data-ed-tab="flashcards">
                  แฟลชการ์ด (${o} ใบ)
                </button>
              </div>
              <div class="studio-editor-meta">
                <span>${a.toLocaleString()} คำ</span>
                <span>·</span>
                <span>${o} การ์ด</span>
              </div>
            </div>

            ${C.streamError?`<div class="studio-alert studio-alert-err">${c(C.streamError)}</div>`:``}
            ${C.draft.parseWarning?`<div class="studio-alert studio-alert-warn">${c(C.draft.parseWarning)}</div>`:``}

            <div class="studio-editor-body">
              ${w}
            </div>

            <div id="studio-publish-status" class="studio-publish-status">
              ${W()}
            </div>

            <div class="studio-publish-bar">
              <button type="button" id="studio-btn-save-local" class="btn-primary">
                💾 บันทึกลงเว็บเครื่องนี้ (อ่านทันที)
              </button>
              <button
                type="button"
                id="studio-btn-publish-github"
                class="btn-secondary studio-btn-publish"
                ${C.isPublishing?`disabled`:``}
              >
                ${C.isPublishing?`กำลัง Publish...`:`🚀 Publish ขึ้น GitHub (ซิงก์ทุกเครื่อง)`}
              </button>
              <button type="button" id="studio-btn-download-md" class="btn-secondary">
                ⬇ ดาวน์โหลด .md
              </button>
              ${C.draft.savedDocId?`<button type="button" id="studio-btn-open-saved-reader" class="btn-secondary">เปิดอ่านบทนี้ →</button>`:``}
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
            ${S}
          </div>
        </section>
      </div>
    `,re(),!C.isGenerating&&C.activeEditorTab===`preview`&&ne()}function re(){d.querySelector(`#studio-btn-back-home`)?.addEventListener(`click`,()=>{p.onBackHome?.()}),d.querySelector(`#studio-btn-open-settings`)?.addEventListener(`click`,()=>{C.settingsOpen=!C.settingsOpen,$()}),d.querySelector(`#studio-btn-close-settings`)?.addEventListener(`click`,()=>{C.settingsOpen=!1,$()}),d.querySelector(`#studio-btn-scroll-backup`)?.addEventListener(`click`,()=>{d.querySelector(`#studio-drafts-panel`)?.scrollIntoView({behavior:`smooth`,block:`start`})}),d.querySelector(`#studio-toggle-gemini-vis`)?.addEventListener(`click`,()=>{C.showGeminiKey=!C.showGeminiKey,$()}),d.querySelector(`#studio-toggle-gh-vis`)?.addEventListener(`click`,()=>{C.showGithubToken=!C.showGithubToken,$()});let n=()=>{let e=d.querySelector(`#studio-gemini-key`)?.value||``,t=d.querySelector(`#studio-model-select`)?.value||`gemini-2.5-flash`,n=d.querySelector(`#studio-custom-model`)?.value||``;return y({apiKey:e,model:t,customModel:n}),{apiKey:e.trim(),model:n.trim()||t}},i=()=>(ee({owner:d.querySelector(`#studio-gh-owner`)?.value||``,repo:d.querySelector(`#studio-gh-repo`)?.value||``,branch:d.querySelector(`#studio-gh-branch`)?.value||`main`,token:d.querySelector(`#studio-github-token`)?.value||``,publishMode:d.querySelector(`#studio-gh-mode`)?.value||`direct`}),I());d.querySelector(`#studio-btn-save-gemini`)?.addEventListener(`click`,()=>{let e=n();C.geminiStatusMsg=e.apiKey?{ok:!0,text:`บันทึก Gemini API Key และโมเดล ${e.model} ลงเครื่องเรียบร้อยแล้ว`}:{ok:!1,text:`ล้าง Gemini API Key แล้ว`},p.onNotify?.(`บันทึกการตั้งค่า Gemini เรียบร้อยแล้ว`),$()}),d.querySelector(`#studio-btn-test-gemini`)?.addEventListener(`click`,async()=>{let e=n();C.geminiStatusMsg={ok:!0,text:`กำลังทดสอบ Gemini API Key...`},$();let t=await O(e.apiKey,e.model);C.geminiStatusMsg=t.ok?{ok:!0,text:`เชื่อมต่อสำเร็จ! พร้อมใช้งานโมเดล: ${t.modelName}`}:{ok:!1,text:t.error},$()}),d.querySelector(`#studio-btn-save-gh`)?.addEventListener(`click`,()=>{let e=i();C.githubStatusMsg={ok:!0,text:`บันทึกค่า GitHub (${e.owner}/${e.repo} @ ${e.branch}) เรียบร้อยแล้ว`},p.onNotify?.(`บันทึกการตั้งค่า GitHub เรียบร้อยแล้ว`),$()}),d.querySelector(`#studio-btn-test-gh`)?.addEventListener(`click`,async()=>{let e=i();C.githubStatusMsg={ok:!0,text:`กำลังตรวจสอบสิทธิ์ Repository...`},$();let t=await U(e);C.githubStatusMsg=t.ok?{ok:!0,text:`เชื่อมต่อ ${t.fullName} สำเร็จและมีสิทธิ์เขียนไฟล์!`}:{ok:!1,text:t.error},$()}),d.querySelector(`#studio-btn-clear-keys`)?.addEventListener(`click`,()=>{C.confirmClearKeys?(b(),L(),C.confirmClearKeys=!1,C.geminiStatusMsg=null,C.githubStatusMsg=null,p.onNotify?.(`ล้าง Gemini API Key และ GitHub Token ออกจากเครื่องแล้ว`),$()):(C.confirmClearKeys=!0,$())}),d.querySelectorAll(`[data-target-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{C.targetMode=e.dataset.targetMode,$()})});let a=()=>{let e=d.querySelector(`.studio-target-preview code`);e&&(e.textContent=P().slug)};d.querySelector(`#studio-existing-subject`)?.addEventListener(`change`,e=>{C.existingSlug=e.target.value,a()}),d.querySelector(`#studio-new-code`)?.addEventListener(`input`,e=>{C.newSubject.code=e.target.value,a()}),d.querySelector(`#studio-new-title`)?.addEventListener(`input`,e=>{C.newSubject.title=e.target.value,a()}),d.querySelector(`#studio-new-subtitle`)?.addEventListener(`input`,e=>{C.newSubject.subtitle=e.target.value}),d.querySelector(`#studio-new-year`)?.addEventListener(`input`,e=>{C.newSubject.year=e.target.value}),d.querySelector(`#studio-new-term`)?.addEventListener(`input`,e=>{C.newSubject.term=e.target.value}),d.querySelectorAll(`.cal-hue-swatch[data-hue]`).forEach(e=>{e.addEventListener(`click`,()=>{C.newSubject.accentHue=Number(e.dataset.hue)||192,$()})}),d.querySelector(`#studio-chapter-title`)?.addEventListener(`input`,e=>{C.chapterShortTitle=e.target.value}),d.querySelector(`#studio-chapter-badge`)?.addEventListener(`input`,e=>{C.chapterBadge=e.target.value}),d.querySelector(`#studio-chapter-group`)?.addEventListener(`input`,e=>{C.chapterGroup=e.target.value}),d.querySelector(`#studio-source-text`)?.addEventListener(`input`,e=>{C.sourceText=e.target.value}),d.querySelector(`#studio-extra-instructions`)?.addEventListener(`input`,e=>{C.extraInstructions=e.target.value});let o=d.querySelector(`#studio-file-input`),c=d.querySelector(`#studio-dropzone`),f=async e=>{let t=Array.from(e||[]);if(t.length){for(let e of t)try{let t=await T(e),n=C.attachments.reduce((e,t)=>e+(t.rawBytes||0),0)+(t.kind===`binary`?t.rawBytes:0);if(t.kind===`binary`&&n>18874368)throw Error(`ขนาดไฟล์แนบรวมเกิน 18 MB`);C.attachments.push(t)}catch(e){p.onNotify?.(e.message)}$()}};d.querySelector(`#studio-btn-pick-files`)?.addEventListener(`click`,()=>{o?.click()}),o?.addEventListener(`change`,e=>{f(e.target.files)}),c?.addEventListener(`dragover`,e=>{e.preventDefault(),c.classList.add(`is-dragover`)}),c?.addEventListener(`dragleave`,()=>{c.classList.remove(`is-dragover`)}),c?.addEventListener(`drop`,e=>{e.preventDefault(),c.classList.remove(`is-dragover`),f(e.dataTransfer?.files)}),d.querySelectorAll(`[data-remove-att]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.removeAtt;C.attachments=C.attachments.filter(e=>e.id!==t),$()})}),d.querySelectorAll(`[data-depth]`).forEach(e=>{e.addEventListener(`click`,()=>{C.depth=e.dataset.depth,$()})}),d.querySelectorAll(`[data-toggle-opt]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.toggleOpt;C[t]=!C[t],$()})}),d.querySelectorAll(`[data-fc-count]`).forEach(e=>{e.addEventListener(`click`,()=>{C.flashcardCount=Number(e.dataset.fcCount)||12,$()})}),d.querySelector(`#studio-btn-generate`)?.addEventListener(`click`,Q),d.querySelector(`#studio-btn-manual-draft`)?.addEventListener(`click`,()=>{let e=P(),t=F();C.draft.markdown=te({subjectCode:e.code,subjectTitle:e.title,chapterTitle:C.chapterShortTitle.trim()||t.shortTitle,chapterId:t.chapterId,includeFlashcards:C.includeFlashcards}),C.includeFlashcards&&!C.draft.flashcards.length&&(C.draft.chapterMeta={id:t.chapterId,label:t.chapterLabel},C.draft.flashcards=[{id:`${t.chapterId}-fc-1`,chapter:t.chapterId,category:`prof-focus`,priority:`ออกซ้ำสูง`,source:`Manual Studio Draft`,question:`ประเด็นสำคัญที่สุดของ ${t.shortTitle} คืออะไร?`,hint:`ทบทวนจาก Executive Takeaways ด้านบน`,choices:[`ตัวเลือก A (คำตอบที่ถูกต้อง)`,`ตัวเลือก B (จุดหลอกที่ 1)`,`ตัวเลือก C (จุดหลอกที่ 2)`,`ตัวเลือก D (จุดหลอกที่ 3)`],correctIndex:0,answer:`ตัวเลือก A (คำตอบที่ถูกต้อง)`,explanation:`แก้คำอธิบายเฉลยในแท็บแฟลชการ์ดได้ตามต้องการ`,trap:`ตัวเลือกอื่นเป็นข้อมูลที่สลับตำแหน่ง/กลไก`}]),C.streamError=``,C.draft.parseWarning=``,C.activeEditorTab=`markdown`,$()}),d.querySelector(`#studio-btn-cloud-trigger`)?.addEventListener(`click`,async()=>{let e=I(),t=v(),n=P(),r=F();if(!C.sourceText.trim())p.onNotify?.(`กรุณาวางข้อความโน้ตในช่องข้อความก่อนสั่ง Cloud Workflow`);else{C.isCloudTriggering=!0,C.cloudTriggerResult=null,$();try{let i=await q(e,{subject_slug:n.slug,subject_code:n.code,subject_title:n.title,chapter_title:r.shortTitle,chapter_group:r.group,depth:C.depth,flashcard_count:String(C.includeFlashcards?C.flashcardCount:0),model:x(t),source_text:C.sourceText,extra_instructions:C.extraInstructions});C.cloudTriggerResult=i,p.onNotify?.(`ส่งคำสั่ง Cloud Summarize ขึ้น GitHub Actions เรียบร้อยแล้ว!`)}catch(e){p.onNotify?.(e.message)}finally{C.isCloudTriggering=!1,$()}}}),d.querySelectorAll(`[data-ed-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{C.activeEditorTab=e.dataset.edTab,$()})}),d.querySelector(`#studio-md-editor`)?.addEventListener(`input`,e=>{C.draft.markdown=e.target.value;let t=d.querySelector(`.studio-editor-meta`);t&&(t.innerHTML=`<span>${l(C.draft.markdown).toLocaleString()} คำ</span><span>·</span><span>${C.draft.flashcards.length} การ์ด</span>`)}),d.querySelectorAll(`[data-snippet]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.snippet,n=F(),r={warning:`

> [!WARNING]
> **จุดหลอกข้อสอบ:** ระบุข้อควรระวังและจุดที่สลับกันบ่อย
`,table:`

| โครงสร้าง / ยา | กลไกหลัก | จุดเด่นทางคลินิก |
| :--- | :--- | :--- |
| รายการที่ 1 | กลไก 1 | จุดเด่น 1 |
`,mermaid:`

\`\`\`mermaid
flowchart TD
  A["Step 1 (Input)"] --> B["Step 2 (Process)"]
  B --> C["Step 3 (Result)"]
\`\`\`
`,flashcards:`\n\n\`\`\`flashcards\nchapter: ${n.chapterId}\ntitle: Flashcard เก็งข้อสอบ — ${n.shortTitle}\nsubtitle: แตะเพื่อพลิกดูเฉลย & จุดหลอก หรือสลับโหมดเลือกช้อยส์\n\`\`\`\n`}[t]||``;C.draft.markdown=`${C.draft.markdown.trimEnd()}${r}`,$()})}),d.querySelector(`#studio-btn-toggle-fc-json`)?.addEventListener(`click`,()=>{C.flashcardJsonOpen=!C.flashcardJsonOpen,$()}),d.querySelector(`#studio-btn-apply-fc-json`)?.addEventListener(`click`,()=>{let e=d.querySelector(`#studio-fc-json-input`)?.value||`[]`,t=F();try{let n=JSON.parse(e);C.draft.flashcards=M(n,t.chapterId),C.draft.chapterMeta={id:t.chapterId,label:t.chapterLabel},C.draft.parseWarning=``,C.draft.flashcards.length&&C.draft.markdown.trim()&&(C.draft.markdown=A(C.draft.markdown,{chapterId:t.chapterId,shortTitle:t.shortTitle})),p.onNotify?.(`อัปเดตแฟลชการ์ด ${C.draft.flashcards.length} ข้อเรียบร้อยแล้ว`),$()}catch(e){p.onNotify?.(`JSON ไม่ถูกต้อง: ${e.message}`)}}),d.querySelector(`#studio-btn-add-card`)?.addEventListener(`click`,()=>{let e=F(),t=C.draft.flashcards.length+1;C.draft.chapterMeta={id:e.chapterId,label:e.chapterLabel},C.draft.flashcards.push({id:`${e.chapterId}-fc-${t}`,chapter:e.chapterId,category:`predicted`,priority:`ออกซ้ำสูง`,source:`AI Studio Custom`,question:`คำถามข้อที่ ${t} (${e.shortTitle})`,hint:`คำใบ้สั้นๆ`,choices:[`คำตอบ A (ถูก)`,`ตัวเลือก B`,`ตัวเลือก C`,`ตัวเลือก D`],correctIndex:0,answer:`คำตอบ A (ถูก)`,explanation:`คำอธิบายเฉลย`,trap:`จุดหลอกของตัวเลือกอื่น`}),C.draft.markdown.trim()&&(C.draft.markdown=A(C.draft.markdown,{chapterId:e.chapterId,shortTitle:e.shortTitle})),$()}),d.querySelectorAll(`[data-del-card]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.delCard);C.draft.flashcards.splice(t,1),$()})}),d.querySelector(`#studio-btn-save-local`)?.addEventListener(`click`,()=>{B()}),d.querySelector(`#studio-btn-publish-github`)?.addEventListener(`click`,()=>{J()}),d.querySelector(`#studio-btn-download-md`)?.addEventListener(`click`,()=>{let e=C.draft.markdown.trim();if(!e){p.onNotify?.(`ยังไม่มีเนื้อหา Markdown ให้ดาวน์โหลด`);return}let t=F(),n=new Blob([`${e}\n`],{type:`text/markdown;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${t.docId}.md`,i.click(),URL.revokeObjectURL(r)}),d.querySelector(`#studio-btn-open-saved-reader`)?.addEventListener(`click`,()=>{C.draft.savedSubjectSlug&&C.draft.savedDocId&&p.onOpenDocument?.(C.draft.savedSubjectSlug,C.draft.savedDocId)}),d.querySelector(`#studio-btn-export-backup`)?.addEventListener(`click`,async()=>{let e=await s(),t=new Blob([`${JSON.stringify(e,null,2)}\n`],{type:`application/json;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`highyield-studio-backup-${new Date().toISOString().slice(0,10)}.json`,r.click(),URL.revokeObjectURL(n),p.onNotify?.(`ส่งออกไฟล์สำรอง (${e.docs.length} บทเรียน) เรียบร้อยแล้ว`)});let m=d.querySelector(`#studio-backup-file-input`);d.querySelector(`#studio-btn-import-backup`)?.addEventListener(`click`,()=>{m?.click()}),m?.addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(t)try{let e=await t.text(),n=JSON.parse(e),r=await u(n);await z(),p.onNotify?.(`กู้คืน ${r.savedSubjects} วิชา และ ${r.savedDocs} บทเรียน เรียบร้อยแล้ว`),$()}catch(e){p.onNotify?.(`กู้คืนข้อมูลไม่สำเร็จ: ${e.message}`)}finally{e.target.value=``}}),d.querySelectorAll(`[data-draft-open]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.draftOpen,n=C.localData.docs.find(e=>e.key===t);n&&p.onOpenDocument?.(n.subjectSlug,n.id)})}),d.querySelectorAll(`[data-draft-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.draftEdit,n=C.localData.docs.find(e=>e.key===t);n&&(R(n),$(),d.scrollIntoView({behavior:`smooth`,block:`start`}))})}),d.querySelectorAll(`[data-draft-delete]`).forEach(n=>{n.addEventListener(`click`,async()=>{let i=n.dataset.draftDelete;if(C.confirmDeleteKey!==i){C.confirmDeleteKey=i,$();return}let a=C.localData.docs.find(e=>e.key===i);if(a){await r(a.subjectSlug,a.id);let n=await t(),o=n.docs.filter(e=>e.subjectSlug===a.subjectSlug);n.subjects.some(e=>e.slug===a.subjectSlug)&&o.length===0&&await e(a.subjectSlug),C.draft.lastSavedKey===i&&(C.draft.lastSavedKey=``,C.draft.savedDocId=``,C.draft.savedSubjectSlug=``,C.draft.editingDocId=``),C.confirmDeleteKey=``,await z(),C.targetMode===`existing`&&!C.subjects.some(e=>e.slug===C.existingSlug)&&(C.existingSlug=C.subjects[0]?.slug||``),p.onNotify?.(`ลบ "${a.shortTitle}" ออกจากเครื่องแล้ว`),$()}})})}$()}export{Q as mountAiStudio};