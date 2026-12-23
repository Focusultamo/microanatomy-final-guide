# Chapter 01: Properties of Dental Materials & Polymers

ครอบคลุมเนื้อหาจาก 2 เลกเชอร์หลักใน Drive:
- **`02_Properties_Dental_Materials_2026.txt`** — *Properties of Dental Materials* (อ.ชูชัย อนันต์มานะ, 6 Jan 2026, 39 สไลด์ พร้อมลายมือโน้ตนักศึกษา)
- **`02b_Polymers_2569.txt`** — *Polymeric Materials in Dentistry – DM Y2* (อ.วิชญ กาญจนะวสิต, 13 Jan 2026, 34 หน้า / สไลด์ 1–130)

> [!WARNING]
> **ข้อจำกัดของไฟล์ต้นฉบับในบทนี้**
> - ไม่พบไฟล์ **`01`** (Part 1 ของ Properties of Dental Materials) และ **ไม่พบสไลด์แยกของ Polymers Part 2** (liner / flexible denture ที่กล่าวถึงใน `Ans_57_Dent_Mat_1.txt`)
> - บางหัวข้อย่อย เช่น **Thermal diffusivity**, **Stress relaxation**, **สมการ CIELAB $\Delta E^*$** และ **รูปหัวกด Vickers/Knoop/Brinell/Rockwell** ไม่ปรากฏเป็นข้อความในไฟล์ `.txt` ที่สกัดได้ (เป็นภาพในสไลด์หรืออยู่ใน Part 1) — หากมีการเสริมเพื่อความสมบูรณ์จะระบุ **`[เสริมเพื่อความเข้าใจ]`** ชัดเจน

---

## Part A: Properties of Dental Materials (อ.ชูชัย)

### 1. Classification & 4 Domains of Properties

วัสดุคือ **solid substance** แบ่งเป็น 5 กลุ่มหลัก: **Metal**, **Polymer**, **Ceramics**, **Semiconductor** และ **Composite** (โน้ตนักศึกษาเน้นตัวอย่างทางทันตกรรม: รากเทียม/ฟันปลอมโลหะ, พลาสติก/ครอบชั่วคราว/ฐานฟันเทียม, เซรามิก/วีเนียร์/ครอบฟัน, คอมโพสิต = polymer + ceramic และ hydroxyapatite/fluorapatite ในโครงสร้างฟัน)

สมบัติของทันตวัสดุแบ่งเป็น 4 ด้านสำคัญ:

| ด้านสมบัติ | นิยามหลัก | ตัวอย่างสำคัญที่ออกสอบ |
| :--- | :--- | :--- |
| **Physical Properties** | อิงกฎกลศาสตร์ เสียง แสง อุณหพลศาสตร์ ไฟฟ้า แม่เหล็ก รังสี และโครงสร้างอะตอม | Color (`L*, a*, b*`), Temperature / Thermal expansion (CTE), Density, Viscosity |
| **Mechanical Properties** | การตอบสนองของวัสดุต่อแรงภายนอก (*บางตำรานับเป็นส่วนหนึ่งของ physical*) | Stress, Strain, Strength, Elastic modulus, Yield strength, Resilience, Toughness, $K_{Ic}$, Ductility, Brittleness, Hardness |
| **Chemical Properties** | ปฏิกิริยาระหว่างวัสดุกับสิ่งแวดล้อม (น้ำลาย ออกซิเจน กรด) รวมถึง **Electrochemical properties** | **Tarnish** (ความหมอง), **Corrosion** (การเกิดสนิม/เสื่อมสภาพ), **Galvanic shock** |
| **Biological Properties** | ปฏิกิริยาตอบสนองของเนื้อเยื่อ/ร่างกายต่อวัสดุ | **Biocompatibility**, **Toxicity**, **Hypersensitivity**, **Osseointegration** (`100 Å`) |

> [!TIP]
> **จุดแยกออกสอบ (Q8 & Q11 ใน `Ans_57`)**:
> - **Tarnish** = *surface discoloration on a metal* (หมองแค่ผิว) vs **Corrosion** = *deterioration of a metal by the reaction with its environment* (กร่อนเสื่อมลงจริง)
> - **Electrochemical / Galvanic shock** (เช่น โลหะต่างชนิดสัมผัสกันในน้ำลาย หรือเคี้ยวฟอยล์/ช้อนสังกะสี): สไลด์ อ.ชูชัย p.12 จัดกลุ่ม **Electrochemical** ไว้ใต้ **Chemical properties** (`Ans_57 Q8` → `corrosive`)
> - **Osseointegration** = *process in which living bony tissue forms within `100 Å` (`100 Ao`) of implant surface* = **Biological property** (`Ans_57 Q11`)
> - **Toxicity** = dose-related cell/tissue death (ขึ้นกับขนาด/ปริมาณ) vs **Hypersensitivity** = abnormal/exaggerated immune response (ภูมิแพ้/ตอบสนองไวเกิน)

