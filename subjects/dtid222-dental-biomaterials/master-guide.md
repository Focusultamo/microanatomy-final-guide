# DTID222 Dental Biomaterials (Exam 1 / Midterm) — Master Guide

คู่มือภาพรวมรายวิชา **DTID222 Dental Biomaterials Science and Technology (Year 2, Term 2 — Exam 1 / Midterm)** กลั่นกรองตรงจากเอกสารทั้งหมด **13 ไฟล์ใน Drive** (เลกเชอร์อาจารย์ 5 ชุด + งานกลุ่มยิปซัมครบทั้ง **6 ชุด `Gypsum_1–6`** + ตำรา `Textbook_DentMat_1` ฉบับม.มหิดล + แนวข้อสอบเก่า `Ans_57_Dent_Mat_1` 56 ข้อ) จัดเรียงใหม่แบบ **"งอกเงยความรู้"** พร้อม **ภาพสไลด์จริง 14 ภาพ** ที่คัดแยกและวางคู่คำอธิบายชี้จุดทีละขั้น

> [!IMPORTANT]
> **โครงสร้างบทเรียนทั้ง 3 บทในชุดสรุปนี้ (ครบ 14 ภาพสไลด์จริง)**
> - **Ch 01 (`ch01_Properties_Polymers`) — 5 ภาพ**: `02_Properties_Dental_Materials_2026` + `02b_Polymers_2569` + ภาพรวมบทนำจาก `Textbook_DentMat_1` — Classification, Color/CIELAB/$\Delta E^*$/Vita 3D-Master/Metamerism, Stress–Strain Curve, Elastic Modulus, Yield Strength, Resilience vs Toughness, Fracture Toughness ($K_{Ic}$), Hardness Indenters, Rheology/Viscosity, Tarnish/Corrosion/Galvanic, Biocompatibility/Osseointegration, Organic vs Inorganic Polymers, Addition vs Condensation, Chain vs Step, Shrinkage (`21%`) & Exotherm, Cross-linking (EGDMA), Copolymers, Stereoisomerism, Crystallinity, $T_g$, Compression vs Injection Molding และ 5 ระยะการผสมอะคริลิก
> - **Ch 02 (`ch02_Impression_Materials`) — 4 ภาพ**: `03_Alginate_2026` + `04_Elastomeric_Impression` (กู้คืนตาราง Craig 13th ed. หน้า 7 ครบทุกคอลัมน์แล้ว!) — Impression Classification, Alginate (Composition, Setting Reaction พร้อมภาพสมการจริง, ISO 21563:2013, Test Block `20/50/75 µm`, Syneresis/Imbibition, Setting Time Control, Disinfection, 15-min Pour), Agar (Types 1–3, ISO 14356:2003), Elastomers (ISO 4823:2013 Types 0–3, Polysulfide, C-silicone, A-silicone/PVS + ปฏิกิริยาจริง, Polyether, VPES, Contact Angle, Tray Adhesives, Techniques, $\text{H}_2$ Scavenger, Latex Inhibition, Failures & Multiple Pours)
> - **Ch 03 (`ch03_Gypsum_Waxes`) — 5 ภาพ**: **ครบทั้ง `Gypsum_1`, `Gypsum_2`, `Gypsum_3`, `Gypsum_4`, `Gypsum_5`, `Gypsum_6`** + `06_Dental_Waxes` + `Ans_57_Dent_Mat_1` — ISO 6873:2013 Types I–V (กู้คืนตาราง 3.1, 3.3, 3.4 ครบทุกตัวเลข!), การเผา Type II `110–120 °C` หม้อเปิด, ภาพ SEM $\alpha$-HH vs $\beta$-HH, ปฏิกิริยาก่อตัวและปัจจัยควบคุมเวลาเซ็ต (`Gypsum_2`), Normal vs Hygroscopic Setting Expansion, Wet vs Dry Compressive Strength (7 Factors), Type III (`≥20 MPa`, W/P `0.30`), Type IV (`30% CaCl₂`), Surface Hardness/Abrasion/Solubility, Dental Waxes (Natural/Synthetic/Additives, Largest CTE, Flow Curve, Distortion, Federal Spec, ISO 15854:2005 Flow Table, Lost-Wax Casting) และวิเคราะห์จุดหลอกข้อสอบเก่าครบ 56 ข้อ

---

## แผนผังลำดับการเรียน (Learning Path)

เรียนตามลำดับ **4 ขั้นตอน** เพื่อให้ความรู้ต่อยอดกันเป็นสายโซ่คลินิกจริง (จาก *พื้นฐานฟิสิกส์–เคมีวัสดุ* → *พิมพ์ปาก* → *เทแบบจำลองยิปซัม* → *ปั้นขี้ผึ้งและขึ้นรูปชิ้นงาน*):

```mermaid
flowchart LR
    L1["ขั้นที่ 1: สมบัติวัสดุ & พอลิเมอร์ (Ch 01)"] --> L2["ขั้นที่ 2: วัสดุพิมพ์ปาก Alginate, Agar & Elastomers (Ch 02)"]
    L2 --> L3["ขั้นที่ 3: ยิปซัมทำแบบจำลอง Gypsum 1-6 (Ch 03 ส่วนที่ 1-2)"]
    L3 --> L4["ขั้นที่ 4: ขี้ผึ้งทางทันตกรรม & ข้อสอบเก่า 56 ข้อ (Ch 03 ส่วนที่ 3-4)"]
```

