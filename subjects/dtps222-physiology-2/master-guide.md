# DTPS222 — Physiology II (Round 1 / Midterm) Master Guide

> [!IMPORTANT]
> **ขอบเขตเนื้อหาและโครงสร้างการสอบกลางภาค ครั้งที่ 1 (อ้างอิงจาก `Ans_PhysioII_Round1.txt` และสไลด์ทั้ง 9 ไฟล์)**
> - รายวิชา **DTPS222 Physiology for Dental Students II** (สัดส่วนคะแนนทั้งรายวิชา: สอบข้อเขียน Exam I, II, III = **80%** + รายงาน/นำเสนอ = **20%**; เกณฑ์ตัดเกรด Criterion-Referenced: A > 80, B+ 75–79.99, B 70–74.99, C+ 65–69.99, C 60–64.99, D+ 50–59.99, D 30–49.99, F < 30; เงื่อนไขผ่าน: รายงาน/นำเสนอ 20% ตามเกณฑ์ในสไลด์ `03_Taste_2026` หน้า 1)
> - **ข้อสอบกลางภาค 2/2568 ครั้งที่ 1:** ปรนัย **48 ข้อ** ครอบคลุม 11 หัวข้อจากอาจารย์ 3 ท่าน (รวมบท **Blood Clotting** ที่อยู่ในชุดสไลด์ `10_11_14_Blood_2026.pdf` ด้วยเพื่อเตรียมพร้อมทั้งระบบเลือด)
> - **อัปเกรดฉบับ "งอกเงยความรู้":** ทุกบทถูกจัดเรียงเป็น **ขั้นที่ 1 (ปูพื้นภาพรวมเข้าใจง่าย) → ขั้นที่ 2 (ไล่กลไกควบคู่ภาพสไลด์จริง 14 ภาพแบบเทียบทีละจุด) → ขั้นที่ 3 (เชื่อมคลินิกทันตกรรมและกับดัก `Ans_PhysioII_Round1`)**

---

## แผนผังลำดับการเรียน (Learning Path)

เพื่อให้ความรู้ **งอกเงยต่อยอดกันเป็นระบบ** แนะนำให้ไล่อ่านตาม 4 ระยะด้านล่างนี้ (จาก "ตัวรับรู้สิ่งแวดล้อม" → "นำเข้า O₂ / ขับ CO₂" → "ศูนย์สั่งการหายใจ" → "เผาผลาญพลังงานและขนส่ง/ห้ามเลือด")

```mermaid
flowchart LR
    S1["ขั้นที่ 1: Special Senses (Ch 01)"] --> S2["ขั้นที่ 2: Respiration & Gas Exchange (Ch 02 ส่วน 1-2)"]
    S2 --> S3["ขั้นที่ 3: Control of Breathing (Ch 02 ส่วน 3)"]
    S3 --> S4["ขั้นที่ 4: Metabolism & Blood / Hemostasis (Ch 03)"]
```

