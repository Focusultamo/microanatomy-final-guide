# DTAN203 — Microanatomy of Human Organs (Midterm Master Guide)

คู่มือหลักสำหรับสอบกลางภาค **DTAN203 / DTIP243 (ปี 2 เทอม 2)** ครอบคลุมเนื้อหาทั้ง 7 เลคเชอร์ (`Blood & Lymph Vessels`, `Lymphatic Tissues & Organs`, `Palate, TMJ & Salivary Glands`, `Oral Mucosa & Tongue`, `Integument`, `Larynx, Trachea, Bronchi & Lung`, และ `Heart`) ผนวกข้อมูลจาก **คู่มือปฏิบัติการ `Lab_Manual_Micro2_2568` (Lab 1–7 เฉพาะส่วน Midterm, Slide no. 21–56 & Slide demon)**, **การบ้าน `Assignment_All_Micro` (Assignment 1–7 เฉพาะ Heart/AV valve)**, แนว **Moodle Quiz 1–7**, ข้อสอบเก่า **DTMU57 (ปรนัย 50 ข้อ + Lab 40 สถานี)** และ **ภาพสไลด์จริงจากเลคเชอร์ 15 ภาพ** ในบทที่ 01–03

> [!IMPORTANT]
> **ขอบเขตเนื้อหาและแหล่งอ้างอิง**
> - เนื้อหาทั้งหมดยึดจากไฟล์เลคเชอร์ทั้ง 7 บทของภาควิชากายวิภาคศาสตร์ คณะทันตแพทยศาสตร์ ม.มหิดล, **คู่มือแล็บ `Lab_Manual_Micro2_2568`**, **แบบฝึกหัด `Assignment_All_Micro` (เฉพาะ Midterm)**, เฉลยคำใบ้จาก **Moodle Quiz 1–7**, และบันทึกข้อสอบเก่า **DTMU57 (`Ans_57_Micro_Midterm`)**
> - **ตัดขอบเขต Final ออกชัดเจน:** ไม่รวม Esophagus (Lab 7 ส่วนหลัง / Assignment 7 ข้อ 1), GI tract (Lab 8–9), Urinary, Reproductive, Special Senses และ Endocrine (Lab 10–14) — *ยกเว้นการอ้างถึงสไลด์สาธิตที่มีโครงสร้างหลอดเลือด/น้ำเหลืองแทรกอยู่ เช่น Slide 58–59, 65, 70–71, 72, 77 ตามที่คู่มือแล็บ Midterm ระบุให้ส่อง*
> - หัวใจสำคัญของการสอบวิชา **Microanatomy Midterm** คือ **"การแยกสไลด์หน้าตาคล้ายกัน (Look-Alike Slide Differential Diagnosis)"** ภายในไม่กี่วินาที โดยดู **Landmark ทางกล้องจุลทรรศน์ที่ตัดสินได้ 100%** แทนการเดาจากความคุ้นตา

---

## แผนผังลำดับการเรียน (Learning Path)

ถ้าเริ่มต้นจากศูนย์ แนะนำให้เรียนแบบ **"งอกเงยความรู้"** 3 ขั้นต่อเนื่องกัน เพื่อให้เห็น **รูปแบบโครงสร้าง (Pattern)** ที่ซ้ำกันทั้งร่างกายก่อนจำรายละเอียดเฉพาะอวัยวะ:

```mermaid
flowchart LR
    S0["เริ่มจาก 0: มองสไลด์ด้วย 3 คำถามหลัก"] --> S1["ขั้นที่ 1 (Ch 01): ท่อไหลเวียนและอวัยวะน้ำเหลือง"]
    S1 --> S1A["1.1 หลอดเลือดและท่อน้ำเหลือง (Lab 1, Assign 1)"]
    S1A --> S1B["1.2 หัวใจและระบบนำไฟฟ้า (Lab 7 Heart, Assign 7.2-7.3)"]
    S1B --> S1C["1.3 อวัยวะน้ำเหลือง MALT ถึง Spleen (Lab 2, Assign 2)"]
    S1C --> S2["ขั้นที่ 2 (Ch 02): เนื้อเยื่อช่องปาก ลิ้น ข้อต่อ และต่อมน้ำลาย"]
    S2 --> S2A["2.1 เยื่อบุช่องปากและ 4 ปุ่มลิ้น (Lab 4, Assign 4)"]
    S2A --> S2B["2.2 เพดานปากและข้อต่อขากรรไกร TMJ (Lab 5, Assign 5.2)"]
    S2B --> S2C["2.3 ต่อมน้ำลายใหญ่-เล็กและท่อ (Lab 5, Assign 5.1)"]
    S2C --> S3["ขั้นที่ 3 (Ch 03): ผิวหนัง เล็บ และทางเดินหายใจ"]
    S3 --> S3A["3.1 ผิวหนังหนา-บาง ต่อมเหงื่อ ขน และเล็บ (Lab 3, Assign 3)"]
    S3A --> S3B["3.2 กล่องเสียง หลอดลม และถุงลมปอด (Lab 6, Assign 6)"]
```