| ลำดับ | สิ่งที่จะเข้าใจก่อนไปต่อ | จุดเชื่อมโยงข้ามบท (ทำไมต้องเรียนตามลำดับนี้?) |
| :--- | :--- | :--- |
| **1. สมบัติวัสดุ & พอลิเมอร์ (Ch 01)** | เข้าใจ `Stress–Strain`, `Elastic modulus`, `Pseudoplastic / Shear thinning`, `Hardness`, `CIELAB`, โครงสร้างพอลิเมอร์ (`Addition` vs `Condensation`, `Cross-linking`, $T_g$) | พอรู้ว่า *shear thinning* คืออะไร และ *addition vs condensation* ต่างกันอย่างไร → จะเข้าใจทันทีว่าทำไม Monophase A-silicone ถึงฉีดง่าย และทำไม C-silicone ถึงหดตัวจาก by-product! |
| **2. วัสดุพิมพ์ปาก (Ch 02)** | เปรียบเทียบ Hydrocolloid (`Alginate/Agar` — ชอบน้ำ หด/บวมง่าย) กับ Elastomers (`PS, C-Si, A-Si, PE, VPES`) และการฆ่าเชื้อ | รอยพิมพ์ปากคือ **"แม่พิมพ์ลบ (negative)"** → รู้แล้วว่าต้องเทปูนเมื่อไหร่ (`≤15 min` Alginate, `≤30 min` PS/C-Si, `≥20 min` non-Pd A-Si) และทำไมต้องล้างน้ำยาฆ่าเชื้อก่อนเท! |
| **3. ยิปซัมทางทันตกรรม (Ch 03 §1–2)** | เข้าใจเคมี $\text{CaSO}_4\cdot\tfrac{1}{2}\text{H}_2\text{O} \rightarrow \text{CaSO}_4\cdot 2\text{H}_2\text{O}$, ผลึก $\beta$ vs $\alpha$, W/P ratio, Setting expansion และมาตรฐาน `ISO 6873:2013` Types I–V | ยิปซัมคือ **"แบบจำลองบวก (positive)"** ที่ได้จากการเทลงรอยพิมพ์ — เลือก Type II/III ทำ study cast & mounting, Type IV/V ทำ die ครอบฟัน! |
| **4. ขี้ผึ้ง & ข้อสอบเก่า (Ch 03 §3–4)** | เข้าใจขี้ผึ้ง (`Thermoplastic`, CTE สูงสุด, `Flow`, `Distortion`, `ISO 15854:2005`) แล้วฝึกจับไต๋ข้อสอบเก่า `Ans_57` ครบ 56 ข้อ | ใช้ขี้ผึ้งปั้นชิ้นงานบน **Type IV Die** (Inlay casting wax → Lost-wax casting) หรือบน **Type III Cast** (Baseplate wax → Flasking → PMMA/Nylon denture base ใน Ch 01!) |

---

## Source Coverage & Gaps

> [!NOTE]
> **อัปเดตสถานะเอกสารใน Drive (กู้คืนครบแล้ว vs ส่วนที่ยังขาด)**
> - **ชุดยิปซัมครบ 100% (`Gypsum_1–6` ครบทุกชุด!)**: กู้คืน **`Gypsum_2_Properties.txt`** (ปฏิกิริยาก่อตัวและปัจจัยควบคุมเวลาเซ็ต), **`Gypsum_4_Handling.txt`** (Type II Plaster of Paris), และ **`Gypsum_5_Type3_Dental_Stone.txt`** (Type III Dental Stone + ภาพ SEM $\alpha$-HH vs $\beta$-HH) รวมกับ `Gypsum_1`, `Gypsum_3`, `Gypsum_6` แล้ว — พร้อมกู้คืนตาราง **ISO 6873:2013 (ตาราง 3.1, 3.3, 3.4)** จากรูปภาพในสไลด์ `Gypsum_6` และตาราง **Craig 13th ed.** จากหน้า 7 ของ `04_Elastomeric_Impression.pdf`!
> - **ตำราหลัก `Textbook_DentMat_1.pdf`**: *ทันตชีววัสดุศาสตร์พื้นฐาน 1 (Fundamental of Dental Biomaterials 1)* คณะทันตแพทยศาสตร์ ม.มหิดล พิมพ์ครั้งที่ 6 (มิถุนายน 2563) บรรณาธิการ: ชัชรี สุชาติล้ำพงศ์, กัลยา ศุพุทธมงคล, สมชาย อุรพีพล, วิชญ กาญจนวสิต — เป็นไฟล์ภาพสแกน 303 หน้า (ไม่มี OCR layer ฉบับเต็ม) **ตรวจสอบภาพปก คำนำ สารบัญ และบทที่ 1 (หน้า 1–24 ผ่าน `sheet_01–06`)** แล้วพบว่าขอบเขต **Exam 1 ตรงกับบทที่ 1–5 ของตำรา** (บทนำ · สมบัติทั่วไปและทางชีวภาพ · พอลิเมอร์ขั้นพื้นฐาน · พอลิเมอร์ทันตกรรมประดิษฐ์ · ขี้ผึ้งทางทันตกรรม) ส่วนหน้า 25–303 ยังไม่ได้ทำ OCR จึงไม่เดารายละเอียดที่ไม่ได้ตรวจอ่านจริง

