# DTMI221 — Fundamental of Medical Microbiology (Master Guide: Midterm)

คู่มือหลักสำหรับเตรียมสอบกลางภาค **DTMI221: Fundamental of Medical Microbiology** (คณะทันตแพทยศาสตร์ มหาวิทยาลัยมหิดล, ปี 2 เทอม 2) สังเคราะห์จากเอกสารประกอบการสอน Lectures `01–06`, `08–13` (รวมไฟล์ annotated `08_Staphylococcus_noted` และ `12_Enteric_Bacteria_noted`), คู่มือปฏิบัติการ `Lab 01–06`, **ภาพสไลด์/ตารางจริง 15 ภาพ**, เฉลย/รีวิวแนวข้อสอบเก่า `Ans_57_Microbio_Midterm` (DTMU57) และการคัดกรองข้อมูลส่วนที่เกี่ยวข้องกับแบคทีเรีย Midterm จากเอกสาร Case Study ที่กู้คืนได้ (`Case_Study_Group1`, `Case_Study_Group4`, `Quiz_Study_Case`)

> [!WARNING]
> **ความโปร่งใสด้านแหล่งข้อมูล (Source Coverage Notice):**
> 1. เอกสาร **Lecture 7 (`Host-pathogen interaction / Relationships`)** ใน Google Drive เป็นหน้าต่างล็อกอิน Moodle (blank login placeholder) จึง**ไม่มีสไลด์ต้นฉบับให้ดึงข้อมูลโดยตรง** สรุปชุดนี้จึงยึดเฉพาะข้อมูลที่ตรวจสอบได้จาก **Lectures `01–06`, `08–13`**, **Labs `01–06`** และประเด็นคำถามที่ปรากฏชัดเจนใน **`Ans_57_Microbio_Midterm`** เท่านั้น ไม่แต่งเนื้อหาส่วนที่ขาดหายไป
> 2. เอกสาร **`Case_Study_Group1`**, **`Case_Study_Group4`**, และ **`Quiz_Study_Case`** ที่กู้คืนได้ใหม่ เป็นเคส **Lymphocutaneous sporotrichosis (*Sporothrix schenckii*)** ซึ่งเป็น**เชื้อราแบบ Thermodimorphic (Medical Mycology = เนื้อหาสอบปลายภาค Final / Case-based study 8 คะแนน)** ดังนั้นในชุดสรุป Midterm นี้จึง**ไม่นำรายละเอียดการรักษาเชื้อรา (เช่น Itraconazole/Amphotericin B) มาปะปนกับแบคทีเรีย Midterm** แต่คัดกรองเฉพาะ**ความรู้ข้ามบทที่ใช้สอบ Midterm ได้จริง** ได้แก่ การวินิจฉัยแยกโรคแบคทีเรีย (*Nocardia*, *M. marinum*, *Bartonella henselae*, *Francisella tularensis*), กลไก Granulomatous inflammation (เทียบกับ TB), และการเปรียบเทียบ `16S rRNA` (Bacteria) vs `ITS` (Fungi) รวมถึง `MALDI-TOF MS`

---

## แผนผังลำดับการเรียน (Learning Path)

เพื่อให้เข้าใจแบบ **"งอกเงยความรู้"** (สร้างฐานจากโครงสร้างเซลล์ก่อน แล้วค่อยต่อยอดสู่เชื้อแต่ละกลุ่มและงานแล็บวินิจฉัย) แนะนำให้เรียนตามลำดับ 4 ขั้นต่อไปนี้ โดยแต่ละหัวข้อใหญ่ในทุกบทจะจัดโครงสร้างเป็น **ขั้นที่ 1 (รู้จักพื้นฐาน) → ขั้นที่ 2 (ไล่กลไกพร้อมภาพสไลด์จริง) → ขั้นที่ 3 (เชื่อมโยงเคส แล็บ และกับดักข้อสอบ)**

```mermaid
flowchart LR
    S1["1. Ch 01: โครงสร้างเซลล์ พันธุศาสตร์ และการเจริญเติบโต (4 ภาพ)"] --> S2["2. Ch 02: Gram+ Cocci และ Spore Formers (3 ภาพ)"]
    S2 --> S3["3. Ch 03: Small Gram-, M. tuberculosis, Enterics และ HAI (3 ภาพ)"]
    S3 --> S4["4. Ch 04: Lab 01-06 Workflow, ตาราง Lab 06 จริง และกับดัก DTMU57 (5 ภาพ)"]
```

