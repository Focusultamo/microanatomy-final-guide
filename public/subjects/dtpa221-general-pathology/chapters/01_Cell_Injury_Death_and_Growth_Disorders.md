# บทที่ 01: Cell Injury, Cell Death & Disorders of Cell Growth (+ Lab 1 & Quiz 1)

> **ผู้สอน:** Prof. Dr. Sopee Poomsawat (Department of Oral and Maxillofacial Pathology)
> **แหล่งอ้างอิง:** `01_Cell_Injury_Death_2026`, `02_Disorders_Cell_Growth_2026`, `Lab1_Disorder_Cell_Growth`, **`Quiz1_Disorder_Cell_Growth` (`Quiz : Lab. Disorders of cell growth_2569`)**, และ `Ans_57_Patho` (Q1–Q8, Lab 1–3)

---

## 1. การตอบสนองของเซลล์ การย้อม H&E และ Reversible vs Irreversible Injury

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (จากเซลล์ปกติสู่การบาดเจ็บ)

เซลล์ปกติอยู่ในภาวะสมดุล (**Homeostasis**) โดยมี **เยื่อหุ้มเซลล์ปกติ**, **`Na⁺/K⁺ pump` ปั๊ม `Na⁺` ออกนอกเซลล์ตลอดเวลา** (ควบคุมปริมาตรน้ำภายใน), และ **ไมโทคอนเดรีย** รูปไข่/ซิการ์ที่มี `cristae` เรียงตัวแน่นเพื่อผลิต `ATP` — เมื่อมีสิ่งกระตุ้นมากระทบ เซลล์จะมีทางเลือกตามระดับความรุนแรงและระยะเวลา:

```mermaid
flowchart TD
    A["Normal Cell (Homeostasis)"] -->|"Increased demand or mild stress"| B["Adapted Cell: Hyperplasia, Hypertrophy, Atrophy, Metaplasia"]
    B -->|"Persistent stimulus"| C["Dysplasia (Abnormal differentiation and maturation)"]
    A -->|"Mild or transient injury"| D["Reversibly Injured Cell: Swelling, Fatty change"]
    D -->|"Stimulus removed"| A
    D -->|"Severe or persistent stimulus"| E["Irreversibly Injured Cell and Cell Death"]
    A -->|"Severe injury (unable to adapt)"| E
    E --> F["Necrosis (Coagulative, Liquefactive, Caseous)"]
    E --> G["Apoptosis (Programmed cell death)"]
    C -->|"Further mutation (e.g. ionizing radiation)"| H["Neoplastic Cell"]
```

- **สาเหตุหลักของการบาดเจ็บของเซลล์ (7 Causes of Cell Injury):**
  1. **Oxygen deprivation (Hypoxia / Ischemia):** เลือดไปเลี้ยงไม่พอ, โลหิตจาง (anemia), พิษ `CO poisoning`
  2. **Physical agents:** แรงกระแทก (trauma), ความร้อน, ความเย็น, ไฟฟ้าช็อต
  3. **Chemical agents:** ยา, สารพิษ (arsenic, cyanide)
  4. **Microbial agents:** แบคทีเรีย (เช่น สาเหตุ dental caries), ไวรัส, ปรสิต, เชื้อรา
  5. **Immunologic reactions:** โรคภูมิแพ้, โรคแพ้ภูมิตัวเอง (autoimmune diseases)
  6. **Genetic defects:** Down's syndrome, sickle cell anemia
  7. **Nutritional imbalances:** การขาดโปรตีนและพลังงาน (protein-calorie deficiency)

- **การย้อมสี `H&E` พื้นฐานที่ต้องแม่นก่อนอ่านสไลด์:**

| สีย้อม | คุณสมบัติทางเคมี | จับกับอะไร | สีที่ได้ | ตัวอย่างโครงสร้าง |
| :--- | :--- | :--- | :--- | :--- |
| **Hematoxylin** | ย้อมสารที่เป็นกรด (`acid`) | `DNA`, `RNA` | **น้ำเงิน–ม่วง (Blue)** | **Nucleus** ของเซลล์ |
| **Eosin** | ย้อมสารที่เป็นด่าง (`base`) | โปรตีนส่วนใหญ่ | **แดง–ชมพู (Red-pink)** | **Cytoplasm** ของเซลล์ |

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (Reversible → Irreversible & Accumulation)

1. **ระยะย้อนกลับได้ (Reversible Injury):**
   - ขาดออกซิเจน/สิ่งกระตุ้นอ่อน → `ATP` ลด → **`Na⁺/K⁺ pump` ล้มเหลว** → `Na⁺` และน้ำไหลเข้าเซลล์ → **`Cellular swelling`** (เป็น **1st manifestation** ของการบาดเจ็บแทบทุกชนิด! เรียกอีกชื่อได้แก่ *hydropic degeneration, vacuolar degeneration, balloon degeneration, cloudy swelling*)
   - ระดับ **EM** เห็น **Mitochondria บวมและกลมขึ้น (`swollen & round`) และ `cristae` ลดลง**, `rER disaggregation` (polyribosomes หลุดแยกตัว), `microvilli` หาย, `membrane blebs`, และ `chromatin clumping`