1. **ระยะที่ 1 — Special Senses ([Chapter 01](chapters/01_Special_Senses_Vision_Hearing_Taste_and_Smell.md)):** เริ่มจากจับหลักใหญ่เพียงข้อเดียวคือ **ทิศทางไฟฟ้าของตัวรับ** — Vision (*cGMP ↓ → Hyperpolarize*) ต่างจาก Hearing/Equilibrium (*K⁺ จาก Endolymph ไหลเข้า → Depolarize*), Taste (*Depolarize*) และ Smell (*cAMP ↑ → Na⁺/Ca²⁺ เข้า + Cl⁻ ออก → Depolarize*) จากนั้นเชื่อมเส้นประสาทสมอง **CN I, II, V, VII, VIII, IX, X** และโรค/เคสทันตกรรม
2. **ระยะที่ 2 — Respiration & Gas Exchange ([Chapter 02 ส่วนที่ 1–2](chapters/02_Respiratory_Physiology_Gas_Exchange_and_Control.md)):** เข้าใจแรงดัน **ลบ** ในช่องเยื่อหุ้มปอด ($P_{\text{ip}}$) → กราฟ Spirometry & Compliance → V/Q Zones & A–a Gradient → กฎการแพร่ Fick และกราฟ **Hb–O₂ Dissociation / Chloride Shift** (Bohr vs Haldane)
3. **ระยะที่ 3 — Control of Breathing ([Chapter 02 ส่วนที่ 3](chapters/02_Respiratory_Physiology_Gas_Exchange_and_Control.md)):** เอาค่า $P_{\text{aCO}_2}$, $P_{\text{aO}_2}$, pH จากระยะที่ 2 มาดูว่าสมอง (**DRG, VRG, Pons**) และ **Chemoreceptors** (Central ไว CO₂/CSF pH vs Carotid bodies ไว O₂ < 60 mmHg) สั่งปรับจังหวะหายใจอย่างไร รวมถึง Hering–Breuer reflex และ Brainstem transection (Gasping!)
4. **ระยะที่ 4 — Metabolism, Blood & Hemostasis ([Chapter 03](chapters/03_Metabolic_Rate_and_Blood_Physiology.md)):** ปิดลูปด้วยการนำ O₂ ไปสร้าง **40% ATP + 60% Heat** (Direct vs Indirect Calorimetry, BMR, RQ) ต่อด้วยระบบขนส่ง (**Plasma 55%, Hct 45%, Hb, Plasma Proteins, Ig**) และกลไกห้ามเลือด (**Primary Plug vs Secondary Coagulation Cascade & PT/aPTT**) แล้วทบทวน **Distractor Analysis ครบทุกข้อ (Q1–Q42)** ก่อนเข้าห้องสอบ

---

## 1. Exam Round 1 Blueprint & แนวข้อสอบอาจารย์แต่ละท่าน

| ลำดับ | หัวข้อในข้อสอบ | ไฟล์สไลด์อ้างอิง | อาจารย์ผู้สอน | บทสรุปที่รองรับ | แนวข้อสอบที่รุ่นพี่รีวิว (DTMU57) |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Vision** | `01_Vision_2025.pdf` (28 หน้า) | รศ.ดร.อารี วนสุนทรวงศ์ | Chapter 01 (ส่วนที่ 1) | เน้นโรค, เลนส์/การหักเหแสง, Rhodopsin, Cones กับสีฟัน |
| 2 | **Hearing & Equilibrium** | `02_Hearing.pdf` (31 หน้า) | รศ.ดร.อารี วนสุนทรวงศ์ | Chapter 01 (ส่วนที่ 2) | คลื่นเสียง, Otolith vs Semicircular canal, Nystagmus, ออกตรงที่สอน |
| 3 | **Taste** | `03_Taste_2026.pdf` (17 หน้า) | รศ.ทพญ.ดร.กนิษฐา กิจสมันมิตร | Chapter 01 (ส่วนที่ 3) | บิดคำถาม เก่าปนใหม่ เน้นกลไกรับรส, CN VII/IX/X, เคสทางทันตกรรม |
| 4 | **Smell** | `04_Smell_2026.pdf` (13 หน้า) | รศ.ทพญ.ดร.กนิษฐา กิจสมันมิตร | Chapter 01 (ส่วนที่ 4) | บิดคำถาม เก่าปนใหม่ เน้น CN I, cAMP transduction, ความผิดปกติกลิ่น |
| 5 | **External Respiratory Exchange** | `05_External_Resp_Exchange.pdf` (39 หน้า) | รศ.ดร.อารี วนสุนทรวงศ์ | Chapter 02 (ส่วนที่ 1) | เก่าบทหายใจเยอะ! ความดันเยื่อหุ้มปอด, Compliance, Fibrosis vs Emphysema |
| 6 | **Blood Gas Transport** (2 ชม.) | `06_Blood_Gas_Transport.pdf` (27 หน้า) | รศ.ดร.อารี วนสุนทรวงศ์ | Chapter 02 (ส่วนที่ 2) | การแพร่ CO₂, Hb concentration, CarbaminoHb, Hypoxemia vs Hypoxia |
| 7 | **Metabolic Rate** | `07_Metabolic_Rate.pdf` (14 หน้า) | รศ.ดร.อารี วนสุนทรวงศ์ | Chapter 03 (ส่วนที่ 1) | Direct vs Indirect calorimetry, ปัจจัยที่มีผล, โรคเมตาบอลิก |
| 8–9 | **Chemical & Nervous Control of Respiration** | `08_09_Control_of_Respiration.pdf` (32 หน้า) | รศ.ดร.อารี วนสุนทรวงศ์ | Chapter 02 (ส่วนที่ 3) | DRG/VRG/Pons, Central vs Peripheral chemoreceptor, Gasping, COPD |
| 10–11 | **Hemoglobin & Blood Protein** (+ Blood Clotting ในสไลด์ชุดเดียวกัน) | `10_11_14_Blood_2026.pdf` (126 หน้า) | รศ.ดร.ศิริมา สงวนสิน | Chapter 03 (ส่วนที่ 2–3) | เก่าปนใหม่แต่ใหม่ง่าย! Plasma vs Hematocrit, Hb, Plasma proteins, Hemostasis |

