# DTPA221 — General Pathology: Master Guide

> **รายวิชา:** `DTPA221` (เทียบเท่า `DTIP227`) General Pathology — **1 (1–0–2)** | **Year 2, Term 2**
> **แหล่งข้อมูล:** สไลด์บรรยายทั้ง 8 หัวข้อ (ปีการศึกษา 2025–2026), คู่มือและภาพสไลด์ปฏิบัติการ `Lab 1: Disorders of Cell Growth`, บันทึกปฏิบัติการ `Lab 2: Neoplasia`, และแนวข้อสอบจริง `DTMU57` (ปรนัย 44 ข้อ + ปฏิบัติการ 12 ข้อ)

---

## 1. แผนผังโครงสร้างรายวิชา (General Pathology Roadmap)

พยาธิวิทยาทั่วไป (**General Pathology**) ศึกษาการตอบสนองพื้นฐานของเซลล์และเนื้อเยื่อต่อสิ่งกระตุ้นทางพยาธิ (**Pathologic stimuli**) ซึ่งเชื่อมโยงกันตั้งแต่ระดับเซลล์ → เนื้อเยื่อ → ระบบภูมิคุ้มกัน → ความผิดปกติทางพันธุกรรม

```mermaid
flowchart TD
    A["Normal Cell (Homeostasis)"] --> B["Stress or Demand"]
    A --> C["Injurious Stimulus"]
    A --> D["Genetic Mutation (Inherited or Acquired)"]
    B --> E["Cellular Adaptation: Atrophy, Hypertrophy, Hyperplasia, Metaplasia"]
    E -->|"Persistent irritation or loss of control"| F["Dysplasia (Disordered differentiation and maturation)"]
    F -->|"Progressive genetic hits"| D
    D --> G["Neoplasia: Benign vs Malignant (Ch 02, Lab 2)"]
    C -->|"Mild or transient"| H["Reversible Injury: Cellular swelling, Fatty change"]
    H -->|"Stimulus removed"| A
    C -->|"Severe or persistent"| I["Irreversible Injury and Cell Death (Ch 01)"]
    I --> J["Necrosis: Coagulative, Liquefactive, Caseous"]
    I --> K["Apoptosis: Programmed cell death (No rupture)"]
    J --> L["Acute Inflammation: Vascular and Cellular events (Ch 03)"]
    L -->|"Complete clearance"| M["Resolution and Regeneration"]
    L -->|"Persistent insult"| N["Chronic Inflammation and Granuloma"]
    L -->|"Tissue loss"| O["Repair: Granulation tissue, Fibrosis, Scar"]
    N --> O
    P["Microbes: Bacteria, Viruses, Fungi (Ch 04)"] --> L
    P --> N
    Q["Immune Dysregulation: Hypersensitivity I-IV, Autoimmunity (Ch 04)"] --> L
    Q --> N
    R["Genetic Causes: Cytogenetic, Mendelian, Atypical, Somatic (Ch 04)"] --> D
```

---

## 2. โครงสร้างบทเรียนและอาจารย์ผู้สอน

| บทสรุปในระบบ | หัวข้อบรรยาย (`Lecture`) | ปฏิบัติการ (`Lab`) | อาจารย์ผู้สอน |
| :--- | :--- | :--- | :--- |
| **[01 — Cell Injury, Death & Growth Disorders](./chapters/01_Cell_Injury_Death_and_Growth_Disorders.md)** | 1. Cell injury and cell death (1 ชม.)<br>2. Disorders of cell growth (1 ชม.) | Lab 1 (3 ชม.) | Prof. Dr. Sopee Poomsawat (อจ.โสภี) |
| **[02 — Neoplasia & Pathology Labs](./chapters/02_Neoplasia_and_Pathology_Labs.md)** | 3. Neoplasia (2 ชม.) | Lab 2 (3 ชม.) | Theerachai Kosanwat, DDS (อจ.ธีรชัย) |
| **[03 — Inflammation & Wound Healing](./chapters/03_Inflammation_and_Wound_Healing.md)** | 4. Inflammation (2 ชม.)<br>5. Wound healing (1 ชม.) | Lab Wound Healing (3 ชม.) | Puangwan Lapthanasupkul, DDS, MSc, PhD (อจ.พวงวรรณ) |
| **[04 — Infectious, Immunity & Genetic Pathology](./chapters/04_Infectious_Immunity_and_Genetic_Pathology.md)** | 6. General pathology of infectious diseases & mucosal infections (2 ชม.)<br>7. Diseases of immunity (1 ชม.)<br>8. Genetic causes of diseases (1 ชม.) | Lab Infectious (3 ชม.) | Rachai Juengsomjit, DDS (อจ.ราชัย) — หัวข้อ 6–7<br>Pawat Sripodok, DDS, PhD (อจ.ภวัต) — หัวข้อ 8 |