1. **ขั้นฐานราก (Chapter 01 — 4 ภาพ):** เริ่มจากรู้จักประวัติศาสตร์, การจัดกลุ่ม 3 Domains, ความต่างของผนังเซลล์ Gram+ vs Gram−, กลไกการย้อมสีแกรม, แบคทีเรียกลุ่มพิเศษ (*Rickettsia*, *Chlamydia*, *Mycoplasma*, L-form), การแลกเปลี่ยนยีน (HGT), คำนวณ `G = t/n`, เมตาบอลิซึม (`PPP` vs `ED`) และขอบเขต `Host-pathogen` ที่พบใน DTMU57 รวมถึง `16S rRNA` vs `ITS` และ `MALDI-TOF MS`
2. **ขั้นกลุ่มแกรมบวก (Chapter 02 — 3 ภาพ):** ต่อยอดจากผนังเซลล์ PG หนาไปแยก *Staphylococcus* (cluster, Catalase +) vs *Streptococcus* (chain/pair, Catalase −, hemolysis บน BA), *Enterococcus* ในคลองรากฟัน, โครงสร้าง Endospore ของ *Bacillus*/*Clostridium*/*Clostridioides*, *C. diphtheriae* และ *Actinomyces israelii* (เทียบ *Nocardia* จากเคสคลินิก)
3. **ขั้นกลุ่มแกรมลบ TB และ HAI (Chapter 03 — 3 ภาพ):** เรียน Small Gram− (*N. meningitidis*, *H. influenzae* type b, *B. pertussis*), *M. tuberculosis* (ผนังไขมัน, granuloma, LTBI vs Active, Oral TB), Oral–Gut Axis, *E. coli* 6 pathotypes, *Shigella*/*Salmonella*/*Campylobacter*/*H. pylori*/*Vibrio*, และ HAI Trio (*K. pneumoniae*, *P. aeruginosa* ใน DUWLs, *P. mirabilis*) พร้อมเทียบ Granuloma และ DDx แบคทีเรียจาก `Case_Study_Group4`
4. **ขั้นปฏิบัติการและเก็บแต้มสอบ (Chapter 04 — 5 ภาพ):** ปิดท้ายด้วยการรวมภาพรวมแล็บ `Lab 01–06`, ภาพจริงของ **MSA**, **Optochin/Bile solubility**, **TSI chart**, **Lab 06 Interpretation chart (p.17)** และ **Lab 06 Biochemical Matrix (p.18)** ที่กู้คืนมาจากหน้าสไลด์รูปภาพ พร้อมตารางแก้จุดผิด/กับดัก `Ans_57_Microbio_Midterm` ทีละข้อ

---

## 1. โครงสร้างการสอบและน้ำหนักคะแนน (Exam Blueprint)

จากสไลด์ `01_Introduction` (ปีการศึกษา 2/2568):
- **หน่วยกิต:** 3 หน่วยกิต (Lecture 30 ชั่วโมง = 120 คะแนน [ข้อเขียน 112 คะแนน หรือ 4 คะแนน/ชม. + Case-based study 8 คะแนน], Laboratory 15 คาบ = 60 คะแนน [Participation 14 + Report 6 + Written exam 40])
- **เกณฑ์ผ่าน:** อิงเกณฑ์ (**Criterion-referenced**) ระดับ **60%**
- **สอบกลางภาค (Midterm — Lecture):** วันจันทร์ที่ 2 มีนาคม 2569 เวลา 08:00–09:00 น. (เนื้อหา *Introduction* ถึง *Hospital-acquired infection*, 15 ชม. = **60 คะแนน**)
- **สอบปลายภาค (Final — Lab & Lecture):** Lab (Lab 1–10 = 40 คะแนน) วันศุกร์ที่ 8 พฤษภาคม 2569; Lecture (ตั้งแต่ *Basic Characteristics of Viruses* ถึง *Antimicrobial agents*, 13 ชม. = 52 คะแนน + Case study 8 คะแนน) วันจันทร์ที่ 25 พฤษภาคม 2569

### แผนที่กระจายข้อสอบจริงจาก `Ans_57_Microbio_Midterm` (60 ข้อปรนัย)

