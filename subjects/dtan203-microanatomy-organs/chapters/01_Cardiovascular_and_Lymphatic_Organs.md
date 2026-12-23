# Chapter 01 — Cardiovascular & Lymphatic Organs

บทนี้รวมเนื้อหา 3 เลคเชอร์ที่มีความเชื่อมโยงด้านระบบไหลเวียนและภูมิคุ้มกัน ได้แก่ **`01_Blood_Lymph_Vessels`**, **`07_Heart_2025`**, และ **`02_Lymphatic_2026`** พร้อมแนว **Moodle Quiz 1, 2, 7** และข้อสอบเก่า **DTMU57**

---

## ส่วนที่ 1: Blood and Lymph Vessels (หลอดเลือดและท่อน้ำเหลือง)

### 1.1 Microcirculation (ระบบไหลเวียนจุลภาค)

ระบบไหลเวียนระหว่าง `arteriole` → `capillary` → `venule` ทำหน้าที่ขนส่งเซลล์ ออกซิเจน สารต่าง ๆ และช่วยควบคุมอุณหภูมิร่างกาย (body temperature regulation) ประกอบด้วย:
- **Arteriole** → **Central (Thoroughfare) channel** (ควบคุมโดย **metarteriole** ที่มี smooth muscle cells) → ไหลแบบ **ต่อเนื่อง (continuous blood flow)**
- **Branches of (true) capillary network** (ควบคุมโดย **precapillary sphincter** ที่มี smooth muscle cells) → ไหลแบบ **เป็นช่วง ๆ (intermittent blood flow)**
  - **Sphincter relaxed**: เลือดไหลผ่านทั้ง **true capillary bed** และ **central channel**
  - **Sphincter contracted**: เลือดไหลลัดผ่านเฉพาะ **central channel** เท่านั้น

```mermaid
flowchart LR
    A["Arteriole"] --> M["Metarteriole (SM cells)"]
    M -->|"Continuous flow"| C["Central (Thoroughfare) Channel"]
    M --> P["Precapillary Sphincter (SM cells)"]
    P -->|"Relaxed: intermittent flow"| T["True Capillary Network"]
    C --> V["Venule"]
    T --> V
```

> [!WARNING]
> **จุดหลอกข้อสอบ (`Ans_57` Blood & Lymph Q1!)**
> ห้ามสลับคู่คำ! จำแม่น ๆ: **Central channel = Continuous + Metarteriole** (`C-C-M`) และ **True capillary = Intermittent + Precapillary sphincter** (`T-I-P`)!

---

### 1.2 โครงสร้างทั่วไป 3 ชั้นของผนังหลอดเลือด (3 Tunicae)

| ชั้น (Tunica) | องค์ประกอบหลัก | จุดสังเกตสำคัญ |
| :--- | :--- | :--- |
| **1. Tunica intima (interna)** | • **Endothelium** (specialized simple squamous cells)<br>• **Basement membrane**<br>• **Subendothelial layer** (loose CT)<br>• **Internal elastic lamina (iEL)** | ติดกับ Lumen (อาจเห็น RBCs); **iEL** หนาและชัดเจน แยก T. intima จาก T. media |
| **2. Tunica media** | • **Circular smooth muscle cells**<br>• Collagen & elastic fibers<br>• **External elastic lamina (xEL)** | **xEL** บางกว่าและขาดตอน (more fragmented) กว่า iEL แยก T. media จาก T. adventitia |
| **3. Tunica adventitia (externa)** | • **Connective tissue** | ชั้นนอกสุด; ในหลอดเลือดขนาดใหญ่มี vasa vasorum, nervi vasorum และ lymphatics |

> [!IMPORTANT]
> **Endothelial Cells vs Pericytes (ออก `Ans_57` Q3!)**
> - **Endothelial cells** (simple squamous บุตลอดตั้งแต่หัวใจจนถึง capillary เล็กสุด) ทำหน้าที่ 5 อย่าง:
>   1. Selective permeability barrier
>   2. Control **angiogenesis**
>   3. Control **blood clot formation**
>   4. Modulate **smooth muscle cell activity**
>   5. Regulate **migration of inflammatory cells**
> - **Pericytes** (เซลล์รอบ capillary): ทำหน้าที่ **contractile activity** และมีศักยภาพเป็น **mesenchymal stem cells** ช่วยกระบวนการซ่อมแซม (repair process)
> - **Trap**: `Endothelial cells` **ไม่ใช่** stem cells!