2. **การสะสมสารภายในเซลล์ (Intracellular Accumulations — Sublethal & Sustained):**
   - เกิดทั้งใน cytoplasm, organelles (โดยเฉพาะ **lysosome**) หรือ nucleus ทั้งสาร endogenous และ exogenous (triglycerides, proteins/Ig, glycogen, hemosiderin/melanin, carbon)

| สารที่สะสม | ลักษณะ / สาเหตุหลัก | อวัยวะที่พบบ่อย |
| :--- | :--- | :--- |
| **Fatty change (Triglycerides)** | สาเหตุพบบ่อยที่สุด: **Alcohol abuse** (เพิ่มการปล่อย fatty acid จากเนื้อเยื่อ + ลดโปรตีนสำหรับ conjugate กับ fatty acid ในตับ); สาเหตุอื่น: protein malnutrition, DM, obesity; ภายใน hepatocyte เห็นหยดไขมันขนาดต่างๆ (เทียบลักษณะ *Foie gras*) | **ตับ (บ่อยที่สุด)**, หัวใจ, กล้ามเนื้อลาย, ไต |
| **Lipofuscin ("wear & tear pigment")** | สารประกอบไขมัน+โปรตีนจาก peroxidation ของ polyunsaturated lipids ของเยื่อหุ้มเซลล์ เกี่ยวข้องกับ**อายุ**; **ไม่มีผลเสียต่อการทำงานของเซลล์**; พบใน autophagolysosome | หัวใจ, ตับ, สมอง (**Gross: `Brown atrophy`**) |

3. **จุดเปลี่ยนย้อนกลับไม่ได้ (Irreversible Injury):**
   - **`Intracellular Ca²⁺` เพิ่มสูงขึ้นอย่างมาก** → กระตุ้นเอนไซม์ทำลายตัวเอง **3 ชนิด**:
     1. **Phospholipase** → ทำลายเยื่อหุ้มเซลล์ (**membrane damage / rupture**)
     2. **Proteinase** → ทำลายโครงร่างเซลล์ (**cytoskeletal disassembly**)
     3. **Endonuclease** → ทำลายนิวเคลียส (**nuclear changes 3 ระยะ: `Pyknosis` → `Karyorrhexis` → `Karyolysis`**)

| ระดับการตรวจ | Reversible Injury | Irreversible Injury / Cell Death |
| :--- | :--- | :--- |
| **Light Microscope (LM)** | **Cellular swelling** (*hydropic / vacuolar / balloon degeneration / cloudy swelling*) เช่น ในโรคสุกใส `VZV`; **Fatty change** (สะสม triglyceride ในตับ) | **Nuclear changes 3 ระยะ:** 1. **Pyknosis** (หดเล็ก ติดสีเข้มจัด) → 2. **Karyorrhexis** (แตกเป็นชิ้นเล็กๆ) → 3. **Karyolysis** (สลาย/จางหายไป); แยกเป็น **Necrosis** หรือ **Apoptosis** |
| **Electron Microscope (EM)** | **Mitochondria บวมกลม (`swollen & round`), `cristae` ลดลง**; **rER disaggregation** (polyribosome หลุด); **Microvilli หายไป** (ชัดในท่อไต); **Membrane blebs**; **Clumping of nuclear chromatin** | เยื่อหุ้มเซลล์แตก (**plasma membrane rupture**); DNA แตกสลายถาวรและเอนไซม์ย่อยเซลล์ทำงาน |

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (Injury & `Ans_57_Patho` Q1, Q4)

> [!WARNING]
> **จุดหลอกสำคัญใน `Ans_57_Patho` Q1 & Q4:**
> - **Q1 (`irreversible reaction`):** เฉลยคือ **`Intracellular Ca²⁺ เพิ่ม`** — ระวังตัวหลอก `"Mitochondria หด"` (ผิด! ใน reversible injury mitochondria **บวมและกลมขึ้น + cristae ลดลง** ไม่ใช่หด!), `"membrane irregularities / blebs"` และ `"chromatin clumping"` เป็น **reversible** ทั้งหมด!
> - **Q4 (`ข้อใดผิด`):** `Na⁺ เข้าเซลล์ = reversible` (ถูก!), `สมองขาดเลือด = liquefactive` (ถูก!), `ไตขาดเลือด = coagulative` (ถูก!), **`Fungal infection: พบเซลล์ที่มี eosinophil granule` = ผิด!** เพราะ **Eosinophil** เด่นใน **parasitic infection & IgE allergy** ไม่ใช่เชื้อรา!

---