| ลำดับ | บทเรียน | ทำไมต้องเรียนตามลำดับนี้? | ทักษะส่องกล้องที่จะได้เพิ่ม |
| :---: | :--- | :--- | :--- |
| **1** | **[Ch 01 — CV & Lymphatic Organs](./chapters/01_Cardiovascular_and_Lymphatic_Organs.md)** | ฝึกหลักพื้นฐานของ **ผนังท่อ 3 ชั้น** (`Intima–Media–Adventitia`) และเรียนรู้เซลล์ต้นกำเนิด **lymphocyte** กับโครงสร้าง **capsule / sinus / pulp** ซึ่งจะไปโผล่แทรกในอวัยวะอื่นอีกหลายบท | แยก Artery vs Vein vs Lymph vessel, แยก Capillary 3 ชนิด, อ่านผนังหัวใจ/Purkinje/ลิ้นหัวใจ, แยก Tonsil–Lymph node–Thymus–Spleen จากภาพเดียว |
| **2** | **[Ch 02 — Oral Mucosa, Tongue, TMJ & Salivary](./chapters/02_Oral_Mucosa_Tongue_TMJ_and_Salivary_Glands.md)** | นำความรู้ **Stratified squamous epithelium** มาต่อยอดเป็น **Ortho-/Para-/Nonkeratinized**, เปรียบเทียบ **แกนกลาง (bone vs muscle)**, เชื่อมโยงต่อมรับรส–ข้อต่อขากรรไกร และแยก **serous vs mucous acini + ระบบท่อ** (หัวใจสำคัญของทันตแพทย์และออกสอบเยอะสุด!) | แยก 3 ชนิดเยื่อบุช่องปาก, แยก Lip vs Cheek, แยก 4 ปุ่มลิ้นและ taste bud, แยก Hard vs Soft palate, แยกผิว TMJ, แยก Parotid/SM/SL และ 3 ท่อน้ำลาย |
| **3** | **[Ch 03 — Integument & Respiratory](./chapters/03_Integumentary_and_Respiratory_Histology.md)** | เปรียบเทียบ **Keratinized skin** (ที่มี `St. lucidum` ใน thick skin และ appendages) กับเยื่อบุช่องปากที่เรียนไปใน Ch 02 แล้วปิดท้ายด้วย **ท่อลมที่เปลี่ยนผ่านทีละขั้น** (`Trachea → Bronchus → Bronchiole → Alveolus`) | แยก Thick vs Thin skin, แยก Eccrine vs Apocrine sweat gland, ชี้ Eponychium vs Hyponychium, ไล่ระดับท่อลมจากกระดูกอ่อน/ต่อม/เยื่อบุ จนถึง Pneumocyte I/II |

---

## 1. โครงสร้างข้อสอบและแผนที่บทเรียน (Midterm Blueprint)

จากรีวิวข้อสอบกลางภาค **DTMU57 (2/2568 ครั้งที่ 1)** รูปแบบข้อสอบประกอบด้วย **ปรนัย 50 ข้อ + Lab Spotter 40 ข้อ** แบ่งตามอาจารย์ผู้สอน เลขสไลด์แล็บ และการบ้านดังนี้:

| บทในเว็บนี้ | หัวข้อเลคเชอร์ | อาจารย์ (ตามรีวิว DTMU57) | จำนวนข้อ MCQ (DTMU57) | สไลด์แล็บ Midterm (`Lab_Manual 2568`) | การบ้าน (`Assign`) |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Ch 01** | Blood and lymph vessels | พี่จ้อน (อ.ดร.ขจรเกียรติ) | ~6 ข้อ | Slide 10, 21–26, 29, 42, 58–59, 65, 77 · Demon D3-36/37, D4-12, D4-55 | Assign 1 |
| **Ch 01** | Lymphatic tissue & organs | พี่พลอย (ผศ.ดร.วรัญญา) | ~6 ข้อ | Slide 28–32, 41, 50, 58, 70–71 · Demon D3-43, D3-47, D3-49, D3-51, D3-52 | Assign 2 |
| **Ch 01** | Heart | พี่ปู (ผศ.ดร.จิรัฏฐิกาญจน์) | ~7 ข้อ | Slide 53–56 · Demon D3-80 *(Purkinje)* | Assign 7 (ข้อ 2–3) |
| **Ch 02** | Oral mucosa and tongue | พี่พลอย (ผศ.ดร.วรัญญา) | ~7 ข้อ | Slide 37–40 · Demon D1-64 *(Circumvallate)* | Assign 4 |
| **Ch 02** | Palate, TMJ & Salivary glands | พี่แพน (อ.ดร.ปาน) | ~13 ข้อ | Slide 37, 39–47 · Demon D1-65, D1-67 *(รีวิวย้ำว่าออกค่อนข้างงง อ่านละเอียด!)* | Assign 5 |
| **Ch 03** | Integument | พี่มาย (ผศ.ดร.กนกวรรณ) | ~5 ข้อ | Slide 33–36, 38, 72 · Demon D1-55, D1-56, D4-5 | Assign 3 |
| **Ch 03** | Larynx, trachea, bronchi & lung | พี่แจน (รศ.ดร.ณัฐชลี) | ~6 ข้อ | Slide 48–52 · Demon D1-59, D1-60, D3-70, D3-72/73/75/76 | Assign 6 |

