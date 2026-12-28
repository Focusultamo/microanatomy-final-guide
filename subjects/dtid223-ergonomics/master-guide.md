# DTID223 — Ergonomics in Dentistry (Master Guide)

> [!IMPORTANT]
> **ขอบเขตเนื้อหาและโครงสร้างข้อสอบ (อิงจาก `Ans_57_Ergo`, ปลายภาค 2/2568)**
> ข้อสอบจริงประกอบด้วย **ปรนัย 43 ข้อ + อัตนัย 6 ข้อ (รวม 60 คะแนน)** ครอบคลุม 11 หัวข้อบรรยายจากคณาจารย์ 6 ท่าน ได้แก่ อ.นามรัฐ (ข้อ 1–18 + อัตนัย 1), อ.วรรธนะ (ข้อ 19–23 + ข้อ X), อ.สุนีย์ (ข้อ 24–28), อ.มุนินทร์ (ข้อ 29–33), อ.ฐิติวรรณ (ข้อ 34–38), อ.สมดุลย์ (ข้อ 39–43 — **เนื้อหาใหม่**!) และ อ.คมสัน (อัตนัย 2–6)

> [!NOTE]
> **ความโปร่งใสด้านแหล่งข้อมูล (Source Transparency — อัปเดตไฟล์กู้คืนใหม่ครบถ้วน)**
> - **ไฟล์กู้คืนใหม่ที่ผสานแล้ว 100%:**
>   1. `06_Handpiece_Handout_AjKomsan.pdf` (**57 หน้า**, ไฟล์สไลด์ดิจิทัลต้นฉบับคมชัด — ตรวจทั้งข้อความ `.txt` และ Contact Sheets ครบทั้งหน้า 1–57) เสริมรายละเอียด `VDO`, `Ti-Max` ceramic ball bearings, ชุดเฟือง `Contra-angle`, ช่องต่อ 4 รู (`ท่อลมออก/ท่อลมเข้า/ท่อน้ำ/ท่อ chip air`), วงแหวน `R ↔ F`, สวิตช์เท้า `foot controller` และขั้นตอนล้าง–เป่า–สเปรย์น้ำมันพร้อมภาพเตือนถุงมือ (`p51–56`)
>   2. `08_Finger_Posture_Slides.ppt` (**38 บล็อกข้อความ** ภาษาไทย/อังกฤษที่สกัดสะอาด) เสริม 4 หน้าที่นิ้วตามสไลด์จริง (`Supporting, Stabilizing, Sensing, Forcing`), การเคลื่อนข้อมือ 4 ทิศ, `FINGER CONTROL` 4 เสาหลัก (`consistency, contact, vector control, straight wrist`), `PREHENSION PATTERN`, `Thumb to nose grip` และ **4 ทิศทางการออกแรงของนิ้ว** (พร้อมมุม `45°` ที่ยืนยันกับภาพจริง)
> - **ไฟล์ภาพ Contact Sheets อื่นที่ตรวจยืนยันแล้ว:** `02_Performance_Logic.pdf` (p1–20), `03_Posture.pdf` (p1–20), `04_Ergo_MU.pdf` (p9–14), `05_Mouth_Mirror.pdf` (p1–8), `07_Dental_Bur.pdf` (p1–9), `08_Finger_Posture_Note.pdf` (p1–3), `09_Finger_Rest_Control.pdf` (p1–3), `10_Dental_Unit.pdf` (p6, p25–30, p35–36, p38, p40, p44) และ `11_Ergonomic_Lecture_2566.pdf` (p1–5) — ส่วนหน้า 21–27 ของ `02_Performance_Logic` และหน้า 21–38 ของ `03_Posture` อ้างอิงจากข้อความ `.txt` เท่านั้น
> - **ความต่างที่ตรวจพบและแก้ให้ตรงสไลด์จริง:** (ก) ลำดับ `Sequence for establishing position` บนสไลด์ `11_Ergonomic_Lecture_2566` หน้า 3 เรียง **`MY NONDOMINANT HAND` ก่อน `MY DOMINANT HAND`** (ข) สไลด์ `08_Finger_Posture_Slides` ระบุ `Forcing` เป็น 1 ใน 4 หน้าที่นิ้ว แต่เฉลย `Ans_57_Ergo` Q25 กา **`E. Forcing`** เป็น "สิ่งที่ไม่ใช่หน้าที่ของนิ้ว" — อธิบายแยกไว้ชัดทั้งสองมุมในบทที่ 03

