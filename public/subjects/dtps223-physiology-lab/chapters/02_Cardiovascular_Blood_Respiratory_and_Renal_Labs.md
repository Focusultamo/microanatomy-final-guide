# บทที่ 2: Blood, Cardiovascular, Respiratory, Renal Labs & `Quiz_Lab_Physio`

บทนี้รวมเนื้อหาเข้มข้นจากปฏิบัติการกลุ่มระบบอวัยวะทั้งหมด **7 เอกสารแล็บ/รายงาน** ได้แก่ `08_Blood_Protein_Lab.txt`, `09_Blood_Pressure_Lab.txt`, `09_EKG_Demo_Report.txt`, `10_Microcirculation_Lab.txt`, `10_Spirometry_Report.txt`, `11_Blood_Clotting_Lab.txt`, `14_Renal_Physio_Lab.txt` พร้อมการวิเคราะห์แนวควิซและจุดตัดตัวเลือกครบทุกข้อจาก **`Quiz_Lab_Physio.txt` (DTMU57)**

> [!WARNING]
> **ขอบเขตไฟล์ต้นฉบับ (Strict Grounding Notice)**
> ไฟล์ที่สกัดจริงจากคณะทันตแพทยศาสตร์ มหิดล (`DTPS 223`) แตกต่างจากชื่อแล็บทั่วไปในบางระบบ: `08_Blood_Protein_Lab` ครอบคลุม **ABO/Rh + Hematocrit + Refractometer plasma protein** *(ไม่มี electrophoresis/Biuret/salting-out)*, `10_Microcirculation_Lab` คือ **Laser Doppler Flowmetry (LDF)** ในโพรงฟันมนุษย์ *(ไม่ใช่ frog web)* และ `14_Renal_Physio_Lab` คือ **Urinalysis (Physical/Dipstick/Microscopic)** *(ไม่ใช่ water/saline diuresis หรือ ADH infusion)*

---

## 1. Lab 08: Blood Typing, Hematocrit & Plasma Protein (`08_Blood_Protein_Lab.txt`)

**ผู้สอน:** Assoc. Prof. Sirima Sanguansin, Ph.D. | **วันปฏิบัติการ:** 20 มี.ค. 2026 (09:00–12:00 น.) | **งานในคาบ:** เจาะเลือดใส่ capillary tube **≥ 2 หลอด** + หยดเลือด **3 หยดบนสไลด์ 2 แผ่น** (Anti-A, Anti-B, Anti-D)

### 1.1 Part 1: Blood Typing (ABO & Rh Systems)
- **พื้นฐาน:** มนุษย์มีระบบหมู่เลือด **33 ระบบ** — ระบบหลัก **2 ระบบ** คือ **ABO** และ **Rh**; ระบบรอง (**minor groups**) เช่น **Duffy, Kell, Kidd, Lewis, MNS, P**
- **Antigen (agglutinogen)** บนผิว RBC อาจเป็นโปรตีน, คาร์โบไฮเดรต, glycoprotein หรือ glycolipid (ABO เป็น **glycoproteins** บนเยื่อ RBC) | **Antibody (agglutinin / Ig)** สร้างจาก plasma cells
- **Anti-A และ Anti-B:** **ไม่มีในทารกแรกเกิด** สร้างขึ้นเองใน **ปีแรกของชีวิต** จากการกระตุ้นของสิ่งแวดล้อม (อาหาร, แบคทีเรีย, ไวรัส); ชนิด **IgG anti-A และ anti-B สามารถผ่านรกได้** จึงพบได้ในทารกที่เกิดจากแม่หมู่ O
- **Rh (Rhesus) System:**
  - `Rh+`: มี **D-antigen** (**85%** ใน Caucasian, **99%** ใน Oriental)
  - `Rh−`: ไม่มี D-antigen และปกติ **ไม่มี Anti-D** *(ไม่ได้สร้างเองจากสิ่งแวดล้อม — สร้างเมื่อถูกกระตุ้นผ่านการให้เลือดหรือการตั้งครรภ์!)*
  - **แม่ `Rh−` ตั้งครรภ์ลูก `Rh+`:** ลูกคนแรกมักปลอดภัย (1st child OK) → ถูกกระตุ้นสร้าง **anti-Rh (IgG)** ซึ่ง **ผ่านรกได้** → ลูกคนที่ 2 เสี่ยง **`hydrops fetalis`**! ป้องกันโดยฉีด **`RhoGAM®`** (anti-Rh IgG)

#### ตารางระบบ ABO & สถิติหมู่โลหิตคนไทย (ศูนย์บริการโลหิตแห่งชาติ สภากาชาดไทย)
| Phenotype | Genotype | Antigen (บนผิว RBC) | Antibody (ใน serum) | ความชุกในคนไทย | บทบาทสำคัญ |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **`O`** | `OO` | None | `Anti-A`, `Anti-B` | **`38%`** | **Universal donor** *(โน้ตแล็บ: ปกติให้เฉพาะ **packed RBC**, ไม่นิยมให้ whole blood/plasma!)* |
| **`B`** | `BB`, `BO` | `B` | `Anti-A` | **`34%`** | — |
| **`A`** | `AA`, `AO` | `A` | `Anti-B` | **`21%`** | — |
| **`AB`** | `AB` | `A & B` | None | **`7%`** | **Universal recipient** |
| **`Rh(D)(−)`** | `dd` *(context)* | ไม่มี D | ปกติไม่มี (สร้างเมื่อ sensitized) | **`0.3%`** | หายากมากในคนไทย |

- **วิธีทดสอบแบบสไลด์ (Slide Method):** ใช้เวลา **2–3 นาที** — อ่านจาก **hemagglutination (การจับกลุ่มของ RBC)**; **เกิด agglutination = incompatibility** (แสดงว่ามี antigen ตรงกับ antibody ที่หยดทดสอบ)

### 1.2 Part 2: Hematocrit (Hct / PCV) & Finger Prick Technique
- **นิยาม & สูตรคำนวณ:**
$$\text{Hct (\%)} = \frac{\text{Height of packed RBC (ไม่รวม Buffy coat)}}{\text{Height of whole blood}} \times 100$$
- **ค่าปกติ** *(The Thai Society of Hematology)*:
  - **ชาย (Male):** **`0.38–0.50` (`38–50%`, `44% ± 6%`)**
  - **หญิง (Female):** **`0.36–0.45` (`36–45%`, `40.5% ± 4.5%`)**
- **ขั้นตอนปั่น Micro-hematocrit:** ใช้ **heparinized capillary tube** → อุดปลายข้างหนึ่งด้วย **ดินน้ำมัน (clay)** → **หันด้านดินน้ำมันออกด้านนอก** และปิด **inner centrifuge lid** → ปั่นที่ **`11,500 rpm` นาน `5 นาที`** → อ่านด้วยไม้บรรทัดหรือ hematocrit reader chart (**ห้ามอ่านรวมชั้น Buffy coat = WBC & platelets!**)