---

## 3. Top High-Yield Comparison Matrices (ตารางทองสำหรับทบทวนก่อนสอบ)

### 3.1 การตายของเซลล์และรูปแบบเนื้อตาย (Cell Death & Necrosis)

| หัวข้อ | ลักษณะเด่นทางสัณฐานวิทยา / กลไก | ตัวอย่างสำคัญในสไลด์ & ข้อสอบ |
| :--- | :--- | :--- |
| **Reversible Injury** | `Na⁺/K⁺ pump` ล้มเหลว → `Na⁺` & น้ำเข้าเซลล์ (**Hydropic/balloon/vacuolar degeneration**), ไมโทคอนเดรียบวม/กลม/cristae ลดลง, microvilli หาย, membrane blebs, chromatin clumping, polyribosome disaggregation, Fatty change | Chickenpox (balloon degeneration), Alcoholic liver (fatty change / abnormal mitochondria) |
| **Irreversible Injury** | **`Ca²⁺` ในเซลล์เพิ่มสูง** → กระตุ้น phospholipase (ทำลาย membrane), proteinase (ทำลาย cytoskeleton), endonuclease (ทำลาย DNA: **Pyknosis → Karyorrhexis → Karyolysis**) | จุดชี้ขาดข้อสอบ: `Intracellular Ca²⁺ ↑` |
| **Coagulative Necrosis** | เนื้อเยื่อแน่นซีด (firm & pale), **โครงร่างเซลล์/เนื้อเยื่อยังอยู่ ("ghost outline")** แต่นิวเคลียสหาย | **Kidney infarction** (wedge-shaped infarct) |
| **Liquefactive Necrosis** | ย่อยสลายเซลล์ตายเป็นของเหลวคล้ายวุ้น (**liquid jelly-like mass**) ไม่มีโครงร่างเซลล์เหลือ | **Brain infarction** (cystic cavity), **Abscess** (หนองที่มี PMNs) |
| **Caseous Necrosis** | ลักษณะนุ่มขาวเหลืองคล้ายครีมชีส, ภายใต้กล้องเห็น **amorphous granular debris** ล้อมรอบด้วย granulomatous inflammation + Langhans' giant cells | **Oral / Pulmonary Tuberculosis** (gingival ulcer) |
| **Apoptosis** | Suicide program ควบคุมโดย **intrinsic & extrinsic pathways** (Pro-apoptotic: `Bad, Bak` vs Anti-apoptotic: `Bcl-2, Bcl-x` → executioner caspases); **เซลล์หดตัว, apoptotic bodies, ไม่มี plasma membrane rupture** | **Civatte bodies** ใน OLP (*เกี่ยวข้องกับ apoptosis + กระบวนการ keratinization/cell death*), ฉายรังสีมะเร็งแล้วก้อนเล็กลง |

### 3.2 Benign vs Malignant Tumor (3 เกณฑ์หลัก Robbins + Gross/Microscopic)

| คุณสมบัติ | Benign Tumor | Malignant Tumor |
| :--- | :--- | :--- |
| **Growth pattern** | **Slow & Expansive** | **Fast & Infiltrative** |
| **External surface / Capsule** | เรียบ (Smooth) / **มี Capsule** | ขรุขระ (Irregular) / **Capsule ไม่ชัดเจน** |
| **Cut section / Color** | เนื้อสม่ำเสมอ (Homogeneous) / สีเดียว (Uniform) | ไม่สม่ำเสมอ (Variable) / หลายสี (Variable) |
| **Differentiation / Anaplasia** | คล้ายเนื้อเยื่อต้นกำเนิด (Well-differentiated) | **Anaplasia** (ขาด differentiation — hallmark ของ malignancy) |
| **Nuclei / Mitoses** | ขนาดและรูปร่างปกติ / mitosis น้อย | **Hyperchromatic**, **Pleomorphic**, High N:C ratio / **Numerous & atypical mitoses** (เช่น tripolar/multipolar) |
| **Local invasion / Metastasis** | **ไม่มี / ไม่มี** | **มี / มี** (*2 ตัวตัดสินสำคัญที่สุดในข้อสอบ*) |

