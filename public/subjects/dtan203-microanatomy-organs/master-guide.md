# DTAN203 — Microanatomy of Human Organs (Midterm Master Guide)

คู่มือหลักสำหรับสอบกลางภาค **DTAN203 / DTIP243 (ปี 2 เทอม 2)** ครอบคลุมเนื้อหาทั้ง 7 เลคเชอร์ (`Blood & Lymph Vessels`, `Lymphatic Tissues & Organs`, `Palate, TMJ & Salivary Glands`, `Oral Mucosa & Tongue`, `Integument`, `Larynx, Trachea, Bronchi & Lung`, และ `Heart`) ผนวกแนว **Lab Spotter & Moodle Quiz 1–7** และข้อสอบเก่า **DTMU57 (ปรนัย 50 ข้อ + Lab 40 สถานี)**

> [!IMPORTANT]
> **ขอบเขตเนื้อหาและแหล่งอ้างอิง**
> - เนื้อหาทั้งหมดยึดจากไฟล์เลคเชอร์ทั้ง 7 บทของภาควิชากายวิภาคศาสตร์ คณะทันตแพทยศาสตร์ ม.มหิดล, เฉลยคำใบ้จาก **Moodle Quiz 1–7**, และบันทึกข้อสอบเก่า **DTMU57 (`Ans_57_Micro_Midterm`)**
> - หัวใจสำคัญของการสอบวิชา **Microanatomy Midterm** คือ **"การแยกสไลด์หน้าตาคล้ายกัน (Look-Alike Slide Differential Diagnosis)"** ภายในไม่กี่วินาที โดยดู **Landmark ทางกล้องจุลทรรศน์ที่ตัดสินได้ 100%** แทนการเดาจากความคุ้นตา

---

## 1. โครงสร้างข้อสอบและแผนที่บทเรียน (Midterm Blueprint)

จากรีวิวข้อสอบกลางภาค **DTMU57 (2/2568 ครั้งที่ 1)** รูปแบบข้อสอบประกอบด้วย **ปรนัย 50 ข้อ + Lab Spotter 40 ข้อ** แบ่งตามอาจารย์ผู้สอนดังนี้:

| บทในเว็บนี้ | หัวข้อเลคเชอร์ | อาจารย์ (ตามรีวิว DTMU57) | จำนวนข้อ MCQ (อ้างอิง DTMU57) | จุดเน้นพิเศษ |
| :--- | :--- | :--- | :--- | :--- |
| **Ch 01** | Blood and lymph vessels | พี่จ้อน (อ.ดร.ขจรเกียรติ) | ~6 ข้อ | Microcirculation, Elastic vs Muscular artery, Sinusoid, Large vein, Vasa vasorum, Central lacteal |
| **Ch 01** | Lymphatic tissue & organs | พี่พลอย (ผศ.ดร.วรัญญา) | ~6 ข้อ | Tonsil 3 ชนิด, Lymph node vs Thymus vs Spleen, Epithelial reticular cell, Marginal zone, Open circulation |
| **Ch 01** | Heart | พี่ปู (ผศ.ดร.จิรัฏฐิกาญจน์) | ~7 ข้อ | Atrium vs Ventricle, ANP granules, Purkinje vs Cardiac muscle, SA vs AV node, Conducting sequence, ANS |
| **Ch 02** | Oral mucosa and tongue | พี่พลอย (ผศ.ดร.วรัญญา) | ~7 ข้อ | Ortho- vs Para- vs Nonkeratinized, Lip/Cheek/Ventral tongue, 4 Tongue papillae, Taste bud & von Ebner |
| **Ch 02** | Palate, TMJ & Salivary glands | พี่แพน (อ.ดร.ปาน) | ~13 ข้อ | Hard vs Soft palate, Retrodiscal pad, Articular fibrous covering, Synovial membrane, 3 Major glands & Ducts *(รีวิวย้ำว่าออกค่อนข้างงง อ่านละเอียด!)* |
| **Ch 03** | Integument | พี่มาย (ผศ.ดร.กนกวรรณ) | ~5 ข้อ | Thick vs Thin skin, Stratum granulosum, Arrector pili, Apocrine secretion = Merocrine!, Eponychium vs Hyponychium |
| **Ch 03** | Larynx, trachea, bronchi & lung | พี่แจน (รศ.ดร.ณัฐชลี) | ~6 ข้อ | Epiglottis, True vocal fold, Trachealis, Cartilage ring vs plate vs none, Clara vs Kulchitsky vs Pneumocyte I/II |