## 2. การตายของเซลล์: Necrosis vs Apoptosis

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (ตายแบบพังทลาย vs ฆ่าตัวตายอย่างมีระเบียบ)

เมื่อเซลล์บาดเจ็บเกินจุดย้อนกลับได้ (irreversible injury) จะตายได้ 2 เส้นทางใหญ่ที่ต่างกันโดยสิ้นเชิง:
- **Necrosis:** การตายจากพยาธิสภาพที่ควบคุมไม่ได้ เยื่อหุ้มเซลล์แตก (**rupture**) สารภายในรั่วออกไปกระตุ้น **acute inflammation** (อ้างอิง `01_Cell_Injury_Death_2026` หน้า 7: `PMNs` เคลื่อนชิดผนังหลอดเลือด **margination** → แทรกตัวออกสู่เนื้อเยื่อ **emigration**)
- **Apoptosis ("falling off"):** โปรแกรมฆ่าตัวตายที่ควบคุมอย่างเข้มงวดด้วยเอนไซม์ภายในเซลล์ ทั้งในภาวะ **physiologic** (กำจัดเซลล์ที่ไม่จำเป็น เช่น พังผืดนิ้วตัวอ่อน/หางลูกอ๊อด) และ **pathologic** (กำจัดเซลล์ที่ DNA เสียหาย เช่น หลังฉายรังสี) — **เยื่อหุ้มเซลล์ไม่แตก!**

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (ดูภาพจริงควบคู่)

#### 2.1 รูปแบบของ Necrosis 3 ชนิดหลัก — เริ่มจาก **Coagulative Necrosis**

![ตัวอย่าง Coagulative necrosis ในไต แสดงเนื้อตายรูปสามเหลี่ยมซีดแน่นและภาพจุลพยาธิ ghost outline เทียบไตปกติ จาก 01_Cell_Injury_Death_2026 หน้า 8](../images/ch01_coagulative_necrosis_kidney.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ภาพซ้ายสุด — Gross kidney infarct):** เนื้อเยื่อตายจากการขาดเลือดมีรูปร่าง **สามเหลี่ยมลิ่ม (`wedge-shaped infarction`)** ลักษณะ **แน่นและซีด (`firm & pale`)**
- **จุดที่ 2 (ภาพกลาง — Damaged kidney, Fig. 1.13):** **นิวเคลียสหายไปหมด** ไซโทพลาซึมติดสีชมพูเข้มขึ้นเล็กน้อย (eosinophilic) แต่ **โครงร่างเซลล์และรูปร่าง glomerulus/tubules ยังคงอยู่ครบ (`"a ghost outline"`)**
- **จุดที่ 3 (ภาพขวาสุด — Normal kidney, Fig. 1.12):** เทียบกับเนื้อไตปกติจะเห็นนิวเคลียสสีม่วงน้ำเงิน (`Hematoxylin`) หนาแน่นชัดเจนทั่วทั้ง glomerulus และท่อไต

```mermaid
flowchart LR
    A["Cell Necrosis"] --> B["Coagulative Necrosis"]
    A --> C["Liquefactive Necrosis"]
    A --> D["Caseous Necrosis"]
    B --> B1["Firm and pale, intact ghost outline, lost nuclei (Kidney infarct, MI)"]
    C --> C1["Liquid jelly-like mass, cystic cavity or pus (Brain infarct, Abscess)"]
    D --> D1["Soft white cream-cheese, amorphous debris plus granuloma (Oral TB)"]
```

| ชนิดของ Necrosis | กลไก / ลักษณะ Gross | ลักษณะทางจุลพยาธิ (LM) | ตัวอย่างคลาสสิก |
| :--- | :--- | :--- | :--- |
| **Coagulative necrosis** | เนื้อเยื่อตาย **แน่นและซีด (`firm & pale`)** มักเป็นรูปสามเหลี่ยมลิ่ม (**wedge-shaped infarction**) | **นิวเคลียสหายไป**, cytoplasm ติดสีชมพูเข้มขึ้น แต่ **โครงร่างเซลล์และสถาปัตยกรรมเนื้อเยื่อยังอยู่ (`"a ghost outline"`)** | **Kidney infarction**, Acute myocardial infarction |
| **Liquefactive necrosis** | การย่อยสลายเซลล์ตายกลายเป็น**ของเหลวข้นคล้ายวุ้น (`liquid jelly-like mass`)** | **สมอง:** โพรงถุงน้ำ (**cystic cavity**) บรรจุของเหลวและเศษเซลล์ตาย; **ฝี (Abscess):** โพรงบรรจุ **neutrophils (PMNs)** จำนวนมาก | **Brain / Cerebral infarction**, **Abscess** |
| **Caseous necrosis** (*caseous = cheese*) | นุ่ม สีเหลือง–ขาว เหมือน **ครีมชีส (`soft & white like cream cheese`)** | **เศษเนื้อตายไร้โครงสร้าง (structureless, amorphous granular debris)** ล้อมรอบด้วย **granulomatous inflammation** + multinucleated / **Langhans' giant cells** | **Pulmonary & Oral Tuberculosis** (แผลเรื้อรังที่เหงือก) |