### 3.3 Acute vs Chronic Inflammation & Granuloma

| หัวข้อ | Acute Inflammation | Chronic Inflammation |
| :--- | :--- | :--- |
| **ระยะเวลา** | สั้น (ไม่กี่นาที – ไม่กี่วัน) | ยาวนาน (สัปดาห์ – เดือน – ปี) |
| **เซลล์หลัก** | **Neutrophils (PMNs)** (6–24 ชม., อายุ ~48 ชม.) ตามด้วย Macrophages (24–48 ชม.) | **Mononuclear cells**: Macrophages, Lymphocytes, Plasma cells (+ Eosinophils ในพยาธิ/ภูมิแพ้) |
| **กระบวนการเด่น** | Vascular events + Fluid/protein exudation | **การอักเสบ + การทำลายเนื้อเยื่อ + การซ่อมแซม (Angiogenesis & Fibrosis)** เกิดพร้อมกัน |
| **Granuloma** | ไม่พบ | **Immune (Caseating):** TB, Langhans' giant cell, rim of lymphocytes<br>**Foreign body:** Giant cells ล้อมรอบวัตถุแปลกปลอม (ไหมเย็บ, filler) **ไม่มี significant lymphocyte/caseous necrosis** |

### 3.4 Mucosal Infections Quick-ID (เชื้อ → กลไก → รอยโรค → สีย้อมพิเศษ)

| เชื้อ / โรค | กลไก / ลักษณะจุลพยาธิสำคัญ | สีย้อมพิเศษ / การวินิจฉัย |
| :--- | :--- | :--- |
| **Syphilis** (*T. pallidum*) | Primary: Chancre; Secondary: Mucous patch (snail-track), Condylomata lata; Tertiary: Gumma, Luetic glossitis; Congenital: Hutchinson's triad | **Warthin-Starry / Steiner (silver)**, Immunoperoxidase (plasma cell เด่น) |
| **Tuberculosis** (*M. tuberculosis*) | Caseating granuloma ("tubercle") + **Langhans' giant cell** (horseshoe periphery) | **Acid-fast stain (Ziehl-Neelsen)** |
| **Actinomycosis** (*A. israelii*) | Sulfur granules; **club-shaped filaments radiating rosette**; **Splendore-Hoeppli phenomenon** | H&E (แกนกลาง basophilic, ขอบ eosinophilic) |
| **HSV-1 / VZV** | Ballooning degeneration, marginated chromatin, **intranuclear inclusions**, multinucleated giant cells, acantholytic Tzanck cells | H&E (*ไม่มี intracytoplasmic inclusion!*) |
| **CMV (HHV-5)** | **"Owl eye" cells** (เซลล์โต + **ทั้ง intranuclear และ intracytoplasmic inclusions**) เด่นใน endothelium/salivary duct | H&E |
| **Candidiasis** (*C. albicans*) | Hyperkeratosis, elongated rete ridges, **neutrophilic microabscesses ใน keratin layer** | **PAS (magenta)**, **GMS (black)** (*ย้อม cell wall carbohydrate*), 10% KOH (เร็ว), **Sabouraud's agar (definitive)** |
| **Histoplasmosis** (*H. capsulatum*) | Non-caseating granuloma, **small yeast 1–2 μm ใน macrophage** | PAS / GMS |
| **Mucormycosis** (Mucoraceae) | **6–30 μm, non-septate, 90° right-angle branching**, **angioinvasion → thrombosis → necrosis**, PMNs ใน viable tissue | PAS / GMS |
| **Cryptococcosis** (*C. neoformans*) | **4–6 μm round-to-ovoid yeast + clear halo (capsule)** | PAS / GMS + **Mucicarmine (ย้อม capsule)** |
| **Aspergillosis** (*A. fumigatus*) | **3–4 μm, septate, ~45° acute-angle branching**; fungal ball (aspergilloma) มี fruiting bodies ในไซนัส | PAS / GMS |