```mermaid
flowchart TD
    M["DTAN203 Midterm (7 Lectures)"] --> C1["Ch 01: CV & Lymphatic"]
    M --> C2["Ch 02: Oral, Tongue, TMJ & Salivary"]
    M --> C3["Ch 03: Skin & Respiratory"]

    C1 --> V["Blood & Lymph Vessels (L1)"]
    C1 --> H["Heart & Conducting System (L7)"]
    C1 --> L["Lymphatic Organs (L2)"]

    C2 --> OM["Oral Mucosa & 4 Papillae (L4)"]
    C2 --> P["Hard/Soft Palate (L3)"]
    C2 --> T["TMJ & Synovium (L3)"]
    C2 --> S["Salivary Glands & Ducts (L3)"]

    C3 --> SK["Integument & Nail (L5)"]
    C3 --> R["Larynx, Trachea, Bronchi & Lung (L6)"]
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
| **Large (Elastic) Artery vs Medium (Muscular) Artery** | ชนิดเส้นใยเด่นใน Tunica media + ความชัดของ iEL/xEL | **Large artery**: Fenestrated elastic sheaths เยอะมาก (เด่นเมื่อย้อมพิเศษ Elastic stain), iEL/xEL **แยกยาก** | **Medium artery**: Circular smooth muscle เด่น, **iEL และ xEL ชัดเจนที่สุด** |
| **Artery vs Vein (ขนาดเท่ากัน)** | ความหนาผนัง + รูปทรง Lumen + Valve | **Artery**: ผนังหนากว่า, Lumen **เล็กและกลม**, ไม่มี valve | **Vein**: ผนังบางกว่า, Lumen **ใหญ่และแฟบ/ไม่กลม**, มี **valves** (projection ของ T. intima) |
| **Large Vein vs Large Artery** | ชั้นที่หนาที่สุด + Longitudinal SM | **Large vein** (เช่น Vena cava): **T. adventitia หนาสุด** และมี **longitudinal smooth muscle** | **Large artery** (เช่น Aorta): **T. media หนาสุด** อัดแน่นด้วย elastic laminae |
| **Small Artery vs Arteriole** | จำนวนชั้น Smooth muscle ใน T. media | **Small artery**: ~**3–8 ชั้น** SM, เห็น iEL/xEL | **Arteriole**: **1–2 ชั้น** SM |
| **Venule vs Small Vein** | การมี Tunica media | **Venule** (~30 µm): **ไม่มี** T. media | **Small vein** (ถึง 200 µm): มี SM **1–2 ชั้น** ใน T. media |
| **Blood Capillary vs Lymphatic Capillary (Central lacteal)** | Basal lamina + Pericytes + RBCs | **Blood capillary** (~7–9 µm): กลมสม่ำเสมอ, มี **pericytes**, BM ต่อเนื่อง (ยกเว้น sinusoid), พบ RBC | **Lymph capillary**: ปลายตัน, **ใหญ่และไม่สม่ำเสมอ**, BM ไม่สมบูรณ์, **ไม่มี pericytes**, มี lymph/lymphocytes |
| **Umbilical Artery vs Umbilical Vein** | Internal elastic lamina + ความหนาผนัง | **Umbilical artery**: ผนังหนา lumen เล็ก, **ไม่มี iEL**, นำเลือด **deoxygenated** | **Umbilical vein**: ผนังบาง lumen ใหญ่, **มี iEL**, นำเลือด **oxygenated** |
| **Main Lymphatic Trunk (Thoracic duct) vs Medium Vein** | โครงสร้าง T. media | **Thoracic duct**: คล้าย medium vein **แต่** T. media **หนา** และมี **longitudinal + circular** SM | **Medium vein**: T. media บางกว่า มีเฉพาะ circular SM |

### 3.2 กลุ่มอวัยวะน้ำเหลือง (Lymphatic Organs Look-Alikes)

| สไลด์ | Capsule | Afferent Lymphatic | ลักษณะตัดสินขาดที่เห็นทันทีใน H&E |
| :--- | :--- | :--- | :--- |
| **MALT** (Diffuse / Nodules) | **ไม่มี** | **ไม่มี** | Diffuse = กระจายไม่มีขอบเขตชัด; Secondary nodule = มี **germinal center** (ซีด) + mantle zone (เข้ม) อยู่ใต้ mucosa ทางเดินอาหาร/หายใจ |
| **Palatine Tonsil** | Partial (ฐาน) | **ไม่มี** | **Nonkeratinized strat. sq. epi.** + **10–20 deep branching crypts** + mucous glands เปิดที่ผิว (ส่วนใหญ่) |
| **Lingual Tonsil** | Partial (ฐาน) | **ไม่มี** | **Nonkeratinized strat. sq. epi.** + crypts **น้อยและไม่แตกแขนง** + mucous glands เปิดเข้า **crypts** |
| **Pharyngeal Tonsil (Adenoid)** | Partial (ฐาน) | **ไม่มี** | **Pseudostratified ciliated columnar epi. with goblet cells** + ร่องตื้น/crypts น้อย + **mixed** glands |
| **Lymph Node** | **มี (สมบูรณ์)** | **มี (ทาง convex surface)** | มี **Cortex** (lymphatic nodules + **subcapsular sinus**), **Paracortex** (T cells + HEV), **Medulla** (medullary cords & sinuses) |
| **Thymus** | **มี (septum ไม่สมบูรณ์)** | **ไม่มี** | มี Cortex เข้ม (thymocytes แน่น) / Medulla ซีด, **ไม่มี lymphatic nodules**, พบ **Hassall's corpuscles** (eosinophilic วนซ้อนเป็นวง!) |
| **Spleen** | **มี** | **ไม่มี** *(ไม่มี HEV ด้วย!)* | **ไม่มี Cortex/Medulla** แต่แบ่งเป็น **White pulp** (nodules + **eccentric central artery/arteriole** + PALS) และ **Red pulp** (เต็มไปด้วย RBCs, splenic cords + sinusoids) |

### 3.3 กลุ่มหัวใจและลิ้นหัวใจ (Heart & Valves Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Endocardium vs Myocardium vs Epicardium** | **Endocardium**: ติด lumen, มี simple squamous endothelium + **Purkinje fibers** ในชั้น subendocardial *(ยกเว้น papillary m. & chordae tendineae ไม่มีชั้นนี้!)* · **Myocardium**: หนาที่สุด เป็น cardiac muscle + intercalated discs · **Epicardium**: ผิวนอก มี mesothelium + **adipose tissue** & coronary vessels |
| **Purkinje Fiber vs Ordinary Cardiac Muscle** | **Purkinje**: เซลล์ **ใหญ่กว่า**, ย้อม **สีซีด** เพราะมี **glycogen มาก & myofibrils น้อย**, นิวเคลียสกลม 1–2 อัน, **ไม่มี T-tubules**, เชื่อมด้วย desmosome + gap junction |
| **Semilunar Valve vs AV Valve (Quiz 7 Q3!)** | ดู **ผนังที่ติดกับลิ้น** และ **ทิศทางแผ่นลิ้น (cusps)**: **Semilunar valve** ติดกับผนังหลอดเลือดใหญ่ (elastic artery), 3 cusps, ไม่มี chordae tendineae · **AV valve** อยู่ระหว่างห้อง atrium–ventricle, มี **chordae tendineae** ยึดกับ **papillary muscle** *(ด้าน atrial มี endocardium หนาและ elastic มากกว่าด้าน ventricular!)* |
| **Large Artery vs Left Ventricle Wall (Lab Q1!)** | **Large artery**: แผ่น elastic laminae หยักซ้อนกันแน่นใน T. media (ไม่ใช่ striated cardiac muscle fibers ที่มี intercalated discs!) |
| **SA Node vs AV Node** | **SA node**: อยู่ **subepicardial** (SVC–RA junction), **nodal cells เยอะ**, transitional cells **น้อย** · **AV node**: อยู่ **subendocardial** (triangle of Koch, septal wall of RA), **transitional cells เยอะ**, nodal cells **น้อย** (delay impulse!) |

### 3.4 กลุ่มเยื่อบุช่องปาก ลิ้น และเพดานปาก (Oral Cavity, Tongue & Palate Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Lip vs Cheek (Quiz 4 Q1–2!)** | ดู **ปริมาณไขมัน (adipose tissue)** และ **skin appendages**: **Lip** มี 3 โซนต่อเนื่องกัน (Skin → **Vermilion zone** บาง/keratinized/CNT papillae ยาว+capillary loops/ไม่มี hair & sweat → Labial mucosa nonkeratinized) แกนกลางเป็น **orbicularis oris m.** · **Cheek** มี buccal fat pad/ไขมันมากกว่า, แกนกลางเป็น **buccinator m.** |
| **Hard Palate vs Soft Palate (Quiz 5 Q1!)** | ดู **แกนกลาง (framework)**: **Hard palate** มี **กระดูก (bone)** + ด้าน oral เป็น keratinized (masticatory) · **Soft palate** ด้านหน้ามี aponeurosis ด้านหลัง 2/3 มี **skeletal muscle** + ด้าน oral เป็น **nonkeratinized** (lining) · *ด้าน nasal ของทั้งคู่เป็น Pseudostratified ciliated columnar with goblet cells!* |
| **Orthokeratinized vs Parakeratinized vs Nonkeratinized** | **Orthokeratinized**: St. corneum **ไม่มี nucleus**, St. granulosum ชัด · **Parakeratinized**: St. corneum **ยังมี pyknotic (shrunken) nuclei**, keratohyalin น้อย · **Nonkeratinized**: ไม่มี St. corneum/granulosum, แบ่งเป็น 3 ชั้น (basale, intermedium, superficiale) เซลล์ผิวมีนิวเคลียสปกติ |
| **4 Tongue Papillae** | **Filiform**: แหลมคล้ายขน, **keratinized**, **ไม่มี taste bud** (masticatory) · **Fungiform**: รูปเห็ด, **nonkeratinized**, **ไม่มีร่องลึก**, taste bud อยู่ **ด้านบน (superior surface)** · **Foliate**: รูปใบไม้/สันขนาน+ร่องลึก (ด้านข้างหลังลิ้น), **nonkeratinized**, taste bud อยู่ **ด้านข้าง (lateral wall)** · **Circumvallate**: ใหญ่สุด หน้า sulcus terminalis, **มีร่องลึกล้อมรอบ + Glands of von Ebner (serous)**, ผิวบน keratinized / ด้านข้าง nonkeratinized, taste bud อยู่ **ด้านข้าง (lateral wall)** |
| **Ventral Tongue vs Floor of Mouth** | ทั้งคู่เป็น **Lining mucosa** ที่ **nonkeratinized, บางมาก, เส้นเลือดเยอะ** (ดูดซึมยาอมใต้ลิ้นดี) **แต่ Ventral tongue ไม่มี submucosa** (ติดกับ tongue muscle แน่น) ส่วน **Floor of mouth มี submucosa** (ติดหลวม ๆ) |

### 3.5 กลุ่มต่อมน้ำลาย (Salivary Glands & Ducts Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Parotid vs Submandibular vs Sublingual (Quiz 5 Q3!)** | ดู **สัดส่วน Serous : Mucous acini** — **Parotid**: **Serous ล้วน** (สีเข้ม, นิวเคลียสกลม) + adipocytes แทรก + intercalated/striated ducts เยอะ · **Submandibular**: **Mixed เด่น Serous** (เห็นทั้ง serous สีเข้ม และ mucous สีซีดมี serous demilune) · **Sublingual**: **Mixed เด่น Mucous** (สไลด์สีซีดมากเป็นส่วนใหญ่, serous demilunes เด่น, **เห็นท่อน้อยสุด** เพราะ intercalated/striated duct สั้นมาก!) |
| **Intercalated vs Striated vs Excretory Duct (Quiz 5 Q4!)** | ดู **Epithelium + Basal striation + เนื้อเยื่อรอบท่อ**: **Intercalated** (intralobular): high squamous–low cuboidal, **แคบสุด**, ไม่มี striation, ล้อมด้วย acini · **Striated/Secretory** (intralobular): simple cuboidal–columnar, **มี basal striation เด่น** (สีชมพูเข้ม), มี capillary ใกล้ฐาน, ล้อมด้วย acini · **Excretory** (interlobular): high columnar → pseudostratified columnar → stratified squamous, **อยู่ใน connective tissue septum** ร่วมกับหลอดเลือด/เส้นประสาท |

### 3.6 กลุ่มผิวหนังและทางเดินหายใจ (Skin & Respiratory Look-Alikes)

| คู่สไลด์ที่ชอบหลอก | จุดตัดสินขาด (Key Distinguisher) |
| :--- | :--- |
| **Thick Skin vs Thin Skin (Quiz 3 Q1!)** | **Thick skin** (ฝ่ามือ/ฝ่าเท้า): St. corneum **หนามาก**, มี **5 ชั้น (มี St. lucidum)**, Interdigitation ลึก, **ไม่มี hair & sebaceous gland** (มี eccrine sweat!) · **Thin skin**: St. corneum บาง, **4 ชั้น (ไม่มี St. lucidum)**, มี **hair follicle, arrector pili, sebaceous gland** |
| **Eccrine vs Apocrine Sweat Gland (Quiz 3 Q2!)** | **Eccrine**: **Lumen เล็ก**, เซลล์ secretory **สีซีด** (pyramidal), ท่อเปิดตรงที่ **sweat pore บนผิวหนัง** · **Apocrine**: **Lumen กว้างมาก**, เซลล์ cuboidal (protein-rich), ท่อตรงเปิดเข้า **hair follicle เหนือ sebaceous gland** *(ทั้งคู่หลั่งแบบ **merocrine**!)* |
| **Sebaceous Gland vs Serous/Mucous Acini** | **Sebaceous**: simple branched alveolar, **holocrine**, เซลล์มีฟองไขมันซีด (foamy), อยู่ **ในสามเหลี่ยมระหว่าง arrector pili กับ hair follicle** เปิดที่ **isthmus** |
| **Trachea vs Bronchus vs Bronchiole (Quiz 6 Q3!)** | ดู **Cartilage + Submucosal gland + Muscle**: **Trachea / 1° bronchus**: **C-shaped hyaline cartilage ring** + trachealis m. ด้านหลัง + gland ใน submucosa · **Intrapulmonary (2°/3°) bronchus**: **Plates of hyaline cartilage** + **muscularis mucosae** + gland มากขึ้น · **Bronchiole**: **ไม่มี cartilage, ไม่มี submucosal gland**, smooth muscle รอบผนัง, เปลี่ยนเป็น simple columnar → cuboidal |
| **Alveolar Duct vs Alveolar Sac vs Alveolus (Quiz 6 Q4!)** | **Alveolar duct**: ทางเดินลม **ทรงยาว (elongated airway)** เปิดออกเป็นช่องข้างเคียง · **Alveolar sac**: **กลุ่ม/กระจุก (cluster)** ของถุงลม · **Alveolus**: ถุงลมเดี่ยว ๆ |
| **Pneumocyte I vs Pneumocyte II vs Dust Cell** | **Pneumocyte I**: **simple squamous** (แบนราบ, 40% จำนวนแต่คลุม 90% พื้นที่) · **Pneumocyte II**: **cuboidal** ยื่นเข้า lumen (60% จำนวนแต่คลุม 10% พื้นที่, lamellar bodies → surfactant) · **Dust cell (Macrophage)**: เซลล์อิสระอยู่ใน lumen หรือ interalveolar septum |
| **Epiglottis (Anterior/Upper Post vs Lower Post) & Vocal Fold (Quiz 6 Q1!)** | **Anterior / Tip / Upper 1/2 posterior epiglottis & True vocal fold**: **Nonkeratinized strat. sq. epi.** · **Lower 1/2 posterior epiglottis & Vestibular fold (false)**: **Pseudostratified ciliated columnar epi. with goblet cells** *(True vocal fold **ไม่มี** seromucous gland!)* |

---

## 4. รวมจุดหลอกยอดฮิตจาก `Quiz_1_7` และ `Ans_57_Micro_Midterm` (Trap Highlights!)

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
> **สรุปข้อควรจำเพิ่มเติมจาก `Ans_57_Micro_Midterm` (Lab Spotters 40 ข้อ ที่ปรากฏในโพย)**
> - **Lab Q1**: Large artery (elastic fiber เยอะใน T. media) — **ไม่ใช่**ผนัง Left ventricle!
> - **Lab Q3**: 1° lymphatic nodule = **resting B lymphocytes** (พบ MALT ในทางเดินหายใจ/trachea ได้)
> - **Lab Q4**: Thick skin — ชี้จุดเปิดที่ผิว = **opening of eccrine sweat gland** (sweat pore)
> - **Lab Q6 / Q11**: Sublingual artery = **Medium-sized artery** (smooth muscle เด่นใน T. media)
> - **Lab Q7 / Quiz 6 Q5**: Trachea — กล้ามเนื้อด้านหลังที่เชื่อมปลาย C-ring = **trachealis muscle**; mucoserous gland อยู่ที่ **submucosa**
> - **Lab Q10**: Sebaceous gland เปิดที่ **middle isthmus (neck) of hair follicle**
> - **Lab Q12**: Bronchus — **plates of cartilage** + epithelium เตี้ยกว่าและ goblet cell น้อยกว่า trachea
> - **Lab Q20**: CT sheath ของ hair follicle — กล้ามเนื้อที่เกาะ = **arrector pili muscle**
> - **Lab Q23**: **Vermilion zone** ของริมฝีปาก — พบ **Fordyce granules** (sebaceous glands) **ได้!**
> - **Lab Q24 / Quiz 3 Q5**: **Stratum granulosum** — เซลล์ที่สร้าง keratohyalin granules คือ **keratinocyte**
> - **Lab Q25**: AV valve — แยกจาก SL valve โดยดู **ทิศทางการไหลของเลือด** และ **papillary muscle / chordae tendineae**
> - **Lab Q26**: ช่องว่าง **sinusoids** = discontinuous capillary
> - **Lab Q27 / Quiz 4 Q5**: **Circumvallate papilla** + **Glands of von Ebner** (serous)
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

1. **[Chapter 01 — Cardiovascular & Lymphatic Organs](./chapters/01_Cardiovascular_and_Lymphatic_Organs.md)** — Blood & Lymph Vessels, Microcirculation, Heart & Impulse Conducting System, MALT, Tonsils, Lymph Node, Thymus, Spleen
2. **[Chapter 02 — Oral Mucosa, Tongue, TMJ & Salivary Glands](./chapters/02_Oral_Mucosa_Tongue_TMJ_and_Salivary_Glands.md)** — Oral Epithelium & Maturation, Lip/Cheek/Alveolar/Ventral Tongue, 4 Papillae & Taste Buds, Hard & Soft Palate, TMJ, Major/Minor Salivary Glands & Duct System
3. **[Chapter 03 — Integumentary & Respiratory Histology](./chapters/03_Integumentary_and_Respiratory_Histology.md)** — Thick vs Thin Skin, Keratinocytes & Nonkeratinocytes, Soft vs Hard Keratin, Hair/Pilosebaceous Unit, Sweat Glands, Nail, Larynx/Epiglottis/Vocal Fold, Tracheobronchial Tree & Blood-Air Barrier