#### 2.2 กลไก Apoptosis (Intrinsic vs Extrinsic Pathways)

![แผนภาพกลไก Apoptosis ทั้ง 2 เส้นทาง Intrinsic และ Extrinsic สู่ Executioner caspases และ Apoptotic bodies จาก 01_Cell_Injury_Death_2026 หน้า 9](../images/ch01_apoptosis_pathways.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ฝั่งซ้าย — Mitochondrial / Intrinsic pathway):** กระตุ้นจากการขาด growth factor, **DNA damage (รังสี/สารพิษ)** หรือ ER stress → ตัดสินจากสมดุลระหว่าง **Pro-apoptotic (`Bad, Bak / Bax`)** กับ **Anti-apoptotic (`Bcl-2, Bcl-x`)** → ปล่อย `cytochrome c` จากไมโทคอนเดรีย
- **จุดที่ 2 (ฝั่งขวา — Death receptor / Extrinsic pathway):** การจับกันของ `Fas` หรือ `TNF receptor` → adapter proteins → `initiator caspases`
- **จุดที่ 3 (จุดรวมและผลลัพธ์ด้านล่าง):** ทั้งสองเส้นทางบรรจบที่ **`"executioner" caspases`** → `endonuclease activation` (DNA fragmentation) + สลาย cytoskeleton → **เซลล์หดตัวแยกเป็น `apoptotic bodies` โดยเยื่อหุ้มเซลล์ไม่แตก** แล้วถูก `phagocyte` กลืนกินอย่างสะอาด!

| คุณสมบัติ | Necrosis | Apoptosis |
| :--- | :--- | :--- |
| **ธรรมชาติของกระบวนการ** | การตายจากการบาดเจ็บ/พยาธิสภาพที่ควบคุมไม่ได้ | **Programmed suicide pathway** ("falling off") ควบคุมอย่างเข้มงวดด้วยเอนไซม์ในเซลล์ |
| **สาเหตุ** | พยาธิสภาพเท่านั้น (hypoxia, toxin, infection) | 1. **Physiologic:** กำจัดเซลล์ที่ไม่จำเป็น รักษาจำนวนเซลล์คงที่ · 2. **Pathologic:** กำจัดเซลล์ที่ DNA เสียหายหรือบาดเจ็บเกินซ่อมแซม |
| **กลไกสัญญาณ** | ATP หมด / `Ca²⁺ ↑` → phospholipase, proteinase, endonuclease | **Intrinsic & Extrinsic pathways** → **executioner caspases** (`Bad, Bak` vs `Bcl-2, Bcl-x`) |
| **เยื่อหุ้มเซลล์ (Plasma membrane)** | **แตก (`rupture`)** → ปล่อยสารกระตุ้น acute inflammation | **ไม่แตก (`intact`)** → เซลล์หดตัว (cell shrinkage) แตกเป็น **`apoptotic bodies`** |
| **นิวเคลียส** | Pyknosis → Karyorrhexis → Karyolysis | Nuclear shrinkage & **fragmentation** |
| **ตัวอย่างทางช่องปาก** | Infarction, Abscess, Oral TB | **`Civatte bodies`** (round, hyaline, eosinophilic bodies) ในชั้นลึกของเยื่อบุ **Oral Lichen Planus (OLP)** *(สไลด์หมายเหตุว่าไม่ได้เกิดจาก apoptosis เพียงอย่างเดียว แต่อาจร่วมกับกระบวนการ keratinization และ cell death ชนิดอื่น/necrosis)* |

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (Necrosis/Apoptosis & `Ans_57_Patho` Q3–Q4)

> [!TIP]
> **เฉลยจับไต๋ `Ans_57_Patho` Q3:** "ฉายรังสีแล้วก้อนมะเร็งขนาดเล็กลง **ไม่พบ**อะไร?" → รังสีทำให้ DNA เสียหายและชักนำเซลล์มะเร็งเข้าสู่ **Apoptosis** จึงพบ *apoptotic body*, *nuclear fragmentation*, *shrunken nucleus* ได้ แต่ **จะไม่พบ `plasma membrane rupture`**!

- เทียบโจทย์ **Q4** ให้เร็วในห้องสอบ: `"loss of blood of brain"` → **Liquefactive necrosis** (เสียนิวเคลียส **และเสีย** cell membrane) ต่างจาก `"loss of blood of kidney"` → **Coagulative necrosis** (เสียนิวเคลียส **แต่คง** cell outline/membrane)!

---

## 3. การปรับตัวของเซลล์และโรคการเจริญเติบโตผิดปกติ (Cellular Adaptations, Lab 1 & Quiz 1)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (ความสามารถในการแบ่งตัวของเซลล์ 3 กลุ่ม)

