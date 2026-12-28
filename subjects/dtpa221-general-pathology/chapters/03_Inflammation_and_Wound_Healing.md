# บทที่ 03: Inflammation & Wound Healing

> **ผู้สอน:** Puangwan Lapthanasupkul, DDS, MSc, PhD (Department of Oral and Maxillofacial Pathology)
> **แหล่งอ้างอิง:** `04_Inflammation_2026`, `05_Wound_Healing_2026`, และ `Ans_57_Patho` (Q29–Q40, Lab 10–12)

---

## 1. Acute Inflammation: Vascular Events, Cellular Events & Chemical Mediators

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (กลไกป้องกันร่างกายปกติ & Acute vs Chronic)

**Inflammation (การอักเสบ)** คือการตอบสนองเชิงป้องกันเพื่อกำจัดสาเหตุตั้งต้นของการบาดเจ็บ (`initial cause of cell injury`) ตลอดจนเซลล์และเนื้อเยื่อตายที่เกิดขึ้น — เปรียบเหมือน "ระบบดับเพลิงและเก็บกวาด" ของร่างกาย โดยแยกเป็น **Acute** (เร็ว รุนแรง) และ **Chronic** (ยืดเยื้อ ทำลายควบคู่ซ่อมแซม):

| คุณสมบัติ | Acute Inflammation | Chronic Inflammation |
| :--- | :--- | :--- |
| **ระยะเวลา** | สั้น (**ไม่กี่นาที – ไม่กี่วัน**) | ยาวนาน (**สัปดาห์ – เดือน – ปี**) |
| **ลักษณะเด่นหลัก** | ของเหลวและโปรตีนจากพลาสมารั่วออก (**Exudation**) | การอักเสบ + **การทำลายเนื้อเยื่อ (tissue destruction)** + **การซ่อมแซม (angiogenesis & fibrosis)** **เกิดพร้อมกัน** |
| **เซลล์หลัก** | **Neutrophils (PMNs)** (*6–24 ชม.แรก, อายุ ~48 ชม.*) ตามด้วย **Macrophages** (*24–48 ชม.*) | **Mononuclear cells:** **Macrophages**, **Lymphocytes**, **Plasma cells** (+ **Eosinophils** ในพยาธิ/ภูมิแพ้ IgE) |
| **ตัวอย่างทางช่องปาก** | Pericoronitis, Acute pulpitis/abscess | Periodontitis, Chronic abscess, Periapical granuloma |

*(มีระยะกึ่งกลางที่เรียกว่า `Subacute inflammation`)*

- **อาการแสดงสำคัญ 5 ประการของ Acute Inflammation (Cardinal Signs of Celsus):**
  1. **Rubor (Redness — แดง):** จาก `hyperemia` (เลือดมาเลี้ยงมากขึ้น)
  2. **Tumor (Swelling — บวม):** จาก `fluid exudation` และ `hyperemia`
  3. **Calor (Heat — ร้อน):** จาก `hyperemia`
  4. **Dolor (Pain — ปวด):** จากการหลั่ง **`Bradykinin`** และ **`Prostaglandin E₂ (PGE₂)`**
  5. **Laesio functae (Loss of function — สูญเสียหน้าที่):** ผลรวมของทั้ง 4 อาการข้างต้น

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (ดูภาพจริงควบคู่)