| ลำดับหัวข้อใน DTMU57 | อาจารย์ผู้สอน | จำนวนข้อ (สัดส่วน) | บทที่สรุปไว้ในชุดนี้ | สถานะไฟล์ต้นฉบับ |
| :--- | :--- | :---: | :--- | :--- |
| 1. Introduction to Microbiology | Aj. Ponpen | 4 ข้อ (6.7%) | Chapter 01 | ครบ (`01_Introduction`) |
| 2. Classification of Microorganism | Aj. Matsayapan | 4 ข้อ (6.7%) | Chapter 01 | ครบ (`02_Classification`) |
| 3. Methods of Studying Microorganism | Aj. Ponpen | 4 ข้อ (6.7%) | Chapter 01 & 04 | ครบ (`03_Methods_Studying_Micro`) |
| 4. Basic Characteristics of Bacteria | Aj. Ponpen | 4 ข้อ (6.7%) | Chapter 01 | ครบ (`04_Basic_Characteristics_1`) |
| 5. *Rickettsia*, *Chlamydia*, *Mycoplasma*, L-form | Aj. Suwan | 4 ข้อ (6.7%) | Chapter 01 | ครบ (`05_Basic_Characteristics_2`) |
| 6. Bacterial Growth & Metabolism I & II | Aj. Jinthana | **8 ข้อ (13.3%)** | Chapter 01 | ครบ (`06_Bacterial_Genetics_Physiology`) |
| 7. Host-pathogen Relationships | Aj. Ponpen | **8 ข้อ (13.3%)** | Chapter 01 (เฉพาะที่สอบใน DTMU57) + Chapter 04 | **Missing slide** (Moodle login placeholder) |
| 8. *Staphylococci* & *Streptococci* I & II | Aj. Ponpen | **8 ข้อ (13.3%)** | Chapter 02 | ครบ (`08_Staphylococcus_noted`, `09_Streptococcus`) |
| 9. Small Gram-Negative & *M. tuberculosis* | Aj. Ponpen | 4 ข้อ (6.7%) | Chapter 03 | ครบ (`10_Small_Gram_Neg_TB`) |
| 10. Spore Formers & Other Organisms | Aj. Matsayapan | 4 ข้อ (6.7%) | Chapter 02 | ครบ (`11_Spore_Former`) |
| 11. Intestinal Bacteria I & II (+ HAI ใน 2569) | Aj. Sirirak | **8 ข้อ (13.3%)** | Chapter 03 | ครบ (`12_Enteric_Bacteria_noted`, `13_Hospital_Acquired_Infection`) |

> [!TIP]
> **กลยุทธ์เก็บคะแนน (Top 4 High-Weight Blocks = 53% ของข้อสอบ):** 4 หัวข้อที่ออกหนักที่สุดอย่างละ 8 ข้อ ได้แก่ **Bacterial Growth & Metabolism**, **Host-pathogen Relationships** (ทบทวนหลักการ virulence, exotoxin vs endotoxin, antigen variation, latent vs chronic infection), **Staph & Strep** และ **Intestinal Bacteria / HAI** ซึ่งเชื่อมโยงโดยตรงกับแล็บ `Lab 04–06`

### สถานะเอกสาร Case Study ที่กู้คืนเพิ่มเติม (`Case_Study_Group1`, `Case_Study_Group4`, `Quiz_Study_Case`)

| ไฟล์ที่กู้คืนได้ | หัวข้อหลัก | ช่วงสอบจริง | การนำมาใช้ในชุดสรุป Midterm นี้ |
| :--- | :--- | :---: | :--- |
| `Case_Study_Group1.pdf` (27 หน้า) | หญิงไทย 36 ปี แผลหลุมเรื้อรังแขนซ้าย + ตุ่มตามแนวท่อน้ำเหลือง (*Sporothrix schenckii*) | **Final** (Mycology) | ดึงเฉพาะแนวคิด **MALDI-TOF MS** (protein fingerprint) และ **GenBank BLAST** (≥99% match) เสริม Ch 01 & Ch 04 |
| `Case_Study_Group4.pdf` (57 หน้า) | Lymphocutaneous sporotrichosis + DDx แบคทีเรีย + `16S rRNA` vs `ITS` + Granuloma | **Final** (Mycology) | ดึงเฉพาะ **16S rRNA vs ITS** (Ch 01), **Nocardia** (Ch 02), **Granuloma & DDx แบคทีเรีย (*M. marinum*, *B. henselae*, *F. tularensis*)** (Ch 03) |
| `Quiz_Study_Case.pdf` (1 หน้า) | ควิซ 3 ข้อ (*ulcer lesion left arm*, *Sabouraud agar*, *cigar bodies*) | **Final** (Mycology) | บันทึกโปร่งใสไว้ในกล่องขอบเขตสอบของ Ch 04 เพื่อกันสับสนกับข้อสอบแบคทีเรีย Midterm |