ก่อนจะแยกได้ว่าอวัยวะที่ "ใหญ่ขึ้น" เป็น **`Hypertrophy`** หรือ **`Hyperplasia`** ต้องถามก่อนว่าเซลล์นั้นแบ่งตัวได้หรือไม่!

| กลุ่มเซลล์ | ระยะ `G₀` / ความสามารถในการแบ่งตัว | ตัวอย่างเซลล์ / เนื้อเยื่อ | รูปแบบการเพิ่มขนาดที่เกิดได้ |
| :--- | :--- | :--- | :--- |
| **Labile** (*intermitotic*) | **`G₀` สั้น** แทบจะอยู่ใน mitotic cycle ตลอดเวลา | Hematopoietic stem cells, basal cells ของเยื่อบุผิว, germ cells | **Hyperplasia** (หลัก) |
| **Stable** (*reversibly postmitotic*) | **`G₀` ยาว** ปกติพักตัว แต่แบ่งตัวเร็วเมื่อถูกกระตุ้น | **ตับ, ไต, ปอด**, osteoblast, fibroblast, endothelial cell | **Hyperplasia** (หลัก) |
| **Permanent** (*irreversibly postmitotic*) | **ไม่มีการแบ่งตัว (`None G₀`)** | **Neurons**, ganglion cells, **cardiac muscle**, **skeletal muscle** | **Hypertrophy** เท่านั้น (*เพิ่มจำนวนไม่ได้*) |

จำแนกความผิดปกติการเจริญเติบโตเป็น **3 กลุ่ม** ตามสไลด์ `02_Disorders_Cell_Growth_2026`:
1. **Abnormal growth (ขนาด/จำนวน):** `Atrophy`, `Hypertrophy`, `Hyperplasia`
2. **Abnormal differentiation:** `Metaplasia`
3. **Abnormal differentiation & maturation:** `Dysplasia`

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (5 การปรับตัว + ภาพจริง `Fibrous Dysplasia` & `Epithelial Dysplasia`)