> [!TIP]
> **กลยุทธ์เก็บคะแนนสูงสุด:** คำถามของ อ.อารี มักมีตัวเลือกภาษาอังกฤษที่โครงสร้างไวยากรณ์คล้ายกันและเน้นกลไกโรคทางคลินิก ส่วน อ.กนิษฐา ชอบสลับศัพท์คลินิกใกล้เคียง (เช่น *Dysgeusia* vs *Cacosmia* vs *Dysnosmia* หรือ *CN V3* vs *CN VII*) ให้ฝึกอ่านโจทย์หาคีย์เวิร์ดตำแหน่งกายวิภาคและทิศทางของสัญญาณ (Depolarization vs Hyperpolarization) เสมอ

---

## 2. Integrated Concept Map — Special Senses + Respiratory + Blood

```mermaid
flowchart TD
    ENV["สิ่งแวดล้อมภายนอก (Light, Sound, Tastant, Odorant, O₂)"] --> SENS["Special Senses (Ch 01)"]
    ENV --> RESP["Respiratory System (Ch 02)"]

    SENS --> VIS["Vision: Cornea/Lens → Photoreceptor (cGMP↓ → Hyperpolarize) → CN II → LGN → V1"]
    SENS --> AUD["Hearing/Balance: Tympanic/Ossicles → Cochlea & Vestibular (K⁺↑ → Depolarize) → CN VIII"]
    SENS --> CHEMO["Chemical Senses: Taste (CN VII, IX, X → NST → Thalamus → Insula) & Smell (CN I → Bulb → Cortex)"]

    RESP --> MECH["Mechanics: Negative Pip, Compliance, Surfactant (Laplace), FEV1/FVC"]
    RESP --> EXCH["Gas Exchange: Fick Diffusion, V/Q Matching, Dalton & Alveolar Gas Eq"]
    RESP --> CTRL["Control: DRG/VRG/Pons + Hering-Breuer (CN X) + Central (CO₂/CSF pH) & Peripheral (O₂ < 60)"]

    EXCH --> BLOOD["Blood & Oxygen Delivery (Ch 03)"]
    BLOOD --> RBC["RBC & Hb (α₂β₂, Fe²⁺): ขนส่ง O₂ (>98%) & CO₂ (70% HCO₃⁻, 23% CarbaminoHb, 7% dissolved)"]
    BLOOD --> PLAS["Plasma (55%): Albumin (Oncotic P), Globulins (IgG-IgE), Clotting Factors"]
    BLOOD --> HEMO["Hemostasis: 1° Platelet Plug (Bleeding Time) + 2° Fibrin Clot (PT/aPTT) + Fibrinolysis"]

    RBC --> META["Cellular Respiration & Metabolic Rate (Ch 03)"]
    META --> BMR["40% ATP + 60% Heat → Direct/Indirect Calorimetry, RQ & Thermoregulation (37 °C)"]
    META --> CO2["CO₂ & H⁺ จากเนื้อเยื่อ → Bohr Effect (ปล่อย O₂) & กระตุ้นการหายใจกลับสู่สมดุล"]
    CO2 --> CTRL
    CHEMO --> SAL["Gustatory-Salivary Reflex & Dental Care"]
```