### 3.5 Hypersensitivity Types I–IV (ตารางเปรียบเทียบหัวใจสำคัญ)

| Type | Mediator / กลไกหลัก | Onset | ตัวอย่างโรคที่ออกสอบ |
| :--- | :--- | :--- | :--- |
| **Type I** | **IgE** + Mast cell (FcεRI) → Histamine | นาที (Immediate); Late phase 2–24 ชม. | Systemic anaphylaxis (penicillin, bee sting), **Asthma**, Urticaria, Atopy |
| **Type II** | **IgG / IgM** ต่อ **tissue-specific surface Ag** / receptor | 15–30 นาที (*MG/Graves นานกว่า*) | Autoimmune hemolytic anemia, Transfusion reaction, HDN, ITP, **Graves' disease** (กระตุ้น TSH-R), **Myasthenia gravis** (บล็อก ACh-R) |
| **Type III** | **Ag–Ab Immune Complex** สะสมที่ผนังหลอดเลือด/เนื้อเยื่อ (IgG/IgM + complement + PMNs) | ~6 ชม. | **SLE** (DNA/anti-DNA → nephritis), Poststreptococcal GN, PAN (HBV), Serum sickness, **Arthus reaction** (local) |
| **Type IV** | **T lymphocyte** (ไม่ใช้ Ab!): **CD4⁺ TH1** (DTH → macrophage) & **CD8⁺ CTL** (direct lysis) | 24–48 ชม. (นานถึง 14 วัน) | Tuberculin reaction, Contact dermatitis (urushiol), Granulomatous inflammation, **Graft rejection** |

---

## 4. วิเคราะห์แนวข้อสอบจริง `Ans_57_Patho` (DTMU57 Exam Blueprint)

> [!IMPORTANT]
> โครงสร้างข้อสอบปลายภาค `DTPA221` (อ้างอิง `DTMU57`, 2/2568): **ปรนัย 44 ข้อ + ปฏิบัติการ (Lab Spotter) 12 ข้อ** (4 เรื่อง เรื่องละ 3 ข้อ — จับเวลา **1 นาที/ข้อ เร็วมาก!** และรูปแล็บอาจไม่ใช่รูปเดิมจากในคาบเรียน ต้องจับ *hallmark morphology* ให้ได้ทันที!)

### 4.1 รีวิวสไตล์อาจารย์และจุดเน้นรายข้อ (จากบันทึก `DTMU57`)