**โครงสร้างพิเศษภายในผนังหลอดเลือด (`Vasa vasorum`, `Nervi vasorum`, `Lymphatics`)**:
- **Vasa vasorum** (หลอดเลือดที่เลี้ยงผนังหลอดเลือด — ออก **Quiz 1 Q5!**): พบส่วนใหญ่ที่ **T. adventitia** และอาจแทรกเข้า **T. media** ของหลอดเลือดขนาดใหญ่
- **Nervi vasorum**: เส้นประสาทเลี้ยงผนังหลอดเลือด แบ่งเป็น **myelinated (sensory ending)** และ **non-myelinated (ANS)**
- **Lymphatics**: พบที่ **T. adventitia** ของ **large artery & large vein**

---

### 1.3 Capillaries (หลอดเลือดฝอย: เส้นผ่านศูนย์กลาง ~7–9 µm ≈ ขนาด RBC)

แลกเปลี่ยนก๊าซและสารอาหารระหว่างเลือดกับ interstitial fluid แบ่งเป็น 3 ชนิด:

| คุณสมบัติ | **Continuous Capillary** | **Fenestrated Capillary** | **Discontinuous (Sinusoid)** |
| :--- | :--- | :--- | :--- |
| **ตำแหน่งที่พบ** | **Muscle, connective tissue, CNS** | **Endocrine glands, kidney, intestinal villi** | **Endocrine glands, liver, bone marrow, spleen** |
| **Endothelial cells** | สมบูรณ์ต่อเนื่อง (complete layer) | มีช่องเล็ก ๆ (fenestrated) | ช่องขนาดใหญ่ (large fenestrated) |
| **วิธีขนส่งสาร** | Pinocytotic vesicles | Fenestrations + pinocytotic vesicles | **Large intercellular clefts** |
| **Basement membrane** | **Continuous** | **Continuous** | **Discontinuous / Absent** |
| **Pericytes** | **มี (Present)** | **มี (Present)** | **มี (Present)** |

> [!TIP]
> **คลังข้อสอบ (`Ans_57` Q5 & Lab Q26)**: ถ้าโจทย์ถาม capillary ใน **Bone marrow / Liver / Spleen** → ตอบ **Discontinuous (Sinusoid)** โดยมีจุดเด่นคือ **large intercellular clefts** และ **discontinuous/absent basement membrane**! ส่วน **Kidney** และ **intestinal villi** = **Fenestrated**! *(สไลด์หน้า 40 ถามตรง ๆ ว่า sinusoid พบใน kidney หรือไม่ → **ไม่ใช่**! Kidney เป็น fenestrated)*

---

### 1.4 เปรียบเทียบ Arteries และ Veins ทุกขนาด

**หลักเปรียบเทียบเบื้องต้น (เมื่อขนาดเท่ากัน)**:
- **Wall thickness**: Artery > Vein
- **Lumen (X-section)**: Artery **เล็กและกลมกว่า** · Vein **ใหญ่และไม่กลม/แฟบ**
- **Valves**: พบใน **Veins** (ไม่พบใน arteries)

#### ตารางเปรียบเทียบ Arteries 4 ขนาด

| ชนิด | ชื่อเรียก / ตัวอย่าง | Tunica intima | Tunica media | Tunica adventitia | จุดแยกสไลด์ (Quiz 1) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Large Artery** | Elastic / Conducting — **Aorta, brachiocephalic, common carotid, subclavian, common iliac** | Endothelium + BM + subendothelial layer | **Fenestrated elastic sheaths เยอะมาก** + SM + collagen (ช่วยคง BP ระหว่างหัวใจเต้น) | CT บาง + vasa vasorum, nervi vasorum, lymphatics | **iEL/xEL แยกยาก** เพราะกลืนไปกับแผ่น elastic จำนวนมากใน T. media! (Quiz 1 Q3: special elastic stain) |
| **Medium-sized Artery** | Muscular / Distributing — **named arteries ส่วนใหญ่** (เช่น sublingual, maxillary a.) | บาง; **iEL เด่นชัดมาก** | **Circular SM เด่น** (elastic ลดลง; นับชั้นยาก) + **xEL เด่นชัด** | หนา | **iEL และ xEL แยกง่ายที่สุด** เพราะ elastic น้อยใน T. media ทำให้ขอบ lamina ชัด! (Quiz 1 Q2, Lab Q6/Q11) |
| **Small Artery** | หลอดเลือดแดงเล็ก | Endothelium + iEL | **3–8 ชั้น** SM + xEL | CT | แยกจาก arteriole ด้วยจำนวนชั้น SM (Quiz 1 Q4) |
| **Arteriole** | หลอดเลือดแดงจิ๋ว | Endothelium + iEL | **1–2 ชั้น** SM + xEL | CT | กลมเล็ก ผนังหนาเมื่อเทียบกับ venule (Quiz 1 Q4) |