```mermaid
flowchart TD
    M["DTAN203 Midterm (7 Lectures, 15 Figures)"] --> C1["Ch 01: CV & Lymphatic (6 Figures)"]
    M --> C2["Ch 02: Oral, Tongue, TMJ & Salivary (4 Figures)"]
    M --> C3["Ch 03: Skin & Respiratory (5 Figures)"]

    C1 --> V["Blood & Lymph Vessels (L1, Lab 1)"]
    C1 --> H["Heart & Conducting System (L7, Lab 7)"]
    C1 --> L["Lymphatic Organs (L2, Lab 2)"]

    C2 --> OM["Oral Mucosa & 4 Papillae (L4, Lab 4)"]
    C2 --> P["Hard/Soft Palate (L3, Lab 5)"]
    C2 --> T["TMJ & Synovium (L3, Lab 5)"]
    C2 --> S["Salivary Glands & Ducts (L3, Lab 5)"]

    C3 --> SK["Integument & Nail (L5, Lab 3)"]
    C3 --> R["Larynx, Trachea, Bronchi & Lung (L6, Lab 6)"]
```

---

## 2. แผนผังช่วยแยกสไลด์ในห้องสอบ (Rapid Slide-ID Flowchart)

```mermaid
flowchart LR
    S["สไลด์ที่ไม่แน่ใจ (Unknown Slide)"] --> Q1{"เห็นท่อ/รูกลวง (Lumen)?"}
    Q1 -->|"ผนัง 3 ชั้น (Intima-Media-Adventitia)"| A1["ดู Elastic fiber, Muscle, Shape -> Vessels"]
    Q1 -->|"มี Cartilage / Ciliated epi"| A2["Ring -> Trachea; Plates -> Bronchus; None -> Bronchiole"]
    Q1 -->|"ท่อขนาดเล็กแทรกในต่อม"| A3["ดู Basal striation & เนื้อเยื่อรอบท่อ -> Salivary Duct"]

    Q1 -->|"เป็นเนื้อเยื่อตัน/ก้อน Lymphocyte"| Q2{"มีเยื่อหุ้ม (Capsule)?"}
    Q2 -->|"ไม่มี / หุ้มแค่ด้านฐาน"| B1["ดู Epithelium & Crypts -> MALT / Tonsils"]
    Q2 -->|"มี Capsule รอบนอก"| B2["Cortex+Medulla+Nodules -> Lymph node; Hassall -> Thymus; PALS+RBC -> Spleen"]

    Q1 -->|"เป็นผิวเยื่อบุ (Surface Epithelium)"| Q3{"เห็น Keratin หรือไม่?"}
    Q3 -->|"Keratin + Skin appendages"| C1["Hair/Sebaceous -> Thin skin; None + Lucidum -> Thick skin"]
    Q3 -->|"Keratin ไม่มี Hair/Sweat"| C2["Hard palate, Gingiva, Filiform, Vermilion"]
    Q3 -->|"ด้านหนึ่ง Strat. Sq. / อีกด้าน Ciliated"| C3["แกนกลาง Bone -> Hard palate; Muscle -> Soft palate"]
```

---

## 3. Master Differential Diagnosis Matrix (ตารางแยกสไลด์หน้าตาคล้ายกัน!)

### 3.1 กลุ่มหลอดเลือดและท่อน้ำเหลือง (Vessels Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) | ฝั่ง A | ฝั่ง B |
| :--- | :--- | :--- | :--- |
| **Large (Elastic) Artery vs Medium (Muscular) Artery** | ชนิดเส้นใยเด่นใน Tunica media + ความชัดของ iEL/xEL | **Large artery** (Slide 21–22): Fenestrated elastic sheaths เยอะมาก (ย้อมสีพิเศษติดดำ), iEL/xEL **แยกยาก** | **Medium artery** (Slide 25): Circular smooth muscle เด่น, **iEL และ xEL ชัดเจนที่สุด** |
| **Artery vs Vein (ขนาดเท่ากัน)** | ความหนาผนัง + รูปทรง Lumen + Valve | **Artery**: ผนังหนากว่า, Lumen **เล็กและกลม**, ไม่มี valve | **Vein**: ผนังบางกว่า, Lumen **ใหญ่และแฟบ/ไม่กลม**, มี **valves** (projection ของ T. intima) |
| **Large Vein vs Large Artery** | ชั้นที่หนาที่สุด + Longitudinal SM | **Large vein** (Slide 23–24, Vena cava): **T. adventitia หนาสุด** และมี **longitudinal smooth muscle** | **Large artery** (Slide 21–22, Aorta): **T. media หนาสุด** อัดแน่นด้วย elastic laminae |
| **Small Artery vs Arteriole** | จำนวนชั้น Smooth muscle ใน T. media | **Small artery** (Slide 25–26): ~**3–8 ชั้น** SM, เห็น iEL/xEL | **Arteriole** (Slide 58–59): **1–2 ชั้น** SM |
| **Venule vs Small Vein** | การมี Tunica media | **Venule** (~30 µm): **ไม่มี** T. media | **Small vein** (ถึง 200 µm, Demon D4-55): มี SM **1–2 ชั้น** ใน T. media |
| **Blood Capillary vs Sinusoid (Slide 77!)** | Basal lamina + ช่องเปิดผนัง (clefts) + ตำแหน่ง | **Blood capillary** (~7–9 µm, เช่น **pars nervosa** ของ pituitary ที่ติดสีจาง): กลมสม่ำเสมอ, มี pericytes, BM ต่อเนื่อง | **Sinusoid** (เช่น **pars distalis** ของ pituitary ที่ติดสีเข้ม, liver Slide 65 + **Kupffer cells**): กว้างไม่สม่ำเสมอ, **large intercellular clefts**, BM ไม่ต่อเนื่อง/ไม่มี |
| **Blood Capillary vs Lymphatic Capillary (Central lacteal)** | Basal lamina + Pericytes + RBCs | **Blood capillary**: กลมสม่ำเสมอ, มี **pericytes**, BM ต่อเนื่อง (ยกเว้น sinusoid), พบ RBC | **Lymph capillary** (Slide 42, 58–59): ปลายตัน, **ใหญ่และไม่สม่ำเสมอ**, BM ไม่สมบูรณ์, **ไม่มี pericytes**, มี lymph/lymphocytes |
| **Umbilical Artery vs Umbilical Vein** | Internal elastic lamina + ความหนาผนัง | **Umbilical artery** (Slide 27): ผนังหนา lumen เล็ก, **ไม่มี iEL**, นำเลือด **deoxygenated** | **Umbilical vein** (Slide 27): ผนังบาง lumen ใหญ่, **มี iEL**, นำเลือด **oxygenated** |
| **Main Lymphatic Trunk (Thoracic duct) vs Medium Vein** | โครงสร้าง T. media | **Thoracic duct**: คล้าย medium vein **แต่** T. media **หนา** และมี **longitudinal + circular** SM | **Medium vein**: T. media บางกว่า มีเฉพาะ circular SM |