---

## 2. Master Bacterial Identification Algorithm (แผนผังจำแนกเชื้อครบวงจร)

แผนผังนี้รวมขั้นตอนตั้งแต่ **Acid-fast / Gram stain** ไปจนถึงการทดสอบยืนยันในห้องแล็บ (`Catalase`, `Coagulase`, `Hemolysis`, `Optochin`, `Bacitracin`, `Bile Esculin / 6.5% NaCl`, `MacConkey`, `TSI` และ `IMViC`) ให้ใช้จำแนกเชื้อในข้อสอบทั้งภาคบรรยายและภาคปฏิบัติ

```mermaid
flowchart TD
    START["Clinical Specimen or Unknown Colony"] --> STAIN{"Primary Differential Stain"}
    STAIN -->|"Acid-fast Red Rod"| MYCO["Mycobacterium tuberculosis (High lipid mycolic acid, obligate aerobe)"]
    STAIN -->|"No Cell Wall / Not Stained by Gram"| MYCOPL["Mycoplasma pneumoniae (Fried-egg colony, sterols in membrane)"]
    STAIN -->|"Gram-Positive (Purple)"| GP{"Cell Shape"}
    STAIN -->|"Gram-Negative (Pink or Red)"| GN{"Cell Shape and Oxygen / Growth"}

    GP -->|"Cocci"| CAT{"Catalase Test (H2O2)"}
    CAT -->|"Positive (Bubbling O2)"| STAPH["Staphylococcus spp. (Clusters)"]
    STAPH --> COAG{"Coagulase Test & MSA"}
    COAG -->|"Coag (+) / MSA Yellow"| SA["S. aureus (Golden pigment, Protein A, TSST-1)"]
    COAG -->|"Coag (-) / MSA Red"| CONS["CoNS: S. epidermidis (Biofilm/Catheter), S. saprophyticus (UTI)"]

    CAT -->|"Negative (No Bubbling)"| STREP["Streptococcus / Enterococcus (Chains or Pairs)"]
    STREP --> HEMO{"Hemolysis on Blood Agar"}
    HEMO -->|"Beta (Complete Clear Zone)"| BETA{"Bacitracin Disk & Lancefield"}
    BETA -->|"Sensitive / Group A"| SPY["S. pyogenes (Pharyngitis, Scarlet fever, ARF, AGN)"]
    BETA -->|"Resistant / Group B"| SAG["S. agalactiae (Neonatal sepsis & meningitis)"]
    HEMO -->|"Alpha (Green Partial Zone)"| ALPHA{"Optochin & Bile Solubility"}
    ALPHA -->|"Sensitive (>=14 mm) / Bile Soluble"| SPN["S. pneumoniae (Diplococci, Pneumonia, Meningitis)"]
    ALPHA -->|"Resistant (<=13 mm) / Bile Insoluble"| VIR["Viridans Streptococci (Oral flora, Caries, Subacute IE)"]
    HEMO -->|"Gamma or Variable"| ENT{"Bile Esculin & 6.5% NaCl BHI"}
    ENT -->|"Both Positive (Black Slant & Growth)"| EFA["Enterococcus spp. (E. faecalis, E. faecium)"]

    GP -->|"Bacilli / Filamentous"| SPORE{"Endospore & Oxygen"}
    SPORE -->|"Aerobic Spore Former"| BAC["Bacillus: B. anthracis (Poly-D-Glu capsule), B. cereus (Food poisoning)"]
    SPORE -->|"Obligate Anaerobic Spore Former"| CLO["Clostridium / Clostridioides: C. tetani, C. botulinum, C. perfringens, C. difficile"]
    SPORE -->|"Non-spore Forming Club or Branching"| NONSP["C. diphtheriae (V/L palisades) / A. israelii (Anaerobic, molar tooth) / Nocardia (Modified AFB+)"]

    GN -->|"Diplococci / Small Coccobacilli"| SGN["Fastidious Gram-Negative"]
    SGN -->|"Diplococci"| NM["Neisseria meningitidis (Capsule, IgA protease, LPS)"]
    SGN -->|"Coccobacilli (Factor X & V)"| HI["Haemophilus influenzae (Chocolate agar, Hib epiglottitis)"]
    SGN -->|"Tiny Coccobacilli (Cilia)"| BP["Bordetella pertussis (PTX, ACT, Tracheal cytotoxin)"]

    GN -->|"Curved / Spiral Rods"| CURV["Non-Enterobacteriaceae GI"]
    CURV -->|"Corkscrew / Poultry"| CJ["Campylobacter jejuni (CDT, bloody mucus diarrhea)"]
    CURV -->|"Spiral / Gastric / Urease (+)"| HP["Helicobacter pylori (Gastritis, PUD, Class I carcinogen)"]
    CURV -->|"Comma / Curved Rod"| VIB["Vibrio: V. cholerae, V. parahaemolyticus (Halophilic seafood)"]

    GN -->|"Bacilli on MacConkey Agar"| MAC{"Lactose Fermentation (MacConkey)"}
    MAC -->|"Pink Colony (LF)"| LF["Coliforms: E. coli (EMB metallic sheen, IMViC ++--) / K. pneumoniae (Mucoid, non-motile) / E. aerogenes (Motile)"]
    MAC -->|"Colorless Colony (NLF)"| NLF{"Oxidase / TSI / H2S / Urease / Motility"}
    NLF -->|"H2S (+) Black / Motile / Urease (-)"| SAL["Salmonella enterica (TSI K/A + H2S, NTS vs S. Typhi Vi+)"]
    NLF -->|"H2S (-) / Non-motile / Urease (-)"| SHI["Shigella spp. (TSI K/A, Low ID ~10 cells, Shiga toxin)"]
    NLF -->|"Swarming / Urease (+) / H2S (+)"| PM["Proteus mirabilis (Struvite stones, UTI)"]
    NLF -->|"Aerobic NLF / TSI K/N or K/K / Blue-Green"| PA["Pseudomonas aeruginosa (DUWL biofilm, Efflux pump, MDR HAI)"]
```