---

## 3. Master Equations Cheat-Sheet (KaTeX)

### A. Optics & Hearing Physics (Chapter 01)

| ชื่อสมการ | สูตรคำนวณ | ตัวแปรสำคัญและจุดเน้นข้อสอบ |
| :--- | :--- | :--- |
| **Refractive Power (Diopter)** | $D = \frac{1}{f}$ | $f$ = ความยาวโฟกัส (m); ยิ่งเลนส์ป่อง ($f$ สั้น) ค่า $D$ ยิ่งมาก (หมายเหตุสไลด์ อ.อารี เขียน "10 diopters = 1 meter object to lens" โดยในหลักฟิสิกส์จริง $1\text{ D} = 1/1\text{ m}$ และ $10\text{ D} = 1/0.1\text{ m}$) |
| **Ossicular Impedance Matching** | $\text{Amp} \approx \frac{A_{\text{TM}}}{A_{\text{OW}}} \times \text{Lever} \approx 17 \times 1.3 \approx 22\times$ | เพิ่มความดันคลื่นเสียงจากอากาศเข้าสู่ของเหลว (Endolymph/Perilymph) ใน Cochlea ไม่ให้สูญเสียพลังงาน |

### B. Respiratory Mechanics, Ventilation & Gas Exchange (Chapter 02)

| ชื่อสมการ | สูตรคำนวณ | ตัวแปรสำคัญและจุดเน้นข้อสอบ |
| :--- | :--- | :--- |
| **Boyle's Law** | $P_1 V_1 = P_2 V_2$ | อุณหภูมิคงที่: ปริมาตรช่องอกเพิ่ม ($V\uparrow$) → ความดันในถุงลมลด ($P_{\text{alv}}\downarrow$) → อากาศไหลเข้า |
| **Transpulmonary Pressure** | $P_{\text{tp}} = P_{\text{alv}} - P_{\text{ip}}$ | แรงกางถุงลม: $P_{\text{ip}}$ ต้อง **เป็นลบตลอดเวลา** (ราว $-5\text{ cmH}_2\text{O}$ หรือ $-4\text{ mmHg}$ ขณะพัก) ถ้า $P_{\text{ip}} = P_{\text{atm}}$ (Pneumothorax) จะได้ $P_{\text{tp}} = 0$ ปอดแฟบ |
| **Lung Compliance** | $C = \frac{\Delta V}{\Delta (P_{\text{alv}} - P_{\text{ip}})} = \frac{\Delta V}{\Delta P_{\text{tp}}}$ | Fibrosis = $C\downarrow$ (ปอดแข็ง กางยาก); Emphysema = $C\uparrow$ (เสีย elastic recoil แฟบยาก ลมค้าง) |
| **Laplace's Law (Alveolus)** | $P = \frac{2T}{r}$ | ความดันที่ทำให้ถุงลมแฟบแปรผันตรงกับแรงตึงผิว ($T$) และผกผันกับรัศมี ($r$); **Surfactant** ลด $T$ มากในถุงลมเล็ก ป้องกัน Atelectasis |
| **Poiseuille's Law (Airway Resistance)** | $R = \frac{8 \eta L}{\pi r^4}$, $\dot{V} = \frac{\Delta P}{R}$ | ลดรัศมีหลอดลมลงครึ่งหนึ่ง ($r/2$) → แรงต้านพุ่งขึ้น **$2^4 = 16$ เท่า!** (สำคัญใน Asthma/COPD) |
| **Minute vs Alveolar Ventilation** | $\dot{V}_E = V_T \times f$, $\dot{V}_A = (V_T - V_D) \times f$ | $V_D$ = Dead space ($\approx 150\text{ mL}$); มีเพียง $\dot{V}_A$ ที่เกิดการแลกเปลี่ยนแก๊ส |
| **Dalton's Law & Humidified Air** | $P_{\text{IO}_2} = F_{\text{IO}_2} \times (P_{\text{atm}} - P_{\text{H}_2\text{O}})$ | ที่ระดับน้ำทะเล 37 °C: $P_{\text{H}_2\text{O}} = 47\text{ mmHg}$ → $P_{\text{IO}_2} = 0.21 \times (760 - 47) \approx 149.7\text{ mmHg}$ |
| **Alveolar Gas Equation** | $P_{\text{AO}_2} = P_{\text{IO}_2} - \frac{P_{\text{aCO}_2}}{R}$ | ค่าปกติ $R \approx 0.8$; ที่ระดับน้ำทะเล $P_{\text{AO}_2} \approx 150 - 40/0.8 = 100\text{ mmHg}$ (สไลด์บางหน้าแสดง 105 mmHg) |
| **A–a Oxygen Gradient** | $\text{A–a} = P_{\text{AO}_2} - P_{\text{aO}_2}$ | ปกติใน High altitude & Hypoventilation; **เพิ่มขึ้น** ใน Diffusion defect (fibrosis), V/Q defect, และ Right-to-left shunt (สไลด์ `06` หน้า 23) |
| **Fick's Law of Gas Diffusion** | $\dot{V}_{\text{gas}} = \frac{D \cdot A \cdot \Delta P}{T}$ | $D$ ของ CO₂ สูงกว่า O₂ ราว 20 เท่า; Emphysema ลดพื้นที่ ($A\downarrow$), Fibrosis/Edema เพิ่มความหนา ($T\uparrow$) |