---

### 2. Optical Properties, Color, CIELAB & Metamerism

- ช่วงแสงที่ตามนุษย์มองเห็น: **`400 nm` (violet / ม่วง)** ถึง **`700 nm` (dark red / แดงเข้ม)**
- **3 มิติของสี (Munsell / Three Dimensions of Color)**:
  - **Hue**: ชนิดสีหลัก (dominant color) ของวัตถุ เช่น แดง เหลือง ฟ้า
  - **Chroma**: ความเข้มข้น/ความอิ่มตัวของสีนั้น (degree of saturation of a particular hue)
  - **Value**: ความสว่าง–ความมืด (lightness or darkness) — *สำคัญมากในงานความสวยงามทันตกรรม เพราะตาไวต่อ Value มากที่สุด*

#### Color Measurement — Spectrophotometer & CIELAB (`L* a* b*`)
เครื่อง **Spectrophotometer** วัดสีออกมาเป็นพิกัด 3 แกน:
- **`L*`**: Lightness — สว่าง (`+`, ขาว) ↔ มืด (`−`, ดำ) *(ออกสอบ `Ans_57 Q4`!)*
- **`a*`**: แดง (`+`) ↔ เขียว (`−`)
- **`b*`**: เหลือง (`+`) ↔ น้ำเงิน (`−`)
- ตัวอย่างจากสไลด์: `L* = 50, a* = 10, b* = -5` → ความสว่างปานกลาง ค่อนแดง และค่อนน้ำเงินเล็กน้อย

> [!NOTE]
> **`[เสริมเพื่อความเข้าใจ — ภาพสมการในสไลด์ p.4 ไม่ถูกสกัดเป็นข้อความ]`**: ความแตกต่างของสี 2 จุดในระบบ CIELAB คำนวณด้วยระยะทางแบบ Euclidean:
> $$\Delta E^*_{ab} = \sqrt{(\Delta L^*)^2 + (\Delta a^*)^2 + (\Delta b^*)^2}$$

#### Ceramic Shade Guide — จุดหลอก `3M-1` (`Ans_57 Q2`)
โน้ตนักศึกษาหน้า 5 ระบุเปรียบเทียบ 2 ระบบ (Classical vs Vita 3D-Master) เช่น **`3M2` / `3M-1`**:
- **ตัวเลขแรก (`1–5`, เช่น `3`)** = **Value** (กลุ่มความสว่าง; `1` สว่างสุด, `5` มืดสุด)
- **ตัวอักษร (`L / M / R`, เช่น `M`)** = **Hue** (`L` = ค่อนเหลือง, `M` = กลาง, `R` = ค่อนแดง)
- **ตัวเลขหลัง (`1–3`, เช่น `1`, `2`, `2.5`)** = **Chroma** (ความเข้มสี)
*(อย่าจำสลับ! `Ans_57 Q2` หลอกสลับ Hue กับ Chroma)*

#### Metamerism
- **นิยามจากสไลด์**: ปรากฏการณ์ที่สีของวัตถุ **เปลี่ยนไปเมื่อส่องด้วยแหล่งกำเนิดแสงต่างชนิดกัน** (*"แสงต่างกัน เห็นสีต่างกัน"* — `Ans_57 Q12`)
- **นัยสำคัญทางคลินิก**: ครอบฟันเซรามิกอาจสีกลืนกับฟันธรรมชาติภายใต้ไฟยูนิตทำฟัน แต่เมื่อผู้ป่วยเดินออกไปกลางแดดธรรมชาติ (ต่างสเปกตรัมแสง) กลับเห็นสีเพี้ยนจากฟันข้างเคียง

---

### 3. Thermal Properties & Viscoelasticity (Cross-Referenced)