### 3.2 กลุ่มอวัยวะน้ำเหลือง (Lymphatic Organs Look-Alikes)

| สไลด์ (Lab 2) | Capsule | Afferent Lymphatic | ลักษณะตัดสินขาดที่เห็นทันทีใน H&E |
| :--- | :--- | :--- | :--- |
| **MALT** (Diffuse: Slide 50, 58 / Nodules: Slide 70–71) | **ไม่มี** | **ไม่มี** | Diffuse = กระจายไม่มีขอบเขตชัดใน lamina propria; Secondary nodule = มี **germinal center** (ซีด) + mantle zone (เข้ม) พบใน submucosa ของลำไส้ได้ |
| **Palatine Tonsil** (Slide 31, D3-51) | Partial / Hemicapsule (ฐาน) | **ไม่มี** | **Nonkeratinized strat. sq. epi.** + **10–20 deep branching crypts** + mucous glands เปิดที่ผิว (ส่วนใหญ่) |
| **Lingual Tonsil** (Slide 32, D3-52) | Partial / Hemicapsule (ฐาน) | **ไม่มี** | **Nonkeratinized strat. sq. epi.** + crypts **น้อยและไม่แตกแขนง** + mucous glands เปิดเข้า **ปลายด้านในของ crypts** + **กล้ามเนื้อลิ้น** ใต้ต่อม |
| **Pharyngeal Tonsil (Adenoid)** (Slide 41) | Partial / Hemicapsule (ฐาน) | **ไม่มี** | **Pseudostratified ciliated columnar epi. with goblet cells** + ร่องตื้น/crypts น้อย + **mixed** glands + **bone of base of skull** ใต้ต่อม |
| **Lymph Node** (Slide 29, D3-43) | **มี (สมบูรณ์)** | **มี (ทาง convex surface)** | รูปถั่ว มี **Cortex** (lymphatic nodules + **subcapsular sinus**), **Paracortex** (T cells + HEV), **Medulla** (medullary cords & sinuses) |
| **Thymus** (Slide 28, Infant D3-47) | **มี (septum ไม่สมบูรณ์)** | **ไม่มี** | มี Cortex เข้ม (thymocytes แน่น) / Medulla ซีด, **ไม่มี lymphatic nodules**, พบ **Hassall's corpuscles** (eosinophilic วนซ้อนเป็นวง!) |
| **Spleen** (Slide 30, D3-49) | **มี** | **ไม่มี** *(ไม่มี HEV ด้วย!)* | **ไม่มี Cortex/Medulla** แต่แบ่งเป็น **White pulp** (nodules + **eccentric central artery/arteriole** + PALS) และ **Red pulp** (เต็มไปด้วย RBCs, splenic cords + sinusoids) |

### 3.3 กลุ่มหัวใจและลิ้นหัวใจ (Heart & Valves Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Endocardium vs Myocardium vs Epicardium** (Slide 53) | **Endocardium**: ติด lumen, มี simple squamous endothelium + **Purkinje fibers** ในชั้น subendocardial *(ยกเว้น papillary m. & chordae tendineae ไม่มีชั้นนี้!)* · **Myocardium**: หนาที่สุด เป็น cardiac muscle + intercalated discs · **Epicardium**: ผิวนอก มี mesothelium + **adipose tissue** & coronary vessels |
| **Purkinje Fiber vs Ordinary Cardiac Muscle** (D3-80) | **Purkinje**: เซลล์ **ใหญ่กว่า**, ย้อม **สีซีด** เพราะมี **glycogen มาก & myofibrils น้อย**, นิวเคลียสกลม 1–2 อัน, **ไม่มี T-tubules**, เชื่อมด้วย desmosome + gap junction |
| **Semilunar Valve vs AV Valve** (Slide 54–56, Quiz 7 Q3!) | ดู **ผนังที่ติดกับลิ้น** และ **ทิศทางแผ่นลิ้น (cusps)**: **Semilunar valve** (Slide 56) ติดกับผนังหลอดเลือดใหญ่ (elastic artery), 3 cusps, ไม่มี chordae tendineae · **AV valve** (Slide 55) อยู่ระหว่างห้อง atrium–ventricle, แกนเป็น dense CT (ไม่ใช่กล้ามเนื้อ!), มี **chordae tendineae** ยึดกับ **papillary muscle** *(ด้าน atrial มี endocardium หนาและ elastic มากกว่าด้าน ventricular!)* |
| **Large Artery vs Left Ventricle Wall (Lab Q1!)** | **Large artery**: แผ่น elastic laminae หยักซ้อนกันแน่นใน T. media (ไม่ใช่ striated cardiac muscle fibers ที่มี intercalated discs!) |
| **SA Node vs AV Node** | **SA node**: อยู่ **subepicardial** (SVC–RA junction), **nodal cells เยอะ**, transitional cells **น้อย** · **AV node**: อยู่ **subendocardial** (triangle of Koch, septal wall of RA), **transitional cells เยอะ**, nodal cells **น้อย** (delay impulse!) |