---

## แผนผังลำดับการเรียน (Learning Path)

คู่มือฉบับนี้จัดเรียงแบบ **"งอกเงยความรู้" (Progressive Mastery)** จาก *เหตุผลทางสรีรวิทยา → การจัดท่านั่งและพื้นที่ → เครื่องมือและยูนิต → การคุมนิ้วและสนามสอบจริง* โดยทุกหัวข้อหลักในบทที่ 01–03 แบ่งเป็น 3 ขั้นต่อเนื่อง (`ขั้นที่ 1 ภาพรวม/เหตุผล` → `ขั้นที่ 2 ไล่ขั้นตอน + ภาพสไลด์จริงพร้อมจุดชี้` → `ขั้นที่ 3 ปฏิบัติคลินิก + กับดักข้อสอบ`)

```mermaid
flowchart LR
    S1["1. ทำไมต้อง Ergonomics? (MSD, Kyphosis, Scoliosis, Lordosis, MPS & Forward Head 5.4-19.5 kg)"] --> S2["2. จัดท่านั่งและโซน 4 หัตถ์ (Performance Logic, BHOP, Sitstanding 135 deg, Clock 7-12, Supine)"]
    S2 --> S3["3. เชื่อมต่อเครื่องมือและยูนิต (Mouth Mirror, Handpiece 4-hole, Bur Angles & ISO 6360, Dental Unit 9 ระบบ)"]
    S3 --> S4["4. คุมนิ้วและจุดวางจริง (Modified Pen Grasp, 4 Force Vectors, Finger Rests, Sextants & Ans_57_Ergo)"]
```

| ลำดับขั้น | คำถามหลักที่ต้องตอบได้ | บทที่ต้องอ่าน | ภาพสไลด์จริงประจำช่วง |
| :--- | :--- | :--- | :--- |
| **ขั้นที่ 1: รู้สาเหตุเจ็บปวด** | ทำไมทันตแพทย์ปวดหลัง–คอ–บ่า (`Microtrauma`, `Kyphosis/Scoliosis/Lordosis`, `SCM/Rhomboid/Iliopsoas`) | **[บทที่ 01](chapters/01_Ergonomics_Performance_Logic_and_Posture.md)** ส่วน 1 และ 4 | 2 ภาพ (`classic_msd_spine`, `forward_head_load`) |
| **ขั้นที่ 2: วางท่าและโซนทำงาน** | นั่ง `BHOP` อย่างไร ปรับเก้าอี้ผู้ป่วยฟันบน/ฟันล่างต่างกันตรงไหน แบ่งโซน 4 หัตถ์อย่างไร | **[บทที่ 01](chapters/01_Ergonomics_Performance_Logic_and_Posture.md)** ส่วน 2, 3 และ 5 | 3 ภาพ (`patient_positioning`, `sitting_variations`, `four_handed_zones`) |
| **ขั้นที่ 3: เข้าใจอุปกรณ์คู่กาย** | ใช้กระจกมองปาก ด้ามกรอความเร็วสูง/ต่ำ หัวกรอ (`ISO 6360` + สูตรมุม) และดูแลยูนิต 9 ระบบอย่างไรให้ปลอดภัย | **[บทที่ 02](chapters/02_Mouth_Mirror_Handpiece_Burs_and_Dental_Unit.md)** ส่วน 1–4 | 6 ภาพ (`mirror_indirect_vision`, `airotor_cutaway`, `handpiece_coupler_4hole`, `bur_geometry_angles`, `bur_iso6360_colors`, `dental_unit_parts`) |
| **ขั้นที่ 4: คุมนิ้วลงคลินิก & ตะลุยข้อสอบ** | จับเครื่องมือ วาง `finger rest` ปรับโคมไฟ และตัดช้อยส์หลอกใน `Ans_57_Ergo` ได้ครบทุกข้ออย่างไร | **[บทที่ 03](chapters/03_Finger_Rests_Instrument_Control_and_Exam_Points.md)** ส่วน 1–6 | 3 ภาพ (`modified_pen_grasp`, `extraoral_finger_rests`, `lighting_patient_posture`) |

---

## 1. แผนผังเชื่อมโยงแนวคิดหลัก (Ergonomics + BHOP + Instrument Control)