> [!WARNING]
> **ช่องว่างเอกสารที่ยังคงไม่มีใน Drive (Transparency Note)**
> 1. **ขาดไฟล์เลกเชอร์หมายเลข `01` และ `05`**: ใน Drive มีไฟล์เรียง `02`, `02b`, `03`, `04`, `06` โดย **ไม่พบ `01`** (คาดว่าเป็น Introduction / Properties Part 1 เช่น ความร้อนและการนำความร้อน/Viscoelasticity) และ **ไม่พบ `05`** (อยู่ระหว่าง Elastomeric Impression กับ Dental Waxes)
> 2. **ไม่พบสไลด์แยกของ Polymers Part 2**: ข้อสอบเก่า `Ans_57_Dent_Mat_1.txt` ระบุหัวข้อ "พอลิเมอร์ 2 (liner, flexible denture) - อ.วิชญ" แต่ใน Drive มีเฉพาะ `02b_Polymers_2569.txt` ซึ่งกล่าวถึง Denture liner, Nylon และ TPU เพียงภาพรวม
> 3. **ข้อสอบเก่า `Ans_57_Dent_Mat_1.txt` เป็นไฟล์ความจำนักศึกษา (ไม่มีเฉลยทางการ)**: มีข้อเว้นว่าง 11 ข้อ (`10, 18, 27, 28, 29, 35, 39, 40, 41, 47, 48`) และบางข้อขาดภาพกราฟ/ตาราง (`Q7, Q49, Q55`) หรือขาดตัวเลือก (`Q14, Q17, Q21, Q22, Q24, Q25, Q26, Q30, Q38, Q52`)

---

## 1. Exam 1 Blueprint (โครงสร้างข้อสอบอ้างอิง DTMU57 — 2/2568)

อ้างอิงจาก `Ans_57_Dent_Mat_1.txt` (ข้อสอบกลางภาค ครั้งที่ 1 จำนวน 56 ข้อปรนัย) รวมกับหัวข้อยิปซัมครบชุด (`Gypsum_1–6`) และขอบเขตบทที่ 1–5 ของตำรา `Textbook_DentMat_1`

| ส่วน / อาจารย์ผู้สอน | ไฟล์ต้นฉบับใน Drive | จำนวนข้อ & คะแนน (DTMU57) | จุดเน้นที่ออกสอบบ่อยที่สุด | บทในสรุป |
| :--- | :--- | :--- | :--- | :--- |
| **1. Properties of Dental Materials** (อ.ชูชัย อนันต์มานะ) | `02_Properties_Dental_Materials_2026` *(ขาด `01`; เทียบโครง `Textbook_DentMat_1` บท 1–2)* | **14 ข้อ** (4 ตัวเลือก, 12 คะแนน) | Stress–Strain curve, Yield point (`0.2%` offset), Elastic modulus, Resilience, $K_{Ic}$, Hardness (Vickers/Knoop/Brinell/Rockwell), CIELAB (`L*, a*, b*, ΔE`), Vita 3D-Master (`3M-1`), Metamerism, Pseudoplastic/Shear thinning, Galvanic shock, Osseointegration | Ch 01 |
| **2. Polymers & Acrylic Resin** (อ.วิชญ กาญจนวสิต) | `02b_Polymers_2569` *(ขาดสไลด์แยก Part 2; เทียบ `Textbook_DentMat_1` บท 3–4)* | **21 ข้อ** (5 ตัวเลือก, 21 คะแนน) | Organic vs Inorganic backbone (`-C-C-` vs `-Si-O-Si-`), Gutta-percha, Acrylic resin components, Addition vs Condensation, Chain vs Step, Shrinkage (`21%` PMMA) & Exotherm, EGDMA cross-linking, $T_g$ (PMMA/PEMA/PBMA), 5 stages (Sandy → Solid), Compression vs Injection molding, Flexible denture (Nylon/TPU) | Ch 01 |
| **3. Impression Materials: Alginate & Agar** (อ.อมรรัตน์ วงศ์ลำซำ) | `03_Alginate_2026` | รวมใน **21 ข้อ** (5 ตัวเลือก, 21 คะแนน) | Alginate composition (Glycol dustless, `Na₃PO₄` / `Na₄P₂O₇` retarder), ISO 21563 (`50 µm`, recovery `≥95%`), Tray clearance (`3 mm`), Pour `≤15 min`, Disinfection & rinsing, Extending setting time (น้ำเย็น), Syneresis/Imbibition | Ch 02 |
| **4. Impression Materials: Elastomers** (อ.อมรรัตน์ วงศ์ลำซำ) | `04_Elastomeric_Impression` *(กู้คืนตาราง Craig 13th ed. p.7 ครบแล้ว)* | รวมใน **21 ข้อ** (5 ตัวเลือก, 21 คะแนน) | ISO 4823 Types 0–3, By-product (PS=water, C-Si=alcohol, A-Si=none/$\text{H}_2$), Polyether hydrophilic (`49°`, ห้ามแช่น้ำยาฆ่าเชื้อ!), Hydrophilic advantage (เทยิปซัม), Monophase (Pseudoplasticity), Tray adhesive dry (`10–15 min`), Quick-snap removal | Ch 02 |
| **5. Dental Waxes** (อ.อมรรัตน์ วงศ์ลำซำ) | `06_Dental_Waxes` *(เทียบ `Textbook_DentMat_1` บท 5)* | รวมใน **21 ข้อ** (5 ตัวเลือก, 21 คะแนน) | Thermoplastic, Hydrocarbon/Ester, Petroleum/Paraffin, Carnauba/Resin additives, Largest CTE, Flow curve (`40–45 °C`), Distortion & residual stress, ISO 15854 Type 1 C1 (indirect) vs C2 (direct) flow table (`30/37/40/45 °C`), Lost-wax casting | Ch 03 |
| **6. Dental Gypsum** (รายงานกลุ่มนักศึกษา 2569) | **ครบ 6 ชุด**: `Gypsum_1`, `Gypsum_2`, `Gypsum_3`, `Gypsum_4`, `Gypsum_5`, `Gypsum_6` | **ไม่อยู่ใน `Ans_57`** (เอกสารกลุ่มสำคัญของรุ่นนี้) | **ISO 6873:2013 Types I–V** (CS 1h & Exp 2h/24h), $\beta$ (Type II, open kettle `110–120 °C`, `12 min`, `9.0 MPa`) vs $\alpha$ (Type III, `0.30`, `20.0 MPa`) vs Modified $\alpha$ (Type IV, `30% CaCl₂`, `35.0 MPa`), Setting time accelerators/retarders (colloids!), Normal vs Hygroscopic expansion (`~2×`), 7 factors affecting CS, Dry `≥2×` wet, Borax vs Oil, Sat. gypsum (`2 g : 100 cc`) | Ch 03 |