#### ตารางรหัสสี Microcapillary Tube (คัดตรงจากสไลด์ 30)
| ประเภทหลอด | แถบสี | สารกันเลือดแข็ง |
| :--- | :---: | :--- |
| Plain tube | **Blue** | ไม่มี (สำหรับ serum) |
| Anticoagulant tube | **Red** | **Sodium heparin** |
| Anticoagulant tube | **Green** | **Ammonia heparin** |
| Anticoagulant tube | **Orange** | **Lithium heparin** |

#### สาเหตุ Hct ผิดปกติ (Low vs High)
| Low Hematocrit (`↓ Hct`) — 8 สาเหตุในสไลด์ | High Hematocrit (`↑ Hct`) — 3 กลุ่มในสไลด์ |
| :--- | :--- |
| Anemia, Blood loss (hemorrhage), Bone marrow failure, RBC destruction, Leukemia, Malnutrition / specific diet deficiencies, **Multiple myeloma** (plasma cell cancer), **Rheumatoid arthritis** | **Dehydration** (burns, diarrhea), **Erythrocytosis** (↑RBC count), **Polycythemia vera** (myeloproliferative neoplasm: ↑RBC mass) |

#### กฎการเจาะเลือดปลายนิ้ว (Finger Prick)
- **เลือกนิ้วกลาง (middle) หรือนิ้วนาง (ring):** ผิวด้านน้อย เนื้อนุ่ม (fleshier pads) เจ็บน้อยกว่า
- **ห้ามเจาะ:** **นิ้วโป้ง** (*มี pulse!*), **นิ้วชี้** (*ด้านและไวต่อความรู้สึกกว่า*), **นิ้วก้อย** (*เนื้อตื้นไม่พอ เสี่ยงบาดเจ็บ*)
- **ตำแหน่งเจาะ:** **ด้านข้างใดข้างหนึ่งของ fleshy pad** — *ห้าม* เจาะตรงกลางเป๊ะ, ปลายนิ้ว (tip), ขอบข้างสุด (extreme side) และหลีกเลี่ยงบริเวณที่เย็น บวม อักเสบ ด้าน หรือเขียวคล้ำ (cyanotic)

### 1.3 Part 3: Plasma Protein Concentration (Refractometer)
- **หลักการ:** ความเข้มข้นสารละลายแปรผันตรงกับ **Refractive index** ($\text{Concentration} \propto \text{Refractive index} \propto \text{Protein concentration}$ เพราะโปรตีนเป็นองค์ประกอบหลักของพลาสมา)
- **ค่าปกติในผู้ใหญ่:** **`6–8 g/100 mL`** (`g/dL`)
- **ข้อควรระวังเด็ดขาด:** **Prism ของ refractometer เป็นกระจกเนื้อนิ่ม (soft glass surface) — ห้ามขีดข่วนเด็ดขาด!**

---

## 2. Lab 09A: Blood Pressure Measurement (`09_Blood_Pressure_Lab.txt`)

**ผู้สอน:** Assoc. Prof. Sirima Sanguansin | **วันปฏิบัติการ:** 26 มี.ค. 2026 (ชั้น 9 อาคารปฏิบัติการ; Sphygmomanometer & Stethoscope คู่ละ 1 ชุด)

### 2.1 วิธีการวัดความดันโลหิต (Direct vs Indirect)
- **Direct method:** สอดสายเข้าหลอดเลือดแดงโดยตรง (**radial หรือ femoral artery**) ใช้ในผู้ป่วยวิกฤต (critical care) — ไม่เหมาะกับการคัดกรองคนทั่วไปเพราะ invasive
- **Indirect methods (Non-invasive):** **Auscultation** (ฟังเสียง **Korotkoff sounds** — วิธีมาตรฐาน), **Oscillation** (เครื่องอัตโนมัติ), **Palpation**
- **ตำแหน่งที่นิยมสุด:** **Brachial artery** (ใกล้หัวใจ สะดวก); ตำแหน่งรอง: **Popliteal artery** (popliteal fossa)
- **การจัดตำแหน่ง:** พัน **Riva-Rocci cuff** (arm หรือ thigh cuff) **ที่ระดับหัวใจ (heart level)** เพื่อลด **hydrostatic effect**!
- **ค่าปกติ:** **Systolic (SBP): `90–120 mmHg`** | **Diastolic (DBP): `60–80 mmHg`**
- **สูตรคำนวณสรีรวิทยาเชื่อมโยง (Standard CV Context):**
$$\text{Pulse Pressure (PP)} = \text{SBP} - \text{DBP}, \qquad \text{MAP} \approx \text{DBP} + \frac{1}{3}(\text{SBP} - \text{DBP})$$

| Auscultatory Method (Korotkoff) | Palpatory Method |
| :--- | :--- |
| วัดได้ **ทั้ง SBP และ DBP** (SBP = แรงดันสูงสุดตอนหัวใจบีบ, DBP = แรงดันต่ำสุดตอนหัวใจคลาย) | วัดได้ **เฉพาะ SBP เท่านั้น!!** (ข้อเสียหลัก) |
| **ห้ามวัดในที่เสียงดัง** (ไม่แม่นยำ!) | **ข้อดี:** วัดได้ใน **ที่เสียงดัง (noisy environment)** และใช้อุปกรณ์น้อย |

### 2.2 ปัจจัยที่มีผลต่อการวัดความดันโลหิต (Exact mmHg Values!)
| ปัจจัยรบกวน | ผลต่อค่าความดัน (Exact จากสไลด์ 15) |
| :--- | :--- |
| **Blood pressure cuff เล็กเกินไป** | **↑ SBP `10–40 mmHg`** |
| **พูดคุยขณะวัด (Talking)** | **↑ SBP `10–40 mmHg`** |
| **ไม่พักก่อนวัด `3–5 นาที`** | **↑ SBP `10–20 mmHg`** |
| **กระเพาะปัสสาวะเต็ม (Full bladder)** | **↑ SBP `10–15 mmHg`** |
| **สูบบุหรี่ (Smoking)** | งดอย่างน้อย **`30 นาที`** ก่อนวัด |
| **อุณหภูมิเย็น (Cold)** | **ความดันสูงขึ้น (↑)** |
| **ปัจจัยอื่นๆ ที่ระบุในสไลด์** | Circadian rhythm, อายุ, เพศ, ท่าทาง (posture), พันทับเสื้อผ้า, แขน/หลัง/เท้าไม่มีที่พยุง, อารมณ์, แอลกอฮอล์/คาเฟอีน, สภาพแวดล้อมเสียงดัง |

---

## 3. Lab 09B: EKG Demonstration Report (`09_EKG_Demo_Report.txt`)

**วันที่ทดลอง:** 27 เม.ย. 2569 (2026), 13:00–16:00 น. *(รายงานกลุ่มนักศึกษา — OCR ลายมือ)*