### 3.4 กลุ่มเยื่อบุช่องปาก ลิ้น และเพดานปาก (Oral Cavity, Tongue & Palate Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Lip vs Cheek** (Slide 37–38, Quiz 4 Q1–2!) | ดู **ปริมาณไขมัน (adipose tissue)** และ **red area**: **Lip** (Slide 37) มี 3 โซนต่อเนื่องกัน (Skin → **Vermilion zone** บาง/keratinized/CNT papillae ยาว+capillary loops/ไม่มี hair & sweat → Labial mucosa nonkeratinized) แกนกลางเป็น **orbicularis oris m.** · **Cheek** (Slide 38) **ไม่มี red area**, มี buccal fat pad/ไขมันมากกว่า, แกนกลางเป็น **buccinator m.** |
| **Hard Palate vs Soft Palate** (Slide 41–42, Quiz 5 Q1!) | ดู **แกนกลาง (framework)**: **Hard palate** มี **กระดูก (bone)** + ด้าน oral เป็น keratinized (masticatory) · **Soft palate** ด้านหน้ามี aponeurosis ด้านหลัง 2/3 มี **skeletal muscle** + ด้าน oral เป็น **nonkeratinized** (lining) · *ด้าน nasal ของ Hard = Pseudostratified ciliated columnar + goblet (ไม่มี submucosa); ด้าน nasal ของ Soft = **มี 2 ชนิด!** คือ pseudostrat. ciliated col. + goblet **และ** nonkerat. strat. sq. (บริเวณ free border!)* |
| **Orthokeratinized vs Parakeratinized vs Nonkeratinized** | **Orthokeratinized**: St. corneum **ไม่มี nucleus**, St. granulosum ชัด · **Parakeratinized**: St. corneum **ยังมี pyknotic (shrunken) nuclei**, keratohyalin น้อย · **Nonkeratinized**: ไม่มี St. corneum/granulosum, แบ่งเป็น 3 ชั้น (basale, intermedium, superficiale) **ติดสีจางเพราะมี glycogen มาก** และเซลล์ผิวมีนิวเคลียสปกติ |
| **4 Tongue Papillae** (Slide 39–40, D1-64) | **Filiform**: แหลมคล้ายขน, **keratinized**, **ไม่มี taste bud** (masticatory) · **Fungiform**: รูปเห็ด, **nonkeratinized**, **ไม่มีร่องลึก**, taste bud อยู่ **ด้านบน (superior surface)** · **Foliate**: รูปใบไม้/สันขนาน+ร่องลึก (ด้านข้างหลังลิ้น), **nonkeratinized**, taste bud อยู่ **ด้านข้าง (lateral wall)** · **Circumvallate**: ใหญ่สุด หน้า sulcus terminalis (ยอดปกติไม่สูงเกินผิวข้างเคียง), **มีร่องลึกล้อมรอบ + Glands of von Ebner (serous)**, ผิวบน keratinized / ด้านข้าง nonkeratinized, taste bud อยู่ **ด้านข้าง (lateral wall)** |
| **Ventral Tongue vs Floor of Mouth** (Slide 39) | ทั้งคู่เป็น **Lining mucosa** ที่ **nonkeratinized, บางมาก, เส้นเลือดเยอะ** (ดูดซึมยาอมใต้ลิ้นดี) **แต่ Ventral tongue ไม่มี submucosa** (ติดกับ tongue muscle แน่น — *ทั้ง dorsal และ ventral ของลิ้นไม่มี submucosa!*) ส่วน **Floor of mouth มี submucosa** (ติดหลวม ๆ มี sublingual gland + submandibular duct อยู่เหนือต่อม!) |

### 3.5 กลุ่มต่อมน้ำลาย (Salivary Glands & Ducts Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Parotid vs Submandibular vs Sublingual** (Slide 44–47, Quiz 5 Q3!) | ดู **สัดส่วน Serous : Mucous acini** — **Parotid** (Slide 44): **Serous ล้วน** (สีเข้ม, นิวเคลียสกลม) + adipocytes แทรก + intercalated/striated ducts เยอะ · **Submandibular** (Slide 45–46): **Mixed เด่น Serous** (เห็นทั้ง serous สีเข้ม และ mucous สีซีดมี serous demilune) · **Sublingual** (Slide 47 cat & Slide 39): **Mixed เด่น Mucous** (สไลด์สีซีดมากเป็นส่วนใหญ่, serous demilunes เด่น, **เห็นท่อน้อยสุด** เพราะ intercalated/striated duct สั้นมาก!) |
| **Intercalated vs Striated vs Excretory Duct** (Quiz 5 Q4!) | ดู **Epithelium + Basal striation + เนื้อเยื่อรอบท่อ**: **Intercalated** (intralobular): high squamous–low cuboidal, **แคบสุด**, ไม่มี striation, ล้อมด้วย acini · **Striated/Secretory** (intralobular): simple cuboidal–columnar, **มี basal striation เด่น** (สีชมพูเข้ม), มี capillary ใกล้ฐาน, ล้อมด้วย acini · **Excretory** (interlobular): high columnar → pseudostratified columnar → stratified squamous, **อยู่ใน connective tissue septum** ร่วมกับหลอดเลือด/เส้นประสาท *(Lab: ใน Slide 39 เห็น main submandibular duct อยู่เหนือ sublingual gland!)* |