เนื่องจากไม่พบสไลด์ Lecture 01 ข้อมูลที่ปรากฏจริงในชุดเอกสาร Drive ได้แก่:
- **Coefficient of Thermal Expansion (CTE, $\alpha$)** *(จาก `06_Dental_Waxes.txt` p.2)*: การเปลี่ยนแปลงความยาวต่อความยาวเริ่มต้นเมื่ออุณหภูมิเปลี่ยน `1 °C` — **ขี้ผึ้งทางทันตกรรม (Dental waxes) มีค่า CTE สูงที่สุดในบรรดาทันตวัสดุทั้งหมด**
- **Thermal contraction** *(จาก `04_Elastomeric_Impression.txt` p.6)*: วัสดุพิมพ์ปากหดตัวเมื่อย้ายจากอุณหภูมิปาก (`37 °C`) มาอุณหภูมิห้อง → เป็นหนึ่งในสาเหตุของ dimensional instability
- **Creep** *(จาก `02b_Polymers_2569.txt` p.29, 33)*: การเสียรูปอย่างช้า ๆ ต่อเนื่องภายใต้แรงคงที่เมื่อเวลาผ่านไป (พบมากในฐานฟันเทียมพอลิเมอร์ที่มี $T_g$ ใกล้หรือต่ำกว่าอุณหภูมิปาก และช่วง creeping phase ของอะคริลิก)
- **Flow** *(จาก `06_Dental_Waxes.txt` p.3)*: ศักยภาพการเสียรูปภายใต้แรงสถิตขนาดเล็ก แม้แต่น้ำหนักของตัวมันเอง (สำคัญใน wax)

> [!NOTE]
> **`[เสริมเพื่อความเข้าใจ — ไม่พบข้อความในสไลด์ 02]`**: ในวิชาทันตวัสดุศาสตร์มักสอนคู่กันคือ
> - **Thermal conductivity / diffusivity**: โลหะนำความร้อนสูง (ต้องรองฐาน cavity liner/base) ส่วนเซรามิก/พอลิเมอร์เป็นฉนวน; *thermal diffusivity* บ่งชี้ความเร็วในการเปลี่ยนแปลงอุณหภูมิต่อความจุความร้อน
> - **Viscoelasticity & Stress relaxation**: พอลิเมอร์/อีลาสโตเมอร์มีสมบัติทั้ง elastic และ viscous — **Creep** = แรงคงที่ → strain เพิ่มตามเวลา; **Stress relaxation** = strain คงที่ → stress ลดลงตามเวลา

---

### 4. Mechanical Properties & Stress–Strain Curve

#### สูตรพื้นฐานที่ต้องจำได้เป๊ะ (จากสไลด์ p.6 & p.8)