> [!TIP]
> **ลำดับความสำคัญในการอ่านโค้งสุดท้าย**: อ.วิชญ (Polymers) และ อ.อมรรัตน์ (Alginate + Elastomer + Wax) รวมกัน **42/56 ข้อ (75% ของข้อสอบ)** โดยรีวิวรุ่นพี่ `Ans_57` ย้ำว่า *อ.อมรรัตน์ออกแนวเก่าเน้น ๆ อ่านเก็บเต็มได้, อ.ชูชัยออกตามที่ย้ำในคาบไม่ยาก, ส่วน อ.วิชญ ออกใหม่และยากที่สุด* — จึงควรแม่นนิยามโครงสร้างเคมีของพอลิเมอร์ ตาราง ISO/Flow ของวัสดุพิมพ์–ขี้ผึ้ง และตาราง **ISO 6873:2013 ของยิปซัม** ก่อนเข้าห้องสอบ

---

## 2. Biomaterials Selection & Clinical Workflow (แผนผังกระบวนการทางคลินิก)

แผนภาพแสดงการเชื่อมโยงวัสดุทั้ง 4 กลุ่มใน Exam 1 ตั้งแต่วางแผนเลือกวัสดุ พิมพ์ปาก ฆ่าเชื้อ เทแบบจำลองยิปซัม ปั้นขี้ผึ้ง จนถึงการหล่อโลหะหรืออัดฐานฟันเทียมอะคริลิก

```mermaid
flowchart TD
    START["เริ่มงานทางทันตกรรมประดิษฐ์ (Clinical Case)"] --> CHOICE{"เป้าหมายของแบบจำลอง"}
    CHOICE -->|"แบบศึกษา / แบบจัดฟัน / ฟันปลอมถอดได้"| ALG["เลือก Alginate (Irreversible Hydrocolloid)"]
    CHOICE -->|"แบบหลักครอบฟัน / สะพานฟัน (Fixed Prosthodontics)"| ELAST["เลือก Elastomer (ISO 4823 Types 0-3)"]
    ALG --> ALG_MIX["ผสมตาม W/P Ratio (น้ำเย็นยืดเวลา) บน Perforated หรือ Rim-lock Tray + Adhesive"]
    ALG_MIX --> ALG_DIS["ล้างน้ำ และฆ่าเชื้อ (2% Iodophor / Glutaraldehyde / NaOCl) แล้วล้างน้ำก่อนเท"]
    ALG_DIS --> ALG_POUR["เท Gypsum ภายใน 15 นาที (ป้องกัน Syneresis & Imbibition)"]
    ELAST --> EL_TYPE{"ประเมินความชื้น & ช่วงเวลารอเท"}
    EL_TYPE -->|"ต้องความแม่นยำสูงสุด / เทซ้ำได้"| VPS["A-Silicone / PVS (ไม่มี by-product, ระวัง Latex/Sulfur)"]
    EL_TYPE -->|"ชอบน้ำ / เทละเอียดสูง / แข็ง"| PE["Polyether (Hydrophilic 49°, ห้ามแช่น้ำยาฆ่าเชื้อ!)"]
    EL_TYPE -->|"ประหยัด / ใช้งานทั่วไป"| PSCS["Polysulfide (น้ำ) หรือ C-Silicone (Alcohol)"]
    VPS --> VPS_POUR["ถ้าไม่มี Pd scavenger รอ ≥20-30 นาทีก่อนเท; เทซ้ำได้ 2-3 ครั้ง ห่าง 30 นาที"]
    PE --> PE_DIS["สเปรย์ฆ่าเชื้อเท่านั้น (ห้ามแช่!) ล้าง-เป่าแห้ง แล้วเทได้เลย"]
    PSCS --> PSCS_POUR["เทภายใน ≤30 นาทีหลังถอดจากปาก (ป้องกันหดตัวจาก by-product)"]
    ALG_POUR --> GYP_SEL{"เลือกชนิด Gypsum (ISO 6873:2013)"}
    VPS_POUR --> GYP_SEL
    PE_DIS --> GYP_SEL
    PSCS_POUR --> GYP_SEL
    GYP_SEL -->|"Mounting / Study Cast / Opposing"| G23["Type II Plaster (9 MPa) หรือ Type III Stone (20 MPa)"]
    GYP_SEL -->|"Working Die (Crown/Bridge)"| G45["Type IV (35 MPa, Exp 0-0.15%) หรือ Type V (35 MPa, Exp 0.16-0.30%)"]
    G23 --> WAX_PROS["Baseplate Wax (ISO Type 2) → Occlusion Rim / Flasking → PMMA / Nylon Denture Base"]
    G45 --> WAX_FIX["Inlay Casting Wax (ISO Type 1) → Spruing → Investing (Gypsum-bonded) → Burnout → Lost-Wax Casting"]
```