![แผนภาพการเคลื่อนที่ของเม็ดเลือดขาวในหลอดเลือดระหว่างการอักเสบเฉียบพลัน จาก activation สู่ margination, rolling, adhesion, transmigration และ chemotaxis จาก 04_Inflammation_2026 หน้า 40](../images/ch03_leukocyte_extravasation.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (`activation → margination → rolling`):** หลังหลอดเลือดขยายตัวและรั่วจนเกิด **`Stasis`** (เลือดหนืด เม็ดเลือดแดงเรียงซ้อนเป็น **`Rouleaux formation`**) `neutrophil` จะหลุดจากแกนกลางมาชิดขอบผนัง (**margination / pavementing**) และกลิ้งเกาะหลวมๆ (**rolling**) ผ่าน **`E-/P-/L-selectin ↔ sialyl-Lewis X`**
- **จุดที่ 2 (`adhesion`):** เกาะแน่นถาวรบน endothelium โดย **`TNF` & `IL-1`** กระตุ้น **`ICAM-1`, `VCAM-1`** และ **`C5a`, `LTB₄`** เพิ่ม affinity ของ **`Integrins` (`β₂`, `α₄β₇`)** บนเม็ดเลือดขาว
- **จุดที่ 3 (`transmigration → chemotaxis`):** แทรกผ่านรอยต่อเซลล์บุผนัง (**diapedesis**) ด้วย **`PECAM-1 (CD31)`** และหลั่ง **`type IV collagenase`** ย่อย basement membrane จากนั้นเคลื่อนตาม gradient ของสารดึงดูด (**`C5a`, `LTB₄`, `IL-8`, `N-formyl-methionine`**) ไปยังจุดเกิดเหตุ

```mermaid
flowchart LR
    A["Transient Vasoconstriction (seconds)"] --> B["Vasodilation: Histamine, PG, NO"]
    B --> C["Increased Vascular Permeability: Histamine, LTC4/D4/E4, Bradykinin, C3a/C5a"]
    C --> D["Stasis: Fluid loss, Rouleaux formation, Altered laminar flow"]
    D --> E["Margination and Rolling: E-/P-/L-selectin to sialyl-Lewis X"]
    E --> F["Adhesion: Integrins to ICAM-1/VCAM-1"]
    F --> G["Transmigration (Diapedesis): PECAM-1 (CD31) + Type IV collagenase"]
    G --> H["Chemotaxis and Phagocytosis: C5a, LTB4, IL-8, N-formyl-methionine"]
```

#### กลไก Increased Vascular Permeability (6 กลไก & 3 รูปแบบเวลา)

| กลไก | ขนาด / ชนิดหลอดเลือด | ตัวกลาง / สาเหตุ | ลักษณะการรั่ว / รูปแบบเวลา |
| :--- | :--- | :--- | :--- |
| **1. Endothelial cell contraction** *(พบบ่อยที่สุด!)* | **Venule (Ø 20–60 μm)** | **Histamine, Bradykinin, Leukotrienes** | **Reversible** → **`Immediate-transient response`** (เริ่มทันที, peak 5–10 นาที, นาน 15–30 นาที เช่น แมลงกัดต่อย/ตำแย) |
| **2. Endothelial retraction** *(Cytoskeletal & junctional reorganization)* | Venule & Capillary | **`IL-1`, `TNF`, `IFN-γ`** | **Reversible** → ช้ากว่า contraction → **`Immediate-persistent response`** |
| **3. Direct endothelial injury** | **Arteriole, Venule & Capillary** | การบาดเจ็บรุนแรง, ไฟไหม้ (burns), การติดเชื้อ | **Irreversible** (endothelial necrosis & detachment) → **`Immediate-persistent response`** (peak ใน 1 ชม. รั่วจนกว่าจะอุดด้วย thrombus หรือซ่อมแซม) |
| **4. Delayed prolonged leakage** | Capillaries & Venules | Sunbathing, radiotherapy, bacterial toxins (*กลไกยังไม่ชัดเจนทั้งหมด*) | **`Delayed-persistent response`** (เกิดที่ 18–24 ชม., นานได้ถึง 36 ชม.+) |
| **5. Leukocyte-mediated endothelial injury** | ส่วนใหญ่เป็น Venules | การบาดเจ็บจากเม็ดเลือดขาว | Late response, อยู่นานหลายชั่วโมง |
| **6. Leakage from regenerating capillaries** | หลอดเลือดฝอยสร้างใหม่ | ระหว่าง tissue repair (junction ยังสร้างไม่สมบูรณ์) | รั่วชั่วคราวจนกว่า intercellular junctions จะก่อตัว |

#### Phagocytosis (3 ขั้นตอน)
เซลล์หลัก: **Neutrophils** และ **Macrophages**
1. **Recognition & Attachment:** อาศัย **Opsonization** เพื่อเคลือบเชื้อให้กินง่าย — **Opsonins สำคัญ: `IgG`, `C3b`, `Collectins`**
2. **Engulfment:** ส่ง pseudopod โอบเชื้อเกิดเป็น **`phagosome`** → รวมตัวกับ **`lysosome`** *(ไม่ใช่ ribosome!)* กลายเป็น **`phagolysosome`** → degranulation
3. **Killing & Degradation:**
   - **Oxygen-dependent *(มีประสิทธิภาพสูงสุดใน neutrophil)*:** **`Reactive oxygen species (ROS)`** และ **`hypochlorous acid`**
   - **Oxygen-independent *(ประสิทธิภาพต่ำกว่า)*:** `lysozyme`, `lactoferrin`

#### ตารางทอง Chemical Mediators (ออกสอบบ่อยที่สุดของ อจ.พวงวรรณ!)

| ผลลัพธ์ (Effect Produced) | Chemical Mediators ที่รับผิดชอบ (`04_Inflammation` หน้า 52) |
| :--- | :--- |
| **Vasodilation** | **`Histamine`**, **`Prostaglandins`**, **`Nitric oxide (NO)`** |
| **Increased vascular permeability** | **`Vasoactive amine` (Histamine)**, **`C3a`, `C5a`**, **`Bradykinin`**, **`PAF` (Platelet Activating Factor)**, **`Leukotrienes C₄, D₄, E₄`** |
| **Chemotaxis & Leukocyte activation** | **`C5a`**, **`LTB₄`**, **Bacterial products (`N-formyl-methionine`)**, **Cytokine (`IL-8`)** |
| **Fever** | **`IL-1`**, **`TNF`**, **`IL-6`**, **`Prostaglandin`** |
| **Pain** | **`Prostaglandin`**, **`Bradykinin`** |
| **Tissue destruction** | **Lysosomal enzymes**, **Oxygen metabolites (ROS)**, **Nitric oxide (NO)** |

- **บทบาทเซลล์เด่น & ผลกระทบทั่วร่างกาย (Systemic Effects):**
  - **Mast cells:** Sentinel cells ใน CT — มีบทบาท**ทั้ง acute และ chronic** (หลั่ง histamine ช่วงต้น และหลั่ง cytokines ช่วง chronic)
  - **Macrophages:** มาจาก blood monocytes → เมื่อถูกกระตุ้น (**activated/epithelioid**) หลั่ง proteases, complement, coagulation factors, ROS, **cytokines (`IL-1, TNF, IL-8`)**, และ growth factors — **Main cells secreting cytokines (`Q35`) = `Activated macrophages` & `T-lymphocytes`!**
  - **Systemic effects (จาก `IL-1`, `IL-6`, `TNF-α`):** ไข้ (fever), ง่วงซึม (somnolence), malaise, anorexia, สลายโปรตีนกล้ามเนื้อลาย, hypotension, ตับสร้างโปรตีนบางชนิด, และ **Leukocytosis** (ปกติ `4,000–10,000` → อักเสบ **`15,000–20,000 cells/μL`**):
    - **Bacterial infection** → **Neutrophilia (PMNs)**
    - **Parasitic infection & Allergy** → **Eosinophilia** (*granule มี `major basic protein (MBP)` เป็นพิษต่อพยาธิ*)
    - **Certain viruses** (infectious mononucleosis, mumps, rubella) → **Lymphocytosis**

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (`Ans_57_Patho` Q29–Q30, Q33, Q35)

> [!WARNING]
> **จุดหลอกออกสอบซ้ำ:**
> - **Q29 (`Triple response of Lewis — Wheal mediator`):** ในสไลด์มีเพียงหัวข้อ `"Triple response of Lewis (Lewis, 1927)"` และในโจทย์เก่า `DTMU57` ตัวเลือกที่จำมามี `Bradykinin, Prostaglandin, IL-1, LTB₄` — เทียบตารางหน้า 52 **`Bradykinin`** คือตัวเดียวใน 4 ตัวเลือกนี้ที่เพิ่ม **vascular permeability** (ก่อ wheal) ขณะที่ทางสรีรวิทยาตัวหลักของ Triple response คือ **Histamine**
> - **Q30:** ลำดับต้องเป็น **`constrict → dilate → ↑ permeability → stasis`** (ห้ามสลับ `stasis` มาก่อน `dilate`!)
> - **Q33:** `"phagosome fuse กับ ribosome"` **ผิด!** ที่ถูกคือรวมกับ **`lysosome`** → `phagolysosome`!
> - **Q35:** Main cells secreting cytokines = **`Activated macrophages & T-lymphocytes`**!

---

## 2. Inflammatory Exudates, Chronic Inflammation & Granulomatous Inflammation

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Transudate vs Exudate & Outcome ของการอักเสบ)