| พารามิเตอร์ EKG | ค่าที่บันทึกในรายงานจริง | การคำนวณ / เกณฑ์ปกติ | การแปลผล |
| :--- | :--- | :--- | :--- |
| **R–R interval** | **`26` small squares** | Paper speed มาตรฐาน `25 mm/s` (`1` ช่องเล็ก = `0.04 s`) | — |
| **Heart Rate (HR)** | **`57.69 bpm`** (`~57.7 bpm`) | $\text{HR} = \dfrac{1{,}500}{26} = 57.69\text{ bpm}$ *(แก้ OCR `11,500` → `1,500`)* | **Bradycardia** (`< 60 bpm`) |
| **Cardiac Axis** | Lead **I (+), II (+), III (+)** | ทั้ง 3 bipolar leads เป็นบวก | **Normal cardiac axis** |
| **P-wave** | **"no P-wave" / "no distinct P-wave"** | อาจ low amplitude หรือ fusion กับ QRS | **ผิดปกติ/ต้องตรวจซ้ำ!** *(ดูกล่อง Warning)* |
| **PR interval** | **`4` small squares** (`~160 ms`) | OCR อ่าน `161/167 ms` (เกณฑ์ปกติ `120–200 ms`) | Normal limits *(ถ้ามี P-wave)* |
| **QRS complex** | **`2` small squares** (`~95 ms` ในรายงาน) | `< 120 ms` (`< 3` small squares) = แคบปกติ | **Normal** (Supraventricular origin) |
| **LVH Check (Sokolow-Lyon)** | **`S(V1) + R(V5) = 9 + 4`** *(OCR: `a+4`)* = **`1.3 mV`** | `< 3.5 mV` (`35 mm`) | **Normal** (ไม่เข้าเกณฑ์ LVH) |
| **Q wave** | `< 1/3` (หรือ `< 25%`) ของ QRS หรือ `< 1` ช่องเล็ก | ไม่มี pathological Q wave | **Normal** |

> [!WARNING]
> **กับดักทางคลินิกสำคัญที่พบใน `09_EKG_Demo_Report.txt`!!**
> รายงานนักศึกษาเขียนขัดแย้งกันเอง 2 จุดที่อาจารย์มักใช้ดักข้อสอบ:
> 1. เขียนว่า **"no P-wave / no distinct P-wave"** (ไม่เห็นคลื่น P ชัด) **แต่** ยังสรุปว่า **"Sinus bradycardia"**! → ทางคลินิก การจะเรียก **"Sinus"** ได้ **ต้องเห็น P-wave หน้าทุก QRS เสมอ** (ถ้าไม่มี P-wave และ QRS แคบ `< 120 ms` ต้องนึกถึง **Junctional rhythm** หรือ low-amplitude P-wave ที่อาจมองไม่ชัดใน lead นั้น!)
> 2. เขียนว่า **"no P-wave"** แต่กลับระบุ **"PR interval = 4 small squares (~160 ms)"** — ถ้าไม่มี P-wave จริง จะวัด PR interval ไม่ได้!

```mermaid
flowchart LR
    R1["1. Rate: 1500 / ช่องเล็ก"] --> R2["2. P-wave & Rhythm: Sinus ต้องมี P นำทุก QRS"]
    R2 --> R3["3. PR interval: 120-200 ms (3-5 ช่องเล็ก)"]
    R3 --> R4["4. QRS duration: < 120 ms (< 3 ช่องเล็ก)"]
    R4 --> R5["5. Axis: Lead I+, II+, III+ = Normal"]
    R5 --> R6["6. Q wave & LVH: S(V1)+R(V5) < 3.5 mV"]
```

---

## 4. Lab 10A: Microcirculation — Laser Doppler Flowmetry (`10_Microcirculation_Lab.txt`)

**ผู้สอน:** Assoc. Prof. Dr. Kanittha Kijsamanmith | **เครื่องมือ:** **`Periflux System 5000`** (two-channel, Perimed AB, Järfälla, Sweden)

### 4.1 หลักการทางฟิสิกส์ & ข้อดี/ข้อเสีย
- **หลักการ Doppler Shift:** แสงเลเซอร์ยิงผ่านเนื้อเยื่อ — แสงที่ชนเนื้อเยื่อนิ่งจะกระเจิง/ดูดซับโดยความถี่ไม่เปลี่ยน แต่แสงที่ชน **RBC ที่กำลังเคลื่อนที่** จะเกิด **frequency shift** → แปลงเป็นสัญญาณแรงดันไฟฟ้า / **Perfusion Units (PU)**:
$$\text{LDF Signal (V หรือ relative PU)} = \text{Number of moving blood cells} \times \text{Mean velocity}$$
- **ข้อดี:** (1) **Non-invasive** (ไม่เจ็บ ไม่ต้องกรอฟัน), (2) ใช้ง่าย (simple to apply), (3) บันทึก **ต่อเนื่อง/real-time**, (4) เหมาะกับฟันที่ **sensory test (EPT) เชื่อถือไม่ได้** เช่น **ฟันหลังอุบัติเหตุ (trauma) หรือฟันเด็ก (immature apex)** เพราะวัด **vascular supply โดยตรง**
- **ข้อเสียหลัก (Principal Disadvantage):** **ไม่สามารถ calibrate เป็นหน่วยสัมบูรณ์ได้ (`impossible to calibrate in absolute units`)** — ให้ได้แค่ **relative perfusion units (PU)** *(Vongsavan & Matthews, 1993)*; ข้อเสียอื่น: ราคาแพง, เทคนิคยุ่งยากต้องคงตำแหน่ง probe, ไวต่อ **movement artifact**, และ **มีสัญญาณรบกวนจากเนื้อเยื่อนอกโพรงฟัน (gingiva & PDL)**!
- **ข้อควรระวัง:** ยึด probe ให้นิ่ง (splint), วาง **ตำแหน่งเดิมทุกครั้ง** เพื่อเปรียบเทียบก่อน-หลัง, หลีกเลี่ยง **แสงภายนอก (ambient light)** และแรงสั่นสะเทือน

### 4.2 หลักฐานงานวิจัยสำคัญ (ตัวเลขออกสอบบ่อย!)
| งานวิจัย | ประเด็นที่ศึกษา | ตัวเลข / ข้อสรุปสำคัญ (Exact จากคู่มือ) |
| :--- | :--- | :--- |
| **Vongsavan & Matthews (1993)** | การ calibrate ค่า LDF | **Impossible to calibrate in absolute units** (ได้เพียงค่า relative) |
| **Soo-ampon et al. (2003)** | ใช้ **opaque rubber dam** คลุมเหงือกข้างเคียง (หรือ periodontal paste) | ลดสัญญาณรบกวนจากเนื้อเยื่อนอกฟันลงเฉลี่ย **`73%`**; หลังใส่ rubber dam เหลือสัญญาณที่มาจาก **pulp จริงเพียง `~43%`** *(เมื่อใช้แสง infrared)* |
| **Kijsamanmith et al. (2011)** | เทียบ **Infrared light (`780 nm`)** vs **Red light (`635 nm`)** | Infrared ทะลุลึกกว่า Red → คาดว่าจะมีสัญญาณนอกฟันปนมากกว่า **แต่หลังใส่ rubber dam พบว่า Red ≈ Infrared** (**ไม่มีข้อได้เปรียบในการใช้ Red แทน Infrared** และทั้งคู่มีสัญญาณจาก pulp **`< 50%`**!) |