---

## 3. Cross-Material Master Comparison Table (ตารางเทียบข้ามวัสดุ Exam 1)

| มิติการเปรียบเทียบ | Alginate (Hydrocolloid) | Agar (Hydrocolloid) | Elastomers (PS / C-Si / A-Si / PE) | Dental Gypsum (Types I–V) | Dental Waxes (Inlay / Baseplate / Sticky) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **กลุ่มวัสดุหลัก** | Natural polymer (Polysaccharide) | Natural polymer (Polysaccharide) | Synthetic polymer (Cross-linked elastomers) | Ceramic / Inorganic salt ($\text{CaSO}_4\cdot\tfrac{1}{2}\text{H}_2\text{O}$) | Thermoplastic organic compound (Hydrocarbon/Ester) |
| **กลไกการเซ็ตตัว** | Irreversible chemical ($\text{Ca}^{2+}$ cross-linking) | Reversible thermal physical (Sol ↔ Gel) | Irreversible chemical (Condensation / Addition / Cationic ring-opening) | Irreversible chemical (Dissolution–precipitation → $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$) | Reversible thermal physical (Cooling/solidification) |
| **มาตรฐาน ISO** | `ISO 21563:2013` | `ISO 21563:2013` & `ISO 14356:2003` | `ISO 4823:2013` (Types 0–3) | **`ISO 6873:2013`** (Types I–V) | `ISO 15854:2005` (Type 1 & 2) + Federal Spec |
| **By-product / Heat สำคัญ** | ไม่มีสารระเหย (แต่เกิด **Syneresis / Imbibition**) | ไม่มีสารระเหย (แต่เกิด **Syneresis / Imbibition**) | PS = **Water** (`3.4 °C`), C-Si = **Ethyl alcohol** (`1.1 °C`), A-Si = **ไม่มี** ($\text{H}_2$ ถ้าไม่สมดุล), PE = **ไม่มี** (`4.2 °C`) | **คายความร้อน** (Exothermic), น้ำส่วนเกินกลายเป็น pore | ไม่มีปฏิกิริยาเคมี แต่มี **Residual stress** |
| **สมบัติเชิงกลเด่น** | Elastic recovery `≥95%`, Strain `5–20%`, Tear ต่ำ (`0.38 MPa` บนหัวข้อสไลด์) | Recovery `≥96.5%`, Strain `4–15%`, Tear `0.5–0.75 N/mm` | Recovery `≥96.5%`, Detail light `25 µm` / putty `75 µm`, PS tear สูงสุด, PE แข็งตึงสุด | Wet CS 1h: T1 `4–8`, T2 `≥9`, T3 `≥20`, T4/T5 `≥35 MPa`; **แห้ง ≥ 2× ชื้น**; **เปราะ** | Modulus, Proportional limit, CS **ต่ำมาก**; มี **Flow**; **CTE ใหญ่ที่สุดในทันตกรรม** |
| **ความคงตัวของมิติ (Dimensional Stability)** | ต่ำสุด → **เทภายใน 15 นาที** | ต่ำ → ต้องเททันที (ใช้ใน Lab duplicate เป็นหลัก) | **A-Si ดีที่สุด** (`-0.14%` ถึง `-0.17%`/24 ชม.) > PE > PS > C-Si (`-0.38%` ถึง `-0.60%`) | Normal exp 2h: T1 `≤0.15%`, T2 `≤0.30%`, T3 `≤0.20%`, T4 `≤0.15%` (24h `≤0.18%`), T5 `0.16–0.30%`; Hygroscopic `~2×` | Distortion จาก **residual stress** + ความร้อนเปลี่ยน + เก็บนาน |
| **ความชอบน้ำ (Hydrophilicity)** | ชอบน้ำ (มีน้ำเป็น dispersion phase) | ชอบน้ำ (น้ำ `85.5%`) | PE (`49°`) > PS (`82°`) > Hydrophilic A-Si (`53°`) > C-Si / A-Si (`98°`) | ชอบน้ำ (แต่แช่น้ำเปล่าจะละลาย ใช้ **saturated gypsum `2 g : 100 cc`**) | ไม่ชอบน้ำ (hydrophobic) |
| **จุดหลอกข้อสอบสุดฮิต** | Glycol = dustless; `50 µm`; ถาดห่าง `3 mm`; น้ำเย็นยืดเวลา | Borax เสริมแข็งแต่ต้านปูน → ใส่ $\text{K}_2\text{SO}_4$ แก้ | PE ห้ามแช่น้ำยาฆ่าเชื้อ; A-Si โดน Latex ยับยั้ง; เท non-Pd A-Si รอ `≥20 นาที` | น้ำมัน **ไม่** เพิ่มความแข็งผิวแต่ลด CS; Borax เพิ่มความแข็งผิว; `30% CaCl₂` ผลิต Type IV; colloids (กาว/เจลาติน) เป็น retarder | **ไม่ใช่** thermosetting; Carnauba **ลด** flow/เพิ่มแข็ง-วาว; Type 1 C1 = indirect, C2 = direct |