เมื่อหลอดเลือดรั่ว ของเหลวที่ออกมานอกหลอดเลือดมี 2 แบบที่ต้องแยกให้ออก:

| คุณสมบัติ | Transudate | Exudate (`Acute Inflammatory Exudate`) |
| :--- | :--- | :--- |
| **ที่มา / กลไก** | ความดันในหลอดเลือด/แรงต้านออสโมติกเปลี่ยนแปลง (*ไม่ใช่การอักเสบหลัก*) | **Increased vascular permeability** จากการอักเสบ |
| **โปรตีน & เซลล์** | โปรตีนต่ำ, เซลล์น้อย | **โปรตีนสูง (รวม immunoglobulins)**, **fibrin** (high MW, filamentous, insoluble), **neutrophils จำนวนมาก**, macrophages/lymphocytes เล็กน้อย |

*(หมายเหตุ: หน้า 54 ของสไลด์เป็นภาพตารางเปรียบเทียบ; รายละเอียดส่วนประกอบด้านบนยึดตามหน้า 55)*

**ชนิดของ Inflammatory Exudate 5 ชนิด (ออกสอบ Q31!):**

| ชนิด Exudate | ลักษณะที่เห็น / ส่วนประกอบ | ตัวอย่างโรค / สาเหตุ |
| :--- | :--- | :--- |
| **1. Serous** | **ใส คล้ายน้ำ** (`clear, watery`), **เซลล์น้อย** | ตุ่มน้ำ (`vesicle`), แบคทีเรียที่สร้าง fibrinolysin, **viral infection**, **burns** |
| **2. Fibrinous** | **เหนียว ข้น สีขาวเหลืองคล้ายวุ้น** (`sticky, dense, yellowish-white`); **โปรตีนและเซลล์สูงกว่า serous**; eosinophilic **fibrin meshwork** | Pleuritis, **Pericarditis** *(Q31: สารสีขาวขุ่นที่หัวใจ = fluid + fibrin + some neutrophils!)*, Peritonitis, Arthritis, Meningitis |
| **3. Purulent / Suppurative** | **หนอง (`Pus`)** ข้นสีขาว–เหลือง; **neutrophils + fibrin + necrotic cells** | Bacterial & fungal infections (**Abscess formation** — โพรงหนองล้อมด้วย congested capillaries) |
| **4. Fibrinopurulent** | **ส่วนผสมของหนอง (`pus`) และ `fibrin`** | พบใน **Lab 10 (`fibropurulent membrane`, pyogenic granuloma)** |
| **5. Hemorrhagic** | **ปนเลือด** (`blood-stained`) จากหลอดเลือดถูกทำลาย | การบาดเจ็บรุนแรงของผนังหลอดเลือด |