### C. Blood Gas Transport, Acid–Base, BMR & Hematology (Chapter 02–03)

| ชื่อสมการ | สูตรคำนวณ | ตัวแปรสำคัญและจุดเน้นข้อสอบ |
| :--- | :--- | :--- |
| **Arterial O₂ Content** | $C_{\text{aO}_2} = (1.34 \times [\text{Hb}] \times S_{\text{aO}_2}) + (0.003 \times P_{\text{aO}_2})$ | ปกติ Hb 15 g/dL, $S_{\text{aO}_2}$ 98% → $C_{\text{aO}_2} \approx 20\text{ mL O}_2\text{/dL}$ (ตัวกำหนดใหญ่สุดคือ **`[Hb]`**) |
| **Oxygen Delivery ($\text{DO}_2$)** | $\text{DO}_2 = \text{CO} \times C_{\text{aO}_2}$ | ปกติ $\approx 5\text{ L/min} \times 200\text{ mL/L} \approx 1,000\text{ mL O}_2\text{/min}$ |
| **Henderson–Hasselbalch** | $\text{pH} = 6.1 + \log\!\left(\frac{[\text{HCO}_3^-]}{0.03 \times P_{\text{CO}_2}}\right)$ | ปกติ pH = 7.4 ($\text{HCO}_3^- = 24$, $P_{\text{CO}_2} = 40$ → ratio $24/1.2 = 20:1$) |
| **Respiratory Quotient (RQ)** | $\text{RQ} = \frac{\dot{V}_{\text{CO}_2}}{\dot{V}_{\text{O}_2}}$ | Carb = **1.0**, Protein = **0.8**, Fat = **0.7**, Mixed diet $\approx$ **0.82** |
| **Indirect Calorimetry (โดยประมาณ)** | $\text{EE (kcal/hr)} \approx \dot{V}_{\text{O}_2}\text{ (L/hr)} \times 4.82$ | ค่า Energy equivalent ของ O₂ ที่ mixed diet (RQ $\approx 0.82$) คือ ~4.825 kcal/L O₂; ปกติ BMR อยู่ในช่วง **±15%** |
| **Body Mass Index (BMI)** | $\text{BMI} = \frac{\text{Weight (kg)}}{\text{Height (m)}^2}$ | เกณฑ์สไลด์: `<18.5` Underweight, `18.5–24.9` Healthy, `25–29.9` Overweight, `30–39.9` Obesity, `≥40` Extreme |
| **Blood Volume & RBC Indices** | $\text{MCV} = \frac{\text{Hct} \times 10}{\text{RBC}}$, $\text{MCH} = \frac{\text{Hb} \times 10}{\text{RBC}}$, $\text{MCHC} = \frac{\text{Hb} \times 100}{\text{Hct}}$ | ค่าปกติ: MCV 80–100 fL, MCH 27–33 pg, MCHC 32–36 g/dL; ปริมาณเลือดผู้ใหญ่ ~70 mL/kg (7% BW) |