#### ตารางเปรียบเทียบ Veins 4 ขนาด

| ชนิด | ขนาด / ตัวอย่าง | Tunica intima | Tunica media | Tunica adventitia | จุดสังเกต (Quiz 1) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Venule** | ~**30 µm** (ไม่กลม) | Endothelium | **ไม่มี (No T. media)** | CT | ผนังบางมาก รูไม่กลม (Quiz 1 Q4) |
| **Small Vein** | สูงสุด ~**200 µm** | Endothelium | **1–2 ชั้น SM** | CT | เริ่มมี SM 1–2 ชั้น (อาจพบ valve ได้บ้าง) |
| **Medium-sized Vein** | สูงสุด ~**10 mm** — **named veins ส่วนใหญ่** | Endothelium + BM + thin subendothelium + thin iEL | Circular SM + collagen + fibroblasts | **หนากว่า T. media** (loose CT) | มักพบ **Valves** (โดยเฉพาะแขนขา) |
| **Large Vein** | **Vena cava (SVC/IVC), portal, splenic, iliac, renal veins** | Endothelium + basal lamina + thin subendothelial CT | **บาง** (circular SM + collagen + fibroblasts) | **หนามาก** มี **longitudinal smooth muscle** + collagen/elastic | **ออก Quiz 1 Q1 และ `Ans_57` Q4!** — cross-cut bundles ของ **longitudinal SM ใน T. adventitia**! |

**โครงสร้างพิเศษเพิ่มเติม**:
- **Valve of Vein**: พับยื่นมาจาก **Tunica intima** (free edge ชี้ตามทิศการไหลของเลือด กันไหลย้อน); **luminal side** มีเซลล์เรียงตามยาวตามทิศทางเลือดและมี **elastic fibers มากกว่าด้าน wall side**
- **Arteriovenous Anastomosis (A-V shunt)**: เชื่อมตรงระหว่าง **arteriole ↔ venule** ข้าม capillary bed พบที่ **ฝ่าเท้า (sole), ฝ่ามือ (palm), nail bed** เพื่อควบคุมอุณหภูมิ (thermoregulation)
- **Umbilical Vessels (Special form)**:
  - **Umbilical vein**: นำ **oxygenated blood & nutrients**, ผนังบาง, lumen ใหญ่, SM 2 ชั้นใน T. media, **มี (+) iEL**
  - **Umbilical arteries**: นำ **deoxygenated blood & wastes**, ผนังหนา, lumen เล็ก, SM 2 ชั้นใน T. media, **ไม่มี (−) iEL**

---

### 1.5 Lymph Vessels (ท่อน้ำเหลือง)

พบเกือบทุกอวัยวะ **ยกเว้น (Exceptions!)**: **CNS, eyeball, internal ear, epidermis, cartilage, และ bone** — นำ lymph ไหลทิศทางเดียวเข้าสู่หลอดเลือดดำใหญ่บริเวณโคนคอ (great neck vein)