### 3.6 กลุ่มผิวหนังและทางเดินหายใจ (Skin & Respiratory Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Thick Skin vs Thin Skin** (Slide 33–35, 38, 72; Quiz 3 Q1!) | **Thick skin** (ฝ่ามือ/ฝ่าเท้า, Slide 33): St. corneum **หนามาก**, มี **5 ชั้น (มี St. lucidum)**, Interdigitation ลึก, **ไม่มี hair & sebaceous gland** (มี eccrine sweat!) · **Thin skin** (Slide 34, 35, 38, 72): St. corneum บาง, **4 ชั้น (ไม่มี St. lucidum)**, มี **hair follicle, arrector pili, sebaceous gland** |
| **Eccrine vs Apocrine Sweat Gland** (Slide 35, 72, D4-5; Quiz 3 Q2!) | **Eccrine**: **Lumen เล็ก**, เซลล์ secretory **สีซีด** (pyramidal), ท่อเปิดตรงที่ **sweat pore บนผิวหนัง** · **Apocrine**: **Lumen กว้างมาก**, เซลล์ cuboidal (protein-rich), ท่อตรงเปิดเข้า **hair follicle เหนือ sebaceous gland** *(ทั้งคู่หลั่งแบบ **merocrine**!)* |
| **Sebaceous Gland vs Serous/Mucous Acini** (D1-55) | **Sebaceous**: simple branched alveolar, **holocrine**, เซลล์มีฟองไขมันซีด (foamy), อยู่ **ในสามเหลี่ยมระหว่าง arrector pili กับ hair follicle** เปิดที่ **isthmus** |
| **Trachea vs Bronchus vs Bronchiole** (Slide 50–52, Quiz 6 Q3!) | ดู **Cartilage + Submucosal gland + Muscle**: **Trachea / 1° bronchus** (Slide 50): **C-shaped hyaline cartilage ring** + trachealis m. ด้านหลัง + gland ใน submucosa + basement membrane หนาชัด · **Intrapulmonary (2°/3°) bronchus** (Slide 51–52): **Plates of hyaline cartilage** + **muscularis mucosae** + gland มากขึ้น *(ขนาดเล็กอาจไม่เห็น cartilage plate แต่ยังมี gland!)* · **Bronchiole**: **ไม่มี cartilage, ไม่มี submucosal gland**, smooth muscle รอบผนัง, เปลี่ยนเป็น simple columnar → cuboidal *(Terminal bronchiole: มี **folded epithelium** ปกติไม่มี goblet cell แต่**อาจพบในคนสูบบุหรี่!**)* |
| **Alveolar Duct vs Alveolar Sac vs Alveolus** (Quiz 6 Q4!) | **Alveolar duct**: ทางเดินลม **ทรงยาว/กรวย (cone-shaped elongated airway)** ปลายกว้างกว่าโคน เปิดออกเป็นช่องข้างเคียง · **Alveolar sac**: **กลุ่ม/กระจุก (cluster)** ของถุงลม · **Alveolus**: ถุงลมเดี่ยว ๆ |
| **Pneumocyte I vs Pneumocyte II vs Dust Cell** | **Pneumocyte I**: **simple squamous** (แบนราบ, 40% จำนวนแต่คลุม **~90% [เลคเชอร์] / ~95% [คู่มือแล็บ]** พื้นที่) · **Pneumocyte II**: **cuboidal** ส่วนใหญ่อยู่ที่ **septal junction** (60% จำนวน [เลคเชอร์] / พอ ๆ กัน [แล็บ] แต่คลุม **~10% [เลคเชอร์] / 2–5% [แล็บ]** พื้นที่, lamellar bodies → surfactant) · **Dust cell (Macrophage)**: เซลล์อิสระอยู่ใน lumen หรือ interalveolar septum มี particles ใน cytoplasm |
| **Epiglottis & Vocal Fold** (Slide 48–49, Quiz 6 Q1!) | **Anterior / Tip / Upper ½ posterior epiglottis & True vocal fold**: **Nonkeratinized strat. sq. epi.** · **Lower ½ posterior epiglottis & Vestibular fold (false)**: **Pseudostratified ciliated columnar epi. with goblet cells** *(True vocal fold **ไม่มี** seromucous gland!)* |

---

## 4. รวมจุดหลอกยอดฮิตจาก `Quiz_1_7`, `Ans_57_Micro_Midterm` และแล็บ/การบ้าน (Trap Highlights!)