```mermaid
flowchart TD
    A["Dental Ergonomics (ergon + nomos)"] --> B["Human-Machine-Environment System"]
    B --> C["Performance Logic (Do = Care + Skill)"]
    C --> D["Goal: Max Control + Min Stress"]
    D --> E["Balanced Operator Posture (BHOP / Neutral Position)"]
    D --> F["Ideal Patient Positioning (Supine + Arch Plane)"]
    D --> G["Four-Handed Zones (Operator 7-12 o'clock)"]
    E --> H["Joint Angles: Neck <= 15 deg, Elbow <= 20 deg, Forearm-Arm >= 60 deg"]
    F --> I["Maxilla: Flat Back Rest + Chin-Up + Chest Light"]
    F --> J["Mandible: Back Rest ~15 deg + Chin-Down + Overhead Light"]
    G --> K["Equipment Interface: Mirror, Handpiece, Burs & Unit"]
    K --> L["Instrument Control: Modified Pen Grasp + Intraoral/Extraoral Rest"]
    L --> M["Pull Toward Hand + Bur Perpendicular to Tooth Surface"]
    E --> N["Prevents MSDs: Kyphosis, Scoliosis, Lordosis, MPS"]
    L --> N
```

---

## 2. พิมพ์เขียวข้อสอบตามหัวข้อ (Exam Blueprint)

| บทสรุป | เอกสารต้นฉบับที่ครอบคลุม | ช่วงข้อสอบใน `Ans_57_Ergo` | จุดออกสอบเน้นหนัก (High-Yield Focus) |
| :--- | :--- | :--- | :--- |
| **[บทที่ 01: Ergonomics, Performance Logic, Posture & MSDs](chapters/01_Ergonomics_Performance_Logic_and_Posture.md)** | `01_Ergonomics`, `02_Performance_Logic` (+ภาพ p1–20), `03_Posture` (+ภาพ p1–20), `04_Ergo_MU` (+ภาพ p9–14), `11_Ergonomic_Lecture_2566` | ปรนัย ข้อ 1–18, 34–43; อัตนัย ข้อ 2, 3, 4 | นิยาม `ergon/nomos`, Microtrauma, Kyphosis/Scoliosis/Lordosis, Anthropometrics, `Do = care + skill`, Task point, `BHOP`, Clock positions, Supine & `chin-up/chin-down`, Four-handed zones, Forward head load (`5.4 → 14.5 → 19.5 kg`), `SCM`, `Rhomboid`, `Iliopsoas` |
| **[บทที่ 02: Mouth Mirror, Handpiece, Dental Burs & Unit](chapters/02_Mouth_Mirror_Handpiece_Burs_and_Dental_Unit.md)** | `05_Mouth_Mirror` (+ภาพ p1–8), `06_Handpiece` + **`06_Handpiece_Handout_AjKomsan` (57 หน้า)**, `07_Dental_Bur` (+ภาพ p1–9), `10_Dental_Unit` | ปรนัย ข้อ 19–23 (+ข้อ X); อัตนัย ข้อ 1, 5, 6 | หน้าที่หลัก 3 ข้อของกระจกมองปาก + การมอง 4 ช่อง (ซี่ 17), High-speed vs Low-speed, `Ti-Max` ceramic bearing, 4-hole coupler, Oil lubrication & ข้อห้าม (ห้ามแช่/ห้าม ultrasonic), สูตรคำนวณมุม `Rake + Edge + Clearance = 90°`, `ISO 6360` (`806 314 168 534 014`) + ตารางสี micron, 9 ระบบหลักของยูนิต, `Junction Box`, High power suction (`10 CFM / 5 inHg`), การดูแลอ่างบ้วนปากและโคมไฟ, Barrier/PPE |
| **[บทที่ 03: Finger Rests, Instrument Control & Exam Traps](chapters/03_Finger_Rests_Instrument_Control_and_Exam_Points.md)** | `08_Finger_Posture_Note` + **`08_Finger_Posture_Slides` (.ppt 38 บล็อก)**, `09_Finger_Rest_Control`, `11_Ergonomic_Lecture_2566`, `Ans_57_Ergo` (ฉบับเต็ม) | ปรนัย ข้อ 24–33 + วิเคราะห์จุดหลอกทุกข้อ | Power grip vs Precision pinch, Modified pen grasp vs Standard vs Palm-and-thumb, `Thumb to nose grip`, หน้าที่นิ้ว (Sighting/Supporting/Stabilizing/Sensing vs **Forcing** + ข้อขัดแย้งสไลด์), `FINGER CONTROL` 4 เสา, 4 ทิศทางการออกแรงนิ้ว (`sagittal` / `45°`), จับสั้น (ฟันหน้า) vs จับยาว (ฟันหลัง), Intraoral/Extraoral rests, วิเคราะห์เฉลยและ Distractor ของ `Ans_57_Ergo` ครบทุกข้อ |