**ผลลัพธ์ 4 ทางของ Acute Inflammation:** `(1) Resolution` (คืนสภาพสมบูรณ์) · `(2) Abscess` (เป็นฝี) · `(3) Scar / Repair` (พังผืด) · `(4) Progression → Chronic inflammation`

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (ดูภาพจริง `Pyogenic Granuloma` & `Foreign Body Granuloma`)

การแบ่งประเภท **Chronic Inflammation:**
1. **Non-specific chronic inflammation:** ตามหลัง acute inflammation ที่ไม่หายขาด เช่น `chronic peptic ulcer`, `chronic abscess`
2. **Specific (primary) chronic inflammation:** เกิดขึ้นเองแต่แรก (`de novo`) ต่อตัวกระตุ้นจำเพาะ (*Immunological:* Treponema, viruses, Mycobacteria, fungi, parasites, hypersensitivity, SLE, RA; *Non-immunological:* silica, talc, asbestos, beryllium)
3. **Granulomatous inflammation:** รูปแบบจำเพาะเพื่อ **"ล้อมกรอบ (`walls off`)"** ตัวกระตุ้นที่กำจัดยาก

#### 2.1 ภาพกับดักชื่อโรค — `Pyogenic Granuloma` (ไม่ใช่ True Granuloma! ออก Lab 10!)