### 4.3 การทดลอง: 4% Articaine + 1:100,000 Epinephrine ต่อ Pulpal Blood Flow
- **การตั้ง probe:** ใช้ small straight **probe `type 407`** (external diam. **`1.0 mm`**, optical fiber diam. **`0.125 mm`**, fiber separation **`0.25 mm`**) ใส่ใน mini probe holder **`type PH 07-5`** ฝังใน **removable acrylic splint**, ตั้ง **ตั้งฉากกับผิว buccal enamel** ตามแนว central long axis ของ crown โดยมีจุดศูนย์กลางห่างจาก **gingival margin `2 mm`**
- **หัตถการ:** บันทึก baseline → ฉีด **`1.7 mL` ของ `4% articaine + 1:100,000 epinephrine`** ที่ buccal mucosa ฟันหน้าบน → บันทึกซ้ำ
- **ผลการเปลี่ยนแปลงตามเวลา *(ออกควิซแน่นอน!)*:**
  1. **ช่วงแรกหลังฉีด:** **Pulpal blood flow ลดลงชัดเจน** *(เพราะ **epinephrine** ทำให้หลอดเลือดใน pulp หดตัว — vasoconstriction)*
  2. **ระยะต่อมา:** เมื่อฤทธิ์ vasoconstrictor ค่อยๆ ลดลง เลือดไหลเวียนจะ **ค่อยๆ เพิ่มขึ้น**
  3. **ระยะท้าย:** **กลับเข้าสู่ระดับ baseline**
- **โจทย์วิเคราะห์เพิ่มเติมในคู่มือ (Problem-Solving):**
  - *หากฉีดยาชาที่ **ไม่มี vasoconstrictor**:* จะไม่เห็น pulpal blood flow ลดลงเด่นชัด (หรืออาจไม่ลด/เพิ่มชั่วคราวจาก vasodilatory property ของ LA) → ยาชาถูกชะล้างเร็วกว่า → ฤทธิ์ชาสั้นและลึกน้อยกว่า
  - *เปรียบเทียบ **EPT vs LDF**:* EPT วัด **neural transmission (A-delta)** ราคาถูก ทำเร็ว แต่มี false(+)/(−) จาก trauma/calcification/โลหะ | LDF วัด **vascular blood flow โดยตรง** ไม่เจ็บ เหมาะกับ trauma/เด็ก แต่แพงและมีสัญญาณเหงือก/PDL ปน (`<50%` pulp)

---

## 5. Lab 10B: Pulmonary Function Test — Spirometry (`10_Spirometry_Report.txt`)

**วันที่:** 12 มี.ค. 2026 | **หัวข้อ:** Spirometry in Dental Clinical Relevance

### 5.1 ผลตัวอย่างนักศึกษา (ตรวจสอบคำนวณแล้ว) & ความหมายพารามิเตอร์
| Parameter | Measured | Predicted | % Predicted (รายงาน / คำนวณ) | บทบาททางคลินิก |
| :--- | :---: | :---: | :---: | :--- |
| **`FVC`** | `3.69 L` | `4.99 L` | `74%` *(OCR ตกเลข → 73.9%)* | ปริมาตรอากาศสูงสุดที่เป่าออกเต็มแรงหลังสูดเข้าเต็มที่ |
| **`FEV1`** | `3.56 L` | `4.27 L` | `83%` *(83.4%)* | ปริมาตรที่เป่าออกได้ใน **1 วินาทีแรก** |
| **`FEV1/FVC`** | **`97.5%`** *(คำนวณ `96.5%`)* | `87.3%` | — | **ดัชนีหลักแยก Obstructive vs Restrictive** |
| **`PEF`** | `4.64 L/s` | `9.13 L/s` | `51%` *(50.8%)* | อัตราการไหลสูงสุด (สะท้อน large airway + effort) |
| **`FEF25–75%`** | `4.29 L/s` | `4.99 L/s` | `86%` *(86.0%)* | อัตราการไหลช่วงกลาง → **ไวต่อ small airway / early asthma!** |

> [!TIP]
> **ทำไมตัวอย่างนักศึกษาได้ `FVC` และ `PEF` ต่ำกว่าเกณฑ์ แต่ `FEV1/FVC` สูง `97.5%`?**
> - เพราะไม่มีภาวะหลอดลมตีบ (rule out **obstructive**), รูปแบบคล้าย **restrictive pattern** — **แต่** ในข้อ Q8 นักศึกษาบันทึกสาเหตุความคลาดเคลื่อนจริงไว้คือ **"เผลอเปิดปากขณะเป่า"** (air leak / suboptimal effort ทำให้ FVC และ PEF ต่ำเทียม!)

```mermaid
flowchart TD
    SP["ผล Spirometry"] --> R{"ดูอัตราส่วน FEV1/FVC"}
    R -->|"ลดลง (< ปกติ / < 70%)"| OBS["Obstructive Pattern (Asthma, COPD)"]
    R -->|"ปกติ หรือ สูง"| FV{"ดูค่า FVC (% Predicted)"}
    FV -->|"ปกติ (>= 80%)"| NORM["Normal Lung Function"]
    FV -->|"ลดลง (< 80%)"| RES["Restrictive Pattern (Fibrosis) หรือ Technique Error (เปิดปากขณะเป่า)"]
    OBS --> SA["ตรวจ FEF25-75%: ลดลง -> Small Airway Obstruction / Early Asthma"]
```

### 5.2 สรุปประเด็นทางทันตกรรมทั้ง 8 ข้อ (Q1–Q8)
1. **Q1 Obstructive vs Restrictive:** ใช้ **`FEV1/FVC`** แยก (Obstructive เช่น asthma, COPD = ratio **ลดลง** | Restrictive เช่น pulmonary fibrosis = FVC ลด แต่ ratio **ปกติหรือสูง**)
2. **Q2 Dental Impact เมื่อ `↓ FEV1`:** (a) **หอบเหนื่อยเวลานอนราบ (supine dyspnea)** เพราะอวัยวะในช่องท้องดันกะบังลมขึ้นลดปริมาตรปอดค้าง, (b) ทนการทำหัตถการนานๆ ลำบาก, (c) **เสี่ยงสูงขึ้นต่อ sedation**
3. **Q3 Small Airway (`FEF25–75%`):** ค่าลดลงบ่งชี้การตีบ/อุดตันของ **small airways (bronchioles)** จากการอักเสบ/บวม — เป็น **สัญญาณแรกๆ ของ early asthma** แม้ค่าหลักอื่นยังปกติ
4. **Q4 Lifestyle Factors:** ออกกำลังกายสม่ำเสมอ (กล้ามเนื้อหายใจแข็งแรง ↑ FVC/lung capacity), **BMI/โรคอ้วน**, การสูบบุหรี่/ควันบุหรี่, และภูมิแพ้ (allergies)
5. **Q5 Dental Drug Considerations (ในโรคปอดอุดกั้น):**
   - **Sedatives & Opioids:** เสี่ยง **respiratory depression** → กดการหายใจและเกิด hypoventilation
   - **Epinephrine-containing LA:** ให้ด้วยความระมัดระวัง (อาจกระตุ้นหัวใจ/ความเครียดหรือรบกวนการหายใจในบางภาวะ *(หมายเหตุจาก worksheet)*)