---

## 3. ตาราง Cheat-Sheet ด่วน: ตำแหน่งนาฬิกา มุมข้อต่อ และการจัดท่า

### 3.1 โซนการทำงาน 4 หัตถ์ (Right-Handed Operator, มุมมองจากด้านบน ศีรษะผู้ป่วยอยู่ที่ 12:00 น.)

| โซน (Zones of Activity) | ช่วงนาฬิกา (Right-Handed) | ช่วงนาฬิกา (Left-Handed Mirror) | คำอธิบายตาม `03_Posture` (p9) & `11_Ergonomic_Lecture_2566` |
| :--- | :--- | :--- | :--- |
| **Operator's Zone (พื้นที่ทันตแพทย์)** | **`7:00 – 12:00`** (ช่วงขูดหินน้ำลายเน้น `8:00 – 12:00`) | `12:00 – 5:00` (`12:00 – 4:00`) | ด้านหน้า `8:00` (ซ้าย: `4:00`), ด้านข้าง `9:00–10:00` (ซ้าย: `2:00–3:00`), ด้านหลัง `11:00–12:00` (ซ้าย: `12:00–1:00`) |
| **Static Zone (พื้นที่วางเครื่องมือ)** | **`12:00 – 2:00`** | `10:00 – 12:00` | วางเครื่องมือ/รถเข็น ไม่ควรให้ผู้ช่วยหรือคนไข้อยู่ขวาง |
| **Assistant's Zone (พื้นที่ผู้ช่วยทันตแพทย์)** | **`2:00 – 5:00`** | `7:00 – 10:00` | พื้นที่ประจำของผู้ช่วย (นั่งสูงกว่าทันตแพทย์เล็กน้อยเพื่อเห็นชัดเจน) |
| **Transfer Zone (พื้นที่เปลี่ยนเครื่องมือ)** | **`5:00 – 7:00`** | `5:00 – 7:00` | เหนือบริเวณคาง/อกผู้ป่วย ห้ามส่งเครื่องมือแหลมข้ามดวงตาผู้ป่วย |

### 3.2 ตัวเลขมุมข้อต่อ ระยะ และองศาที่ออกสอบบ่อย

