import{p as e}from"./index-DZk3n5K0.js";var t=`highyield_flashcards_v1::`,n=new Map,r={"past-exam":`ขสก. รุ่นพี่`,"prof-focus":`อาจารย์เน้น`,"lab-spotter":`Lab Spotter`,predicted:`เก็งออกใหม่`},i=[`A`,`B`,`C`,`D`];async function a(e){if(n.has(e))return n.get(e);let t=fetch(e).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()});return n.set(e,t),t}async function o(e,t){let n=null;if(e)try{n=await a(e)}catch(e){if(!t)throw e}if(!t)return n;if(!n)return t;let r=new Map;for(let e of n.chapters||[])e?.id&&r.set(e.id,e);for(let e of t.chapters||[])e?.id&&r.set(e.id,e);let i=new Map;for(let e of n.cards||[])e?.id&&i.set(e.id,e);for(let e of t.cards||[])e?.id&&i.set(e.id,e);return{subjectSlug:n.subjectSlug||t.subjectSlug,title:n.title||t.title,subtitle:n.subtitle||t.subtitle,chapters:Array.from(r.values()),cards:Array.from(i.values())}}function s(e){try{let n=localStorage.getItem(`${t}${e}`);if(!n)return{ratings:{},stars:{}};let r=JSON.parse(n);return{ratings:r?.ratings&&typeof r.ratings==`object`?r.ratings:{},stars:r?.stars&&typeof r.stars==`object`?r.stars:{}}}catch{return{ratings:{},stars:{}}}}function c(e,n){try{localStorage.setItem(`${t}${e}`,JSON.stringify(n))}catch{}}function l(e,t){let n=String(t||``).replace(/^\.?\//,``);return n?n.startsWith(`./`)||n.startsWith(`http`)||n.startsWith(`subjects/`)?n:`./subjects/${e}/${n}`:``}function u(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function d(t,n,a,o){let{subjectSlug:d,onZoomImage:f,onNotify:p}=o,m=Array.isArray(n?.cards)?n.cards:[],h=Array.isArray(n?.chapters)?n.chapters:[],g=new Map(h.map(e=>[e.id,e.label])),_=a.chapter&&a.chapter!==`all`?a.chapter:`all`,v=a.category&&r[a.category]?a.category:`all`,y=a.title||n?.title||`Interactive Flashcard Quiz`,b=a.subtitle||n?.subtitle||`แตะเพื่อพลิกดูเฉลย & จุดหลอก หรือสลับเป็นโหมดเลือกช้อยส์ (กด Space เพื่อพลิก, ลูกศรซ้าย-ขวาเปลี่ยนข้อ)`,x=s(d),S=new Map,C={mode:`flashcard`,scope:_===`all`?`all`:`chapter`,chapterFilter:_,categoryFilter:v,shuffledOrder:null,cursor:0,flipped:!1,hintOpen:!1,roundComplete:!1};function w(){let e=m;return _!==`all`&&C.scope===`chapter`?e=e.filter(e=>e.chapter===_):C.chapterFilter!==`all`&&(e=e.filter(e=>e.chapter===C.chapterFilter)),e}function T(){let e=w();if(C.categoryFilter===`unmastered`?e=e.filter(e=>x.ratings[e.id]!==`mastered`):C.categoryFilter===`starred`?e=e.filter(e=>!!x.stars[e.id]):C.categoryFilter!==`all`&&(e=e.filter(e=>e.category===C.categoryFilter)),C.shuffledOrder){let t=new Map(C.shuffledOrder.map((e,t)=>[e,t]));e=[...e].sort((e,n)=>(t.get(e.id)??9999)-(t.get(n.id)??9999))}return e}let E=document.createElement(`div`);E.className=`fc-widget`,E.tabIndex=0,t.innerHTML=``,t.appendChild(E);let D=0,O=0;function k(e){C.flipped=e;let t=E.querySelector(`.fc-card`);t&&t.classList.toggle(`is-flipped`,e);let n=E.querySelector(`.fc-btn-flip`);n&&(n.textContent=e?`พลิกกลับหน้าโจทย์`:`พลิกดูเฉลย`)}function A(e){let t=T();t.length&&(C.cursor=(e+t.length)%t.length,C.flipped=!1,C.hintOpen=!1,C.roundComplete=!1,M())}function j(e,t,{autoAdvance:n=!0}={}){x.ratings[e]=t,c(d,x);let r=T();n&&r.length>0&&(C.cursor<r.length-1?(C.cursor+=1,C.flipped=!1,C.hintOpen=!1,C.roundComplete=!1):(C.roundComplete=!0,C.flipped=!1)),M()}function M(){let t=w(),n=T();C.cursor>=n.length&&(C.cursor=Math.max(0,n.length-1));let a=t.length,o=t.filter(e=>x.ratings[e.id]===`mastered`).length,s=t.filter(e=>x.ratings[e.id]===`again`||x.ratings[e.id]===`hard`).length,c=t.filter(e=>!!x.stars[e.id]).length,u=a>0?Math.round(o/a*100):0,f=_===`all`?m.length:m.filter(e=>e.chapter===_).length,p=n[C.cursor]||null,v=p&&x.ratings[p.id]||``,D=p?!!x.stars[p.id]:!1,O=p?S.get(p.id):void 0,k=p?.image?l(d,p.image):``,A=_===`all`?``:`
          <div class="fc-scope-group" role="group" aria-label="Scope selection">
            <button type="button" class="fc-chip ${C.scope===`chapter`?`is-active`:``}" data-scope="chapter">
              เฉพาะบทนี้ (${f} ใบ)
            </button>
            <button type="button" class="fc-chip ${C.scope===`all`?`is-active`:``}" data-scope="all">
              รวมทุกบท (${m.length} ใบ)
            </button>
          </div>`,j=_===`all`||C.scope===`all`?`
          <div class="fc-chip-row fc-chapter-chips" role="group" aria-label="Filter by chapter">
            <button type="button" class="fc-chip ${C.chapterFilter===`all`?`is-active`:``}" data-ch="all">
              ทุกบท (${m.length})
            </button>
            ${h.map(t=>`
              <button type="button" class="fc-chip ${C.chapterFilter===t.id?`is-active`:``}" data-ch="${e(t.id)}">
                ${e(t.label)}
              </button>`).join(``)}
          </div>`:``,M=[[`all`,`ทั้งหมด (${t.length})`],[`past-exam`,`ขสก. รุ่นพี่`],[`prof-focus`,`อาจารย์เน้น`],[`lab-spotter`,`Lab Spotter`],[`predicted`,`เก็งออกใหม่`],[`unmastered`,`ยังไม่แม่น`],[`starred`,`★ ติดดาว (${c})`]],P=``;if(!p)P=`
        <div class="fc-empty-state">
          <p>ไม่พบการ์ดคำถามในตัวกรองที่เลือก</p>
          <button type="button" class="btn-secondary fc-reset-filters-btn">แสดงการ์ดทั้งหมด</button>
        </div>`;else{let t=r[p.category]||`เก็งข้อสอบ`,a=g.get(p.chapter)||p.chapter,o=`${C.cursor+1} / ${n.length}`,s=Array.isArray(p.choices)?p.choices:[],c=O!==void 0,l=c&&O===p.correctIndex,u=C.mode===`flashcard`?`
            <div class="fc-hint-wrap">
              <button type="button" class="fc-hint-toggle" aria-expanded="${C.hintOpen}">
                ${C.hintOpen?`ซ่อนคำใบ้`:`💡 ดูคำใบ้`}
              </button>
              ${C.hintOpen?`<div class="fc-hint-box">${e(p.hint)}</div>`:``}
            </div>
            <div class="fc-tap-cue">แตะพื้นที่ว่างบนการ์ด หรือกด "พลิกดูเฉลย" เพื่อตรวจคำตอบ</div>`:`
            <div class="fc-choices-list" role="radiogroup" aria-label="Quiz choices">
              ${s.map((t,n)=>{let r=`fc-choice-btn`;return c&&(n===p.correctIndex?r+=` is-correct`:r+=n===O?` is-wrong`:` is-dimmed`),`
                    <button type="button" class="${r}" data-choice-idx="${n}">
                      <span class="fc-choice-letter">${i[n]||n+1}</span>
                      <span class="fc-choice-text">${e(t)}</span>
                    </button>`}).join(``)}
            </div>
            ${c?`
              <div class="fc-quiz-feedback ${l?`is-right`:`is-wrong`}">
                <span>${l?`✓ ถูกต้อง! แม่นจุดเน้นข้อสอบนี้แล้ว`:`✕ ยังไม่ตรง — ข้อที่ถูกคือ ${i[p.correctIndex]}`}</span>
                <button type="button" class="fc-flip-explain-btn">ดูเฉลยละเอียด & จุดหลอก →</button>
              </div>`:``}`;P=`
        <div class="fc-scene">
          <div class="fc-card ${C.flipped?`is-flipped`:``}">
            <div class="fc-face fc-face-front">
              <div class="fc-card-topbar">
                <div class="fc-badges">
                  <span class="fc-cat-badge fc-cat-${e(p.category)}">${e(t)}</span>
                  <span class="fc-ch-badge">${e(a)}</span>
                  <span class="fc-priority-badge">${e(p.priority)}</span>
                </div>
                <div class="fc-top-actions">
                  <span class="fc-counter">${e(o)}</span>
                  <button type="button" class="fc-star-btn ${D?`is-starred`:``}" aria-label="${D?`Unstar card`:`Star card`}" title="ติดดาวทวนซ้ำ (ปุ่ม S)">
                    ${D?`★`:`☆`}
                  </button>
                </div>
              </div>

              <p class="fc-question-text">${e(p.question)}</p>

              ${k?`
                <div class="fc-diagram-row">
                  <button type="button" class="fc-img-preview-btn" data-zoom-src="${e(k)}" data-zoom-cap="${e(p.question)}">
                    <img src="${e(k)}" alt="${e(a)} anatomical diagram" loading="lazy" decoding="async" />
                    <span>ดูภาพประกอบแล็บ / ไดอะแกรม (ขยายเต็มจอ)</span>
                  </button>
                </div>`:``}

              ${u}
            </div>

            <div class="fc-face fc-face-back">
              <div class="fc-card-topbar">
                <div class="fc-badges">
                  <span class="fc-cat-badge fc-cat-${e(p.category)}">${e(t)}</span>
                  <span class="fc-ch-badge">${e(a)}</span>
                </div>
                <div class="fc-top-actions">
                  <span class="fc-counter">${e(o)}</span>
                  <button type="button" class="fc-star-btn ${D?`is-starred`:``}" aria-label="${D?`Unstar card`:`Star card`}" title="ติดดาวทวนซ้ำ">
                    ${D?`★`:`☆`}
                  </button>
                  <button type="button" class="fc-flip-back-btn">พลิกกลับ</button>
                </div>
              </div>

              <div class="fc-answer-box">
                <div class="fc-section-label">เฉลยคำตอบ (Answer)</div>
                <div class="fc-answer-text">${e(p.answer)}</div>
              </div>

              <div class="fc-explain-box">
                <div class="fc-section-label">กลไก & จุดเน้นอาจารย์ (Explanation)</div>
                <p>${e(p.explanation)}</p>
              </div>

              <div class="fc-trap-box">
                <div class="fc-section-label">⚠ ระวังตัวหลอกข้อสอบ (Exam Trap)</div>
                <p>${e(p.trap)}</p>
              </div>

              ${k?`
                <div class="fc-diagram-row">
                  <button type="button" class="fc-img-preview-btn" data-zoom-src="${e(k)}" data-zoom-cap="${e(p.answer)}">
                    <img src="${e(k)}" alt="${e(a)} diagram" loading="lazy" decoding="async" />
                    <span>เปิดดูภาพประกอบเพื่อทวนจุดปัก</span>
                  </button>
                </div>`:``}

              <div class="fc-source-line">อ้างอิง: ${e(p.source)}</div>

              <div class="fc-confidence-row" role="group" aria-label="Rate confidence">
                <button type="button" class="fc-rate-btn fc-rate-again ${v===`again`?`is-selected`:``}" data-rate="again">
                  ยังไม่แม่น (ทวนซ้ำ)
                </button>
                <button type="button" class="fc-rate-btn fc-rate-hard ${v===`hard`?`is-selected`:``}" data-rate="hard">
                  พอได้ (ไม่ชัวร์)
                </button>
                <button type="button" class="fc-rate-btn fc-rate-mastered ${v===`mastered`?`is-selected`:``}" data-rate="mastered">
                  จำแม่นแล้ว ✓
                </button>
              </div>
            </div>
          </div>
        </div>`}let F=C.roundComplete?`
        <div class="fc-complete-banner">
          <div>
            <strong>จบรอบชุดนี้แล้ว!</strong>
            <span>จำแม่นแล้ว ${o} / ${a} ใบ (${u}%) · คงเหลือทวนซ้ำ ${s} ใบ</span>
          </div>
          <div class="fc-complete-actions">
            ${s>0?`<button type="button" class="btn-secondary fc-review-weak-btn">ทวนเฉพาะข้อที่ยังไม่แม่น</button>`:``}
            <button type="button" class="btn-primary fc-restart-round-btn">เริ่มรอบใหม่</button>
          </div>
        </div>`:``;E.innerHTML=`
      <div class="fc-header">
        <div class="fc-title-wrap">
          <div class="fc-kicker">INTERACTIVE EXAM PREDICTION DECK</div>
          <h3 class="fc-heading">${e(y)}</h3>
          <p class="fc-subtitle">${e(b)}</p>
        </div>
        <div class="fc-mode-switch" role="tablist" aria-label="Quiz mode switcher">
          <button type="button" role="tab" aria-selected="${C.mode===`flashcard`}" class="fc-mode-btn ${C.mode===`flashcard`?`is-active`:``}" data-mode="flashcard">
            โหมด Flashcard
          </button>
          <button type="button" role="tab" aria-selected="${C.mode===`quiz`}" class="fc-mode-btn ${C.mode===`quiz`?`is-active`:``}" data-mode="quiz">
            โหมด Quiz (ช้อยส์)
          </button>
        </div>
      </div>

      <div class="fc-stats-strip">
        <div class="fc-stats-pills">
          <span class="fc-stat-pill is-mastered">จำแม่นแล้ว <strong>${o}</strong> / ${a}</span>
          <span class="fc-stat-pill is-review">ต้องทวนซ้ำ <strong>${s}</strong></span>
          <span class="fc-stat-pill is-star">ติดดาว <strong>${c}</strong></span>
        </div>
        <div class="fc-progress-track" aria-label="Mastery progress ${u}%">
          <div class="fc-progress-fill" style="width:${u}%"></div>
        </div>
      </div>

      <div class="fc-controls-bar">
        ${A}
        <div class="fc-chip-row fc-filter-chips" role="group" aria-label="Filter flashcards by source">
          ${M.map(([t,n])=>`
            <button type="button" class="fc-chip ${C.categoryFilter===t?`is-active`:``}" data-cat="${e(t)}">
              ${e(n)}
            </button>`).join(``)}
        </div>
        ${j}
      </div>

      ${F}
      ${P}

      <div class="fc-nav-bar">
        <div class="fc-nav-main">
          <button type="button" class="fc-nav-btn fc-btn-prev" ${n.length<=1?`disabled`:``}>◀ ก่อนหน้า</button>
          <button type="button" class="fc-nav-btn fc-btn-flip" ${p?``:`disabled`}>${C.flipped?`พลิกกลับหน้าโจทย์`:`พลิกดูเฉลย`}</button>
          <button type="button" class="fc-nav-btn fc-btn-next" ${n.length<=1?`disabled`:``}>ถัดไป ▶</button>
        </div>
        <div class="fc-nav-utils">
          <button type="button" class="fc-util-btn fc-btn-shuffle ${C.shuffledOrder?`is-active`:``}">
            ${C.shuffledOrder?`เรียงตามบท`:`สุ่มลำดับ`}
          </button>
          <button type="button" class="fc-util-btn fc-btn-reset">รีเซ็ตคะแนน</button>
        </div>
      </div>
    `,N(n,p)}function N(e,t){E.querySelectorAll(`.fc-mode-btn`).forEach(e=>{e.addEventListener(`click`,()=>{C.mode=e.dataset.mode===`quiz`?`quiz`:`flashcard`,C.flipped=!1,M()})}),E.querySelectorAll(`[data-scope]`).forEach(e=>{e.addEventListener(`click`,()=>{C.scope=e.dataset.scope===`all`?`all`:`chapter`,C.chapterFilter=C.scope===`chapter`?_:`all`,C.cursor=0,C.flipped=!1,C.hintOpen=!1,C.roundComplete=!1,M()})}),E.querySelectorAll(`[data-cat]`).forEach(e=>{e.addEventListener(`click`,()=>{C.categoryFilter=e.dataset.cat||`all`,C.cursor=0,C.flipped=!1,C.hintOpen=!1,C.roundComplete=!1,M()})}),E.querySelectorAll(`[data-ch]`).forEach(e=>{e.addEventListener(`click`,()=>{C.chapterFilter=e.dataset.ch||`all`,C.cursor=0,C.flipped=!1,C.hintOpen=!1,C.roundComplete=!1,M()})}),E.querySelector(`.fc-reset-filters-btn`)?.addEventListener(`click`,()=>{C.categoryFilter=`all`,C.chapterFilter=C.scope===`chapter`?_:`all`,C.cursor=0,M()}),E.querySelectorAll(`.fc-star-btn`).forEach(e=>{e.addEventListener(`click`,e=>{e.stopPropagation(),t&&(x.stars[t.id]=!x.stars[t.id],x.stars[t.id]||delete x.stars[t.id],c(d,x),M())})}),E.querySelector(`.fc-hint-toggle`)?.addEventListener(`click`,e=>{e.stopPropagation(),C.hintOpen=!C.hintOpen,M()}),E.querySelectorAll(`.fc-img-preview-btn`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation();let n=e.dataset.zoomSrc,r=e.dataset.zoomCap||`Diagram`;n&&f?.({src:n,caption:r})})}),E.querySelectorAll(`.fc-choice-btn`).forEach(e=>{e.addEventListener(`click`,n=>{if(n.stopPropagation(),!t)return;let r=Number(e.dataset.choiceIdx),i=S.has(t.id);S.set(t.id,r),!i&&!x.ratings[t.id]&&(x.ratings[t.id]=r===t.correctIndex?`mastered`:`again`,c(d,x)),M()})}),E.querySelector(`.fc-flip-explain-btn`)?.addEventListener(`click`,e=>{e.stopPropagation(),k(!0)}),E.querySelector(`.fc-flip-back-btn`)?.addEventListener(`click`,e=>{e.stopPropagation(),k(!1)}),E.querySelectorAll(`.fc-rate-btn`).forEach(e=>{e.addEventListener(`click`,n=>{if(n.stopPropagation(),!t)return;let r=e.dataset.rate||`hard`;j(t.id,r,{autoAdvance:!0})})}),E.querySelector(`.fc-face-front`)?.addEventListener(`click`,e=>{e.target.closest(`button, a, input, select`)||C.mode===`flashcard`&&k(!C.flipped)});let n=E.querySelector(`.fc-scene`);n?.addEventListener(`touchstart`,e=>{D=e.changedTouches[0]?.clientX||0,O=e.changedTouches[0]?.clientY||0},{passive:!0}),n?.addEventListener(`touchend`,e=>{let t=(e.changedTouches[0]?.clientX||0)-D,n=(e.changedTouches[0]?.clientY||0)-O;Math.abs(t)>=48&&Math.abs(t)>Math.abs(n)&&A(C.cursor+(t<0?1:-1))},{passive:!0}),E.querySelector(`.fc-btn-prev`)?.addEventListener(`click`,()=>A(C.cursor-1)),E.querySelector(`.fc-btn-next`)?.addEventListener(`click`,()=>A(C.cursor+1)),E.querySelector(`.fc-btn-flip`)?.addEventListener(`click`,()=>k(!C.flipped)),E.querySelector(`.fc-btn-shuffle`)?.addEventListener(`click`,()=>{C.shuffledOrder?C.shuffledOrder=null:C.shuffledOrder=u(m.map(e=>e.id)),C.cursor=0,C.flipped=!1,C.roundComplete=!1,M()}),E.querySelector(`.fc-btn-reset`)?.addEventListener(`click`,()=>{x.ratings={},S.clear(),c(d,x),C.cursor=0,C.flipped=!1,C.roundComplete=!1,p?.(`รีเซ็ตสถานะคะแนนแฟลชการ์ดรอบนี้เรียบร้อยแล้ว`),M()}),E.querySelector(`.fc-review-weak-btn`)?.addEventListener(`click`,()=>{C.categoryFilter=`unmastered`,C.cursor=0,C.flipped=!1,C.roundComplete=!1,M()}),E.querySelector(`.fc-restart-round-btn`)?.addEventListener(`click`,()=>{C.cursor=0,C.flipped=!1,C.roundComplete=!1,M()}),E.dataset.keysBound||(E.dataset.keysBound=`true`,E.addEventListener(`keydown`,e=>{if(e.target.closest(`input, textarea, select`))return;let t=T()[C.cursor];e.key===` `&&!e.target.closest(`button, a`)?(e.preventDefault(),k(!C.flipped)):e.key===`ArrowRight`?(e.preventDefault(),A(C.cursor+1)):e.key===`ArrowLeft`?(e.preventDefault(),A(C.cursor-1)):t&&C.flipped&&(e.key===`1`||e.key===`2`||e.key===`3`)?j(t.id,{1:`again`,2:`hard`,3:`mastered`}[e.key],{autoAdvance:!0}):t&&e.key.toLowerCase()===`s`&&(x.stars[t.id]=!x.stars[t.id],x.stars[t.id]||delete x.stars[t.id],c(d,x),M())}))}M()}async function f(t,n={}){let r=Array.from(t.querySelectorAll(`.flashcard-deck-slot`));if(r.length&&(n.flashcardsPath||n.localFlashcardsData))try{let e=await o(n.flashcardsPath,n.localFlashcardsData);for(let t of r){let r={};try{r=JSON.parse(t.dataset.fcConfig||`{}`)}catch{r={}}d(t,e,r,n)}}catch(t){for(let n of r)n.innerHTML=`<div class="fc-empty-state"><p>ไม่สามารถโหลดชุดแฟลชการ์ดได้ (${e(t.message)})</p></div>`}}export{f as mountFlashcardDecks};