---

## 4. Rapid `Ans_57_Dent_Mat_1` Checklist (เช็กลิสต์เก็บบรรทัดเดียวครบทั้ง 56 ข้อ)

ตารางสแกนไวก่อนเข้าห้องสอบ (รายละเอียดตัวลวงและข้อโต้แย้งแบบลึกอยู่ใน **Ch 03 §4**)

| ข้อ | หัวข้อ | คำตอบ / คีย์เวิร์ดที่ต้องจำได้ทันที | หมายเหตุ |
| :--- | :--- | :--- | :--- |
| **Q1** | Unpolished resin composite | ขัดไม่เรียบ → ความแข็งแรง↓, $K_{Ic}$↓, สีเปลี่ยน/คราบจุลินทรีย์↑ → **ข้อที่ผิดคือ "เปราะเท่าเดิม" (D)** | Defect = stress concentration |
| **Q2** | Shade `3M-1` (Vita 3D-Master) | **3 = Value**, **M = Hue**, **1 = Chroma** → **(C)** | ระวังสลับ Hue/Chroma! |
| **Q3** | Yield point | หยุดให้แรงแล้วรูปร่าง **เปลี่ยนถาวร** (เริ่ม plastic deformation) → **(A)** | ไม่ใช่จุดแตกหัก |
| **Q4** | CIELAB ค่า `L*` | `L*` = **สว่าง–มืด (Lightness)** → **(A)** | `a*` แดง(+)/เขียว(−), `b*` เหลือง(+)/น้ำเงิน(−) |
| **Q5–6** | พฤติกรรมการไหลเวลาฉีดพิมพ์ฟัน | **Pseudoplastic / Shear thinning** → **ฉีดช้า ๆ หนืดกว่าฉีดไว ๆ** (`Q6: B`) | `Q5` recall มีทั้ง C และ D (ความหมายเดียวกัน) |
| **Q7** | กราฟ Stress–Strain A, B, C | Ceramic (ชันสุด/เปราะ) · Metal (เหนียว/ยืด plastic) · Polymer (slope ต่ำ/ยืดหยุ่น) | **ขาดภาพกราฟในไฟล์** |
| **Q8** | Galvanic shock | สัมพันธ์กับ **Electrochemical / Corrosion** (สไลด์จัดกลุ่มอยู่ใต้ Chemical properties) | ระวัง wording `corrosive (D)` |
| **Q9** | Elastic modulus (Young's modulus) | **ความชัน (slope)** ของกราฟ Stress/Strain **ในช่วงยืดหยุ่นก่อน Yield / Proportional limit** | ระวังตัวลวง "ณ จุดแตกหัก" |
| **Q10** | *(เว้นว่าง)* | ไม่พบข้อความใน `Ans_57_Dent_Mat_1.txt` | Gap |
| **Q11** | Osseointegration | **Biological property (D)** — เนื้อกระดูกยึดติดภายใน `100 Å` | สไลด์ p.13 |
| **Q12** | Metamerism | **แสงต่างกัน เห็นสีต่างกัน (C)** | สไลด์ p.5 |
| **Q13** | การทดสอบ Hardness | **Vickers (C)** (ร่วมกับ Rockwell, Brinell, Knoop) | 3-pt bending/shear/CS ไม่ใช่ hardness |
| **Q14** | Resilience | **ความจุพลังงานเมื่อยืดหยุ่นแล้วปล่อยคืนรูปได้ (C)** (`J/m³`) | ต่างจาก Toughness (ถึงจุดแตกหัก) |
| **Q15** | Organic polymer | **PMMA (C)** — carbon backbone `-C-C-` | Silicone/Siloxane/Silane = Si |
| **Q16** | Inorganic polymer backbone | **Silicon and oxygen (C)** (`-Si-O-Si-`) | ในสไลด์ p.7 ยังระบุ S, P, metals |
| **Q17** | Gutta-percha | **Organic polymer (C)** (`trans`-polyisoprene, **natural**) | ไม่ใช่ synthetic/cross-linked |
| **Q18** | *(เว้นว่าง)* | ไม่พบข้อความใน `Ans_57_Dent_Mat_1.txt` | Gap |
| **Q19** | ไม่ใช่ส่วนประกอบ Acrylic resin | **Calcium Hydroxide (D)** | PMMA, MMA, BPO, pigment เป็นองค์ประกอบ |
| **Q20** | Addition polymerization | **Unsaturated monomer, ไม่มี by-product (B)** | PMMA, A-silicone |
| **Q21** | Chain polymerization | **เติม monomer ทีละตัวที่ active site (A)** | Dimer/trimer = Step |
| **Q22** | ผลข้างเคียง Polymerization | **หดตัว (shrinkage) และคายความร้อน (exothermic) (A)** | ทำให้เกิด porosity/บิดเบี้ยว |
| **Q23** | Polymerization shrinkage ของ PMMA | **21% by volume (C)** (pure MMA → PMMA) | สไลด์ p.21 |
| **Q24** | Cross-linking agent ของ PMMA | **EGDMA (B)** — Ethylene Glycol Dimethacrylate | สไลด์ p.16, 24 |
| **Q25** | Linear polymer | ไม่มี cross-link และไม่แตกแขนง | A & D ใน recall ผิด |
| **Q26** | นิยาม $T_g$ | **อุณหภูมิที่เปลี่ยนจาก glassy (แข็งเปราะ) เป็น rubbery (นิ่มยืดหยุ่น) (B)** | PMMA `105 °C` |
| **Q27–29** | *(เว้นว่าง)* | ไม่พบข้อความใน `Ans_57_Dent_Mat_1.txt` | Gap |
| **Q30** | ลำดับการผสม self-cured acrylic | **Sandy → Stringy → Doughy → Rubbery → Solid (A)** | ปั้นได้ช่วง Doughy |
| **Q31** | Compression molding | **การอัด (B)** | Injection = การฉีด |
| **Q32** | Compression molding ใช้ใน | Heat-cured, Microwave-cured, Auto-cured PMMA *(ระวังตัวเลือก UV-cured!)* | สไลด์ p.31 ไม่ระบุ UV |
| **Q33** | Injection molding เหมาะกับ | **Thermoplastic polymer เช่น Nylon (B)** | สไลด์ p.34 |
| **Q34** | Flexible denture base | **Nylon and TPU (C)** | สไลด์ p.6 |
| **Q35** | *(เว้นว่าง)* | ไม่พบข้อความใน `Ans_57_Dent_Mat_1.txt` | Gap |
| **Q36** | ตาราง ISO 15854 Type 1 | Class 1 (soft) = **indirect**, Class 2 (hard) = **direct** *(คำถามตัดขาดใน recall)* | ดูตารางเต็มใน Ch 03 |
| **Q37** | เปรียบเทียบ Flow ที่อุณหภูมิต่าง ๆ | **ที่ 45 °C การไหลพอ ๆ กัน (D)** (`70–90%` ทั้งคู่!) | ที่ 40 °C: C1 `≥50%` > C2 `≤20%` |
| **Q38** | ข้อถูกเกี่ยวกับขี้ผึ้ง | **ส่วนใหญ่มาจากปิโตรเลียม (B)** (Paraffin/microcrystalline) | ไม่ใช่ thermosetting! |
| **Q39–41** | *(เว้นว่าง)* | ไม่พบข้อความใน `Ans_57_Dent_Mat_1.txt` | Gap |
| **Q42** | Carnauba wax ใน inlay casting wax | เพิ่มความแข็ง/ความแข็งแรง & ความวาว, **ลด**การไหล (ห้ามตอบ E เพราะ C ผิด!) | Q&A สไลด์ p.7 |
| **Q43** | เม็ดปูนที่ occlusal pit บน cast | ฟองอากาศติดผิวอัลจิเนต/เทปูนไม่ไล่ฟอง/ผสมไม่เป็นเนื้อเดียว | ดูวิเคราะห์ตัวลวงใน Ch 03 |
| **Q44** | Detail reproduction ของ Alginate | **50 µm (C)** | ISO 21563:2013 |
| **Q45** | ระยะห่างถาดพิมพ์ปาก (Alginate) | **3 mm (D)** *(ตัวเลขมาตรฐานคลินิก ไม่อยู่ในข้อความสไลด์ที่สกัดได้)* | จำให้แม่น! |
| **Q46** | สารลดฝุ่นใน Alginate | **Glycol (A)** | สไลด์ p.9 |
| **Q47–48** | *(เว้นว่าง)* | ไม่พบข้อความใน `Ans_57_Dent_Mat_1.txt` | Gap |
| **Q49** | เทปูนมากเกินไป → แบบเบี้ยว | เกี่ยวข้องกับความแข็งเกร็ง / **Strain in compression** (`ISO 21563` / `4823`) | ขาดตัวเลือกใน recall |
| **Q50** | ประโยชน์สูงสุดของ Hydrophilic | เทคนิค **การเทยิปซัม (D)** vs สภาวะน้ำลาย/เลือด (A, B) | ดูข้อถกเถียงใน Ch 03 |
| **Q51** | ข้อถูกเกี่ยวกับ Elastomer | **ยืดหยุ่น โค้งตามฟัน และคืนตัวกลับ (D)** | ห้ามขยับซ้ายขวา/ห้ามเท PS-CS ช้า |
| **Q52** | วัสดุชอบน้ำ ห้ามแช่น้ำยาฆ่าเชื้อ | **Polyether (A)** | Imbibition บวมเพี้ยน |
| **Q53** | Elastomer ใช้ในงานอะไร | **แบบหลักฟันปลอมบางส่วนติดแน่น (A)** (FPD Master cast) | งานศึกษาใช้ alginate |
| **Q54** | เหตุผลที่ A-silicone เสถียรมาก | **ไม่มีข้อถูก (E)** — เพราะ ideally **ไม่มี by-product**! | ตัวลวง C = $\text{H}_2$ gas |
| **Q55** | ISO 4823 Type 0 คืออะไร | **Very high (Putty) ลอกแบบละเอียดได้น้อย (`75 µm`) (D)** | Light body = `25 µm` |
| **Q56** | Monophase A-silicone | **Pseudoplasticity / Shear thinning (A)** | อยู่นิ่งในถาด ไหลดีเมื่อฉีด |

---

## 5. Quick Number Sheet (ตัวเลขออกสอบที่ต้องท่องจำขึ้นใจ)

| หมวด | รายการ | ตัวเลข exact |
| :--- | :--- | :--- |
| **Color & Biology** | Visible light spectrum | `400 nm` (violet) – `700 nm` (dark red) |
| **Color & Biology** | Yield strength offset | `0.2%` strain offset *(ยืนยันบนภาพสไลด์ p.7)* |
| **Color & Biology** | Osseointegration distance | Living bone within `100 Å` (`100 Ao`) |
| **Polymers** | Polymerization shrinkage (pure PMMA) | **`21 vol%`** |
| **Polymers** | $T_g$: PMMA / PEMA / PBMA vs Oral Temp | **`105 °C`** / **`65 °C`** / **`35 °C`** vs **`37 °C`** |
| **Alginate** | Composition: Filler / Alginate / $\text{CaSO}_4\cdot 2\text{H}_2\text{O}$ / Hardener / Retarder | `46–60%` / `15–18%` / `14–16%` / `3–10%` / `2%` |
| **Alginate** | ISO 21563: Detail / Gypsum compat / Recovery / Strain / Tear | `50 µm` / `50 µm` / **`≥95.0%`** / `5.0–20%` / `0.38 MPa` *(หัวข้อสไลด์)* |
| **Alginate** | Disinfection (`2% iodophor`) / Pour deadline / Tray clearance | `10 min` / **`≤15 min`** / **`3 mm`** *(Ans_57 Q45)* |
| **Agar** | ISO 21563: Extrusion / Gelation / Detail / Recovery / Strain | `45–52 °C` / `37–45 °C` / `20 µm` / `≥96.5%` / `4–15%` |
| **Elastomers** | Detail reproduction: Light body vs Putty | **`25 µm`** vs **`75 µm`** |
| **Elastomers** | ISO 4823 Recovery (20% strain in 5 s) / Compression load | **`≥96.5%`** (perm. def. `≤3.5%`) / `12.25 N` for `30 s` |
| **Elastomers** | Contact angle: PE / Hydrophilic A-Si / PS / C-Si & A-Si | **`49°`** / `53°` / `82°` / **`98°`** |
| **Elastomers** | Temperature rise (`Craig 13th ed. p.7`): C-Si / PS / PE | **`1.1 °C`** / **`3.4 °C`** / **`4.2 °C`** |
| **Elastomers** | Min tray thickness / Adhesive dry (PVS) / Non-Pd A-Si wait / Multiple pour interval | `3–4×` undercut / **`10–15 min`** / **`≥20 min`** / **`30 min`** (2–3 casts) |
| **Elastomers** | Pour PS & C-Si / Dim. change at 24 hr (A-Si vs PE vs PS vs C-Si) | **`≤30 min`** / `-0.14 to -0.17%` vs `-0.19 to -0.24%` vs `-0.40 to -0.45%` vs `-0.38 to -0.60%` |
| **Gypsum (ISO 6873:2013)** | Theoretical W/P / Plaster (T2) / Stone (T3) / Die (T4) | **`18.6 mL/100 g`** (`0.186`) / `50–60` (`0.55`) / `20–35` (`0.30`) / `22–24` (`0.23`) |
| **Gypsum (ISO 6873:2013)** | Wet CS at 1 hr: T1 / T2 / T3 / T4 / T5 | `4.0–8.0` / **`≥9.0`** / **`≥20.0`** / **`≥35.0`** / **`≥35.0 MPa`** |
| **Gypsum (ISO 6873:2013)** | Normal setting exp (2 hr): T1 / T2 / T3 / T4 (24h) / T5 | `0.00–0.15%` / **`0.00–0.30%`** / **`0.00–0.20%`** / **`0.00–0.15%` (`≤0.18%`)** / **`0.16–0.30%`** |
| **Gypsum** | Type II open kettle / setting time / Type III coloring / Type IV $\text{CaCl}_2$ | **`110–120 °C`** / **`~12 min`** / `2–3%` / **`30% CaCl₂, 120–130 °C`** |
| **Gypsum** | Hygroscopic exp / Dry strength / Test cylinder / Sat. solution | **`~2×` normal** / **`≥2×` wet** (`74 °F`, `55% RH`, `7 d`) / `20 × 40 mm` / **`2 g : 100 cc`** |
| **Waxes** | Federal Spec: Sticky residue / Shrinkage (43→28 °C) / Flow 30 & 40 °C | **`≤0.2%`** / **`≤0.5%`** / `≤5%` & `≥90%` |
| **Waxes** | ISO 15854 Type 1 C1 (soft) vs C2 (hard) at 30 / 37 / 40 / 45 °C | C1: `≤1% / - / ≥50% / 70–90%` · C2: `- / ≤1% / ≤20% / 70–90%` |