6. **Q6 Pre-surgical Screening:** ประเมินความเสี่ยง **hypoventilation หรือ airway obstruction** ก่อนทำ **IV sedation หรือ General Anesthesia (GA)** เพื่อวางแผนเลือกยาและ monitor อย่างปลอดภัย
7. **Q7 History Taking เมื่อผลผิดปกติ:** ถามอาการหอบเหนื่อยง่าย/ไอเรื้อรัง/เสียงวี๊ด (wheezing), ประวัติโรคปอดเดิม (asthma, COPD), การสูบบุหรี่/ฝุ่น/สารก่อภูมิแพ้, และอาการแย่ลงเวลาออกแรงหรือนอนราบ (orthopnea)
8. **Q8 Reflection:** ระวัง **error จากเทคนิคการเป่า** (เช่น อ้าปากขณะเป่า) และแนะนำออกกำลังกายแบบคาร์ดิโอเพื่อเสริมกล้ามเนื้อหายใจ

---

## 6. Lab 11: Blood Clotting & Hemostasis (`11_Blood_Clotting_Lab.txt`)

**ผู้สอน:** Assoc. Prof. Sirima Sanguansin | **วันที่:** 20 เม.ย. 2026 (13:00–16:00 น.) | **รายงาน:** กลุ่มละ 2 คน ส่ง **27 เม.ย. 2026** (เขียน Flowchart PT/aPTT + ผล Tube 1, Tube 2, Average + จำนวน petechiae/1 inch²)

- **4 ปัจจัยที่จำเป็นต่อ Hemostasis:** (1) Vascular factors, (2) Platelet factors, (3) Coagulation factors, (4) Extravascular factors
- **ความผิดปกติ:** ลิ่มเลือดเกิดง่ายเกิน = **thrombophilia** | เลือดหยุดยาก = **bleeding disorders**

### 6.1 การตรวจ Vascular & Platelet Factors
| การทดสอบ | ปัจจัยที่ประเมิน | วิธีการและเกณฑ์ตัดสิน (Exact) | จุดหลอก / หมายเหตุ |
| :--- | :--- | :--- | :--- |
| **Capillary Fragility / Tourniquet Test** | Vascular wall + Platelet count (**thrombocytopenia**) | พัน BP cuff ที่ **midpoint ระหว่าง SBP และ DBP นาน `5 นาที`** → ปล่อยแล้วนับ petechiae ใน **`1 inch²`** | **`< 10/inch²` = Normal** \| **`10–20/inch²` = Marginal** \| **`> 20/inch²` = Abnormal** *(เช่น ไข้เลือดออก)*; **ไม่จำเพาะ** (ผิวเสียจากแดดหรือบีบแรงเกินไปทำให้ผลบวกเทียม!) |
| **Platelet count** | จำนวนเกล็ดเลือด | อ่านจาก **CBC** | — |
| **Platelet aggregation test** | การทำงานของเกล็ดเลือด | **Light Transmission Aggregometry** | — |
| **Platelet adhesiveness** | การเกาะติดผิวแปลกปลอม | ความสามารถในการเกาะ **glass slide** | — |
| **Clot retraction test** | **Platelets + Fibrinogen** | เกล็ดเลือดในตาข่าย fibrin ปล่อย factor และดึงก้อนเลือดหดตัว | **Failure to retract = สัญญาณของ thrombocytopenia!** |

### 6.2 การตรวจ Coagulation Factors (ใช้ **Plasma** จากหลอด **`Citrate` หรือ `Oxalate`**!)
> [!IMPORTANT]
> **ทำไมต้องใช้ `Citrate` หรือ `Oxalate` และใช้ `Plasma` (ไม่ใช่ `Serum`)?**
> เพราะ **citrate / oxalate จับ (chelate) `Ca²⁺`** เพื่อป้องกันไม่ให้เลือดแข็งตัวในหลอดเก็บตัวอย่าง โดยยังรักษา coagulation factors ไว้ครบใน **plasma** *(ส่วน serum ถูกใช้ clotting factors ไปหมดแล้วตอนแข็งตัว!)* ดังนั้นตอนทดสอบในแล็บจึงต้อง **เติม `Ca²⁺` กลับเข้าไปใหม่** พร้อมตัวกระตุ้น

| การทดสอบ | สารที่เติมลงใน Plasma (Exact Reagents) | Pathways & Factors | ขั้นตอนสำคัญ (`37°C` Water bath) | ค่าปกติ (Normal Range) |
| :--- | :--- | :--- | :--- | :--- |
| **TT** *(Thrombin time / Fibrinogen deficiency)* | **Activated thrombin** | แปลง Fibrinogen (`I`) → Fibrin | — | *(ไม่ได้ระบุตัวเลขในสไลด์)* |
| **PT** *(Prothrombin time)* | **Tissue thromboplastin + `Ca²⁺`** | **Extrinsic & Common:** **`I, II, V, VII, X`** | Warm reagent ≥`5 min` (`37°C`) → **`50 µL` plasma** incubate **`1 min`** → เติม **`100 µL`** tissue thromboplastin+Ca²⁺ จับเวลา → เอียงหลอดแนวนอนเช็ก fibrin ทุก **`5 s`** → ทำซ้ำเฉลี่ย | **`12–15 sec`** |
| **aPTT** *(Activated partial thromboplastin time)* | **Contact activator** *(silica, ellagic acid, kaolin, polyphenols)* + **phospholipids** (`Actin FS` = **phospholipids + ellagic acid**) + **`0.025 M CaCl₂`** | **Intrinsic & Common:** **`XII, XI, IX, VIII, X, V, II, I`** | Warm `0.025 M CaCl₂` ≥`5 min` (`37°C`) → **`50 µL Actin FS` + `50 µL` plasma** incubate **`3 min`** → เติม **`50 µL 0.025 M CaCl₂`** จับเวลา → เอียงหลอดเช็ก fibrin ทุก **`5 s`** → ทำซ้ำเฉลี่ย | **`25–38 sec`** |