### D. สรุปจุดพิมพ์คลาดเคลื่อนในสไลด์ต้นฉบับ (Slide Typo Warnings)

| สไลด์ / หน้า | ข้อความในสไลด์ต้นฉบับ | ข้อเท็จจริงทางวิทยาศาสตร์มาตรฐาน |
| :--- | :--- | :--- |
| `01_Vision_2025` p.6 | `"10 diopters = 1 meter object to lens"` | จริง ๆ $D = 1/f(\text{m})$ → วัตถุ/โฟกัส `1 m` = **1 D** ส่วน **10 D** = โฟกัส `0.1 m` (10 cm) |
| `05_External_Resp_Exchange` p.13 | ตารางด้านล่างระบุ ERV `1,000`, TLC `6,000`, IC `3,800`, FRC `2,200` | แผนภาพด้านบนของหน้าเดียวกันใช้ค่ามาตรฐานชาย: **TV 500, IRV 3,000, ERV 1,100, RV 1,200 → IC 3,500, FRC 2,300, VC 4,600, TLC 5,800 mL** |
| `06_Blood_Gas_Transport` p.22 | Zone 3 (Base) พิมพ์ `"Blood flow is medium"` ซ้ำ | แท้จริง **Zone 3 (Base)** มีเลือดไหล **สูงสุด** (`1.29 L/min` เทียบ Apex `0.07 L/min`) |
| `07_Metabolic_Rate` p.8 | Carb `4.1`, Fat `9.3`, Protein `5.3 kcal/kg` | หน่วยจริงทางโภชนาการคือ **`kcal/g`** (ไม่ใช่ `kcal/kg`!) |

---

## 4. Rapid Checklist — `Ans_PhysioII_Round1` (ครบทุกข้อที่มีบันทึก)

> [!NOTE]
> ข้อ **10, 34 และ 42** ไม่มีข้อความโจทย์ครบถ้วนในต้นฉบับ `Ans_PhysioII_Round1.txt` (ข้อ 34 บันทึกไว้เพียง `E.flactuation`) ส่วนข้ออื่น ๆ ที่บันทึกครบถ้วนจะถูกวิเคราะห์ **Distractor Analysis** ละเอียดทีละตัวเลือกใน **Chapter 03 ส่วนที่ 4**