---

## 3. สารบัญเนื้อหาทั้ง 4 บทในวิชา DTMI221 (Midterm)

| บท | ชื่อบท | เนื้อหาที่ครอบคลุม | จำนวนภาพสไลด์จริง | จุดเน้นสำคัญสำหรับสอบ |
| :--- | :--- | :--- | :---: | :--- |
| **Ch 01** | `Structure, Unique Bacteria, Growth & Genetics` | Lectures `01–06`, `Ans_57` (Lec 7 scope) + `16S rRNA vs ITS`, `MALDI-TOF MS` | **4 ภาพ** | Koch's postulates, Pasteur, 3 Domains, Gram+ vs Gram−, Gram stain, TEM/SEM, *Rickettsia*/*Chlamydia*/*Mycoplasma*/L-form, HGT, Growth curve & `G = t/n`, PPP vs ED |
| **Ch 02** | `Gram+ Cocci & Spore Formers` | Lectures `08_noted`, `09`, `11` + DDx *Nocardia* (`Case_Study_Group4`) | **3 ภาพ** | *S. aureus* vs *S. epidermidis* vs *S. saprophyticus*, MRSA, Catalase/Coagulase/MSA, *S. pyogenes* (ARF/AGN), *S. pneumoniae*, Viridans, *Enterococcus*, Endospores, *C. diphtheriae*, *A. israelii* |
| **Ch 03** | `Small Gram-, TB, Enterics & HAI` | Lectures `10`, `12_noted`, `13` + Granuloma & DDx (`Case_Study_Group4`) | **3 ภาพ** | *N. meningitidis*, *H. influenzae* type b, *B. pertussis*, *M. tuberculosis* (LTBI vs Active, Oral TB), Oral–Gut axis, 6 Pathotypes of *E. coli*, *Shigella*, *Salmonella*, *Campylobacter*, *H. pylori*, *Vibrio*, HAI Trio (*K. pneumoniae*, *P. aeruginosa* ใน DUWLs, *P. mirabilis*) |
| **Ch 04** | `Labs 1–6 ID Matrix & DTMU57 Traps` | `Lab 01–06` (รวมตารางรูปภาพ `p.17–18`!) + `Ans_57_Microbio_Midterm` + `Quiz_Study_Case` notice | **5 ภาพ** | Aseptic technique, Microscopy, Gram stain 4 steps, Viable count (`30–300 CFU`), Selective/Differential media, MSA, Optochin/Bile solubility, TSI chart, Lab 06 matrix (9 แถวจริงบนสไลด์) และวิเคราะห์กับดักข้อสอบ DTMU57 ครบทุกข้อ |