> [!WARNING]
> **กับดักผลแล็บจริงจากโน้ตลายมือ (`PT ~26 s`, `aPTT ~50 s`)!**
> ทำไมเวลาแข็งตัวของเลือดในห้องแล็บ **ยาวนานผิดปกติ (prolonged)** ทั้ง PT และ aPTT? เพราะใช้ **plasma จาก blood bank ที่ไม่สด (old / expired plasma)** ทำให้ clotting factors ที่มี half-life สั้นเสื่อมประสิทธิภาพลง! *(ต่างจากผู้ป่วยจริงที่มีขาด factor หรือกินยาต้านการแข็งตัว)* — และในวาระแล็บมีคำว่า `Clotting time` แต่ไม่มีสไลด์ขั้นตอนแยก

```mermaid
flowchart TD
    INT["Intrinsic Pathway: Factors XII -> XI -> IX -> VIII (ทดสอบด้วย aPTT: Actin FS + CaCl2, 25-38 s)"] --> X["Factor X -> Common Pathway (X -> V -> II -> I)"]
    EXT["Extrinsic Pathway: Factor VII + Tissue Factor (ทดสอบด้วย PT: Tissue Thromboplastin + Ca2+, 12-15 s)"] --> X
    X --> TH["Prothrombin (II) -> Thrombin (IIa)"]
    TH --> FIB["Fibrinogen (I) -> Fibrin Clot (ทดสอบด้วย TT: Activated Thrombin)"]
```

---

## 7. Lab 14: Renal Physiology — Urinalysis (`14_Renal_Physio_Lab.txt`)

**ผู้สอน:** Assoc. Prof. Sirima Sanguansin | **การเก็บตัวอย่าง:** **Random midstream urine** เพื่อลดการปนเปื้อน, **ห้ามสัมผัส** ด้านในภาชนะหรือฝา

### 7.1 Physical Characteristics & Specific Gravity
- **Color:** Pale yellow, yellow, red, black, brown-yellow, green, milky ฯลฯ
- **Transparency:** Clear, slightly / moderately / markedly turbid
- **Specific Gravity (Sp.Gr.):** วัดด้วย **Refractometer** *(โน้ตลายมือ: **set 0 ด้วยน้ำกลั่น** ก่อนวัดทุกครั้ง!)*

### 7.2 Chemical Examination: Urine Test Strip (5 Tests + Exact Read Times & Limitations!)
**เทคนิคการอ่าน:** จุ่มแถบให้มิดและยกออกทันที (กันสารละลายหลุด), ปาดขอบภาชนะไล่ปัสสาวะส่วนเกิน, **ถือแนวนอน** (กันสารเคมีปนข้ามช่อง!), เทียบสีข้างขวด **ห้ามวางแถบแนบลงบนฉลากโดยตรง**

| Reagent Pad | Exact Read Time | Threshold / Normal Value | False-Positive (`+` เทียม) | False-Negative (`−` เทียม) |
| :--- | :---: | :--- | :--- | :--- |
| **Glucose** | **`30 sec`** | Trace = **`5 mmol/L = 90 mg/100 mL`** *(ปกติ: `10–30 mg/100 mL` หรือ `130 mg/day`)* | **Ascorbic acid (Vit C) ปริมาณน้อย** | **Ascorbic acid ปริมาณสูง** และ **Ketone** |
| **Ketone** | **`40 sec`** | จำเพาะต่อ **`acetoacetic acid`** *(เท่านั้น!)* | **ปัสสาวะสีเข้ม (high pigmented urine)** | — |
| **Protein** | **`60 sec`** *(ได้ถึง `2 min`)* | `+` = **`0.3 g/L = 30 mg/100 mL`** *(ปกติ: `2–8 mg/100 mL`, `100–150 mg/day`)*; **ไวต่อ albumin** | **High Sp.Gr., alkaline urine, detergents, antiseptics** | — |
| **pH** | **`60 sec`** *(ได้ถึง `2 min`)* | ช่วงรายงาน `5.0, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5` | สีปัสสาวะผิดปกติบดบังการอ่าน | — |
| **Blood** | **`60 sec`** | Hemolyzed / non-hemolyzed | **Oxidizing contaminant & bacterial peroxidase** | — |
| **Nitrite** | **`60 sec`** | *(ระบุเฉพาะเวลาอ่านในคู่มือ)* | — | — |

> [!WARNING]
> **กฎเหล็กเวลาอ่าน Dipstick:** การเปลี่ยนสีที่เกิดขึ้น **หลัง `2 นาที`** **ไม่มีค่าทางวินิจฉัยใดๆ ทั้งสิ้น (`of no diagnostic value`)** และห้ามเปิดฝาขวดค้างทิ้งไว้หรือแตะโดนแผ่น reagent!

### 7.3 Microscopic Examination (`10–15 mL`, `3,000 rpm × 5 min`, 1 drop on slide)
- **Low power (`10X` / LPF):** ค้นหา RBC, WBC, **casts**, **crystals**, parasites
- **High power (`40X` / HPF):** แยกรูปร่าง **RBC**, crystals บางชนิด, **bacteria**, และ **yeast**
- **ค่าตะกอนปกติ (Normal Urine Sediment):** **RBC `0–5/HPF`** | **WBC `0–5/HPF`** | **Squamous epithelial `3–5/HPF`** | **Hyaline cast `0–1/LPF`** *(mucoprotein ที่หลั่งจาก tubular epithelial cells)*

#### การแยกรูปร่าง RBC & Tubular Epithelial Cells
- **Dysmorphic RBC** (รูปร่าง/ขนาด/เยื่อไม่สม่ำเสมอ) → **Glomerular hematuria (`Glomerulonephritis`)**
- **Isomorphic RBC** (กลม ขอบเรียบสม่ำเสมอ) → **Non-glomerular hematuria (`Urological disorders`)**
- **Tubular epithelial subtypes:** **PCT** (นิวเคลียสใหญ่, granular cytoplasm ใหญ่) | **DCT** (ขนาดเล็กกว่า, cytoplasm เล็ก) | **Collecting duct** (ทรงแท่ง columnar, basal nucleus)

#### ตาราง Urinary Casts (ก่อตัวใน **DCT และ Collecting Ducts** จาก mucoprotein ± albumin)
| ประเภท Cast | ชนิด | สาเหตุ / โรคสำคัญ (Exact จากคู่มือ) |
| :--- | :--- | :--- |
| **Acellular** | **Hyaline** | Nonspecific *(ปกติพบ `0–1/LPF`)* |
| **Acellular** | **Granular** | Exercise / dehydration, **Acute tubular necrosis (ATN)** |
| **Acellular** | **Waxy** | **Advanced chronic kidney disease (CKD)** |
| **Acellular** | **Fatty** | Tubulointerstitial disorders; **พบจำนวนมาก → `Nephrotic syndrome`!** |
| **Cellular** | **RBC cast** | **`Glomerulonephritis`** |
| **Cellular** | **WBC cast** | **`Pyelonephritis`**, tubulointerstitial inflammation, proliferative GN |
| **Cellular** | **Epithelial cell cast** | Acute tubular injury, GN, nephrotic syndrome |