| อาจารย์ / หมวด | สไตล์ข้อสอบ (`DTMU57`) | จุดที่ออกจริง (Q1–Q44) |
| :--- | :--- | :--- |
| **อจ.โสภี**<br>Cell Injury & Growth (Q1–Q8) | เลคเชอร์ออกตรงกลไกหลัก / **แล็บใหม่ ดูยาก ต้องจับคำศัพท์ histo ให้แม่น** | • **Q1:** Irreversible injury = `Intracellular Ca²⁺ ↑` (*หลอก: blebs, clumping, mito หด*)<br>• **Q2:** Lead to cancer = `Increase mitotic figure`<br>• **Q3:** Radiation → Apoptosis: **ไม่พบ `plasma membrane rupture`**<br>• **Q4:** ข้อใดผิด: `Fungal infection → eosinophil granule` (ผิด! Eosinophil = parasite/allergy)<br>• **Q6:** ไม่ใช่ hyperplasia: เพดานปากปกติที่เป็น parakeratinized epithelium<br>• **Q7–Q8:** แยก Atrophy (OLP) vs Metaplasia (GERD, Smoking, Fibrous tissue replacing bone); Fibrous dysplasia = `lamellar bone → woven bone` (Chinese letter) |
| **อจ.ธีรชัย ("พี่ปาล์มใหญ่")**<br>Neoplasia (Q9–Q16) | **ท่องตาราง Benign vs Malignant + ข้อยกเว้นชื่อโรค**, ข้อที่เหลือเป็นแนวเก่า | • **Q9:** Tumor suppressor (`P53, RB`) vs Oncogenes (`HER2, CDKs`)<br>• **Q10:** Carcinogenesis sequence: mutation → initiation → clonal expansion → tumor progression<br>• **Q11:** สารที่ไม่ใช่ carcinogen: **`Hepatitis A virus`** (HBV/HCV/HPV/EBV/HHV-8 เป็น carcinogen)<br>• **Q12:** ตารางจับสลับ `Growth pattern` กับ `Capsule`<br>• **Q13:** ตารางหลอกคำว่า `hypochromatic` (ที่ถูกคือ **hyperchromatic**)<br>• **Q14:** แยก benign/malignant ดีที่สุด: **`Metastasis & local invasion`**<br>• **Q15–Q16:** นับจำนวน malignant/benign (ระวังข้อยกเว้น `melanoma, lymphoma, plasmacytoma, glioma, pleomorphic adenoma`) |
| **อจ.ราชัย**<br>Infectious & Immunity (Q17–Q28) | เก่าปนใหม่ **ออกรายละเอียดเล็กๆ ชนิดของเชื้อ/สีย้อม/แอนติบอดี**; แล็บ 3 ข้อ = **Virus 1, Fungi 1, Bacteria 1** | • **Q17:** Host immune response patterns (suppurative, cytopathic, mononuclear, necrosis)<br>• **Q18:** Actinomycosis = `club-shaped filaments, radiating rosette`<br>• **Q19:** ไม่พบใน syphilis = **`Condyloma acuminata`** (HPV; ของ syphilis คือ `condylomata lata`)<br>• **Q20:** ไม่พบใน herpes labialis = **`Intracytoplasmic inclusion body`**<br>• **Q21:** ต่างจากพวก (HSV/VZV) = **`CMV`** (owl eye)<br>• **Q22:** Candidiasis = **`Microabscess in keratin layer`** (หลอก: 10% KOH best dx, PAS/GMS capsule, leukoplakia most common)<br>• **Q23:** Aspergillosis = `3–4 μm, acute-angle, septate`<br>• **Q24:** ไม่พบใน mucormycosis = `small structures with clear halo` (Cryptococcus)<br>• **Q26–Q28:** Asthma = `IgE`, Graft rejection = `T lymphocyte`, SLE = `ANAs` |
| **อจ.พวงวรรณ**<br>Inflammation & Wound Healing (Q29–Q40) | เก่าปนใหม่ **ท่อง chemical mediators ให้แม่น!**; แล็บเก่า | • **Q29:** Triple response of Lewis (wheal mediator — ดูหมายเหตุในบทที่ 3)<br>• **Q30:** ลำดับ vascular/cellular: `constrict → dilate → ↑ permeability → stasis`<br>• **Q31:** สารหลั่งสีขาวขุ่นที่หัวใจ = `fibrinous exudate` (fluid + fibrin + PMN)<br>• **Q32:** ไม่พบใน chronic inflammation = **PMNs/neutrophils**<br>• **Q33:** Phagocytosis ข้อที่ผิด = **`phagosome fuse กับ ribosome`** (ที่ถูก: **lysosome**)<br>• **Q35:** Main cells Secreting cytokines = `Activated macrophages & T-lymphocytes`<br>• **Q36:** Foreign body granuloma = `multinucleated giant cell, no significant lymphocyte/caseation`<br>• **Q38:** Resolution = **`Neutrophil apoptosis`**<br>• **Q39:** ขาดคอลลาเจนแผลหายช้า = **`Vitamin C deficiency`** *(ข้อสอบเก่า)*<br>• **Q40:** Hypertrophic scar vs Keloid = `regress overtime & remain confined within wound` |
| **อจ.ภวัต ("พี่ปาล์มเล็ก")**<br>Genetics (Q41–Q44) | **"เหมือนเกมจับผิด"** สลับคู่ยีน / คู่โรค / รูปแบบการถ่ายทอด | • **Q41:** **`Down syndrome (T21): macroglossia`** (*สลับหลอก: taurodontism=Klinefelter, enamel hypoplasia=Turner/22q11.2*)<br>• **Q42:** **`Gardner syndrome: APC gene, maxillofacial osteomas`** (*สลับหลอก: Hemophilia B=F9, AMELX ไม่ใช่ AMELO*)<br>• **Q43:** **`Genomic anticipation: Huntington disease`** (*สลับหลอก: PWS/AS=imprinting, mtDNA=mother*)<br>• **Q44:** ก้อนเดี่ยวขากรรไกรล่างขวาหลัง ไม่พบความผิดปกติอื่น = **Sporadic OKC (`PTCH1` somatic mutation)** |