| พารามิเตอร์ | ค่าเป้าหมายที่ถูกต้อง | จุดหลอก / สิ่งที่ต้องหลีกเลี่ยง | แหล่งอ้างอิง |
| :--- | :--- | :--- | :--- |
| **พนักพิงเก้าอี้ทันตแพทย์ (Lumbar Support)** | ส่วนนูนอยู่ที่ **`L3`**, ฐาน **`5 ล้อ`** | ตั้งพนักพิงสูง/ต่ำเกินแนว L3 | `03_Posture` p17 |
| **ต้นขา & น่อง (Operator Legs)** | ต้นขาขนานพื้น, น่องตั้งฉากพื้น, ส้นเท้าราบกับพื้น | วางเท้าบนขาเก้าอี้ หรือนั่งไขว่ห้าง | `11_Ergonomic_Lecture_2566` p1; `Ans_57_Ergo` Q8, Q37 |
| **มุมกางต้นขาซ้าย–ขวา (Thigh / Foot Angle)** | **ไม่เกิน `30°`** | กางขาหรือปลายเท้าแยกกว้างเกิน `30°` | `02_Performance_Logic` p15; `03_Posture` p14; `Ans_57_Ergo` Q6 |
| **มุมเข่าทางเลือก (Alternative Seating)** | `Close Focus Sitstanding`: **`135°`**; `Leg Balanced Seating`: **`110°`**; `Arnold Low`: **`90°`** vs `High`: **`130°`** | สับสนระหว่างท่านั่งต่ำ (`42–45 cm`) กับนั่งสูง (`57–70 cm`) | `02_Performance_Logic` p10; `03_Posture` p16 |
| **การก้มศีรษะ/คอ (Head/Neck Flexion)** | **ไม่เกิน `15°`** (หรือเอียงคอให้น้อยที่สุด) | ก้มมากเกิน (`Forward Head Posture`: โหลด `5.4 → 14.5 → 19.5 kg`) | `11_Ergonomic_Lecture_2566` p1; `04_Ergo_MU` p12 |
| **การกางต้นแขน (Upper Arm Abduction)** | ข้อศอกระดับเอว กางออก **ไม่เกิน `20°`** | กางแขน/ยกไหล่ หรือศอกสูงกว่าเอว | `11_Ergonomic_Lecture_2566` p1; `04_Ergo_MU` p5 |
| **มุมข้อศอก (Forearm–Upper Arm Angle)** | ปลายแขนขนานพื้น (มุมข้อศอก **`>= 60°`**, เหมาะสม ~`90°`) | งอข้อศอกแคบจนมุมน้อยกว่า `60°` | `11_Ergonomic_Lecture_2566` p1 |
| **มือและข้อมือ (Hand & Wrist)** | ข้อมือตรงแนวเดียวกับปลายแขน, ฝั่งนิ้วก้อยต่ำกว่าฝั่งนิ้วโป้งเล็กน้อย | ฝ่ามือขนานพื้นหรือข้อมืองอ/บิด (`wrist flexion / hyperextension`) | `11_Ergonomic_Lecture_2566` p1; `04_Ergo_MU` p7 |
| **ระยะสายตาถึงจุดทำงาน (Viewing Distance)** | ประมาณ **`27 cm`** (ตาม `Ans_57_Ergo` Q9; ในตำราทั่วไปมัก `30–40 cm`) | ก้มใกล้จนเกิด eye fatigue และ kyphosis | `Ans_57_Ergo` Q9 |
| **พนักเก้าอี้ผู้ป่วย — ฟันบน (Maxilla)** | **`Supine`** เกือบขนานพื้น + **`Chin-up`** (จมูกระดับเดียวกับคาง) + ไฟเหนือ **หน้าอก** | เงยไม่พอ หรือเอาไฟไปใกล้ใบหน้า | `11_Ergonomic_Lecture_2566` p2 |
| **พนักเก้าอี้ผู้ป่วย — ฟันล่าง (Mandible)** | พนักเก้าอี้ยกขึ้นประมาณ **`15°`** + **`Chin-down`** (จมูกสูงกว่าคาง) + ไฟเหนือ **ศีรษะ** | ปรับคางเงย (`chin-up`) ในฟันล่าง (**จุดหลอก Q33 & Q38!**) | `11_Ergonomic_Lecture_2566` p2; `Ans_57_Ergo` Q33, Q38 |
| **การหัน/เอียงศีรษะผู้ป่วย** | **ไม่เกิน `45°`** ซ้ายหรือขวา | ปล่อยให้หมอเอียงคอ/บิดตัวแทนการหันศีรษะคนไข้ | `11_Ergonomic_Lecture_2566` p2 |
| **ความสูงปากผู้ป่วย** | เมื่ออ้าปาก **ต่ำกว่าระดับข้อศอกทันตแพทย์เล็กน้อย** | ปากสูงกว่าศอก → ทำให้หมอต้องยกไหล่/กางแขน | `11_Ergonomic_Lecture_2566` p2 |
| **High-Speed vs Low-Speed RPM** | High-speed (airotor): **`300,000–500,000 rpm`** (มีน้ำ); Low-speed: **`100–40,000 rpm`** (ไม่มีน้ำ) | สับสนก้าน `FG` (`1.60 mm`, `314`) กับ `RA/CA` (`2.35 mm`, `204`) | `06_Handpiece_Handout_AjKomsan` p16; `07_Dental_Bur` p9 |
| **High Power Suction** | ลม **`10 ft³/min (CFM)`**, แรงดูดปลายท่อ **`5 inHg` (นิ้วปรอท)** | ทิ้งของแข็งที่กรองแล้วลงท่อน้ำทิ้งโดยไม่ทำลายเชื้อ | `10_Dental_Unit` p36 |

---

## 4. Checklist เร่งด่วนสำหรับ `Ans_57_Ergo` (อัตนัย 6 ข้อ + ปรนัยที่ห้ามพลาด)