---

## 4. สรุปแกนข้อสอบ DTMU57 แบบเร็ว (Rapid Exam Focus Checklist)

จากการวิเคราะห์ `Ans_57_Microbio_Midterm` พบประเด็นที่ออกซ้ำและเป็นแนวคิดแกนหลักที่ต้องแม่นก่อนเข้าห้องสอบ:

1. **ประวัติศาสตร์และพื้นฐาน (Intro / Classification / Methods):**
   - Louis Pasteur (*swan-neck flask*) = หักล้าง **spontaneous generation**
   - Robert Koch's postulates (4 ข้อ) และข้อจำกัดข้อ 2 (เชื้อ intracellular เพาะบนอาหารปกติไม่ได้) / ข้อ 3 (บางคนติดเชื้อแต่ไม่แสดงอาการ)
   - Prion = โปรตีนก่อโรคทางระบบประสาท (ไม่มี DNA/RNA, ทนความร้อนสูงและสารเคมี, **ฆ่าด้วย antibiotics ไม่ได้**)
   - **TEM** = ศึกษาโครงสร้างภายในแบบ 2D ความละเอียดสูงสุด **0.5 nm** **ดูเชื้อมีชีวิตไม่ได้** (ต้องตัดบาง/fix บน copper grid ในสุญญากาศ)
   - **Prokaryote** = *Bacteria* + *Archaea* (ไม่มี nuclear membrane, Ribosome **70S**); ออร์แกเนลล์ที่พบทั้ง Prokaryote และ Eukaryote คือ **Ribosome**
2. **โครงสร้างและเชื้อกลุ่มพิเศษ:**
   - **Gram-positive** = Peptidoglycan หนา 20–80 nm + Teichoic/Lipoteichoic acid; **Gram-negative** = Peptidoglycan บาง 8–11 nm + Outer membrane ที่มี **LPS (Lipid A = endotoxin)**
   - **Acid-fast (*Mycobacterium*)** = ผนังเซลล์มี **ไขมันสูง (mycolic acids)**
   - **Endospore** = ช่วยอยู่รอดในสภาวะขาดอาหาร/ร้อน/สารเคมี (กำจัดได้ด้วย **121 °C** autoclave ไม่ตายที่ 100 °C) **ไม่ได้ใช้สืบพันธุ์และไม่ได้เก็บยีนดื้อยาเป็นหน้าที่หลัก**
   - **Capsule** = ต้าน **phagocytosis**; **Pili** = เกาะติด host (**common pili**) + **conjugation** (**sex pili**)
   - **Biofilm** = มี **EPS** ป้องกันยาปฏิชีวนะ (ดื้อยา 100–1,000 เท่า) และหลบ phagocytosis (*กับดัก: ไม่ได้ยับยั้ง toxin ที่แบคทีเรียใน biofilm สร้าง*)
   - ***Rickettsia* vs *Chlamydia* vs *Mycoplasma*:** *Rickettsia* มี **porous membrane** (รั่ว ATP/NAD/CoA), พาหะแมลง (ผื่น/eschar/ไข้หลังเดินป่า); *Chlamydia* มี **unique developmental cycle (EB/RB)**, DNA สั้น (1/4 ของ *E. coli*), ไม่มี Krebs cycle/ETC; *Mycoplasma* **ไม่มี cell wall**, เล็กที่สุดแบบ free-living, มี sterols ในเยื่อหุ้มเซลล์ (เพาะใน glycine ไม่ทำให้สร้าง cell wall กลับมา!)