![ภาพจุลพยาธิ Pyogenic granuloma แสดง Granulation tissue หลอดเลือดฝอยจำนวนมาก และแผ่น Fibrinopurulent membrane บนผิว จาก 04_Inflammation_2026 หน้า 98](../images/ch03_pyogenic_granuloma_membrane.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (พื้นเนื้อเยื่อด้านซ้ายบน — `Granulation tissue`):** เต็มไปด้วย **หลอดเลือดฝอยผนังบางสร้างใหม่จำนวนมาก** ภายในมีเม็ดเลือดแดงอัดแน่น ท่ามกลาง fibroblasts และเซลล์อักเสบ — **ไม่ใช่ true granuloma!** (เช่นเดียวกับ **`Apical granuloma`** ที่ปลายรากฟัน)
- **จุดที่ 2 (แถบหนาสีชมพู–ม่วงขอบล่าง — `Fibrinopurulent membrane`):** แผ่นที่ประกอบด้วย **เส้นใย `fibrin` + `neutrophils (PMNs)` จำนวนมาก + เศษเซลล์ตาย** คลุมบริเวณแผลหลุม (ulcerated surface)
- **จุดที่ 3 (เชื่อมโยง `DTMU57` Lab 10):** ตรงกับโจทย์จริงที่ถาม **"acute inflam เจอ WBC อะไร (Neutrophil + Macrophage) และลูกศรชี้แผ่นอะไร (`Fibropurulent membrane`)"**!

#### 2.2 `Foreign Body Granuloma` vs `Immune Granuloma` (ออกสอบ Q36!)

![ภาพจุลพยาธิ Foreign body granuloma แสดงวัตถุแปลกปลอมที่ไม่ละลายและ multinucleated giant cells ล้อมรอบ จาก 04_Inflammation_2026 หน้า 102](../images/ch03_foreign_body_granuloma.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ภาพ A — ลูกศรสีแดง):** **วัตถุแปลกปลอมที่ไม่ละลาย (`non-soluble foreign material`)** ขนาดใหญ่เกินกว่า phagocytosis เช่น ไหมเย็บ (`suture silk`), cosmetic fillers, หรือเศษพืช
- **จุดที่ 2 (ภาพ A & B — ลูกศรสีดำ):** **`Multinucleated giant cells`** (นิวเคลียสกระจายไม่เป็นระเบียบ) เข้ามาโอบล้อมและพยายามย่อยสลายวัตถุแปลกปลอม
- **จุดที่ 3 (จุดที่ขาดหายไป — ใช้แยกจาก TB!):** **ไม่มี significant lymphocyte cuffing และไม่มี `caseous necrosis`** (ต่างจาก Immune granuloma ของ TB ในบทที่ 04!)

| คุณสมบัติ | Immune Granuloma (*เช่น Caseating TB*) | Foreign Body Granuloma |
| :--- | :--- | :--- |
| **สาเหตุ** | เชื้อโรค/สารพิษที่กำจัดยาก + **T-cell mediated immunity** | วัตถุแปลกปลอมไม่ละลาย/ใหญ่เกิน phagocytosis (ไหมเย็บ `suture silk`, breast prosthesis, vascular graft, fillers, พืช) |
| **เซลล์และเนื้อเยื่อเด่น** | **Epithelioid macrophages** (สีชมพู อุดม ER/Golgi/vesicles) + **Multinucleated / Langhans' giant cells** + **วงล้อมของ Lymphocytes** + *(มักมี **Caseous necrosis** ใน TB)* | **Multinucleated giant cells** ล้อมวัตถุแปลกปลอม — **ไม่มี significant lymphocyte infiltration และไม่มี caseous necrosis!** |
| **ตัวอย่างโรค** | **TB (`M. tuberculosis`)**, Leprosy, Syphilitic gumma, Cat-scratch (*B. henselae*), Schistosomiasis, *H. capsulatum*, Blastomycosis, *Cryptococcus*, *Coccidioides*, **Sarcoidosis** *(non-caseating, unknown cause)* | **Suture granuloma**, Silicosis, Berylliosis, filler reaction |

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (`Ans_57_Patho` Q31–Q32, Q36, Lab 10–11)

> [!WARNING]
> **ข้อยกเว้นข้อควรระวัง (`04_Inflammation` หน้า 76):** แม้ neutrophils จะเป็น hallmark ของ acute inflammation แต่ chronic inflammation หลายชนิด **ยังพบ neutrophils จำนวนมากได้** หากยังมีเชื้อตกค้าง! (แต่ในข้อสอบ **Q32** เมื่อถามสิ่งที่**ไม่พบ**ใน chronic inflammation คำตอบคือ **PMNs / neutrophils**!)

- **Q31:** อักเสบหัวใจ สารสีขาวขุ่น = **`Fibrinous exudate` (`fluid, fibrin, some neutrophils`)**
- **Q36:** Foreign body granuloma = **`Multinucleated giant cell, no significant lymphocyte`** (อย่าตอบ caseous necrosis/Langhans' ซึ่งเป็นของ TB!)
- **Lab 11 (`Chronic inflammation`):** เซลล์ 2 ชนิด → **`Lymphocyte`, `Macrophage`** (หรือ `Plasma cell`)

---

## 3. Wound Healing, Extraction Socket & Complications (`05_Wound_Healing_2026`)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Mitotic Capacity, Resolution vs Fibrous Repair)

ความสามารถในการซ่อมแซมของอวัยวะขึ้นกับเปอร์เซ็นต์ `mitosis` ของเซลล์เนื้อเยื่อนั้น (ตัวเลขเสริมจากบท 05!):

| กลุ่มเซลล์ | เกณฑ์ Mitosis ในสไลด์บท 05 | ตัวอย่างสำคัญ |
| :--- | :--- | :--- |
| **Labile cells** | **`> 1.5%`** ของเซลล์อยู่ใน mitosis | Hematopoietic stem cells, basal cells of epithelium, เยื่อบุ GI / respiratory / urinary / reproductive |
| **Stable cells** | **`< 1.5%`** (หรือ `< 1 mitosis ต่อ 15,000 cells`) | Mesenchymal (*fibroblasts, osteoblasts, endothelial cells*) & Parenchymal (*liver, kidney, lung, pancreas, endocrine*) |
| **Permanent cells** | **ไม่มีการแบ่งตัวหลังคลอด** | Neurons, skeletal muscle, cardiac muscle |

- **Resolution (คืนสภาพสมบูรณ์):** เกิดเมื่อเสียหายเล็กน้อยและเซลล์แบ่งทดแทนได้ (เช่น sunburn, lobar pneumonia) — อาศัย **4 ขั้นตอน (ออก Q38!):**
  1. Neutralization/removal ของ chemical mediators
  2. Normalization ของ vascular permeability
  3. หยุด leukocyte emigration + **`Neutrophil apoptosis`** ของเซลล์ที่รั่วออกนอกหลอดเลือด!
  4. กำจัดของเหลว/เศษเซลล์ (lymphatic drainage & macrophage ingestion)
- **Repair (Fibrous repair):** หายโดยสร้าง **connective tissue (scar)** — สูญเสียหน้าที่บางส่วน เกิดเมื่อทำลายทั้ง parenchyma และ stroma (แผลผ่าตัดลึก, MI, cirrhosis)

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (3 ระยะ, Primary vs Secondary & Extraction Socket)

```mermaid
flowchart LR
    A["1. Inflammation Phase (Day 0-3): Hemostasis clot formation and Inflammation"] --> B["2. Proliferative Phase (Day 3-10+): Granulation tissue, Angiogenesis, Fibroblasts, Epithelialization"]
    B --> C["3. Maturation Phase (Weeks to Months): Remodeling, Collagen accumulation, Scar and Contraction"]
```

- **Granulation Tissue Formation** (ตัวกลางสำคัญ: **`TGF-β`** จาก platelets & macrophages) ต้องใช้ **4 องค์ประกอบ:**
  1. **Angiogenesis (Neovascularization)** — 4 ขั้น: ย่อย basement membrane/ECM → endothelial migration → endothelial proliferation → organization & maturation
  2. **Migration & proliferation of fibroblasts**
  3. **Deposition of ECM (collagen)**
  4. **Maturation & remodeling**
- **ลักษณะ Granulation Tissue:**
  - *Gross:* สีชมพูเข้ม/แดงอ่อน, นุ่ม, ชื้น, เป็นตุ่ม (**granular/bumpy** จาก punctate hemorrhages), เต้นตามชีพจร (`pulseful`), ไม่ปวด
  - *Histo:* **Highly vascular connective tissue** — new thin-walled capillaries + abundant fibroblasts + macrophages/lymphocytes
  - *วิวัฒนาการ:* Vascular granulation tissue → Fibrous granulation tissue → **Fibrous scar** (*fibroblast/vessels น้อย, dense collagen bundles มาก, สีซีด avascular*)
- **Epithelialization:** 24 ชม.แรก basal cells หนาตัว ยืดตัว แยกจาก BM และเคลื่อนคลุมเป็น monolayer
- **Remodeling:** เพิ่ม **tensile strength**, แทนที่ fibronectin ด้วย collagen, dehydration → **crosslinkage** และเรียงตัวขนานผิวหนัง

| คุณสมบัติ | Primary (First) Intention | Secondary Intention |
| :--- | :--- | :--- |
| **ขอบแผล / การสูญเสียเนื้อ** | ขอบชิดกัน (**apposed edges**), สูญเสียน้อย | ขอบแยกห่าง (**separated edges**), **สูญเสียเนื้อเยื่อมาก** |
| **ตัวอย่าง** | แผลผ่าตัดสะอาดไม่ติดเชื้อ (**clean, uninfected surgical incision**) | Infarction, ulcer, abscess, แผลใหญ่, **แผลถอนฟัน (`extraction wound`)** |
| **การหายเด่น** | **Epithelial regeneration** เด่นกว่า fibrosis: **24 ชม.** Neutrophils เข้า fibrin clot, basal cell เริ่ม mitosis; **3–7 วัน** Macrophages แทน PMNs, เกิด granulation tissue, เยื่อบุบางคลุมครบ; **หลายสัปดาห์** Collagen สะสม หลอดเลือดลดลง ไร้เซลล์อักเสบ | ต่างจาก Primary **3 ประการ:** 1. **Large tissue defect** (debris, exudate, fibrin มาก) · 2. **Granulation tissue ปริมาณมากกว่ามาก** · 3. **มี `Wound contraction`** |

#### ภาพจริงทันตกรรม: `Extraction Socket Healing` (Secondary Intention!)

![ภาพจุลพยาธิการหายของเบ้าฟันถอน 24-48 ชั่วโมง แสดงก้อนเลือด BC และเศษเอ็นยึดปริทันต์ RP จาก 05_Wound_Healing_2026 หน้า 49](../images/ch03_extraction_socket_healing.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ก้อนสีแดงเข้ม–ม่วงกลางเบ้าฟัน — `BC = Blood Clot`):** ทันทีหลังถอนฟันเลือดเต็มเบ้าฟันและแข็งตัวเป็นลิ่มเลือด (ปลายหลอดเลือดใน PDL ปิดตัว) โดยมี **thick fibrin layer** คลุมผิวบนของลิ่มเลือด
- **จุดที่ 2 (เนื้อเยื่อขอบด้านข้าง — `RP = Remnants of PDL`):** ภายใน **24–48 ชั่วโมง** หลอดเลือดในเศษ PDL ขยายตัวและคั่งเลือด (**vasodilation & engorgement**) และมีเม็ดเลือดขาว (**leukocytes**) เคลื่อนมาล้อมรอบลิ่มเลือด
- **จุดที่ 3 (ลำดับการหายต่อเนื่อง):** Fibroblasts & endothelial cells จาก `RP` แทรกเข้า `BC` เกิด granulation tissue + epithelialization + **alveolar bone crest เกิด osteoclastic resorption** (ขอบมนลง) + สร้าง **young trabeculae of osteoid** ตามผนังรอบเบ้าฟัน (*ภาพรังสีติดตามการสร้างกระดูกต่อเนื่อง `2 สัปดาห์ → 14 เดือน`*)

#### ภาวะแทรกซ้อนของการหายของแผล (Complications — ออกสอบ Q40!)
1. **Deficient scar formation:** **`Wound dehiscence`** (แผลปริแยก), **`Ulceration`**
2. **Excessive contraction:** **`Wound contracture`** (แผลหดรั้งสั้นผิดปกติ เช่น บริเวณข้อต่อ → จำกัดการเคลื่อนไหว)
3. **Excessive scar formation:** (*เกิดเฉพาะแผลลึกถึง **`reticular dermis`**! — บาดแผลตื้นไม่เคยเกิด keloid หรือ hypertrophic scar*)

| คุณสมบัติ | Hypertrophic Scar | Keloid |
| :--- | :--- | :--- |
| **ขอบเขตการโต** | **ไม่เกินขอบแผลเดิม** (`confined to wound boundaries`) | **ลามเลยขอบแผลเดิม** (`extends beyond borders`) |
| **การยุบตัว / กลับเป็นซ้ำ** | **อาจยุบลงได้เองบางส่วน (`partial spontaneous resolution`)** | **มักไม่ยุบเอง** และ **มักกลับเป็นซ้ำหลังตัดออก** |
| **กลุ่มเสี่ยง / สาเหตุพบบ่อย** | พบบ่อยหลัง **thermal injury (แผลไฟไหม้น้ำร้อนลวก)** | พบบ่อยในคนผิวดำ (`often seen in Blacks`) |
| **จุลพยาธิ (Collagen)** | **Keloidal collagen น้อย**, hyalinized collagen ปริมาณน้อย, หลอดเลือดค่อนข้างน้อย | **Thick eosinophilic (hyalinizing) collagen bundles = `"keloidal collagen"`**, hyalinized collagen & หลอดเลือดมาก |

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (`Ans_57_Patho` Q29–Q40, Lab 10–12)

| ข้อ | ประเด็นที่ถาม | เฉลยหลัก | วิเคราะห์ตัวหลอก |
| :--- | :--- | :--- | :--- |
| **Q29** | Triple response of Lewis: wheal mediator | **`Bradykinin`** *(ในชุดตัวเลือกที่จำได้; ดูหมายเหตุในหัวข้อ 1)* | Prostaglandin = pain/vasodilation; IL-1 = fever/retraction; LTB₄ = chemotaxis |
| **Q30** | ลำดับ vascular & cellular event | **`constrict → dilate → ↑ permeability → stasis`** | อย่าสลับ stasis มาก่อน dilation หรือ ↑ permeability |
| **Q31** | หัวใจอักเสบ สารสีขาวขุ่น | **`fluid, fibrin, some neutrophils`** (`Fibrinous exudate`) | `"fluid, few WBCs"` = serous exudate |
| **Q32** | **ไม่พบ**ใน chronic inflammation | **PMNs / Neutrophils** (*multilobe nucleus, pale eosinophilic cytoplasm*) | Fibrosis, mononuclear infiltrate, vascular proliferation ล้วนพบใน chronic |
| **Q33** | Phagocytosis ข้อที่**ผิด** | **`phagosome fuse กับ ribosome`** | ที่ถูกต้องคือรวมกับ **`lysosome`** → `phagolysosome` |
| **Q35** | Main cells secreting cytokines | **`Activated macrophages & T-lymphocytes`** | Plasma cell สร้าง Ab; Neutrophil เน้น phagocytosis |
| **Q36** | Foreign body granuloma histo | **`Multinucleated giant cell, no significant lymphocyte`** | Caseous necrosis + Langhans' giant cell = TB (immune granuloma) |
| **Q38** | Resolution ของ acute inflammation | **`Neutrophil apoptosis`** | Angiogenesis & fibroblast proliferation = fibrous repair (ไม่ใช่ resolution!) |
| **Q39** | แผลหายช้าจากขาดคอลลาเจน | **`Vitamin C deficiency`** *(ข้อสอบเก่าใน `Ans_57_Patho` — ไม่พบคำนี้โดยตรงในข้อความสไลด์ปี 2026)* | Hyperthyroid / Fe เกิน / Hypercalcemia ไม่ใช่สาเหตุหลักของการขาด collagen |
| **Q40** | Hypertrophic scar ต่างจาก Keloid | **`Regress over time & remain confined in same area`** | Extend over wound margin = Keloid |
| **Lab 10–12** | Acute / Chronic / Wound Healing | Lab 10: Neutrophil + `Fibropurulent membrane` · Lab 11: Lymphocyte, Macrophage · Lab 12: Endothelial cell → `Granulation tissue` (`angiogenesis`) | แยกภาพ `granulation tissue` (capillaries เยอะ) กับ `scar` (collagen ทึบ) |