### อัตนัย 6 ข้อ (อ.นามรัฐ 1 ข้อ + อ.คมสัน 5 ข้อ)
- [ ] **อัตนัย 1 (ประโยชน์ของ Mouth Mirror)**: (1) มองแบบ **indirect vision** ในมุมที่มองตรงไม่ได้ (2) **สะท้อนแสง**ไปยังจุดทำงาน (illumination) (3) **ดึง รั้ง กั้น soft tissue** ป้องกันอันตรายจากเครื่องมือ
- [ ] **อัตนัย 2 (พื้นที่นั่งทำงานของทันตแพทย์)**: ตำแหน่ง **`7:00 – 12:00 น.`** (right-handed) เป็นพื้นที่ที่ทันตแพทย์นั่งปฏิบัติงาน และปรับเปลี่ยนมุมรอบศีรษะผู้ป่วยตามซี่ฟันที่รักษา
- [ ] **อัตนัย 3 (การนั่งที่ถูกต้อง)**: นั่งก้นชิดพนักพิง (ส่วนนูนรอง `L3`), หลังตรงไม่ค่อม, บ่าเท่ากัน, ข้อศอกแนบลำตัวระดับเอว (กาง `<= 20°`), ปลายแขนขนานพื้น, ต้นขาขนานพื้น, น่องตั้งฉากพื้น, เท้าราบพื้น (ปลายแยก `<= 30°`, ไม่วางบนขาเก้าอี้/ไม่ไขว่ห้าง), ก้มคอ `<= 15°`, ข้อมือตรง, มองเห็นได้ชัดในระยะเหมาะสม
- [ ] **อัตนัย 4 (กรอฟัน `47 buccal pit` ปรับเก้าอี้อย่างไร)**: จัดผู้ป่วย `supine` → ยก `back rest` ขึ้นเล็กน้อย (~`15°` สำหรับฟันล่าง) → จัดศีรษะ **`chin-down`** (จมูกสูงกว่าคาง) → **หันหน้าออกห่างจากทันตแพทย์เล็กน้อย** (`slightly away`, ไปทางซ้ายของผู้ป่วยเพื่อเปิดด้าน buccal ฟัน 47) → ระดับปากผู้ป่วยต่ำกว่าข้อศอกหมอเล็กน้อย → ไฟเหนือศีรษะส่องเข้าช่องปาก (visibility: direct, retraction: mirror/index finger)
- [ ] **อัตนัย 5 (ข้อควรระวังการใช้ Handpiece ที่ส่งผลต่อคนไข้)**: ตรวจ `bur` ว่าล็อกแน่นทุกครั้ง (กันกระเด็น/หลุดเข้าคอคนไข้), ใช้ **water coolant** เสมอใน high-speed (กันความร้อนทำลาย pulp), มี **`rest` และ `guard`** ป้องกันแฉลบตัดเนื้อเยื่ออ่อน (ห้าม `rest` ข้าม arch แบบไม่มั่นคง), ระวังแรงกด/เสียง/ละออง aerosol & air-water suck-back (ดูดกลับ), ควบคุมการติดเชื้อ (sterile handpiece ทุกเคส), ระวังด้ามกรอตกกระแทก/คลายเกลียว
- [ ] **อัตนัย 6 (ระบบสำคัญของยูนิต 9 ระบบ)**: (1) ระบบผลิตอากาศอัด (2) ระบบปรับปรุงคุณภาพอากาศอัด (3) `Junction Box` (4) ระบบอ่างบ้วนปากและน้ำลงถ้วย (5) ระบบดูดน้ำลายและของเสีย (6) เก้าอี้คนไข้และเก้าอี้ผู้ปฏิบัติงาน (7) ระบบแสงสว่าง (8) ระบบควบคุมการทำงานของด้ามกรอฟัน (9) ด้ามกรอฟัน