#### ตาราง Urinary Crystals, เชื้อ/ปรสิต และ Artefacts
| กลุ่ม | ชนิด | pH / รูปร่างจำเพาะ | ความสำคัญทางคลินิก |
| :--- | :--- | :--- | :--- |
| **Common** | **Uric acid** | **`pH < 5.4`**; needle, plate-like, barrel | อาหารโปรตีนสูง; **Acute urate nephropathy (ARF)** |
| **Common** | **Calcium oxalate** | **`pH 5.4–6.7`**; **dumbbell, envelope, star/needle** | ผักใบเขียว/spinach, berries, chocolate, coffee, beer, **Vit C**, **Ethylene glycol poisoning (ARF)** |
| **Common** | **Calcium phosphate / Triple phosphate** | **Coffin lid** *(triple phosphate)* | ภาวะอิ่มตัวชั่วคราว หรือ metabolic (hypercalciuria ฯลฯ) |
| **Common** | **Calcium carbonate** | **`pH > 6.5`**; spheroids ใหญ่มีลายรัศมี (radial striations) | ปัสสาวะด่าง |
| **Pathological** | **Cholesterol** | แผ่นบางใส ขอบมุมคม (sharp edges) | Renal tubular disease |
| **Pathological** | **Cystine** | แผ่นแบนใส **หกเหลี่ยม (hexagonal)**, **acidic urine** | โรคทางพันธุกรรม (rare: cystinuria) |
| **Pathological** | **Leucine, Tyrosine, 2,8-DHA** | *(Leucine/Tyrosine: ขอบเข้มมีหนามกลางตามภาพ)* | โรคตับ/metabolic ที่หายาก |
| **Drug crystals** | **Sulphadiazine, Acyclovir, Amoxycillin, Vit C** | Vit C ตกผลึกเป็น **Ca oxalate** | ปัจจัยเอื้อ 4 ข้อ: **overdose, dehydration, hypoalbuminemia, urine pH** |

- **Fungi & Parasites:** *Aspergillus terreus* (hyphae; **ตัวอย่างเก่า = contamination** vs **ตัวอย่างสด = infection ไต/กระเพาะปัสสาวะ**), *Schistosoma haematobium* egg, *Trichomonas vaginalis*, *Enterobius vermicularis* (pinworm) ovum, spermatozoa
- **Artefacts (สิ่งปลอมปน):** cloth fiber, hair/fiber, glove powder, air bubbles, pollen grains, plastic

```mermaid
flowchart TD
    UA["Urinalysis (14_Renal_Physio_Lab)"] --> HEM{"พบ RBC ในปัสสาวะ?"}
    HEM -->|"Dysmorphic RBC หรือ RBC cast"| GN["Glomerular: Glomerulonephritis"]
    HEM -->|"Isomorphic RBC (กลมเรียบ)"| URO["Non-glomerular: Urological disorder"]
    UA --> CAST{"พบ Casts อื่น?"}
    CAST -->|"WBC cast"| PYE["Pyelonephritis / Tubulointerstitial"]
    CAST -->|"Waxy cast"| CKD["Advanced CKD"]
    CAST -->|"Fatty cast (จำนวนมาก)"| NS["Nephrotic syndrome"]
    CAST -->|"Granular cast"| ATN["ATN / Exercise / Dehydration"]
    UA --> CR{"พบ Crystals (เช็ก pH!)"}
    CR -->|"pH < 5.4 (barrel/needle)"| UR["Uric acid / Acute urate nephropathy"]
    CR -->|"pH 5.4-6.7 (envelope/dumbbell)"| OX["Ca oxalate / Vit C / Ethylene glycol"]
    CR -->|"Hexagonal (acidic)"| CY["Cystine (genetic)"]
    CR -->|"pH > 6.5 (radial spheroid)"| CA["Ca carbonate"]
```

---

## 8. วิเคราะห์ครบทุกข้อจาก `Quiz_Lab_Physio.txt` (DTMU57) + Mock Trap Analysis

### 8.1 เฉลยละเอียด & จุดตัดตัวเลือกจาก `Quiz_Lab_Physio.txt`