| ระดับท่อน้ำเหลือง | ลักษณะสำคัญทางจุลกายวิภาค | จุดต่างจากหลอดเลือด |
| :--- | :--- | :--- |
| **Lymphatic Capillary** (เช่น **Central lacteal**) | ท่อปลายตัน (blind-ended) ใหญ่และไม่สม่ำเสมอ, บุด้วย **endothelial cells**, **basal lamina ไม่สมบูรณ์**, **ไม่มี pericytes**, มี lymph/lymphocytes | ไม่มี RBC, ไม่มี SM หนา, ไม่มี pericytes (**`Ans_57` Q6!**) |
| **Lymphatic Vessel** (collecting) | วิ่งผ่าน lymph nodes; คล้าย vein **แต่ผนังบางกว่า** และ **T. adventitia หนากว่า**; มี **valves** (พับจาก T. intima — ไม่มีใน small lymphatics) | อาศัยการหดตัวของผนังท่อและการขยับของเนื้อเยื่อรอบข้าง |
| **Main Lymphatic Trunk** (Thoracic duct, Right lymphatic duct) | คล้าย medium-sized vein **แต่ T. media หนา** และมีทั้ง **longitudinal + circular SM bundles** ใน T. media | ต่างจาก Large vein (ที่ longitudinal SM อยู่ใน T. adventitia!) |

---

## ส่วนที่ 2: Heart (หัวใจ)

### 2.1 เยื่อหุ้มหัวใจและผนังหัวใจ 3 ชั้น (Pericardium & Heart Wall)

- **Pericardium**: `Fibrous pericardium` + `Serous pericardium` (**parietal layer** และ **visceral layer = Epicardium**)
- **ผนังหัวใจ 3 ชั้น (จากในออกนอก — ออก Quiz 7 Q1!)**:

| ชั้น | ชั้นย่อยและองค์ประกอบ | จุดสังเกตบนสไลด์ / ข้อยกเว้น |
| :--- | :--- | :--- |
| **1. Endocardium** (ติด chamber) | • **Inner**: simple squamous **endothelial cells**<br>• **Middle (Subendothelial CT)**: DCT + elastic + collagen + smooth muscle cells (SMC)<br>• **Subendocardial layer**: loose CT, small blood vessels, nerves, **Purkinje fibers** | **ข้อยกเว้นสำคัญ!** **ไม่มี subendocardial layer** ใน **papillary muscles** และ **chordae tendineae**! (`Ans_57` Lab Q X!) |
| **2. Myocardium** (หนาสุด) | • Cardiac muscle fibers + elastic fibers + reticular network<br>• รอยต่อเซลล์ = **intercalated discs** | ชั้นใหญ่ที่สุดของผนังหัวใจ |
| **3. Epicardium** (Visceral serous pericardium) | • **Mesothelial cells** (simple squamous ผิวนอก)<br>• **Subepicardial layer**: fibroelastic CT, **coronary blood vessels**, lymphatics, nerves, **adipose tissue** | เห็น **adipose tissue** ชัดเจนแยกจาก endocardium! (Quiz 7 Q1) |

---

### 2.2 Atrial vs Ventricular Cardiac Muscle & Specific Atrial Granules (`Ans_57` Q1 & Lab Q45!)

| คุณสมบัติ | Atrial Muscle | Ventricular Muscle |
| :--- | :--- | :--- |
| **Average cell diameter** | เล็กกว่า (`Atrium < Ventricle`) | **ใหญ่กว่า** |
| **T-tubules** | **น้อยหรือไม่มี** (`Atrium < Ventricle`) | **มีมากกว่า** |
| **Elastic fibers** | **มากกว่า** (`Atrium > Ventricle`) | น้อยกว่า |
| **Conduction of action potential** | **เร็วกว่า** (`Atrium > Ventricle`) | ช้ากว่า |
| **Specific atrial granules (ANP/ANF)** | **มีเฉพาะใน Atrium เท่านั้น!** | **ไม่มี** |

- **Specific Atrial Granules**: แกรนูลทึบมีเยื่อหุ้ม (~0.3–0.4 µm) ใกล้มักอยู่ใกล้ **Golgi complex** บรรจุฮอร์โมน **Atrial Natriuretic Peptide (ANP / ANF)**
  - **กระตุ้นเมื่อ**: **Atrial stretch** จาก blood volume/pressure สูง
  - **ผลลัพธ์**: **ลดความดันโลหิต** โดย (1) ยับยั้ง **renin & aldosterone**, (2) เพิ่มการขับน้ำและเกลือ (water & salt excretion), (3) **vasodilatation**, (4) **ลดความกระหายน้ำ (decrease thirst)** (`Ans_57` Lab Q45!)