### ปรนัยที่ออกสอบบ่อยที่สุด (Rapid Check)
- [ ] **Q1**: สาเหตุอาการปวดกล้ามเนื้อจากการทำงาน → **`Microtrauma`** (การบาดเจ็บเล็ก ๆ สะสม)
- [ ] **Q2**: ความหมาย Ergonomics → ศาสตร์ที่เกี่ยวกับคนและงาน รวมถึงปัจจัยที่มีผลต่อการใช้พลังงานของมนุษย์อย่างมีประสิทธิภาพ (`ergon = work, nomos = law`)
- [ ] **Q3**: ก้มตัวนาน ๆ → **`Kyphosis`** (แอ่น = `Lordosis`, เอี้ยวข้าง = `Scoliosis`)
- [ ] **Q4**: วัดขอบเขตจำกัดร่างกาย (Anthropometrics) → **ปรับอุปกรณ์และสิ่งแวดล้อมให้เข้ากับร่างกาย** (`fitting the task to the person`)
- [ ] **Q5–Q6**: วางต้นแขนด้านข้างลำตัว ศอกเลยลำตัวเล็กน้อย / เท้าขนานพื้น ปลายห่างไม่เกิน **`30°`**
- [ ] **Q11**: ถ้ารู้ตัวว่าก้มมากเกิน → **เลื่อนคนไข้ขึ้นมาทาง `head rest` + ให้เงยหน้า** (`chin-up` ในบริบทฟันบน; ตรวจบริบทซี่ฟันเสมอ!)
- [ ] **Q13**: การจัดผู้ป่วยก่อนเอนนอน → นั่ง **ก้นชิดพนักรองหลัง** ก่อนเอนตัว (กันหลังคนไข้ไถล/คอพับ)
- [ ] **Q20**: คำนวณ **`Edge angle`** เมื่อ `Clearance = 30°`, `Rake = -25°` → `90 - 30 - (-25) =` **`85°`**!
- [ ] **Q22**: กรอ `occlusal` แคบ `gingival` กว้าง → **`Pear-shaped`** bur (เช่น `#330 / #332`)
- [ ] **Q25**: ข้อใด **ไม่ใช่** หน้าที่ของนิ้ว → **`Forcing`** (เฉลยตาม `Ans_57_Ergo`; *เทียบความต่างสไลด์ อ.สุนีย์ ในบทที่ 03!*)
- [ ] **Q29–Q30**: กรอ **`36 O`** → จับปกติ–ยาวตามตำแหน่งฟันหลัง และ **`rest` บนฟันซี่ข้างเคียงใน arch เดียวกัน (`35 O`)** (ไม่ใช่ `32`!)
- [ ] **Q32**: การกรอฟันที่ถูกต้อง → **A & C**: `control` นิ้วโดยดึงเข้าหามือ + หัว **`bur` ตั้งฉากกับจุดที่กรอ** (ไม่ใช่ control เฉพาะข้อมือเท่านั้น!)
- [ ] **Q33**: ข้อใด **ไม่ถูกต้อง** → *"ผู้ป่วยควรเงยหน้าเสมอ ไม่ว่าจะวางอุปกรณ์ตำแหน่งไหน"* (ผิด! ฟันล่างต้อง `chin-down`)
- [ ] **Q39–Q43 (อ.สมดุลย์ — ข้อใหม่)**: `SCM` ตึง → `Forward head posture`; `Rhomboid` ตึง → `Scapula retraction + downward rotation` และปวดร้าวไป `trapezius`/คอ; `Iliopsoas` ตึง → `Anterior pelvic tilt → Lumbar hyperlordosis` (ยืด/คลายด้วยท่า **hip extension** เช่น `Bridge pose` ไม่ใช่ `Child's pose` ที่งอสะโพก!)

---

> [!TIP]
> **ลำดับการอ่านทบทวนแนะนำ (Exam Study Flow)**
> 1. อ่าน `แผนผังลำดับการเรียน` และตาราง Cheat-Sheet ด้านบนให้แม่นตัวเลขทุกตัว (`15°`, `20°`, `30°`, `45°`, `60°`, `L3`, `7:00–12:00`, `10 CFM / 5 inHg`)
> 2. เก็บบทที่ 01 เน้น **ภาพจริง 5 ภาพ** (`MSD spine`, `Ideal patient positioning`, `Sitting variations`, `4-handed zones`, `Forward head 5.4→19.5 kg`) + หัวข้อใหม่อ.สมดุลย์ (`SCM / Rhomboid / Iliopsoas`)
> 3. เก็บบทที่ 02 เน้น **ภาพจริง 6 ภาพ** + **`06_Handpiece_Handout_AjKomsan`**, **สูตร `Edge angle`**, **`ISO 6360` (`806 314 168 534 014`)**, **Handpiece maintenance**, และ **9 ระบบยูนิต**
> 4. ปิดท้ายด้วยบทที่ 03 เน้น **ภาพจริง 3 ภาพ** + **`08_Finger_Posture_Slides` (4 เสา, 4 ทิศทางแรง)** และลุยข้อ **`Ans_57_Ergo` + Distractor Analysis** ทุกข้อ