| แล็บ / ข้อ | คำถามจาก `Quiz_Lab_Physio.txt` (DTMU57) | คำตอบที่ถูกต้อง (Key Points) | กับดัก / Distractor ที่ต้องระวัง |
| :--- | :--- | :--- | :--- |
| **Lab 01** | *(หมายเหตุ)* Google Form *"มีลูกเล่น"* | แยก `iso-osmotic` vs `isotonic` (`1.8% urea` แตก!), `saponin` = chemical detergent lysis | หลงคิดว่า 1.8% urea เป็น isotonic เพราะ osmolarity ~300 mOsm/L |
| **Lab 02 Q1** | เติมชื่อชนิด cell transportation / protein transport จากรูป | ระบุให้ตรง: Simple/Facilitated diffusion, Primary/Secondary active, Channel/Carrier, Uniport/Symport/Antiport | สลับระหว่าง facilitated (ไม่ใช้ ATP, มี carrier, อิ่มตัวได้) กับ active (ใช้ ATP/gradient) |
| **Lab 02 Q2** | ยกตัวอย่าง **2 ปัจจัย** ที่มีผลต่อ cell transport | (1) จำนวน transport protein, (2) activity/phosphorylation, (3) electrochemical gradient/saturation, (4) specificity, (5) competition | ตอบลอยๆ ไม่บอกทิศทางผลกระทบ (เช่น ↑จำนวน → ↑อัตราขนส่ง; competitor → ↓) |
| **Lab 03 ชุด 1 Q1** | วัดด้วย **EPT** จะรู้ได้อย่างไรว่าชา completely แล้ว? | เพิ่มค่า EPT จนถึง **maximum output (`80`)** แล้วผู้ป่วย **ไม่รู้สึกเลย (no response)** → A-delta ถูก block หมด | ตอบแค่ "ค่าสูงขึ้นกว่า baseline" — ไม่พอ ต้องระบุว่า **ถึง `80` แล้วยัง `no response`**! |
| **Lab 03 ชุด 2 Q1** | ฉีด **single buccal infiltration** ที่ maxillary จะรู้ได้อย่างไรว่าชา completely? | ประเมิน **probing / pin-prick** ที่ buccal gingiva (von Frey Yellow hair) ว่าไม่เจ็บ/ไม่รู้สึก + ใช้ **EPT** ดู pulpal anesthesia | ตรวจแต่เหงือกอย่างเดียวไม่ยืนยัน pulpal anesthesia! ต้องประเมินคู่กัน |
| **Lab 03 ชุด 2 Q2 & ชุด 4 Q2** | ทำไม **Articaine** ทำให้เหงือก/ฟันชาได้? | **Block voltage-gated Na⁺ channels** → ไม่เกิด depolarization → **ไม่เกิด Action Potential** → กระตุ้นแล้วไม่รับความรู้สึก | หลงตอบว่า "ไป block neurotransmitter" หรือ "ทำลายเยื่อไมอีลิน" — ผิด! |
| **Lab 03 ชุด 3 Q1 & ชุด 4 Q1** | **EPT** กระตุ้น nerve fiber ชนิดอะไร? ทำไมถูกกระตุ้นก่อน C fiber? | **A-delta fibers** เพราะ **มี myelin**, **เส้นผ่านศูนย์กลางใหญ่กว่า**, **threshold ต่ำกว่า**, และ **อยู่ตื้นกว่าใน pulp** (ส่วน C fiber ไม่มี myelin, threshold สูง, อยู่ลึกใน pulp core) | สลับเป็น **A-beta** (นั่นคือ von Frey tactile!) หรือ **C fiber** (threshold สูงกว่า!) |
| **Lab 03 ชุด 3 Q2** | บอกวิธีใช้ **monofilament** วัด tactile sensation ของเนื้อเยื่ออ่อนช่องปาก | เป่า/เช็ดน้ำลายให้แห้ง → จิ้มลงเนื้อเยื่ออ่อน **ตั้งฉาก** → กดช้าๆ จนเส้นใย **งอ (buckle)** ค้างไว้ `1.5 s` → ยกออกแล้วถามว่า *"รู้สึกไหม"* | กดแรงเกินหรืองอไม่ถึงจุด buckle จะไม่ได้แรงมาตรฐานที่ calibrate ไว้ |
| **Lab 10 Q1** | บอก **ข้อควรระวัง** การใช้ LDF | ยึด probe ให้นิ่ง (กัน **movement artifact**), วาง **ตำแหน่งเดิมทุกครั้ง**, หลีกเลี่ยง **แสงภายนอก/แรงสั่นสะเทือน** | ลืมเรื่อง ambient light หรือวางคนละตำแหน่งทำให้เทียบ pre/post ไม่ได้ |
| **Lab 10 Q2** | บอก **ข้อดี & ข้อเสีย** ของ LDF | **ข้อดี:** วัด vascular supply โดยตรง, non-invasive, real-time, ดีกับ trauma/เด็ก \| **ข้อเสีย:** แพง, เทคนิคยาก, movement sensitive, สัญญาณเหงือก/PDL ปน, ค่าเป็น **relative PU** ไม่ใช่ absolute | ตอบว่า LDF วัดเป็น "mL/min/100g tissue" — **ผิด! Calibrate เป็น absolute ไม่ได้!** |
| **Lab 10 Q3** *(ออกแน่!)* | หลังฉีดยาชา **pulpal blood flow** เป็นอย่างไร? | **ลดลง (Decreases)** | สับสนคิดว่าเข็มฉีดทำให้เลือดเพิ่ม หรือตอบว่าคงที่ |
| **Lab 10 Q4** *(ออกแน่!)* | จากนั้น **pulpal blood flow** เปลี่ยนแปลงตามเวลาอย่างไร? | **ลดลงช่วงแรก** (ฤทธิ์ vasoconstrictor = **epinephrine**) → **ค่อยๆ เพิ่มขึ้น** เมื่อฤทธิ์ลดลง → **กลับสู่ baseline** | ตอบว่าลดลงแล้วหยุดค้างไปตลอดไม่กลับมา baseline |

### 8.2 Bonus High-Yield Distractor Drills (อิงตรงจาก Lab 06, 08/09, 11, 14)

1. **Q (Lab 06 Turtle Heart):** หากหยด **Atropine 1.2 mg** ทิ้งไว้ **5 นาที** แล้วกระตุ้น **Right vagus (`20 Hz, 2 ms, 2 V`)** ซ้ำ จะเกิดอะไรขึ้น และเหตุใดหัวใจจึงไม่เกิด complete tetanus เมื่อกระตุ้นถี่ๆ ด้วย direct wire?
   - **คำตอบ:** หัวใจเต้นปกติ (vagal stimulation **ไม่ทำให้หยุดเต้น**) เพราะ **Atropine block muscarinic receptor (M2)** ทำให้ ACh จาก vagus จับไม่ได้; หัวใจไม่เกิด tetanus เพราะ **ARP ยาวคลุมเกือบทั้งระยะ Systole** *(และหัวใจไม่มี subnormal period ต่างจาก neuron!)*
   - **Distractor trap:** Atropine *ไม่ได้* ยับยั้งการหลั่ง ACh และ *ไม่ได้* block nicotinic NMJ — มัน block **muscarinic GPCR**!

2. **Q (Lab 08 Blood & Lab 09A BP):** ข้อใดทำค่า **Hct** หรือ **SBP** สูงเกินจริง (falsely high)?
   - **คำตอบ:** Hct → **อ่านรวม Buffy coat** (WBC + platelets) หรือ dehydration | SBP → **cuff เล็กเกินไป (`+10–40`)**, **พูดคุย (`+10–40`)**, ไม่พัก 3–5 นาที (`+10–20`), ปวดปัสสาวะ (`+10–15`)
   - **Distractor trap:** Palpatory method ใช้ได้ดีในที่เสียงดัง **แต่** อ่านได้เฉพาะ **SBP** เท่านั้น ห้ามใช้หา DBP!

3. **Q (Lab 11 Clotting):** นักศึกษาได้ **PT = 26 s** (ปกติ `12–15 s`) และ **aPTT = 50 s** (ปกติ `25–38 s`) โดยใช้น้ำยาครบและตั้งอุณหภูมิ `37°C` ถูกต้อง สาเหตุที่น่าจะเป็นที่สุดในห้องแล็บคืออะไร?
   - **คำตอบ:** **Plasma ไม่สด / หมดอายุ (จาก blood bank)** ทำให้ clotting factors เสื่อมตาม half-life! *(แต่ถ้าในผู้ป่วยจริง PT และ aPTT ยาวคู่กัน → นึกถึงความผิดปกติของ **Common pathway: Factors X, V, II, I**)*
   - **Distractor trap:** อย่าสับสนว่า PT วัด Intrinsic หรือใช้ serum — **PT = Extrinsic+Common (tissue thromboplastin + Ca²⁺)** และต้องใช้ **citrated/oxalated plasma**!

4. **Q (Lab 14 Urinalysis):** ผู้ป่วยดื่ม **Vitamin C (ascorbic acid) ปริมาณสูง** และอ่านแถบตรวจปัสสาวะที่ **นาทีที่ 4** พร้อมพบ **Dysmorphic RBC + RBC cast** — สรุปข้อใดถูกต้อง?
   - **คำตอบ:** (1) Vit C สูง → **Glucose false-negative**, (2) อ่านที่นาทีที่ 4 (**`> 2 นาที`**) → **ไม่มีค่าทางวินิจฉัย**, (3) Dysmorphic RBC + RBC cast → **Glomerulonephritis (Glomerular origin)**
   - **Distractor trap:** อย่าลืมว่า Vit C **ปริมาณน้อย** ให้ Glucose **false-positive**, แต่ **ปริมาณสูง** ให้ **false-negative** — ทิศทางสลับกัน!