> [!WARNING]
> **Top 15 Exam Traps ที่เคยออกสอบจริงใน `DTMU57` และ `Quiz 1–7` — อ่านผ่านรอบสุดท้ายก่อนเข้าห้องสอบ!**
> 1. **Apocrine sweat gland หลั่งแบบไหน?** → ตามเลคเชอร์ `05_Integument` หลั่งแบบ **`Merocrine` type** (**ไม่ใช่** apocrine type!) และกระตุ้นด้วย **emotional/sensory stimuli** (ไม่ใช่ความร้อน)
> 2. **Endothelial cell เป็น Stem cell หรือไม่?** → **ไม่ใช่!** เซลล์ที่ทำหน้าที่ contractile + **mesenchymal stem cells** คือ **`Pericytes`**
> 3. **True capillary vs Central channel** → **True capillary** = ไหลแบบ **`intermittent`** คุมด้วย **`precapillary sphincter`** · **Central (thoroughfare) channel** = ไหลแบบ **`continuous`** คุมด้วย **`metarteriole`**
> 4. **SA node vs AV node จำนวนเซลล์** → ข้อสอบหลอกว่า SA node มี transitional cell มากกว่า nodal cell (**ผิด!** — SA node มี **nodal cell เป็นมวลหลัก**, transitional cell มี**น้อย**; ส่วน AV node ต่างหากที่มี transitional cell **มาก**)
> 5. **AV bundle (of His) วิ่งทะลุ trigone ข้างไหน?** → **`Right` fibrous trigone** (ข้อสอบ `DTMU57` เอา `left trigone` มาหลอก!)
> 6. **Subendocardial layer (ที่มี Purkinje fibers) ไม่พบที่ไหน?** → **ไม่พบใน `papillary muscles` และ `chordae tendineae`!** (ออก `Ans_57` Lab ข้อ X!)
> 7. **Structural framework ของ Thymus** → **`Epithelial reticular cells`** (เชื่อมกันด้วย desmosome — **ไม่ใช่** reticular cells/reticular fibers เหมือน lymph node & spleen!)
> 8. **หน้าที่เฉพาะกำจัด Encapsulated bacteria** → **`Marginal zone` ของ Spleen** (marginal zone B cells) — ส่วนกำจัด *Plasmodium*-infected RBCs = **macrophages รอบ slit spaces ใน Red pulp**
> 9. **Quiz 4 Q3 (ข้อที่คนตอบพลาด!)** → ลูกศรชี้ **ด้านใต้ลิ้น (ventral surface of tongue)** ต้องตอบ **`Lining mucosa`** (**ไม่ใช่** Specialized mucosa!)
> 10. **Soft palate มี Mucoperiosteum หรือไม่?** → **ไม่มี!** เพราะ soft palate **ไม่มีกระดูก** (มีเฉพาะ hard palate และ gingiva เท่านั้น)
> 11. **Excretory duct ของต่อมน้ำลายมี Goblet cells หรือไม่?** → ตามเลคเชอร์ `03` ระบุเป็น simple columnar → **pseudostratified columnar** → stratified squamous (**ไม่ระบุ goblet cells** — `Ans_57` เอา *"pseudo columnar with goblet"* มาเป็นตัวเลือกผิด!)
> 12. **Synovial cells ของ TMJ อยู่ที่ผิวข้อ (articular surface) หรือไม่?** → **ผิด!** Synovial cells อยู่ที่ **inner synovial membrane ของ articular capsule** (ส่วนผิวรับแรงกระแทกของ condyle & fossa คือ **dense fibrous tissue**!)
> 13. **True vocal fold มี seromucous gland หรือไม่?** → **ไม่มี!** (มีที่ส่วนอื่นของ lamina propria ของ larynx และ epiglottis โดย posterior > anterior) — ออก `Ans_57` Lab ข้อ 2!
> 14. **Kulchitsky cell vs Clara/Goblet/Pneumocyte II** → **Kulchitsky cell** เป็น **diffuse neuroendocrine cell** (dense core granules, หลั่ง serotonin คุม tone หลอดลม/หลอดเลือด) ต่างจากเซลล์หลั่งเมือก/สารลดแรงตึงผิว
> 15. **Nail biting (Onychophagia) ทำลายส่วนใดแล้วติดเชื้อที่ nail bed?** → **`Hyponychium`** (ใต้ free edge กันเชื้อรา!) ส่วน **`Eponychium` (cuticle)** อยู่ด้าน proximal ปกป้อง **lunula และ nail matrix**!

> [!TIP]
> **จุดระวังพิเศษจาก `Lab_Manual_Micro2_2568` & `Assignment_All_Micro`**
> - **Assignment 2 OCR Alert**: เฉลยการบ้านสแกนบางฉบับอาจ OCR พิมพ์ Lingual tonsil ผิดเป็น "Keratinized" — **ที่ถูกต้อง 100%** ตามทั้งเลคเชอร์และคู่มือแล็บคือ **`Nonkeratinized` stratified squamous epithelium** ทั้ง Palatine และ Lingual tonsil!
> - **Slide 43 (TMJ newborn)**: ในทารกแรกเกิด `condyle of mandible` ยังเห็น **hyaline cartilage** เพราะอยู่ในระยะเจริญเติบโต!
> - **Slide 41 (Soft palate nasal side)**: มี epithelium **2 ชนิด** คือ pseudostratified ciliated columnar with goblet cells **และ** nonkeratinized stratified squamous (ตรง **free border**)!
> - **Slide 77 (Pituitary)**: **Pars nervosa (สีจาง)** = blood capillaries · **Pars distalis (สีเข้ม)** = sinusoids!
> - **Slide 51–52 (Terminal bronchiole)**: ปกติ**ไม่มี goblet cell** แต่**พบได้ในผู้สูบบุหรี่**!