| ข้อ | หัวข้อ | คำตอบที่ถูกต้อง | คีย์เวิร์ดตัดช้อยส์เร็ว (Rapid Rule) |
| :-: | :--- | :--- | :--- |
| 1 | Taste | **C. Dysgeusia** | กินหมูรสเปลี่ยน/เพี้ยน = *Dysgeusia* (ไม่ใช่ Ageusia = ไม่รับรสเลย, ไม่ใช่ Cacosmia/Dysnosmia ซึ่งเป็นกลิ่น) |
| 2 | Taste / Dental | **C. CN VII** | ถอนฟันคุด → *Chorda tympani (CN VII)* ที่เกาะไปกับ lingual nerve (CN V3) บาดเจ็บ → เสีย **รับรส** 2/3 หน้า (ระวังกับดัก Q2: ชา = V3, **รับรส** = VII) |
| 3 | Taste | **B. Free nerve ending → CN V** | รสเผ็ด (Pungent/capsaicin) ไม่ใช่แม่รสแท้ แต่เป็น trigeminal chemosensory (pain/heat receptor) |
| 4 | Taste | **B. Bind and open** | ตามสไลด์ อ.กนิษฐา หน้า 7: Umami (glutamate) จับและ **เปิด** cation-permeable channel → Ca²⁺ เข้าเซลล์ |
| 5 | Smell | **A. Anosmia** | Cribriform plate หักทั้งสองข้าง → ไม่สามารถรับกลิ่นได้เลย = *Anosmia* |
| 6 | Smell | **A. CN I** | Axons ของ olfactory receptor neurons ทะลุผ่านกระดูก cribriform plate |
| 7 | Smell | **A. Membrane hyperpolarization** (ข้อที่ผิด!) | Olfactory transduction เปิด Na⁺/Ca²⁺ influx และ Cl⁻ efflux → **depolarization** ไม่ใช่ hyperpolarization |
| 8 | Smell | **E. ผิดปกติของระบบประสาทจำแนกกลิ่น** | Post-COVID *Dysnosmia/Parosmia* (ได้กลิ่นเลมอนเป็นกะหล่ำปลีเน่า) → กลไกการจำแนก/ประมวลผลกลิ่นเพี้ยน (ไม่ใช่แค่ airflow ลดลงหรือ oral fatigue) |
| 9 | Vision | **E. More water and protein density than air** | กระจกตา (Cornea) มีความหนาแน่นน้ำและโปรตีนสูงกว่าอากาศมาก จึงเกิดการหักเหแสงมากที่สุด |
| 10 | Vision | *(ต้นฉบับเว้นว่าง)* | ทบทวน: Optics, Myopia/Hyperopia/Presbyopia, Accommodation triad |
| 11 | Vision | **A. Dim light vision via rod cell** | Rhodopsin อยู่ใน Rod cells ทำงานในที่แสงน้อย (fovea และสีเป็นหน้าที่ของ Cones) |
| 12 | Vision / Dental | **C. Cone cell photopigment** | เลือกสีฟัน (Tooth shade matching) อาศัย Cones โดยตรง (Red-green color blindness เป็น X-linked recessive) |
| 13 | Hearing | **C. Longitudinal waves requiring a medium** | เสียงเป็นคลื่นกลตามยาว ต้องอาศัยตัวกลาง เร็วสุดในของแข็ง > ของเหลว > อากาศ; ความถี่กำหนด *pitch* (ไม่ใช่ loudness) |
| 14 | Equilibrium | **E. Angular movement to endolymph** | Crista ampullaris อยู่ใน Semicircular canals รับความเร่งเชิงมุม/การหมุน |
| 15 | Equilibrium | **D. Macula of utricle and saccule** | การทรงตัวแบบสถิต (Static equilibrium) & Linear acceleration = Otolith organs |
| 16 | Equilibrium | **B. Imbalance of vestibular input (SCC)** | Nystagmus เมื่อขยับศีรษะเกิดจากสัญญาณจาก Semicircular canals สองข้างไม่สมดุลกัน |
| 17 | Respiration | **D. Passive diffusion** | CO₂ แพร่ผ่าน alveolar-capillary membrane ตาม partial pressure gradient (Fick's law) |
| 18 | Respiration | **D. Abdominal muscle contract forcefully** | การไอ (Cough) และ forced expiration ใช้กล้ามเนื้อหน้าท้องหดตัวอย่างแรง (หลัง glottis เปิด) |
| 19 | Respiration | **E. Intrapleural pressure** | $P_{\text{ip}}$ ต้อง **เป็นลบตลอดเวลา** เพื่อสร้าง $P_{\text{tp}} > 0$ ป้องกันถุงลมแฟบ |
| 20 | Respiration | **B. ลดลง** | Interstitial fibrosis = ปอดแข็ง (stiff lung) → **Low compliance** ("cannot inflate") |
| 21 | Respiration | **C. Interstitial fibrosis** | จัดเป็น Restrictive lung disease (ตัวเลือกอื่น Asthma, Chronic bronchitis, Emphysema, Bronchiectasis เป็น Obstructive) |
| 29 | Gas Transport | **C. Hemoglobin concentration** | O₂ >98% จับกับ Hb ดังนั้น `[Hb]` ส่งผลต่อปริมาณ O₂ ในเลือดมากที่สุด |
| 31 | Gas Transport | **A. Carbaminohemoglobin** | CO₂ จับกับสาย globin ของ Hb (23% ของการขนส่ง CO₂) — ไม่เพิ่ม O₂ affinity (เกิด Bohr shift ขวา) |
| 32 | Resp Control | **B. DRG** *(หรือ D. Medullary center ดูคำอธิบายละเอียดใน Ch 03)* | Dorsal respiratory group (DRG) เป็นศูนย์หายใจเข้าหลักใน medulla oblongata |
| 33 | Resp Control | **C. Medulla oblongata (central chemoreceptor)** | ไวต่อ CO₂ ที่สุด (ผ่านการเปลี่ยน pH/H⁺ ของ CSF) |
| 34 | Resp Control | *(ต้นฉบับไม่สมบูรณ์: `E.flactuation`)* | ทบทวนกราฟการเปลี่ยนแปลง PaCO₂, PaO₂, pH และ ventilation |
| 36 | Resp Control | **D. Brainstem failure** *(หรือ Severe hypoxia ดู Ch 03)* | Gasping เกิดเมื่อ pons ถูกตัดขาด/ก้านสมองล้มเหลว หรือ severe hypoxia ขั้นวิกฤต (ตามสไลด์ p. 15: transection เหลือแต่ medulla → Gasping pattern) |
| 37 | Gas Transport | **A. Hypoxemia** | O₂ ต่ำ **ในเลือด** (arterial blood) |
| 38 | Gas Transport | **B. Hypoxia** | O₂ ต่ำ **ในเนื้อเยื่อ** (tissues) |
| 39 | Metabolic Rate | **A. Heat production** | Direct calorimetry วัดความร้อนที่ปล่อยออกมา (Indirect วัด O₂ consumption / CO₂ production) |
| 40 | Metabolic Rate | **E. Hypertension** | Hyper/Hypothyroidism, Obesity, Diabetes เป็น metabolic disorders ทั้งหมด ยกเว้น Hypertension |
| 41 | Blood | **B. Plasma and RBC** | องค์ประกอบมากสุดในเลือด = **Plasma (55%)** และ **Hematocrit** วัด % ของ **RBC (45%)** |
| 42 | Blood | *(ต้นฉบับเว้นว่าง)* | ทบทวน: Plasma proteins (Albumin/Globulin), IgG/IgA/IgM, Thalassemia/HbS |

---

## 5. Cross-Chapter Dental Correlations (เชื่อมโยงงานคลินิกทันตกรรม)

| บทเรียน | ความเชื่อมโยงทางทันตกรรมที่สไลด์เน้นย้ำ |
| :--- | :--- |
| **Vision** | Center–surround lateral inhibition ช่วยเห็นขอบ cavity/margin และตรวจฟันผุ; Color blindness กระทบ **tooth shade matching** การแยก caries จาก stained enamel และประเมินเหงือกอักเสบ |
| **Hearing & Equilibrium** | Otitis media + Eustachian tube dysfunction ทำให้เกิด **referred pain มาที่ฟัน/ขากรรไกร (shared CN V, IX)**, ปวดเมื่ออ้าปากกว้าง และเวียนศีรษะเมื่อปรับเอนเก้าอี้ทำฟัน; เสียง high-speed handpiece & ultrasonic scaler กระทบการได้ยิน |
| **Taste & Smell** | **Lingual nerve injury** หลังถอนฟันคุดกระทบ CN V3 (ชา) + chorda tympani CN VII (dysgeusia); **Sjögren syndrome** น้ำลายน้อย → ageusia; ยา metronidazole/tetracycline → metallic dysgeusia; **Halitosis** มักมาจากช่องปาก; ผู้สูงอายุรับรส/กลิ่นลดลง → เติมเค็ม/หวานเพิ่ม |
| **Respiration & Control** | Spirometry ใช้ประเมินความเสี่ยงก่อนทำ **IV sedation / GA**; Aspiration/sedation ลด surfactant → atelectasis/hypoxemia; ผู้ป่วย **COPD** เครียดระหว่างทำฟันอาจเกิด **CO₂ retention / vasovagal syncope**; Sleep apnea ฝึก soft palate |
| **Blood & Hemostasis** | ประเมินก่อนถอนฟัน/ศัลยกรรมด้วย **CBC, PT, aPTT** และซักประวัติยา (anticoagulants, NSAIDs, vit K/C); สังเกต petechiae/purpura/ecchymosis/hemarthrosis; **Porphyria** ทำให้ฟันมีสีน้ำตาลแดง/ม่วง/ชมพูและเหงือกตาย |