### 4.2 สรุปสถานีแล็บ 12 ข้อ (`DTMU57 Lab Blueprint`)

> [!WARNING]
> **คำเตือนจากรุ่นพี่:** ห้องแล็บให้เวลา **1 นาที/ข้อ** และใช้รูปที่ไม่ตรงกับภาพในสไลด์แล็บเป๊ะๆ — เน้นจำลักษณะจำเพาะ (Pathognomonic pattern) ต่อไปนี้:

| ข้อ | หัวข้อ | สิ่งที่เจอจริงใน `DTMU57` | คีย์เวิร์ดคำตอบ |
| :--- | :--- | :--- | :--- |
| 1 | Cell Growth | รูปคล้ายกระดูกอ่อน/เยื่อบุเปลี่ยนแปลง | Adaptation 2 แบบ (เช่น metaplasia / hyperplasia) + label โครงสร้าง |
| 2 | Cell Growth | รอยโรคข้างกระพุ้งแก้ม | Features: `hyperkeratosis`, `acanthosis` (epithelium หนาตัว) / Adaptation: **`hyperplasia`** |
| 3 | Cell Growth | (ไม่ระบุรายละเอียดในไฟล์เก่า) | ทบทวน slides จาก Lab 1 ทั้งหมด (Fibrous hyperplasia, Frictional keratosis, Hypertrophy, Atrophy, Dysplasia, Fibrous dysplasia, Chronic hyperplastic candidiasis) |
| 4 | Neoplasia | ก้อนสีดำ + จุลพยาธิ high N:C, pleomorphism | **`Melanoma`** (Gross: สีดำ / Histo: high N:C ratio, pleomorphism) |
| 5 | Neoplasia | ก้อนหัวใจเนื้อเรียบ homogeneous + เห็น intercalated disc | **`Rhabdomyoma`** (Benign: tissue คล้ายปกติ, cross section เรียบ homogeneous) |
| 6 | Neoplasia | เซลล์หน้าตาแบบ plasma cell + วงชี้แบ่งตัวผิดปกติ | **`Plasmacytoma`** (ความผิดปกติ: **`atypical mitoses`**) |
| 7 | Infectious (Fungi) | ต้องกวาดตาหาเร็วๆ ในรูป (ไม่มีวงกลมให้!) | **Yeast cells inside macrophage** (*Histoplasmosis*) |
| 8 | Infectious (Virus) | เซลล์โต มี inclusions ชัดเจน | **`Multinucleated cell` / `"owl eye"`** (*ตามบันทึก `DTMU57` — ระวังแยก HSV vs CMV ให้แม่น!*) |
| 9 | Infectious (Bacteria) | ชี้ตำแหน่ง A & B ใน TB granuloma | **Caseous necrosis** & **Langhans' giant cell** (หรือ neutrophils ตามรูปที่ชี้) |
| 10 | Inflammation | Acute inflammation + แผ่นเยื่อบุผิว | WBC: **Neutrophil** (+ Macrophage) / Membrane: **`Fibropurulent membrane`** |
| 11 | Inflammation | Chronic inflammation (บอกเซลล์ 2 ชนิด) | **Lymphocyte**, **Macrophage** (หรือ Plasma cell) |
| 12 | Wound Healing | การเพิ่มจำนวนหลอดเลือดฝอยใหม่ | เซลล์: **Endothelial cell** (capillary) / เนื้อเยื่อ: **`Granulation tissue`** (`angiogenesis`) |

---

> [!TIP]
> **ลำดับการอ่านแนะนำ:** เริ่มจากบท `01` (ฐานราก Cell Injury & Adaptation + `Lab 1`) → บท `02` (Neoplasia + `Lab 2`) → บท `03` (Inflammation & Wound Healing) → บท `04` (Infections, Immunity & Genetics) แล้ววนกลับมาเช็กตาราง Matrix ใน Master Guide นี้คืนก่อนสอบ!