> [!TIP]
> **สรุปข้อควรจำเพิ่มเติมจาก `Ans_57_Micro_Midterm` (Lab Spotters 40 ข้อ ที่ปรากฏในโพย)**
> - **Lab Q1**: Large artery (elastic fiber เยอะใน T. media) — **ไม่ใช่**ผนัง Left ventricle!
> - **Lab Q3**: 1° lymphatic nodule = **resting B lymphocytes** (พบ MALT ในทางเดินหายใจ/trachea ได้)
> - **Lab Q4**: Thick skin — ชี้จุดเปิดที่ผิว = **opening of eccrine sweat gland** (sweat pore)
> - **Lab Q6 / Q11**: Sublingual artery = **Medium-sized artery** (smooth muscle เด่นใน T. media)
> - **Lab Q7 / Quiz 6 Q5**: Trachea — กล้ามเนื้อด้านหลังที่เชื่อมปลาย C-ring = **trachealis muscle**; mucoserous gland อยู่ที่ **submucosa**
> - **Lab Q10**: Sebaceous gland เปิดที่ **middle isthmus (neck) of hair follicle**
> - **Lab Q12**: Bronchus — **plates of cartilage** + epithelium เตี้ยกว่าและ goblet cell น้อยกว่า trachea
> - **Lab Q15**: Soft palate — ด้าน oral เป็น **lining mucosa** (nonkeratinized strat. sq.)
> - **Lab Q20**: CT sheath ของ hair follicle — กล้ามเนื้อที่เกาะ = **arrector pili muscle**
> - **Lab Q21**: แยก blood capillary vs small artery (ดูขนาด lumen และชั้น SM 3–8 ชั้น)
> - **Lab Q23**: **Vermilion zone** ของริมฝีปาก — พบ **Fordyce granules** (sebaceous glands) **ได้!**
> - **Lab Q24 / Quiz 3 Q5**: **Stratum granulosum** — เซลล์ที่สร้าง keratohyalin granules คือ **keratinocyte**
> - **Lab Q25**: AV valve — แยกจาก SL valve โดยดู **ทิศทางการไหลของเลือด** และ **papillary muscle / chordae tendineae**
> - **Lab Q26**: ช่องว่าง **sinusoids** = discontinuous capillary
> - **Lab Q27 / Quiz 4 Q5**: **Circumvallate papilla** + **Glands of von Ebner** (serous)
> - **Lab Q28**: Dorsal/ventral tongue — **ไม่มี submucosa** เจอ muscle เลย!
> - **Lab Q34**: TMJ **articular disc** (dense fibrous CT)
> - **Lab Q35**: **Semilunar valve** — บุด้วย **endocardium** ทั้งสองด้าน
> - **Lab Q36**: **Dust cell** (alveolar macrophage)
> - **Lab Q37**: Cheek (มีด้าน skin และ buccal mucosa) — **Stratum granulosum พบได้เฉพาะบริเวณที่มี keratin** (เช่น ด้าน skin หรือ linea alba buccalis)
> - **Lab Q38**: **Filiform papilla** = **masticatory mucosa** (เหมือน gingiva และ hard palate)
> - **Lab Q42** *(จากโพย `Ans_57_Micro_Midterm`)*: การรับรสใน taste bud — **Fungiform = CN VII**, **Circumvallate = CN IX**
> - **Lab Q43 / Quiz 3 Q4**: **Eponychium** *(ในโพยสะกด Epinychium)* ปกป้อง **lunula** (และ nail matrix)
> - **Lab Q44**: **Myoepithelial cell** พบหุ้ม acini ของต่อมน้ำลาย (รวมถึง sublingual gland)
> - **Lab Q45**: **Specific atrial granules (ANP)** สร้างที่ **atrium** และทำให้ **decrease** thirst / BP (ขับเกลือและน้ำ, ยับยั้ง renin & aldosterone)
> - **Lab Q X**: **Right atrium** รับเลือดจาก **superior vena cava** (และบริเวณ papillary m./chordae tendineae **ไม่มี subendocardium**)

---

## 5. สารบัญบทเรียน (Go to Chapter)

1. **[Chapter 01 — Cardiovascular & Lymphatic Organs](./chapters/01_Cardiovascular_and_Lymphatic_Organs.md)** *(6 ภาพสไลด์จริง)* — Blood & Lymph Vessels, Microcirculation, Heart & Impulse Conducting System, MALT, Tonsils, Lymph Node, Thymus, Spleen + Lab 1, 2, 7 (Heart) & Assign 1, 2, 7 (ข้อ 2–3)
2. **[Chapter 02 — Oral Mucosa, Tongue, TMJ & Salivary Glands](./chapters/02_Oral_Mucosa_Tongue_TMJ_and_Salivary_Glands.md)** *(4 ภาพสไลด์จริง)* — Oral Epithelium & Maturation, Lip/Cheek/Alveolar/Ventral Tongue, 4 Papillae & Taste Buds, Hard & Soft Palate, TMJ, Major/Minor Salivary Glands & Duct System + Lab 4, 5 & Assign 4, 5
3. **[Chapter 03 — Integumentary & Respiratory Histology](./chapters/03_Integumentary_and_Respiratory_Histology.md)** *(5 ภาพสไลด์จริง)* — Thick vs Thin Skin, Keratinocytes & Nonkeratinocytes, Soft vs Hard Keratin, Hair/Pilosebaceous Unit, Sweat Glands, Nail, Larynx/Epiglottis/Vocal Fold, Tracheobronchial Tree & Blood-Air Barrier + Lab 3, 6 & Assign 3, 6