| การปรับตัว | นิยาม | กลไก / เซลล์ที่เกิด | ตัวอย่าง Physiologic | ตัวอย่าง Pathologic & ช่องปาก |
| :--- | :--- | :--- | :--- | :--- |
| **Atrophy** | **ขนาดอวัยวะ/เนื้อเยื่อลดลง** | ขนาดเซลล์เล็กลง **หรือ** จำนวนเซลล์ลดลง | ต่อมไทมัสฝ่อหลังวัยรุ่น (thymic atrophy), สมองฝ่อตามวัย (loss of neurons, อายุ 82 vs 36 ปี) | กล้ามเนื้อลายฝ่อเมื่อขาดประสาทสั่งการ (denervation → *small, angulated fibers*); **Atrophic epithelium ใน Oral Lichen Planus (OLP)** → **Desquamative gingivitis** (เหงือกแดง) |
| **Hypertrophy** | **ขนาดเนื้อเยื่อใหญ่ขึ้นจาก "ขนาดเซลล์แต่ละเซลล์ใหญ่ขึ้น"** | เพิ่ม cytoplasm & organelles — เกิดใน **Permanent cells** | กล้ามเนื้อลายนักวิ่งมาราธอน (regular exercise) | **Left ventricular cardiac hypertrophy** (ผนังหนา ช่องหัวใจแคบลง); *หมายเหตุในสไลด์: prostatic hypertrophy (เชื่อว่าเกี่ยวกับ testosterone)* |
| **Hyperplasia** | **ขนาดเนื้อเยื่อใหญ่ขึ้นจาก "จำนวนเซลล์เพิ่มขึ้น"** | เพิ่ม mitotic division — กลไกหลักใน **Labile & Stable cells** | เต้านมโตช่วงวัยรุ่น (breast hyperplasia at puberty) | **Thyroid hyperplasia** (Goiter/Graves' จาก TSH); **Fibrous hyperplasia** (*irritation fibroma, epulis fissuratum*) จากฟันปลอม/หินปูน; **Pyogenic granuloma / Pregnancy tumor** (progesterone); **Hyperkeratosis / Frictional keratosis** (linea alba, ฟันปลอมกัด, ตาปลา/corn); **Chronic hyperplastic candidiasis**; **Pseudoepitheliomatous hyperplasia** (rete ridges ยาวคล้ายมะเร็ง!) |
| **Metaplasia** | **เซลล์ที่โตเต็มวัยชนิดหนึ่งถูกแทนที่ด้วยเซลล์โตเต็มวัยอีกชนิดหนึ่ง** | เปลี่ยน differentiation ตอบสนองต่อ**การระคายเคืองเรื้อรัง** | — | **Epithelial — Squamous:** หลอดลมผู้สูบบุหรี่ (*pseudostratified ciliated columnar → stratified squamous*); **Epithelial — Glandular:** หลอดอาหารจาก `GERD` (*non-keratinizing squamous → columnar with goblet cells*); **Mesenchymal:** Osseous metaplasia ใน scar; **Fibrous dysplasia** ในขากรรไกร |
| **Dysplasia** | ความผิดปกติทั้ง **Differentiation และ Maturation** | เกณฑ์ 4 ข้อของ epithelial dysplasia | — | **Epithelial dysplasia** (รอยโรคก่อนมะเร็ง — *บางกรณีถดถอยได้ หากกำจัดสิ่งกระตุ้น*) |

#### 3.1 เจาะลึก `Fibrous Dysplasia` (Mesenchymal Metaplasia — ออก Quiz 1 & Q8!)

![ภาพจุลพยาธิ Fibrous dysplasia แสดง trabeculae ของ woven bone รูปตัว C/S (Chinese letter) ท่ามกลาง fibrous connective tissue stroma จาก 02_Disorders_Cell_Growth_2026 หน้า 8](../images/ch01_fibrous_dysplasia_woven_bone.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (พื้นหลังสีชมพู–ม่วงลายเส้น — `Fibrous connective tissue stroma`):** กระดูกขากรรไกรปกติถูกแทนที่ด้วยเนื้อเยื่อเกี่ยวพันที่มี **fibroblasts จำนวนมาก** เรียงตัวเป็นปื้น (cellular fibrous CT)
- **จุดที่ 2 (แผ่นทึบสีชมพูโค้ง — `Woven bone`):** Trabeculae ของ **woven bone** (และ osteoid/calcified bone) บาง โค้ง ไม่เป็นระเบียบ คล้ายตัว **`C`** หรือ **`S`** หรืออักษรจีน เรียกว่า **`"Chinese Letter" appearance`**
- **จุดที่ 3 (ภาพรังสีและคลินิกที่ต้องรู้คู่กัน):** คลินิกพบขากรรไกร (เช่น maxilla) บวมโตข้างเดียว; ภาพรังสี **`Ground-glass appearance`** (ฝ้ากระจกขุ่นๆ แทนที่จะเห็น trabecular pattern ปกติ)

> [!WARNING]
> **ข้อยกเว้นของคำว่า `"dysplasia"` ในช่องปาก (ออกสอบเป็นกับดัก!):** คำว่า dysplasia ควรใช้เฉพาะรอยโรคที่มีความผิดปกติของนิวเคลียสและไซโทพลาซึมตามเกณฑ์ 4 ข้อ **แต่ 3 โรคต่อไปนี้มีชื่อ `"dysplasia"` โดยไม่มี atypia แบบมะเร็ง:**
> 1. **Fibrous dysplasia**
> 2. **Periapical cemental dysplasia**
> 3. **Florid osseous dysplasia**

#### 3.2 เจาะลึก `Epithelial Dysplasia` (เกณฑ์ 4 ข้อ — ออก Quiz 1 & Q2!)

![ภาพจุลพยาธิ Epithelial dysplasia แสดง abnormal mitosis และความผิดปกติของนิวเคลียสในชั้น prickle cell layer จาก 02_Disorders_Cell_Growth_2026 หน้า 10](../images/ch01_epithelial_dysplasia_mitosis.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ก้อนวงใสมีโครมาตินแตกกระจาย — `Abnormal mitosis` ด้านขวาล่าง):** พบการแบ่งตัว (**mitotic figure**) ผิดปกติขึ้นไปอยู่ในชั้นบน (**suprabasal / `prickle cell layer`**) แทนที่จะอยู่เฉพาะ `basal layer`
- **จุดที่ 2 (เซลล์รอบชั้น basal และ spinous — `Nuclear abnormality`):** นิวเคลียสโตขึ้น (**`increased N:C ratio`**), ติดสีม่วงเข้มจัด (**`hyperchromatism`**), โครมาตินจับกลุ่มหยาบ (**coarse clumping**), เยื่อหุ้มนิวเคลียสหนาไม่เรียบ (**thickening, wrinkling**)
- **จุดที่ 3 (ภาพรวมการเรียงชั้น — `Disordered maturation`):** การเรียงตัวจากชั้น basal → granular → keratinized เสียระเบียบ ขาดการสุกตามลำดับ — **เกณฑ์ครบ 4 ข้อของ Epithelial Dysplasia คือ:** (1) Nuclear abnormality, (2) Cytoplasmic abnormality (ขาด keratin ใน squamous / ขาด mucin ใน glandular), (3) Increased rate of cell multiplication (mitosis สูงขึ้นถึงชั้นบน), และ (4) Disordered maturation (**premature / individual cell keratinization ในชั้น `stratum spinosum`**)

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (`Lab 1`, `Quiz 1_2569`, `Ans_57_Patho` Q2, Q6–Q8, Lab 1–3)

#### ก) ศัพท์จุลพยาธิประจำ `Lab 1` (ต้องตอบได้ใน Lab Spotter!)

| คำศัพท์ | ความหมายจากใบความรู้ Lab 1 |
| :--- | :--- |
| **Hyperkeratosis** | เซลล์ `cornified cell` ในชั้น `stratum corneum` **เพิ่มจำนวนและหนาตัวขึ้น** เรียงซ้อนกันเป็นชั้นๆ ส่วนบนสุด |
| **Parakeratosis** | `cornified cell` ในชั้น `stratum corneum` สร้าง keratin **ยังไม่เสร็จสมบูรณ์ — ยังคงเห็นนิวเคลียสอยู่ภายในเซลล์** |
| **Orthokeratosis** | `cornified cell` ในชั้น `stratum corneum` ที่สร้าง keratin **เสร็จสมบูรณ์ — ไม่มีนิวเคลียสเหลืออยู่ภายในเซลล์** |
| **Acanthosis** | เซลล์ในชั้น **`spinous layer` (`stratum spinosum`) มีจำนวนเพิ่มขึ้น** (เยื่อบุหนาตัว) |

#### ข) รายการสไลด์ทั้งหมดใน `Lab 1: Disorders of Cell Growth`

| สไลด์ / สถานี | ลักษณะคลินิก / จุลพยาธิที่ต้องชี้ได้ | Cellular Adaptation |
| :--- | :--- | :--- |
| **Fibrous hyperplasia** (`Slide 67-204`, `Slide GP-216 No. 3` — ชาย 49 ปี) | ฟันปลอมหลวม/แรงเสียดสี (*irritation fibroma / epulis fissuratum*); ปกคลุมด้วย stratified squamous epithelium, **dense collagen bundles**, spindle fibroblasts, chronic inflammatory cells; *จุดชี้: Epithelium, Keratinized layer, Connective tissue, Collagen bundle* | **Hyperplasia** (fibrous CT) |
| **Frictional keratosis** (`Slide 57-742` / `GP24` — ชาย 83 ปี edentulous / left retromolar pad) | รอยขาวจากการเสียดสี; เยื่อบุหนาตัว, **hyperkeratosis / orthokeratosis** ชัดเมื่อเทียบปกติ, **acanthosis**; *จุดชี้: Epithelium, Keratinized layer, Basal layer, Connective tissue* | **Hyperplasia** (`Hyperkeratosis`) |
| **Hypertrophy of cardiac muscle** | **Gross:** ผนัง left ventricle หนาตัว ช่องหัวใจเล็กลง; **Histo:** เส้นใยกล้ามเนื้อหัวใจมีหน้าตัดใหญ่ขึ้นชัดเจน | **Hypertrophy** (permanent cell) |
| **Atrophy in Oral Lichen Planus** | เหงือกแดง (**desquamative gingivitis**); เยื่อบุผิวบางลง (**atrophic epithelium**) พร้อมแถบเซลล์อักเสบใต้เยื่อบุ | **Atrophy** |
| **Epithelial dysplasia** (`Slide PA 14`, **Quiz QR Code 2** — ชาย 49 ปี กระพุ้งแก้ม) | รอยขาวที่กระพุ้งแก้ม; พบ **premature keratinization ใน prickle cell layer**, **increased nuclear size & hyperchromatism**, high N:C ratio, mitotic figures ใน prickle cell layer, loss of stratification | **Epithelial dysplasia** |
| **Chronic hyperplastic candidiasis** | รอยขาวติดแน่น; H&E + ย้อมพิเศษ **`PAS` (Periodic acid-Schiff)** เห็น **Candida hyphae สีแดงม่วง (magenta)** ในชั้นผิวเยื่อบุ | **Hyperplasia** (epithelial) |
| **Fibrous dysplasia** (`Slide 51-9 II`, **Quiz QR Code 1** — หญิง 17 ปี ขากรรไกรบน) | กระดูกปกติถูกแทนที่ด้วย **fibrous tissue (fibroblasts)** และ **trabeculae of woven bone** + blood vessels (*`"Chinese letter"` appearance*) | **Mesenchymal metaplasia** *(Fibrous dysplasia)* |
| **Bonus Station (`Slide 66-193`)** | วาด/label ลักษณะจุลพยาธิสำคัญ 2 ข้อของ epithelium และระบุชนิดการปรับตัว *(อยู่ติดกับหมวด Pseudoepitheliomatous hyperplasia / Chronic hyperplastic candidiasis)* | ตรวจเช็ก rete ridges / keratinization จากสไลด์จริง |

#### ค) สรุปเฉลยควิซจริง **`Quiz1_Disorder_Cell_Growth`** (`Quiz : Lab. Disorders of cell growth_2569`, อจ.โสภี)

> [!TIP]
> เก็บครบทุกข้อจากใบควิซจริงของรุ่นพี่ (`0.1–0.2` คะแนน/ข้อ) — เตรียมฝึกวาดและเขียนคีย์เวิร์ดให้เป๊ะ!

| ข้อในควิซ | โจทย์ / เคสที่ให้มา | สิ่งที่ต้องวาด & label | คำตอบเฉลยสำคัญ |
| :---: | :--- | :--- | :--- |
| **1. QR Code 1** | Lesion taken from the **maxilla of a 17-year-old female** | **Trabeculae of woven bone**, **Fibroblast**, **Blood vessel** | `1.1` Adaptation: **`Fibrous dysplasia (Metaplasia)`** · `1.2` Normal bone is initially replaced by: **`fibroblast`** *(fibrous CT stroma)* |
| **2. QR Code 2** | Excised from white area of **buccal mucosa of a 49-year-old man** | — | `2.1` Adaptation: **`Epithelial dysplasia`** · `2.2` Histo features (2 ข้อ): **(1) `Premature keratinization in the prickle cell layer`**, **(2) `Increased nuclear size and nuclear hyperchromatism`** |
| **3. Slide GP24** (`Case 57-742`) | Excised from white lesion at **edentulous area of an 83-year-old man** | **Epithelium**, **Keratinized layer**, **Basal layer**, **Connective tissue** | `3.1` Adaptation: **`Hyperkeratosis`** *(หมายเหตุ: ในเชิงกลไกจัดเป็นกลุ่ม epithelial `hyperplasia` แต่ในใบควิซฉบับนี้เขียนตอบ `Hyperkeratosis`)* |

#### ง) จุดหลอกและแนวข้อสอบ `Ans_57_Patho` (Q1–Q8, Lab 1–3)

| ข้อ | ประเด็นที่ถาม | เฉลยหลัก | วิเคราะห์ตัวหลอก (Distractor Analysis) |
| :--- | :--- | :--- | :--- |
| **Q1** | ข้อใดเป็น **irreversible reaction** | **Intracellular `Ca²⁺` เพิ่ม** | Membrane irregularities/blebs, chromatin clumping = reversible; Mitochondria "หด" = ผิด (ต้อง **บวมกลม cristae ลด**) |
| **Q2** | ลักษณะใดนำไปสู่มะเร็ง (`Lead to cancer`) | **Increase mitotic figure** | เพิ่มขนาดเซลล์ = hypertrophy, เพิ่มจำนวน = hyperplasia, เพิ่มโปรตีนใน cytoplasm ≠ neoplasia |
| **Q3** | ฉายรังสีมะเร็งเล็กลง **ไม่พบ**อะไร | **Plasma membrane rupture** | รังสีชักนำ apoptosis → พบ apoptotic body, nuclear fragmentation, shrunken nucleus ได้ |
| **Q4** | ข้อใด**ผิด** | **Fungal infection: พบเซลล์ที่มี eosinophil granule** | `Na⁺` เข้า = reversible (ถูก); สมองขาดเลือด = liquefactive (ถูก); ไตขาดเลือด = coagulative (ถูก); **Eosinophil** เด่นใน **parasite / IgE allergy** ไม่ใช่ fungi |
| **Q6** | รอยโรคใด**ไม่ใช่** hyperplasia | **เยื่อบุเพดานปากเป็น parakeratinized stratified squamous epithelium** | เพดานปากเป็น parakeratinized โดยปกติอยู่แล้ว; ส่วน linea alba, ก้อนจากฟันปลอม, กระพุ้งแก้มที่เปลี่ยนเป็น parakeratinized ล้วนเป็น hyperplasia/hyperkeratosis |
| **Q7** | ข้อใดมีการปรับตัว**ต่างจากพวก** | **Lichen planus** (`Atrophy`) | Fibroblast แทนกระดูก (metaplasia), กรดไหลย้อนหลอดอาหาร (glandular metaplasia), สูบบุหรี่หลอดลม (squamous metaplasia) |
| **Q8** | ข้อใดจับคู่**ถูก** | **Fibrous dysplasia: lamellar bone ถูกแทนที่ด้วย woven bone** *(เทียบเนื้อหา: bone → fibrous CT + woven bone)* | ระวังตัวหลอก `hypertrophy ที่ gingival tissue จาก chronic irritation` = ผิด! เหงือกโตจากระคายเคืองคือ **fibrous hyperplasia** (ไม่ใช่ hypertrophy) |
| **Lab 1–3** | Station จริง (`DTMU57`) | Lab 1: Adaptation 2 แบบ + label; Lab 2: รอยโรคกระพุ้งแก้ม → **hyperkeratosis**, **acanthosis**, **`hyperplasia`**; Lab 3: ทบทวน Lab 1 ครบชุด | จับคู่คำศัพท์ `hyperkeratosis / parakeratosis / orthokeratosis / acanthosis` กับสไลด์ `Lab 1` ให้ไวใน 1 นาที! |