---

### 2.3 Cardiac Skeleton และ Cardiac Valves (Quiz 7 Q2–Q4!)

- **Cardiac Skeleton** (Dense fibrous CT ค้ำจุนห้องหัวใจและเป็นฉนวนไฟฟ้า):
  1. **Annulus fibrosus** (**4 วง**): fibrous rings รอบ orifices ของลิ้น aortic, pulmonary, mitral, tricuspid
  2. **Trigona fibrosa** (**2 แห่ง**): Left & Right trigone เชื่อม annuli
  3. **Septum membranaceum** (**1 แห่ง**): ส่วน fibrous ของ interventricular septum
- **Cardiac Valves** (แกนกลาง dense CT, **บุด้วย endocardium ทั้ง 2 ด้าน** — `Ans_57` Lab Q35!):
  - **Atrioventricular (AV) valves** (Tricuspid, Mitral): ยึดกับ **annulus fibrosus** และเชื่อมต่อกับ **papillary muscle** ผ่านเส้นใยขาว **chordae tendineae** (collagen bundles บุด้วย endocardium, **ไม่มี subendocardial layer**); **ด้าน atrial** มี endocardium หนาและ elastic fiber มากกว่าด้าน ventricular
  - **Semilunar (SL) valves** (Aortic, Pulmonary): dense CT, **3 cusps**, ติดกับผนังหลอดเลือดใหญ่ ไม่มี chordae tendineae

> [!TIP]
> **วิธีแยก AV vs SL Valve บนสไลด์ (`Quiz 7 Q3` & `Ans_57` Lab Q25)**: ดู (1) ผนังด้านข้างที่ลิ้นยึด (ผนังหลอดเลือดใหญ่ = SL valve / ผนัง atrium–ventricle + papillary muscle = AV valve) และ (2) ทิศทางแผ่นลิ้นชี้ตามทิศการไหลของเลือด!

---

### 2.4 Impulse Conducting System & Purkinje Fibers

```mermaid
flowchart LR
    SA["SA Node (Subepicardial, RA-SVC)"] --> INT["3 Internodal Tracts (Ant / Mid / Post)"]
    INT --> AV["AV Node (Subendocardial, Triangle of Koch)"]
    AV --> RT["Right Fibrous Trigone"]
    RT --> HIS["AV Bundle (of His) & R/L Branches"]
    HIS --> PF["Purkinje Fibers (Subendocardial)"]
    PF --> MYO["Ventricular Myocardium"]
```

- **SA Node (Pacemaker)**: ที่รอยต่อ **Right atrium & SVC** ใน **subepicardial CT** — ประกอบด้วย **nodal muscle cells (central mass — มาก!)** + transitional cells (**a few!**) → สร้างสัญญาณเร็วสุด
- **3 Internodal Tracts**:
  - **Anterior**: SA → AV node และ **Left atrium**
  - **Middle**: อ้อมหลัง SVC ลง interatrial septum → AV node
  - **Posterior**: ผ่าน crista terminalis → posterior interatrial septum → AV node
- **AV Node**: ฐาน RA ยอด **Triangle of Koch** ใน **subendocardial layer** ของ septal wall — มี **few nodal cells** + **plenty of transitional cells** → **หน่วงสัญญาณ (delay impulse)** ให้ atrium บีบตัวก่อน ventricle
- **AV Bundle (of His)**: วิ่งผ่าน **`Right` fibrous trigone** เข้าสู่ interventricular septum → แตกแขนงขวา–ซ้าย
- **Purkinje Fibers** vs **Ordinary Cardiac Muscle** (`Ans_57` Q2!):

| ลักษณะ | Purkinje Fibers | Ordinary Cardiac Muscle |
| :--- | :--- | :--- |
| **ตำแหน่ง** | Subendocardial CT | Myocardium |
| **ขนาดเซลล์** | **ใหญ่กว่า**, ติดสีซีดกว่า | เล็กกว่า, ติดสีชมพูเข้มกว่า |
| **นิวเคลียส** | **1–2 spherical nuclei** | 1 central elongated nucleus |
| **Myofibrils** | **น้อยกว่า** (อยู่ขอบเซลล์) | มากกว่า (เต็มเซลล์) |
| **Glycogen** | **มากกว่า** | น้อยกว่า |
| **T-tubules** | **ไม่มี (No T-tubule system!)** | มี (โดยเฉพาะ ventricle) |
| **Cell junction** | **Desmosomes + Gap junctions** | **Intercalated discs** |

