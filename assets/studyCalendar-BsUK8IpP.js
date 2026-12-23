import{p as e}from"./index-DZk3n5K0.js";var t=`highyield_study_calendar_v1`,n=[`มกราคม`,`กุมภาพันธ์`,`มีนาคม`,`เมษายน`,`พฤษภาคม`,`มิถุนายน`,`กรกฎาคม`,`สิงหาคม`,`กันยายน`,`ตุลาคม`,`พฤศจิกายน`,`ธันวาคม`],r=[`ม.ค.`,`ก.พ.`,`มี.ค.`,`เม.ย.`,`พ.ค.`,`มิ.ย.`,`ก.ค.`,`ส.ค.`,`ก.ย.`,`ต.ค.`,`พ.ย.`,`ธ.ค.`],i=[`อา.`,`จ.`,`อ.`,`พ.`,`พฤ.`,`ศ.`,`ส.`],a=[`อาทิตย์`,`จันทร์`,`อังคาร`,`พุธ`,`พฤหัสบดี`,`ศุกร์`,`เสาร์`],o=[{hue:192,label:`Teal`},{hue:28,label:`Amber`},{hue:156,label:`Emerald`},{hue:215,label:`Blue`},{hue:350,label:`Rose`}],s=[.5,1,1.5,2,3,4];function c(e,t,n){return`${String(e).padStart(4,`0`)}-${String(t+1).padStart(2,`0`)}-${String(n).padStart(2,`0`)}`}function l(e){let t=String(e||``).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return null;let n=Number(t[1]),r=Number(t[2])-1,i=Number(t[3]),a=new Date(n,r,i);return a.getFullYear()!==n||a.getMonth()!==r||a.getDate()!==i?null:a}function u(){let e=new Date;return c(e.getFullYear(),e.getMonth(),e.getDate())}function d(e){let t=l(e);return t?`วัน${a[t.getDay()]}ที่ ${t.getDate()} ${n[t.getMonth()]} ${t.getFullYear()}`:String(e||``)}function f(e){let t=l(e);return t?`${t.getDate()} ${r[t.getMonth()]}`:String(e||``)}function p(e){let t=Math.round((Number(e)||0)*100)/100;return String(t)}function m(){try{let e=localStorage.getItem(t);if(!e)return[];let n=JSON.parse(e);return Array.isArray(n)?n:[]}catch{return[]}}function h(e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function g(){let e=m(),t=u(),n=e.reduce((e,t)=>e+(Number(t.hours)||0),0),r=e.filter(e=>e.date===t).reduce((e,t)=>e+(Number(t.hours)||0),0);return{totalSessions:e.length,totalHours:n,todayHours:r}}function _(e,t){let n=new Date(e,t,1).getDay(),r=new Date(e,t+1,0).getDate(),i=new Date(e,t,0).getDate(),a=n+r>35?42:35,o=[];for(let s=0;s<a;s+=1){let a=s-n+1,l=e,u=t,d=a,f=!1;a<=0?(f=!0,u=t-1,u<0&&(u=11,--l),d=i+a):a>r&&(f=!0,u=t+1,u>11&&(u=0,l+=1),d=a-r),o.push({dateKey:c(l,u,d),day:d,isOutside:f})}return o}function v(){return`sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`}function y(t,r={}){if(!t)return;let a=Array.isArray(r.subjects)?r.subjects:[],c=new Map(a.map(e=>[e.slug,e])),g=u(),y=l(r.initialDate)?r.initialDate:g,b=l(y)||new Date,x=a[0]||null,S={viewYear:b.getFullYear(),viewMonth:b.getMonth(),selectedDate:y,editingId:null,filterSubject:`ALL`,confirmClearDone:!1,plans:m(),draft:{date:y,subjectMode:x?`platform`:`custom`,subjectSlug:x?x.slug:``,customSubjectName:``,customHue:192,docId:``,topic:``,lastAutoTopic:``,hours:`2`,note:``}},C=null;function w(e){S.editingId=null;let t=a[0]||null;S.draft={date:e,subjectMode:t?`platform`:`custom`,subjectSlug:t?t.slug:``,customSubjectName:``,customHue:192,docId:``,topic:``,lastAutoTopic:``,hours:`2`,note:``}}function T(e){let t=l(e);t&&(S.selectedDate=e,S.draft.date=e,S.viewYear=t.getFullYear(),S.viewMonth=t.getMonth(),r.onDateChange?.(e))}function E(e){return S.filterSubject===`ALL`?!0:S.filterSubject.startsWith(`slug:`)?e.subjectSlug===S.filterSubject.slice(5):!S.filterSubject.startsWith(`custom:`)||e.subjectMode===`custom`&&e.subjectName===S.filterSubject.slice(7)}function D(){let e=[{value:`ALL`,label:`ทุกวิชาทั้งหมด`}];for(let t of a)e.push({value:`slug:${t.slug}`,label:`${t.code} — ${t.title}`});let t=new Set;for(let n of S.plans)n.subjectMode===`custom`&&n.subjectName&&!t.has(n.subjectName)&&(t.add(n.subjectName),e.push({value:`custom:${n.subjectName}`,label:`${n.subjectName} (กำหนดเอง)`}));return e}function O(e){S.plans=e,h(e)}function k(e){O(S.plans.map(t=>t.id===e?{...t,done:!t.done}:t)),N()}function A(e){let t=S.plans.filter(t=>t.id!==e);S.editingId===e&&w(S.selectedDate),O(t),r.onNotify?.(`ลบรายการออกจากตารางอ่านแล้ว`),N()}function j(e){let n=S.plans.find(t=>t.id===e);if(!n)return;S.editingId=n.id,T(n.date);let r=n.subjectMode===`platform`&&c.has(n.subjectSlug);S.draft={date:n.date,subjectMode:r?`platform`:`custom`,subjectSlug:r?n.subjectSlug:``,customSubjectName:r?``:n.subjectName||``,customHue:Number.isFinite(n.subjectHue)?n.subjectHue:192,docId:r&&n.docId||``,topic:n.topic||``,lastAutoTopic:``,hours:p(n.hours),note:n.note||``},N(),t.querySelector(`#cal-input-topic`)?.focus()}function M(e){let t=S.viewMonth+e,n=S.viewYear;t<0?(t=11,--n):t>11&&(t=0,n+=1),S.viewYear=n,S.viewMonth=t,N()}function N(){let r=S.plans.filter(E),l=`${String(S.viewYear).padStart(4,`0`)}-${String(S.viewMonth+1).padStart(2,`0`)}-`,u=r.filter(e=>e.date.startsWith(l)),m=u.reduce((e,t)=>e+(Number(t.hours)||0),0),h=u.filter(e=>e.done).reduce((e,t)=>e+(Number(t.hours)||0),0),v=new Map;for(let e of r)v.has(e.date)||v.set(e.date,[]),v.get(e.date).push(e);for(let e of v.values())e.sort((e,t)=>(e.createdAt||0)-(t.createdAt||0));let y=v.get(S.selectedDate)||[],b=y.reduce((e,t)=>e+(Number(t.hours)||0),0),x=_(S.viewYear,S.viewMonth),C=D();C.some(e=>e.value===S.filterSubject)||(S.filterSubject=`ALL`);let w=S.draft.subjectMode===`platform`&&(c.get(S.draft.subjectSlug)||a[0])||null,T=w?.docs||[],O=S.draft.subjectMode===`platform`&&w?w.slug:`__custom__`,k=r.filter(e=>e.date.startsWith(l)||e.date>=g).slice().sort((e,t)=>e.date===t.date?(e.createdAt||0)-(t.createdAt||0):e.date.localeCompare(t.date)),A=S.plans.filter(e=>e.done).length,j=x.map(t=>{let n=v.get(t.dateKey)||[],r=n.reduce((e,t)=>e+(Number(t.hours)||0),0),i=[`cal-day-cell`,t.isOutside?`is-outside`:``,t.dateKey===g?`is-today`:``,t.dateKey===S.selectedDate?`is-selected`:``,n.length?`has-items`:``].filter(Boolean).join(` `),a=n.slice(0,2).map(t=>{let n=t.subjectCode&&t.subjectCode!==`CUSTOM`?t.subjectCode:t.subjectName;return`<span class="cal-cell-chip ${t.done?`is-done`:``}" style="--chip-hue:${Number(t.subjectHue)||192}">${e(n)} · ${p(t.hours)}h</span>`}),o=n.length-a.length;return`
          <button type="button" class="${i}" data-date="${t.dateKey}" aria-label="${e(d(t.dateKey))}">
            <span class="cal-day-head">
              <span class="cal-day-num">${t.day}</span>
              ${r>0?`<span class="cal-day-hours">${p(r)} ชม.</span>`:``}
            </span>
            <span class="cal-cell-chips">
              ${a.join(``)}
              ${o>0?`<span class="cal-cell-more">+${o} รายการ</span>`:``}
            </span>
          </button>`}).join(``),M=y.length?y.map(t=>{let n=t.subjectSlug?c.get(t.subjectSlug):null,r=n&&t.docId?(n.docs||[]).find(e=>e.id===t.docId):null,i=t.subjectCode&&t.subjectCode!==`CUSTOM`?t.subjectCode:t.subjectName;return`
              <article class="cal-item-card ${t.done?`is-done`:``}" data-item-id="${e(t.id)}">
                <div class="cal-item-top">
                  <button
                    type="button"
                    class="cal-item-check ${t.done?`is-checked`:``}"
                    data-toggle-done="${e(t.id)}"
                    aria-label="${t.done?`Mark as incomplete`:`Mark as complete`}"
                    title="ติ๊กว่าอ่านจบแล้ว"
                  >${t.done?`✓`:``}</button>
                  <div class="cal-item-meta">
                    <span class="cal-item-subj-badge" style="--chip-hue:${Number(t.subjectHue)||192}">${e(i)}</span>
                    <span class="cal-item-hours-badge">${p(t.hours)} ชม.</span>
                    ${t.done?`<span class="cal-item-done-pill">อ่านจบแล้ว</span>`:``}
                  </div>
                </div>
                <div class="cal-item-body">
                  <div class="cal-item-topic">${e(t.topic)}</div>
                  ${t.subjectMode===`platform`&&t.subjectName?`<div class="cal-item-sublabel">${e(t.subjectName)}</div>`:``}
                  ${t.note?`<div class="cal-item-note">${e(t.note)}</div>`:``}
                </div>
                <div class="cal-item-actions">
                  ${r?`<button type="button" class="cal-action-link cal-btn-read" data-open-subj="${e(n.slug)}" data-open-doc="${e(r.id)}">เปิดอ่านบทนี้ →</button>`:``}
                  <button type="button" class="cal-action-btn cal-btn-edit" data-edit-id="${e(t.id)}">แก้ไข</button>
                  <button type="button" class="cal-action-btn cal-btn-delete" data-delete-id="${e(t.id)}">ลบ</button>
                </div>
              </article>`}).join(``):`<div class="cal-empty-day">ยังไม่มีแผนอ่านหนังสือในวันนี้ — กรอกวิชา หัวข้อ และจำนวนชั่วโมงด้านบนเพื่อเพิ่มรายการได้เลย</div>`,N=k.length?k.map(t=>{let n=t.subjectCode&&t.subjectCode!==`CUSTOM`?`${t.subjectCode}`:t.subjectName;return`
              <div class="cal-overview-row ${t.done?`is-done`:``}">
                <button type="button" class="cal-overview-date" data-jump-date="${e(t.date)}">
                  ${e(f(t.date))}
                </button>
                <span class="cal-item-subj-badge" style="--chip-hue:${Number(t.subjectHue)||192}">${e(n)}</span>
                <span class="cal-overview-topic">${e(t.topic)}</span>
                <span class="cal-item-hours-badge">${p(t.hours)} ชม.</span>
                <button type="button" class="cal-action-btn cal-btn-delete" data-delete-id="${e(t.id)}" aria-label="Delete ${e(t.topic)}">ลบ</button>
              </div>`}).join(``):`<div class="cal-empty-day">ยังไม่มีตารางอ่านในเดือนนี้หรือวันถัดไป</div>`;t.innerHTML=`
      <header class="cal-hero">
        <div class="cal-hero-topbar">
          <button id="btn-cal-back-hub" class="subject-back-btn" type="button">
            ← กลับศูนย์รวมทุกวิชา
          </button>
          <div class="cal-filter-wrap">
            <label for="cal-filter-subject" class="sr-only">กรองตารางตามรายวิชา</label>
            <select id="cal-filter-subject" class="cal-select compact">
              ${C.map(t=>`<option value="${e(t.value)}" ${S.filterSubject===t.value?`selected`:``}>${e(t.label)}</option>`).join(``)}
            </select>
          </div>
        </div>

        <div class="home-hero-eyebrow">STUDY SCHEDULE &amp; READING PLANNER</div>
        <h1 class="cal-title">ตารางอ่านหนังสือ</h1>
        <p class="cal-subtitle">
          วางแผนว่าจะอ่านวิชาไหน วันไหน หัวข้ออะไร และกี่ชั่วโมง — คลิกวันที่บนปฏิทินเพื่อเพิ่ม แก้ไข หรือลบแผนการอ่าน (บันทึกอัตโนมัติในเครื่อง)
        </p>

        <div id="cal-stats-bar" class="home-stats-bar">
          <div class="stat-pill">
            <span class="stat-value">${u.length}</span>
            <span class="stat-label">รายการเดือนนี้ (${p(m)} ชม.)</span>
          </div>
          <div class="stat-pill">
            <span class="stat-value">${p(h)} / ${p(m)}</span>
            <span class="stat-label">ชม. ที่อ่านจบแล้วในเดือนนี้</span>
          </div>
          <div class="stat-pill">
            <span class="stat-value">${p(b)}</span>
            <span class="stat-label">ชม. ในวันที่เลือก (${e(f(S.selectedDate))})</span>
          </div>
          <div class="stat-pill">
            <span class="stat-value">${r.length}</span>
            <span class="stat-label">รายการทั้งหมด</span>
          </div>
        </div>
      </header>

      <div class="cal-workspace">
        <section class="cal-month-card" aria-label="Monthly calendar">
          <div class="cal-month-toolbar">
            <button id="btn-cal-prev-month" class="cal-nav-btn" type="button">◀ เดือนก่อน</button>
            <div class="cal-month-center">
              <h2 id="cal-month-heading" class="cal-month-heading">${n[S.viewMonth]} ${S.viewYear}</h2>
              <button id="btn-cal-today" class="cal-today-btn" type="button">วันนี้</button>
            </div>
            <button id="btn-cal-next-month" class="cal-nav-btn" type="button">เดือนถัดไป ▶</button>
          </div>

          <div class="cal-weekdays" aria-hidden="true">
            ${i.map(e=>`<div class="cal-weekday">${e}</div>`).join(``)}
          </div>

          <div id="cal-days-grid" class="cal-days-grid">
            ${j}
          </div>
        </section>

        <aside class="cal-day-panel" aria-label="Selected day planner">
          <div class="cal-selected-banner">
            <div>
              <div class="cal-selected-eyebrow">แผนการอ่านประจำวัน</div>
              <h2 id="cal-selected-date-title" class="cal-selected-date-title">${e(d(S.selectedDate))}</h2>
            </div>
            <span id="cal-selected-hours-badge" class="cal-hours-total-badge">รวม ${p(b)} ชม.</span>
          </div>

          <form id="cal-session-form" class="cal-session-form" novalidate>
            <h3 class="cal-form-heading">${S.editingId?`แก้ไขแผนอ่านหนังสือ`:`เพิ่มแผนอ่านหนังสือ`}</h3>

            <div class="cal-form-row">
              <div class="cal-field">
                <label for="cal-input-date">วันที่อ่าน</label>
                <input id="cal-input-date" class="cal-input" type="date" value="${e(S.draft.date)}" required />
              </div>

              <div class="cal-field">
                <label for="cal-input-hours">จำนวนชั่วโมง (ชม.)</label>
                <input id="cal-input-hours" class="cal-input" type="number" min="0.25" max="24" step="0.25" value="${e(S.draft.hours)}" required />
              </div>
            </div>

            <div class="cal-hour-presets" role="group" aria-label="Quick hour presets">
              ${s.map(e=>`
                <button type="button" class="cal-hour-preset ${Number(S.draft.hours)===e?`is-active`:``}" data-hours="${e}">
                  ${e} ชม.
                </button>`).join(``)}
            </div>

            <div class="cal-field">
              <label for="cal-select-subject">วิชาที่จะอ่าน</label>
              <select id="cal-select-subject" class="cal-select">
                ${a.map(t=>`<option value="${e(t.slug)}" ${O===t.slug?`selected`:``}>${e(t.code)} — ${e(t.title)}</option>`).join(``)}
                <option value="__custom__" ${O===`__custom__`?`selected`:``}>+ พิมพ์ชื่อวิชาอื่นเอง...</option>
              </select>
            </div>

            ${O===`__custom__`?`
              <div class="cal-field">
                <label for="cal-input-custom-subject">ชื่อวิชา (พิมพ์เอง)</label>
                <input
                  id="cal-input-custom-subject"
                  class="cal-input"
                  type="text"
                  value="${e(S.draft.customSubjectName)}"
                  placeholder="พิมพ์ชื่อวิชา เช่น Pharmacology DTPH201..."
                  required
                />
                <div class="cal-hue-swatches" role="group" aria-label="Choose subject color">
                  ${o.map(e=>`
                    <button
                      type="button"
                      class="cal-hue-dot ${Number(S.draft.customHue)===e.hue?`is-active`:``}"
                      data-hue="${e.hue}"
                      style="--swatch-hue:${e.hue}"
                      title="${e.label}"
                      aria-label="${e.label} color"
                    ></button>`).join(``)}
                </div>
              </div>`:`
              <div class="cal-field">
                <label for="cal-select-doc">เลือกบทเรียนในคลัง (ตัวเลือกเสริม)</label>
                <select id="cal-select-doc" class="cal-select">
                  <option value="">— พิมพ์หัวข้อเอง หรือเลือกบทเรียนเพื่อลิงก์อ่าน —</option>
                  ${T.map(t=>`<option value="${e(t.id)}" ${S.draft.docId===t.id?`selected`:``}>[${e(t.badge)}] ${e(t.shortTitle)}</option>`).join(``)}
                </select>
              </div>`}

            <div class="cal-field">
              <label for="cal-input-topic">หัวข้อที่จะอ่าน</label>
              <input
                id="cal-input-topic"
                class="cal-input"
                type="text"
                value="${e(S.draft.topic)}"
                placeholder="เช่น Ch 05 Fascial Planes, ทวนตาราง SCALP, ทำ Flashcard"
                required
              />
            </div>

            <div class="cal-field">
              <label for="cal-input-note">โน้ตสั้นๆ (ไม่บังคับ)</label>
              <input
                id="cal-input-note"
                class="cal-input"
                type="text"
                value="${e(S.draft.note)}"
                placeholder="เช่น เน้นจุดหลอกอาจารย์ / ทำ Quiz ท้ายบท"
              />
            </div>

            <div class="cal-form-actions">
              <button id="btn-cal-submit" class="btn-primary cal-submit-btn" type="submit">
                ${S.editingId?`บันทึกการแก้ไข`:`+ เพิ่มลงตาราง`}
              </button>
              ${S.editingId?`<button id="btn-cal-cancel-edit" class="btn-secondary" type="button">ยกเลิก</button>`:``}
            </div>
          </form>

          <div class="cal-day-list-head">
            <h3>รายการวันที่เลือก (${y.length})</h3>
          </div>
          <div id="cal-day-items" class="cal-day-items">
            ${M}
          </div>
        </aside>
      </div>

      <section class="cal-upcoming-card" aria-label="Monthly & Upcoming Study Plan">
        <div class="cal-upcoming-head">
          <div>
            <h2>ภาพรวมตารางอ่าน (${n[S.viewMonth]} &amp; วันถัดไป)</h2>
            <p>คลิกวันที่เพื่อกระโดดไปวันนั้นบนปฏิทิน หรือกดลบรายการที่ไม่ต้องการได้ทันที</p>
          </div>
          ${A>0?`<button id="btn-cal-clear-done" class="btn-secondary cal-clear-done-btn" type="button">${S.confirmClearDone?`ยืนยันลบที่อ่านจบ (${A})?`:`ลบรายการที่อ่านจบแล้ว (${A})`}</button>`:``}
        </div>
        <div class="cal-overview-list">
          ${N}
        </div>
      </section>
    `,P()}function P(){t.querySelector(`#btn-cal-back-hub`)?.addEventListener(`click`,()=>{r.onBackHome?.()}),t.querySelector(`#cal-filter-subject`)?.addEventListener(`change`,e=>{S.filterSubject=e.target.value||`ALL`,N()}),t.querySelector(`#btn-cal-prev-month`)?.addEventListener(`click`,()=>M(-1)),t.querySelector(`#btn-cal-next-month`)?.addEventListener(`click`,()=>M(1)),t.querySelector(`#btn-cal-today`)?.addEventListener(`click`,()=>{let e=u();T(e),S.editingId||(S.draft.date=e),N()}),t.querySelectorAll(`.cal-day-cell`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.date;t&&(T(t),N())})}),t.querySelector(`#cal-input-date`)?.addEventListener(`change`,e=>{let t=e.target.value;l(t)?(T(t),N()):S.draft.date=t});let e=t.querySelector(`#cal-input-hours`);e?.addEventListener(`input`,e=>{S.draft.hours=e.target.value,t.querySelectorAll(`.cal-hour-preset`).forEach(t=>{t.classList.toggle(`is-active`,Number(t.dataset.hours)===Number(e.target.value))})}),t.querySelectorAll(`.cal-hour-preset`).forEach(n=>{n.addEventListener(`click`,()=>{let r=n.dataset.hours||`2`;S.draft.hours=r,e&&(e.value=r),t.querySelectorAll(`.cal-hour-preset`).forEach(e=>{e.classList.toggle(`is-active`,e===n)})})}),t.querySelector(`#cal-select-subject`)?.addEventListener(`change`,e=>{let t=e.target.value;t===`__custom__`?(S.draft.subjectMode=`custom`,S.draft.subjectSlug=``,S.draft.docId=``):(S.draft.subjectMode=`platform`,S.draft.subjectSlug=t,S.draft.docId=``),N()}),t.querySelector(`#cal-input-custom-subject`)?.addEventListener(`input`,e=>{S.draft.customSubjectName=e.target.value}),t.querySelectorAll(`.cal-hue-dot`).forEach(e=>{e.addEventListener(`click`,()=>{S.draft.customHue=Number(e.dataset.hue)||192,t.querySelectorAll(`.cal-hue-dot`).forEach(t=>{t.classList.toggle(`is-active`,t===e)})})});let n=t.querySelector(`#cal-input-topic`);t.querySelector(`#cal-select-doc`)?.addEventListener(`change`,e=>{let t=e.target.value;S.draft.docId=t;let r=c.get(S.draft.subjectSlug),i=r?(r.docs||[]).find(e=>e.id===t):null;if(i){let e=(S.draft.topic||``).trim();e&&e!==S.draft.lastAutoTopic||(S.draft.topic=i.shortTitle||i.title,S.draft.lastAutoTopic=S.draft.topic,n&&(n.value=S.draft.topic))}}),n?.addEventListener(`input`,e=>{S.draft.topic=e.target.value}),t.querySelector(`#cal-input-note`)?.addEventListener(`input`,e=>{S.draft.note=e.target.value}),t.querySelector(`#btn-cal-cancel-edit`)?.addEventListener(`click`,()=>{w(S.selectedDate),N()}),t.querySelector(`#cal-session-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let n=(t.querySelector(`#cal-input-date`)?.value||S.draft.date||``).trim();if(!l(n)){r.onNotify?.(`กรุณาเลือกวันที่ให้ถูกต้อง`),t.querySelector(`#cal-input-date`)?.focus();return}let i=Number(t.querySelector(`#cal-input-hours`)?.value??S.draft.hours);if(!Number.isFinite(i)||i<.25||i>24){r.onNotify?.(`กรุณาระบุจำนวนชั่วโมงระหว่าง 0.25 ถึง 24 ชม.`),t.querySelector(`#cal-input-hours`)?.focus();return}let a=(t.querySelector(`#cal-input-topic`)?.value??S.draft.topic).trim();if(!a){r.onNotify?.(`กรุณาระบุหัวข้อที่จะอ่าน`),t.querySelector(`#cal-input-topic`)?.focus();return}let o=(t.querySelector(`#cal-input-note`)?.value??S.draft.note).trim(),s=S.draft.subjectMode===`platform`&&c.has(S.draft.subjectSlug),u=`CUSTOM`,d=``,f=Number(S.draft.customHue)||192,p=``,m=``;if(s){let e=c.get(S.draft.subjectSlug);p=e.slug,u=e.code||e.slug.toUpperCase(),d=`${u} — ${e.title}`,f=Number.isFinite(e.accentHue)?e.accentHue:192,m=S.draft.docId||``}else{let e=(t.querySelector(`#cal-input-custom-subject`)?.value??S.draft.customSubjectName).trim();if(!e){r.onNotify?.(`กรุณาพิมพ์ชื่อวิชาที่จะอ่าน`),t.querySelector(`#cal-input-custom-subject`)?.focus();return}d=e}let h=S.editingId?S.plans.find(e=>e.id===S.editingId):null,g={id:h?h.id:v(),date:n,subjectMode:s?`platform`:`custom`,subjectSlug:p,subjectCode:u,subjectName:d,subjectHue:f,docId:m,topic:a,hours:Math.round(i*100)/100,note:o,done:h?!!h.done:!1,createdAt:h?h.createdAt:Date.now()};O(h?S.plans.map(e=>e.id===h.id?g:e):[...S.plans,g]),T(n),w(n),r.onNotify?.(h?`อัปเดตแผนอ่านหนังสือแล้ว`:`เพิ่มลงตารางอ่านหนังสือแล้ว`),N()}),t.querySelectorAll(`[data-toggle-done]`).forEach(e=>{e.addEventListener(`click`,()=>k(e.dataset.toggleDone))}),t.querySelectorAll(`[data-edit-id]`).forEach(e=>{e.addEventListener(`click`,()=>j(e.dataset.editId))}),t.querySelectorAll(`[data-delete-id]`).forEach(e=>{e.addEventListener(`click`,()=>A(e.dataset.deleteId))}),t.querySelectorAll(`[data-open-subj][data-open-doc]`).forEach(e=>{e.addEventListener(`click`,()=>{r.onOpenDocument?.(e.dataset.openSubj,e.dataset.openDoc)})}),t.querySelectorAll(`[data-jump-date]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.jumpDate;t&&(T(t),N())})}),t.querySelector(`#btn-cal-clear-done`)?.addEventListener(`click`,()=>{S.confirmClearDone?(C&&clearTimeout(C),S.confirmClearDone=!1,O(S.plans.filter(e=>!e.done)),r.onNotify?.(`ลบรายการที่อ่านจบแล้วออกเรียบร้อย`),N()):(S.confirmClearDone=!0,C&&clearTimeout(C),C=setTimeout(()=>{S.confirmClearDone=!1,N()},4e3),N())})}N()}export{p as formatHours,d as formatThaiFullDate,f as formatThaiShortDate,g as getStudyPlanSummary,u as getTodayDateKey,m as loadStudyPlans,y as mountStudyCalendar,l as parseDateKey,h as saveStudyPlans,c as toDateKey};