| ปริมาณ | สูตร (KaTeX) | หน่วย / ความหมายสำคัญ |
| :--- | :--- | :--- |
| **Stress ($\sigma$)** | $\sigma = \frac{F}{A_0}$ | $\text{N/m}^2$ หรือ $\text{Pa}$ (Pascal); แรงต่อพื้นที่หน้าตัดเริ่มต้น $A_0$ |
| **Strain ($\varepsilon$)** | $\varepsilon = \frac{\Delta L}{L_0}$ | **ไม่มีหน่วย** (dimensionless หรือ `%`); สัดส่วนการเปลี่ยนขนาด |
| **Elastic Modulus ($E$)** (Young's modulus) | $E = \frac{\sigma}{\varepsilon}$ | **Relative stiffness / rigidity**; **ความชัน (slope)** ของกราฟ Stress–Strain **ในช่วง Linear Elastic Region** |
| **Fracture Toughness ($K_{Ic}$)** | $K_{Ic} = Y \cdot \sigma_f \cdot \sqrt{a}$ | $\text{MPa}\cdot\text{m}^{1/2}$; ความต้านการลุกลามของรอยร้าวอย่างรวดเร็ว (rapid crack propagation) — **เป็นสมบัติเฉพาะวัสดุ ไม่ขึ้นกับขนาดชิ้นทดสอบ** |

*(ในสูตร $K_{Ic}$ สไลด์เขียนเป็น `KIc = Y (strength) . (critical crack)^1/2`)*

#### ชนิดของแรง (Types of Loading — สไลด์ p.6)
1. **Compression** (แรงกดอัด)
2. **Tension** (แรงดึง)
3. **Shear** (แรงเฉือน)
4. **Torsion** (แรงบิด — เหมือนบิดคันเร่ง/บิดคนละทาง)
5. **Flexion / Bending** (แรงดัด — เช่น **3-point bending / flexure test** สำหรับทดสอบวัสดุเปราะอย่างเซรามิก/คอมโพสิต)

#### การอ่าน Stress–Strain Curve (แผนภาพเปรียบเทียบ 3 วัสดุ & จุดสำคัญ)

```mermaid
flowchart LR
    O["จุดกำเนิด (0, 0)"] --> LIN["ช่วง Linear Elastic: Slope = Elastic Modulus (E), ปล่อยแรงกลับคืนรูปเดิม (Elastic Strain)"]
    LIN --> PL["Proportional Limit (จุดสิ้นสุดเส้นตรง) / Elastic Limit"]
    PL --> YS["Yield Strength (0.2% offset): เริ่มเกิด Plastic Strain ถาวร"]
    YS --> UTS["Ultimate Strength (ความเค้นสูงสุด)"]
    UTS --> FR["Fracture Point (จุดแตกหัก = Breaking Stress / Strength)"]
```

| พารามิเตอร์ | นิยามที่ออกสอบ | จุดแยก / ข้อควรระวัง |
| :--- | :--- | :--- |
| **Elastic strain** | การเปลี่ยนรูปที่ **คืนตัวทันที (instantaneously recovered)** เมื่อเอาแรงออก | พื้นที่ใต้กราฟช่วงนี้ = **Resilience** |
| **Plastic strain** | การเปลี่ยนรูป **ถาวร (irreversible)** ที่คงอยู่เมื่อเอาแรงออก | บอกความเหนียว/ยืดตัว (**Ductility**) |
| **Proportional limit** | ความเค้นสูงสุดที่ Stress ยังแปรผันตรงกับ Strain (จบเส้นตรง) | วัดเป๊ะ ๆ ยาก จึงใช้ **Yield strength** แทน |
| **Yield strength (0.2% offset)** | ความเค้นที่ทำให้ชิ้นทดสอบเกิด plastic strain จำนวนหนึ่ง (`0.2%` ตามโน้ต) | **หยุดให้แรงแล้วรูปร่างเปลี่ยนถาวร** (`Ans_57 Q3`) |
| **Strength** | **Breaking stress หรือ stress at fracture** (ความเค้นที่วัสดุแตก) | *Stress* = แรงภายนอกกระทำ; *Strength* = ขีดจำกัดของวัสดุ |
| **Resilience** | ความสามารถดูดซับพลังงาน **ในช่วง elastic** และปล่อยคืนกลับได้ (`J/m³`) | พลังงานคืนตัว (*power of recovery / spring back*, `Ans_57 Q14`) |
| **Toughness** | ความสามารถดูดซับพลังงานทั้งหมด **จนถึงจุดแตกหัก** (พื้นที่ใต้กราฟทั้งหมด) | รวมทั้ง elastic + plastic |
| **Ductility** | ระดับ plastic deformation ก่อนแตกจากแรงดึง (`% elongation`, `% reduction in area`) | เช่น **Metal** (ลวดดัดงอได้) |
| **Brittleness** | แตกหักทันทีโดยแทบไม่มี plastic deformation | เช่น **Ceramic** (slope สูง, ชันมาก, แตกฉับพลัน) |

> [!IMPORTANT]
> **เปรียบเทียบกราฟ Stress–Strain ของ 3 กลุ่มวัสดุ (Ans_57 Q7)**
> - **Ceramic**: ความชัน ($E$) **สูงสุด** (rigid มาก), **เปราะ (brittle)**, แทบไม่มีช่วง plastic strain → ขึ้นตรงแล้วขาดทันที
> - **Metal**: ความชัน ($E$) **สูง**, มีช่วง plastic strain **ยาวชัดเจน** (**ductile**), Toughness สูง
> - **Polymer**: ความชัน ($E$) **ต่ำสุด** (flexible / low stiffness), ยืดตัวได้มากก่อนขาด
>
> **Stress Concentration & การขัดวัสดุ (`Ans_57 Q1`)**: หากทันตแพทย์ **ขัดเรซินคอมโพสิตไม่เรียบ** จะเกิด **defect / surface flaw / crack** ที่ทำให้แรงมากระจุกตัว (**stress concentration**) → **ความแข็งแรง (strength) ลดลง**, **$K_{Ic}$ / ความต้านรอยร้าวลดลง**, ผิวติดสี + เกิดคราบจุลินทรีย์ง่าย และ **วัสดุเปราะ/แตกหักง่ายขึ้น** (จึง **ไม่ใช่** "เปราะเท่าเดิม"!)

---

### 5. Hardness & Viscosity / Rheology

#### Hardness (ความแข็งผิว)
- **นิยาม**: ความต้านทานต่อการเสียรูปแบบพลาสติกเฉพาะที่ (**resistance to localized plastic deformation / indentation**)
- **4 การทดสอบที่ระบุในสไลด์ p.10**: **Rockwell**, **Brinell**, **Knoop**, **Vickers** *(ออกสอบ `Ans_57 Q13`! ตัวลวงคือ 3-point bending, shear, compressive test)*
- *(โน้ตเสริม)*: รอยกดยิ่งเล็ก → วัสดุยิ่งแข็ง; Knoop/Vickers เป็น microhardness test นิยมใช้กับโครงสร้างฟันและเซรามิก

#### Viscosity & Rheology (ความหนืดและการไหล — สไลด์ p.10–11)
**Viscosity** = ความต้านทานการไหลของของเหลว (resistance of a liquid to flow)

| พฤติกรรมการไหล | ความสัมพันธ์ระหว่าง Viscosity กับ Shear Rate | ตัวอย่าง / การประยุกต์ทางทันตกรรม |
| :--- | :--- | :--- |
| **Newtonian** | **คงที่** ไม่เปลี่ยนตาม shear rate (กราฟเส้นตรงผ่านจุดกำเนิด) | น้ำ, น้ำมัน (ตัวลวง Q5) |
| **Pseudoplastic (Shear thinning)** | **ความหนืดลดลง** เมื่อ shear rate **เพิ่มขึ้น** (ยิ่งเร็ว/ยิ่งฉีดแรง ยิ่งไหลง่าย!) | **ซอสมะเขือเทศ, วัสดุพิมพ์ปาก (Monophase / Syringe A-silicone)** → *ฉีดช้า ๆ หนืดกว่าฉีดไว ๆ* (`Ans_57 Q5, Q6, Q56`) |
| **Dilatant (Shear thickening)** | **ความหนืดเพิ่มขึ้น** เมื่อ shear rate **เพิ่มขึ้น** (ยิ่งเร็ว ยิ่งหนืดแข็ง!) | แป้งข้าวโพดผสมน้ำ (oobleck) |
| **Thixotropic** | ไหลดีขึ้นเมื่อออกแรงซ้ำ ๆ **ขึ้นกับประวัติการเสียรูปก่อนหน้า (time/history-dependent)** | อยู่เฉย ๆ บนถาดไม่ไหลย้อย แต่เมื่อกด/ฉีดจะไหล (ร่วมกับ pseudoplastic ใน elastomer, `04_Elastomeric` p.9) |

---

## Part B: Polymeric Materials in Dentistry (อ.วิชญ)

### 6. Context & Polymer Classification

สไลด์เกริ่นภาพรวมกลุ่มวัสดุในทันตกรรมประดิษฐ์: Metals (`Co-Cr`, `Pd-Ag`, `Ti-Al-V`, `Au-Pt-Pd`), Ceramics (`Stabilized zirconia`, `Lithium disilicate`, `Feldspathic`), Carbides (`SiC`, `WC`, `C` graphite) และ Polymer composites

#### แบ่งตามพฤติกรรมเชิงกลและการขึ้นรูป (สไลด์ p.5–6)

| กลุ่ม | นิยามหลัก | ตัวอย่างทางทันตกรรม |
| :--- | :--- | :--- |
| **Polymers** | วัสดุประกอบด้วยโมเลกุลสายยาว (long-chain macromolecules) | **PMMA** (Hard denture base) |
| **Plastics** (Shape-moldable) | ขึ้นรูปได้ด้วยความร้อนและ/หรือแรงดัน (รวม **thermoplastics** & **thermosets**) | **Polyamide / Nylon** (Flexible denture base) |
| **Elastomers** (Elastic polymers) | ยืดหยุ่นสูง คืนรูปได้มาก, low modulus, rubber-like | **Vinyl polysiloxane (VPS)**, **Polyether** (Impression) |
| **Thermoplastic Elastomers (TPEs / Elastoplastics)** | พฤติกรรมคล้ายยางที่อุณหภูมิปาก แต่แปรรูปได้แบบ thermoplastic | **Thermoplastic polyurethane (TPU)** (Flexible denture base & orthodontic appliances) |

> [!TIP]
> **`Ans_57 Q34`**: **Flexible denture base materials** ทำจากวัสดุใดเป็นหลัก? → **Nylon (Polyamide) และ TPU**! (ไม่ใช่ PMMA, cross-linked PMMA, Polyether หรือ VPS)

#### แบ่งตาม Backbone: Organic vs Inorganic (สไลด์ p.7 — `Ans_57 Q15, Q16`)
- **Organic Polymer**: แกนหลัก (backbone) เป็น **คาร์บอน (`-C-C-C-`)** มักร่วมกับ H, O, N หรืออโลหะอื่น → เช่น **PMMA**, Gutta-percha, Nylon
- **Inorganic Polymer**: แกนหลักเป็นธาตุอื่นที่ไม่ใช่ C ที่พบบ่อยคือ **ซิลิคอน (`Si`), ออกซิเจน (`O`), กำมะถัน (`S`), ฟอสฟอรัส (`P`)** หรือโลหะ:
  - **Silane backbone**: `-Si-Si-Si-`
  - **Siloxane backbone**: `-Si-O-Si-O-` (ใน **silicones / polysiloxanes** — `Ans_57 Q16`!)

> [!WARNING]
> **จุดระวังพิเศษจาก `Ans_57 Q15`**: ตัวเลือกถาม *"ข้อใดเป็น organic polymer"* ได้แก่ Silicone, **Polysulfide**, **PMMA**, Polysiloxane, Silane — **คำตอบที่ตั้งใจคือ `PMMA`** เพราะในสไลด์ p.7 จัด *sulfur* ไว้ในกลุ่มธาตุที่พบได้ใน inorganic backbone (แม้ในเคมีพอลิเมอร์บริสุทธิ์ polysulfide จะมีคาร์บอนคั่นระหว่าง `-S-S-` ด้วยก็ตาม — ในห้องสอบยึดตามนิยามสไลด์ อ.วิชญ!)

#### แบ่งตามแหล่งกำเนิด (Origin — สไลด์ p.7–8)
- **Natural Polymers**: **Latex** (natural rubber), Cellulose derivatives, **Alginate** (polysaccharide จากสาหร่าย — irreversible hydrocolloid), **Agar** (polysaccharide — reversible hydrocolloid), **Gutta-percha** (`trans`-polyisoprene — `Ans_57 Q17` = Organic natural polymer!)
- **Synthetic Polymers**: **PMMA**, Polycarbonate, Epoxy resins, **UDMA** (urethane dimethacrylate) — ใช้ทำฐานฟันเทียม, composite, provisional, adhesives

#### ตัวอย่างกลุ่ม Methacrylates vs Non-Methacrylates (สไลด์ p.9–14)
- **Methacrylates**: Denture base (PMMA), Polymer-based restorative/cements/adhesives, Denture lining materials, Provisional crown/bridge
- **Non-Methacrylates**: **Nylon** (flexible denture), **Poly(vinyl acetate)** (mouth guards), **Silicones** (impression, bite reg., denture liner, maxillofacial), **Polysulphides** & **Polyethers** (impression), **Poly(alkenoic acid)** & co-polymers (water-based cements), **Paraffin/Ceresin** (dental waxes)

---

### 7. PMMA vs Acrylic Resin & Polymerization Reactions

#### ความแตกต่างของคำว่า `PMMA` กับ `Acrylic Resin` (สไลด์ p.15–16 — `Ans_57 Q19`)
- **PMMA** = พอลิเมอร์สังเคราะห์เฉพาะตัว (homopolymer จาก MMA monomer)
- **Acrylic Resin** = **ระบบสูตรผสม (formulated material system)** ที่ใช้ในคลินิก ประกอบด้วย:
  1. **PMMA polymer** (powder / ผง)
  2. **MMA monomer** (liquid / ของเหลว)
  3. **Initiator**: เช่น **Benzoyl peroxide (BPO)** *(หมายเหตุ: `Ans_57 Q19` พิมพ์เพี้ยนเป็น "Benzoic peroxide" — ตัวลวงที่ผิดคือ `Calcium Hydroxide`!)*
  4. **Activator / Accelerator** (ใน self-cure เพื่อกระตุ้น BPO ที่อุณหภูมิห้อง)
  5. **Plasticizers** (ทำให้ยืดหยุ่นขึ้น ลด $T_g$)
  6. **Cross-linking agent**: เช่น **Ethylene glycol dimethacrylate (EGDMA)** (`Ans_57 Q24`)
  7. **Pigments & fillers** (optional)

การกระตุ้นปฏิกิริยาพอลิเมอไรเซชัน (Activation): **ความร้อน (heat-cure)**, **แสง (light-cure)**, **รังสีไมโครเวฟ (microwave-cure)**, **สารเคมี (self-cure / auto-cure)**

#### Addition vs Condensation & Chain vs Step Polymerization (สไลด์ p.17–21)

| หัวข้อ | Addition / Chain-Growth | Condensation / Step-Growth |
| :--- | :--- | :--- |
| **เกณฑ์จำแนก** | Type of reaction: **Addition** · Mechanism (Flory): **Chain-growth** | Type of reaction: **Condensation** · Mechanism (Carothers): **Step-growth** |
| **มอนอเมอร์ตั้งต้น** | **Unsaturated monomer** (มีพันธะคู่ เช่น `C=C` ใน MMA/ethylene) | มอนอเมอร์ที่มี **functional group(s)** (เช่น di-acid + di-amine, `-SH` thiol, `-OH`) |
| **By-product** | **ไม่มี by-product** (`Ans_57 Q20`!) | **มี by-product** (เช่น น้ำ, แอลกอฮอล์) |
| **กลไกการโตของสาย** | **เติม monomer ทีละตัวที่ active site**; สายพอลิเมอร์ **ไม่** มารวมกันเอง (`Ans_57 Q21`) | รวมตัวเป็น **Dimer → Trimer → Tetramer → Pentamer** ทีละขั้น |
| **ตัวอย่างทันตกรรม** | **PMMA (Acrylic resin)**, **Vinyl polysiloxane (A-silicone)** | **Nylon**, **Polysulfide (rubber base, `-SH`)**, **Condensation silicone** |

#### ผลข้างเคียงของ Polymerization (สไลด์ p.21–23 — `Ans_57 Q22, Q23`)
1. **Polymerization Shrinkage (การหดตัว)**:
   - สำหรับ pure MMA → PMMA เกิดการหดตัวเชิงปริมาตรถึง **`21 vol%`**! *(เมื่อผสมเป็น powder+liquid ที่มี PMMA อยู่แล้วจะหดตัวน้อยกว่า แต่ยังคงเป็นสาเหตุทำให้ฐานฟันเทียมไม่พอดี — สไลด์ p.22 อ้างอิงช่วง gap จากงานวิจัย JPD 2020: `0.127–0.567 mm` และ `0.529–2.211 mm`)*
2. **Exothermic Reaction (การคายความร้อน)**:
   - ถ้าควบคุมอุณหภูมิไม่ดี (ร้อนเกินจุดเดือด MMA) → เกิด **Porosities (รูพรุน)** ในฐานฟันเทียมอะคริลิก!

---

### 8. Polymer Architecture, Copolymers, Stereoisomerism & Crystallinity

```mermaid
flowchart TD
    ARCH["Polymer Structure & Architecture"] --> CHAIN["Chemical Structure"]
    ARCH --> COMP["Monomer Composition"]
    ARCH --> STEREO["Stereoisomerism"]
    ARCH --> CRYS["Crystallinity"]
    CHAIN --> LIN["Linear (ไม่แตกแขนง, ไม่มี cross-link; พบเดี่ยว ๆ น้อย)"]
    CHAIN --> BR["Branched (มีโซ่ข้าง)"]
    CHAIN --> XL["Cross-linked (พันธะโควาเลนต์เชื่อมสาย: Cross-linked PMMA via EGDMA, Elastomers)"]
    COMP --> HOMO["Homopolymer (monomer ชนิดเดียว: PMMA, PE, PS)"]
    COMP --> CO["Copolymer / Heteropolymer (≥2 ชนิด; Dental polymers ส่วนใหญ่เป็นกลุ่มนี้!)"]
    STEREO --> ISO["Isotactic (หมู่ข้างอยู่ด้านเดียวกัน)"]
    STEREO --> SYN["Syndiotactic (สลับด้าน)"]
    STEREO --> ATA["Atactic (สุ่มตำแหน่ง)"]
    CRYS --> AMOR["Amorphous / Glassy (PMMA: branched, atactic, random/graft)"]
    CRYS --> SEMI["Semi-crystalline (PEEK, POM, Nylon: linear, iso/syndio, alt/block)"]
```

#### ตัวอย่าง Copolymers 4 แบบที่ออกได้ในทันตกรรม (สไลด์ p.25–26)

| ชนิด Copolymer | การเรียงตัว | ตัวอย่างในทันตกรรม |
| :--- | :--- | :--- |
| **Random copolymer** | เรียงสุ่ม | **PMMA–PEMA** (ฐานฟันเทียม, provisional materials) |
| **Alternating copolymer** | สลับสม่ำเสมอ | **Styrene–maleic anhydride (SMA)** (dental adhesives, surface modifiers) |
| **Block copolymer** | เรียงเป็นท่อนยาว ๆ (blocks) | **PMMA-b-PBMA** (high-impact denture base) |
| **Graft copolymer** | กิ่งของอีก monomer เกาะบนแกนหลัก | **Rubber-grafted PMMA** (high-impact PMMA), **Silane-grafted polymer** (composites & bonding agents) |

- **Stereoisomerism** (สไลด์ p.27–28): สูตรและลำดับพันธะเหมือนกัน แต่ต่างการจัดเรียงใน 3 มิติ → คุมจุดหลอมเหลว, ductility, malleability และคุณสมบัติทางชีวภาพ ตัวอย่างเด่น: **`trans`-Polyisoprene = Gutta-percha**!
- **Cross-linking agent ของ PMMA**: **EGDMA (Ethylene Glycol Dimethacrylate)** (`Ans_57 Q24`) เชื่อมสายโซ่ด้วย covalent bonds ช่วยลดการละลาย/เพิ่มความแข็งแรงต้านการแตกร้าว

---

### 9. Glass Transition Temperature ($T_g$) — จุดออกสอบชั้นดี!

- **นิยาม (`Ans_57 Q26`)**: อุณหภูมิที่พอลิเมอร์เปลี่ยนสถานะจาก **แข็งและเปราะคล้ายแก้ว (hard/brittle, glassy state)** → **นิ่มและยืดหยุ่นคล้ายยาง (soft/pliable/flexible, rubbery state)**
- **อุณหภูมิในช่องปาก = `37 °C`**: ฐานฟันเทียมต้องมี **$T_g$ สูงกว่า `37 °C` มาก ๆ** เพื่อให้อยู่ในสถานะ **glassy, rigid** ขณะเคี้ยว — หาก $T_g$ ใกล้หรือต่ำกว่า `37 °C` จะเกิด **creep และ distortion** สูงขึ้น → ฐานหลวม สบฟันผิดปกติ ผู้ป่วยไม่สบาย

| พอลิเมอร์ | หมู่เอสเทอร์ข้างสาย (R group) | ค่า $T_g$ (สไลด์ p.29) | เทียบกับอุณหภูมิปาก (`37 °C`) |
| :--- | :--- | :--- | :--- |
| **PMMA** (Poly methyl methacrylate) | `-CH₃` (สั้นสุด) | **`105 °C`** | สูงกว่ามาก → แข็งเกร็ง เหมาะทำฐานฟันเทียม |
| **PEMA** (Poly ethyl methacrylate) | `-CH₂-CH₃` (ยาวขึ้น) | **`65 °C`** | ปานกลาง |
| **PBMA** (Poly butyl methacrylate) | ยาวกว่า *(หมายเหตุ: สไลด์เขียนโครงสร้างสายข้างเป็น `-CH₂CH₃` ด้านข้าง แต่ป้ายระบุ PBMA)* | **`35 °C`** | **ต่ำกว่า `37 °C`!** → นิ่ม/เกิด creep ในปาก |

**3 ปัจจัยที่ทำให้ $T_g$ ลดลง (สไลด์ p.30)**:
1. **Plasticizers** (สารเพิ่มความยืดหยุ่น)
2. **Residual monomers** (มอนอเมอร์ตกค้างจากการบ่มไม่สมบูรณ์)
3. **Water sorption** (การดูดซับน้ำเมื่อแช่น้ำนาน ๆ) → ลดความเสถียรของฐานฟันเทียมในระยะยาว!

---

### 10. Acrylic Resin Processing & 5 Mixing Stages (สไลด์ p.30–34)

#### การขึ้นรูป 2 วิธีหลัก (`Ans_57 Q31, Q32, Q33`)
- **Compression Molding (การหล่อแบบด้วยวิธีอัด)**: ใช้ใน **Heat-cured PMMA**, **Microwave-cured PMMA**, **Auto-cured PMMA** *(สไลด์ p.31 ไม่ได้ระบุ UV-cured!)*
- **Injection Molding (การหล่อแบบด้วยวิธีฉีด)**: เหมาะสำหรับ **Thermoplastic polymers** เช่น **Nylon** (flexible denture) รวมถึงฐานฟันเทียมระบบฉีด

#### 5 ระยะหลังผสมผง (PMMA) + ของเหลว (MMA) (`Ans_57 Q30`!)

```mermaid
flowchart LR
    S1["1. Sandy (หยาบเหมือนเม็ดทราย)"] --> S2["2. Stringy (เหนียวติดมือ)"]
    S2 --> S3["3. Doughy (ไม่เหนียว ปั้นก้อนได้ = Packing Period)"]
    S3 --> S4["4. Rubbery (ปั้นไม่ได้แล้ว เริ่มคายความร้อน)"]
    S4 --> S5["5. Stiff / Solid (แข็งสมบูรณ์)"]
```

- **Doughing time**: เวลาตั้งแต่เริ่มผสมจนถึงระยะ **Doughy** (ระยะที่เหมาะสมที่สุดสำหรับการอัดเข้าเบ้า / *manipulation period*, เปลี่ยนจาก *2 phases → 1 phase*)
- **Rubbery → Solid**: เริ่มเกิด polymerization เต็มที่ (*setting / exothermic / creeping* ในกราฟสไลด์ p.33) — **ห้ามอัดหลังเข้าสู่ระยะ Rubbery** เพราะจะคืนรูปและเกิดความเค้นตกค้าง