> [!WARNING]
> **จุดหลอกซ้ำซ้อน (`Ans_57` Heart Q3, Q6, Q7!)**
> - SA node มี **nodal cells > transitional cells** (ถ้าโจทย์บอก SA มี transitional มาก = **ผิด!**)
> - AV bundle ทะลุ **`Right` fibrous trigone** (ไม่ใช่ left trigone!)
> - Purkinje fibers มี **glycogen มาก**, myofibrils น้อย, **ไม่มี T-tubules**!

---

### 2.5 Innervation, Drainage & Clinical Correlation

| ระบบ | Parasympathetic (Vagus n.) | Sympathetic (Cervical & upper Thoracic ganglia) |
| :--- | :--- | :--- |
| **ตำแหน่งสิ้นสุด** | SA & AV nodes, coronary aa. | SA & AV nodes, coronary aa., **cardiac muscle** |
| **Heart rate & Force** | **ลด** HR และแรงบีบตัว | **เพิ่ม** HR และแรงบีบตัว |
| **Coronary artery** | **หดตัว (Constriction)** | **ขยายตัว (Dilation)** |

- **Blood & Lymph Drainage**: Coronary arteries → Cardiac veins → **Coronary sinus → Right atrium** (และ *venae cordis minimae* เทตรงเข้าห้องหัวใจ); Lymphatics อยู่ชั้น **subendocardial & subepicardial**
- **Angina Pectoris (Referred pain)**: เจ็บอก ร้าวไป **อกซ้าย, แขนซ้าย, ฟันซ้าย (บน/ล่าง; upper/lower)** — *ข้อสอบ `Ans_57` Q5 ถามว่าไม่ค่อยพบที่ไหน → abdominal pain!*
- **Myocarditis**: การอักเสบของ myocardium (มักจากไวรัส เช่น influenza/COVID-19, แบคทีเรีย, เชื้อรา, ปรสิต)

---

## ส่วนที่ 3: Lymphatic Tissues and Organs (เนื้อเยื่อและอวัยวะน้ำเหลือง)

### 3.1 เซลล์และเนื้อเยื่อน้ำเหลือง 3 ระดับ

- **Parenchymal cells**: **Lymphocytes** (นิวเคลียสกลมเข้ม basophilic + ขอบ cytoplasm บาง)
  - **T lymphocytes** (thymus-derived): *Cytotoxic T* (ทำลาย foreign/tumor/infected cells) และ *Helper T* (กระตุ้น cytotoxic T และ B cells)
  - **B lymphocytes** (bone marrow-derived): กลายเป็น **plasma cells** (สร้าง **antibodies/Ig**) และ **memory B cells**
- **Stromal cells**: **Reticular cells** (สร้าง **reticular fibers** — ย้อมเด่นด้วย **silver stain / reticulin stain**) และ **Follicular dendritic cells** (ดักจับ antigen เพื่อกระตุ้น B cells)
- **Other cells**: **Plasma cells**, **Macrophages**, WBCs อื่น ๆ (neutrophils, eosinophils, basophils)