3. **Growth, Metabolism & Host-Pathogen:**
   - นับ **viable cells** ที่นิยม = **plate count (นับ colony บน agar, 30–300 CFU)**; Microscope count นับรวมเซลล์ตายด้วย
   - **Generation time** = เวลาที่เชื้อแบ่งตัวเพิ่มเป็น **2 เท่า** (`G = t/n`)
   - **Pentose Phosphate Pathway (PPP)** = สร้าง **NADPH** และ **Ribose-5-phosphate (R5P)** สำหรับสังเคราะห์นิวคลีโอไทด์
   - **Facultative anaerobe** = โตได้ทั้งมีและไม่มี O₂
   - **Exotoxin** = โปรตีนที่หลั่งออกนอกเซลล์ พบทั้ง Gram+ และ Gram− (*กับดัก: ข้อใด "ไม่ใช่" = พบใน Gram− เท่านั้น*); **TSST-1** = **Superantigen** กระตุ้น T lymphocyte หลั่ง cytokine มหาศาล
   - ความสัมพันธ์แบบ **Mutualism** = แบคทีเรียลำไส้สร้าง vitamin K ให้เรา เราให้ที่อยู่; **Latent infection** = ซ่อนตัวเงียบ กลับมากำเริบเมื่อภูมิคุ้มกันตก; **Antigenic variation** = เปลี่ยน surface protein หลบ antibody
   - ***C. difficile* AAD** เกิดหลังใช้ broad-spectrum antibiotics → **normal flora ที่ปกป้องตาย**; รุนแรงสุด = **pseudomembranous colitis**
4. **เชื้อก่อโรคหลักและแล็บ:**
   - ***S. epidermidis*** = ติดเชื้อสายสวนหลอดเลือดดำ (**IV catheter**) เพราะสร้าง **biofilm**; ***S. saprophyticus*** = Gram+ cocci, catalase (+), coagulase (−), ก่อ **UTI** ในหญิง
   - ***S. aureus* food poisoning** = กิน **preformed heat-stable enterotoxin** (onset เร็ว 2–6 ชม.); **TSST-1** = Superantigen
   - ***S. pyogenes***: **Streptolysin O & S** ทำลาย RBC และ WBC; **ARF** = **molecular mimicry** ของ **M protein** กับเนื้อเยื่อหัวใจ
   - ***H. influenzae* type b (encapsulated)** = **epiglottitis**; ***N. meningitidis*** = **polysaccharide capsule**; ***B. pertussis*** = ทำลาย/หยุดการพัดโบก **cilia**; **Latent TB** = ตรวจเจอแต่**ไม่แพร่เชื้อ**
   - ***B. anthracis*** = อาวุธชีวภาพเพราะ**สปอร์ทนทาน แพร่ได้ไกล อัตราตายสูง**; ***C. tetani*** = **tetanospasmin** (neurotoxin ทำให้กล้ามเนื้อเกร็ง/lockjaw)
   - ***E. coli* pathotypes**: **EPEC และ EHEC** ต่างก็สร้าง **A/E lesion** (*ระวังโจทย์ DTMU57 ข้อ 55 ดูวิเคราะห์ละเอียดใน Chapter 04*)
   - ***Salmonella* Typhimurium (NTS)** = **ไม่มี Vi antigen** (Vi มีเฉพาะ *S.* Typhi); ***P. aeruginosa*** = ปนเปื้อน **DUWLs** เก้าอี้ทำฟัน, **ไม่มี urease เด่น** (*ดูหมายเหตุ `limited extent` ใน `Lec 13 p.20`*); ***K. pneumoniae*** = **Lactose fermenter**, **ไม่มี exotoxin** เป็น virulence factor เด่นในสไลด์ (*LPS/endotoxin, capsule, siderophore/iron uptake*); **Gut normal flora** ประโยชน์ทาง**อ้อม** = กระตุ้นภูมิคุ้มกัน (Direct = แย่งพื้นที่/อาหาร, active antagonism, inhibitory metabolite)

> [!IMPORTANT]
> **จุดระวังพิเศษจากไฟล์โน้ตนักศึกษาใน `Ans_57` และตาราง Lab 06:**
> - ข้อ 41 โน้ตท้ายข้อเดิมพิมพ์ผิดว่า `Catalase(-)->stap` ทั้งที่โจทย์ระบุถูกต้องว่า `catalase test positive, coagulase test negative` = *S. saprophyticus*
> - ตาราง `Lab 06 p.18` ระบุ `K. pneumoniae` Urease `(-)` ขณะที่ตำราและ `DTMU57 Q56` นับว่ามี Urease `(+, ช้า/อ่อน)` — เอกสารชุดนี้แจกแจงทั้งสองแหล่งไว้อย่างโปร่งใสใน **Chapter 04**