**การจัดเรียงตัว 3 ระดับ**:
1. **Diffuse lymphatic tissue (MALT)**: กระจายหลวม ๆ, **ไม่มีขอบเขตชัด**, **ไม่มี capsule** — พบที่ lamina propria ของ GI (GALT), respiratory, genitourinary tracts (lymphocyte เข้า via **HEVs = high endothelial venules**; หลั่ง **IgA** เด่น!)
2. **Lymphatic nodules (follicles)**: ก้อนแน่น, **ขอบเขตชัด**, **ไม่มี capsule** (เช่น **Peyer's patch** ใน ileum)
   - **Primary nodule**: **small resting B cells**, **ไม่มี germinal center** (`Ans_57` Lab Q3!)
   - **Secondary nodule**: มี **Germinal center** (ซีด — **large activated B cells**) + **Mantle zone** (เข้ม — **small resting B cells**)
3. **Lymphatic organs**: มีขอบเขตชัดและมี capsule หุ้ม (สมบูรณ์หรือบางส่วน) ได้แก่ **Tonsils, Lymph nodes, Thymus, Spleen**

---

### 3.2 Tonsils (Waldeyer's Ring — Quiz 2 Q4!)

มี **Partial capsule (hemicapsule)** ด้านฐาน, มี mucous/mixed glands ใต้ partial capsule, เข้าผ่าน **HEVs** — ต่างกันที่ **Epithelium** และ **Crypts**:

| ชนิดของ Tonsil | Epithelium | Tonsillar Crypts | Glands | ความเชื่อมโยงคลินิก |
| :--- | :--- | :--- | :--- | :--- |
| **Palatine tonsil** | **Nonkeratinized strat. sq.** | **10–20 crypts, แตกแขนง (branching)** | Mucous — **ส่วนใหญ่เปิดออกผิว (surface)** | Tonsillitis / **Tonsil stones** (debris + Ca²⁺ สะสมใน crypts) |
| **Lingual tonsil** | **Nonkeratinized strat. sq.** | **น้อย (few), ไม่แตกแขนง** | Mucous — **ส่วนใหญ่เปิดเข้า crypts** | *(หมายเหตุ: สไลด์หน้า 20 พิมพ์หัวข้อบนซ้ายผิดเป็น Pharyngeal แต่เนื้อหาจริงคือ Lingual!)* |
| **Pharyngeal tonsil (Adenoid)** | **Pseudostratified ciliated columnar with goblet cells** | ร่องตื้น / crypts น้อย | **Mixed** mucous & serous glands | **Adenoid hypertrophy** (พบบ่อยในเด็ก) → อุดกั้น **Eustachian tube** (**Otitis media**) + อุดทางเดินหายใจ (**mouth breathing → malocclusion**) |

---

### 3.3 Lymph Nodes (ต่อมน้ำเหลือง — Quiz 2 Q1!)

- มี **Capsule** สมบูรณ์ + trabeculae; **Afferent lymphatics** เข้าด้าน **convex surface**, **Efferent lymphatics** + blood vessels + nerves ออกทาง **hilum** (lymphocytes เข้าทาง afferent lymphatics **และ HEVs**)
- **3 โซนหลัก**:
  - **Cortex** (เข้มสุด, นอกสุด): **2° lymphatic nodules** (GC = activated B, Mantle = resting B) + macrophages, plasma cells
  - **Paracortex (deep cortex)**: **ไม่มี nodules**! เต็มด้วย **Helper T cells** + **HEVs**
  - **Medulla** (ซีดกว่า, ด้านใน): **Medullary cords** (B cells, **plasma cells**, macrophages) + **Medullary sinuses** (reticular meshwork ช่วย **ชะลอการไหลของ lymph**)

```mermaid
flowchart LR
    AF["Afferent Lymphatic (Convex Surface)"] --> SC["Subcapsular Sinus"]
    SC --> TR["Trabecular Sinus"]
    TR --> MS["Medullary Sinus (Reticular Meshwork)"]
    MS --> EF["Efferent Lymphatic (Hilum)"]
```

---

### 3.4 Thymus (ต่อมไทมัส — Quiz 2 Q2!)

- หน้าที่: **T cell proliferation & maturation** → Helper T & Cytotoxic T cells
- **Age-related Involution**: ในผู้ใหญ่เล็กลงและถูกแทนที่ด้วย **adipose tissue**
- มี **Capsule** + septa แบ่งเป็น **incomplete lobules** — **ไม่มี lymphatic nodules!**
- **Framework (ออก `Ans_57` Q3!)**: **`Epithelial reticular cells`** (เชื่อมด้วย **desmosome** — **ไม่ใช่** reticular fibers!)
- **Cortex** (เข้ม): developing T cells (**thymocytes**) อัดแน่น + epithelial reticular cells + **Blood–Thymus Barrier** (ป้องกัน thymocytes เจอ antigen แปลกปลอม):
  1. **Endothelial cells** เชื่อมด้วย **tight junctions**
  2. **Basal lamina** ของ endothelial cells **และ** epithelial reticular cells
  3. **Epithelial reticular cells** เชื่อมด้วย **desmosomes**
  4. **Macrophages** (เก็บกิน antigen ที่หลุดรอดออกมา)
- **Medulla** (ซีด): mature T cells อยู่หลวม ๆ + **`Hassall's (thymic) corpuscles`** (epithelial reticular cells เรียงซ้อนวนเป็นวง eosinophilic, แกนกลาง keratinized/degenerating cells — ใช้แยก thymus ในกล้องได้ 100%!)

---

### 3.5 Spleen (ม้าม — อวัยวะน้ำเหลืองใหญ่ที่สุด! Quiz 2 Q2 & Q5!)

- มี **Capsule** + trabeculae; **ไม่มี HEVs!** (lymphocytes เข้าผ่าน **splenic artery** เท่านั้น)
- **Hilum**: splenic artery, splenic vein, efferent lymphatics
- **ไม่มี Cortex / Medulla** — แบ่งเป็น **White pulp** กับ **Red pulp**:
  - **White Pulp** (Immune initiation + กำจัด encapsulated bacteria):
    1. **Central artery/arteriole + PALS** (periarterial/periarteriolar lymphatic sheath — **Helper T cells**)
    2. **Splenic nodules (Malpighian corpuscles)** — มักเห็น **central artery อยู่เยื้องศูนย์กลาง (eccentric!)**
    3. **Marginal / parafollicular zone** — **Marginal zone B cells** ทำหน้าที่ **กำจัด encapsulated bacteria (`Ans_57` Q4!)**
  - **Red Pulp** (กรองเลือด กำจัด RBC แก่/ผิดปกติ & recycle เหล็ก):
    1. **Splenic cords**: reticular meshwork + **macrophages** + RBCs + WBCs
    2. **Splenic sinusoids**: บุด้วย **rod-shaped endothelial cells** ที่มี **slit spaces**

```mermaid
flowchart LR
    SA["Splenic Artery"] --> TA["Trabecular Arteries"]
    TA --> CA["Central Arteries (White Pulp + PALS)"]
    CA --> PA["Penicillar Arterioles"]
    PA --> SH["Sheathed Capillaries (Macrophages)"]
    SH -->|"Open circulation"| SC["Splenic Cords"]
    SC -->|"Squeeze through slit spaces"| SI["Splenic Sinusoids"]
    SI --> RP["Red Pulp Veins -> Trabecular Veins -> Splenic Vein"]
```

> [!IMPORTANT]
> **Clinical Spotter (`Ans_57` Lymphatic Q1)**: *Plasmodium*-infected RBCs (และ sickle-cell RBCs) ที่แข็งไม่ยืดหยุ่นจะผ่าน slit spaces ของ splenic sinusoids ไม่ได้ → ถูกจับกินโดย **macrophages ที่ล้อมรอบ slit spaces ใน splenic cords ของ Red pulp**!

---

### 3.6 ตารางสรุปเปรียบเทียบเนื้อเยื่อและอวัยวะน้ำเหลืองทั้งหมด (อ้างอิงสไลด์หน้า 46–47)

| ลักษณะ | MALT | Tonsils | Lymph Nodes | Thymus | Spleen |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Capsule** | **No** | Partial (basal) | **Yes** | **Yes** (incomplete lobules) | **Yes** |
| **Afferent lymphatics** | No | No | **Yes (เท่านั้น!)** | No | No |
| **Efferent lymphatics** | Yes (nodules) | Yes | Yes | Yes | Yes |
| **HEVs** | Yes | Yes | Yes (paracortex) | — | **No** (เข้าทาง splenic a.) |
| **Lymphatic nodules** | 1° / 2° | 2° nodules | Cortex (2°) | **No** | White pulp (with **eccentric central a.**) |
| **Framework พิเศษ** | Reticular fibers | Reticular fibers | Reticular fibers | **Epithelial reticular cells** | Reticular fibers |
| **Signature ID** | ใต้ mucosa, IgA | Epithelium + crypts | Subcapsular sinus, cords/sinuses | **Hassall's corpuscle**, involution | **White + Red pulp**, PALS, slit spaces |
| **หน้าที่หลัก** | Initiate immune | Initiate immune | Initiate immune + **Lymph filtration** | **T cell proliferation & maturation** | Initiate immune + **Encapsulated bacteria (marginal zone)** + **Blood filtration / RBC removal** |
