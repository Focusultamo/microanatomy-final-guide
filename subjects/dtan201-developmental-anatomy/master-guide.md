# DTAN201 — Developmental Human Anatomy (Master Guide)

> [!IMPORTANT]
> **ขอบเขตเนื้อหาและแหล่งอ้างอิง (Strict Source Grounding)**
> คู่มือสรุปเข้มชุดนี้อ้างอิง **เฉพาะ** จากเอกสาร 8 ไฟล์ในคลังวิชา `DTAN201 / DTIP242` ได้แก่:
> `01_Circulatory`, `03_Digestive_2568`, `04_Urogenital`, `05_Limbs_2568`, `06_Nervous_System`, `07_Special_Sense`, `Ans_57_Dev_Final` และ `Embryo_Dt57_Extra`
> พร้อมภาพสไลด์จริงคัดสรร **14 ภาพ** (`ch01` 5 ภาพ · `ch02` 4 ภาพ · `ch03` 5 ภาพ) จัดวางแบบ **งอกเงยความรู้ 3 ขั้น** (`จุดเริ่มต้น & Germ Layer → ไล่การเปลี่ยนแปลงทีละขั้นคู่ภาพสไลด์จริง → ความผิดปกติแต่กำเนิด & จุดหลอกข้อสอบ`)

> [!WARNING]
> **หมายเหตุสำคัญเรื่องไฟล์ที่ขาดหาย (Missing Lecture 2)**
> ในโฟลเดอร์ Google Drive ต้นฉบับ **ไม่พบไฟล์สไลด์บรรยาย Lecture 2: Development of the Respiratory System** (อ.ทวีพงศ์ / พี่เปา) จึงไม่มีบทสรุปเต็มของระบบหายใจในชุดนี้ อย่างไรก็ตาม ในไฟล์ข้อสอบเก่า `Ans_57_Dev_Final` (ข้อ 21–32) มีบันทึกหัวข้อและเฉลยบางส่วนของระบบหายใจไว้ ซึ่งได้แยกแสดงเป็น **กล่องอ้างอิงเฉพาะจากข้อสอบเก่า** ในหัวข้อ 4.2 ด้านล่างเพื่อความโปร่งใสและป้องกันจุดบอดก่อนสอบ

---

## แผนผังลำดับการเรียน (Learning Path)

เรียนแบบ **งอกเงยจากฐานราก → ระบบอวัยวะ → ความผิดปกติแต่กำเนิด** เพื่อไม่ให้จำแยกชิ้นโดยไร้แกนเวลา:

```mermaid
flowchart LR
    S1["ขั้นที่ 1: รากฐานสัปดาห์ที่ 3-4 (Germ Layers, Folding, Neurulation, Urogenital Ridge)"] --> S2["ขั้นที่ 2: ระบบหัวใจและทางเดินอาหาร (บท 01: 5 ภาพสไลด์)"]
    S2 --> S3["ขั้นที่ 3: ระบบไต-สืบพันธุ์และรยางค์ (บท 02: 4 ภาพสไลด์)"]
    S3 --> S4["ขั้นที่ 4: ระบบประสาทและอวัยวะรับสัมผัส (บท 03: 5 ภาพสไลด์)"]
    S4 --> S5["ขั้นที่ 5: เชื่อมกลไกสู่ Congenital Anomalies และถอดรหัส Ans_57_Dev_Final"]
```

| ลำดับขั้น | ช่วงเวลา / แกนความรู้ | สิ่งที่ต้องต่อยอดได้ก่อนข้ามบท | ไฟล์ที่ต้องเปิด |
| :---: | :--- | :--- | :--- |
| **ขั้นที่ 1 (Foundation)** | สัปดาห์ที่ 3–4 (`Folding` & `Germ Layers`) | แยกให้ขาดว่า `Surface Ectoderm`, `Neuroectoderm`, `Neural Crest`, `Paraxial`, `Intermediate`, `Lateral Plate (Somatic/Splanchnic)`, `Endoderm` สร้างอะไร | หน้านี้ (`Master Guide` หัวข้อ 1–3) |
| **ขั้นที่ 2 (Organ System I)** | Circulatory (`D20–หลังคลอด`) & Digestive (`Wk 3–ปลายครรภ์`) | `Heart tube → looping → septation`, `spiral ridge` (`TGV`), `Aortic arches 1–6` & `RLN`, `Cardinal veins/IVC`, `Gut 270° CCW` & `Pectinate line` | [01_Circulatory_and_Digestive_Development.md](chapters/01_Circulatory_and_Digestive_Development.md) (**5 ภาพ**) |
| **ขั้นที่ 3 (Organ System II)** | Urogenital (`Wk 3–12`) & Limbs (`Wk 4–8`, `2–3 ปีหลังคลอด`) | 3 ระยะไต (`Pronephros → Mesonephros → Metanephros`), `TDF/MIS/TH`, `WD` vs `MD`, `AER/Fgf` vs `ZPA/Shh`, `Limb rotation 90°`, `Hypaxial`, `Critical day 24–36` | [02_Urogenital_and_Limb_Development.md](chapters/02_Urogenital_and_Limb_Development.md) (**4 ภาพ**) |
| **ขั้นที่ 4 (Organ System III)** | Nervous (`ปลาย Wk 3–เดือน 4`) & Special Senses (`Wk 4–6 wk หลังคลอด`) | `Neurulation (D26/28)`, `3→5 brain vesicles & cavities`, `Alar vs Basal & 7 columns`, `Olfactory/Otic = surface ectoderm`, `Eye germ layers`, `Lingual papillae`, `Ear & pharyngeal arch/pouch/cleft` | [03_Nervous_System_and_Special_Senses_Development.md](chapters/03_Nervous_System_and_Special_Senses_Development.md) (**5 ภาพ**) |
| **ขั้นที่ 5 (Exam Mastery)** | เชื่อม **กลไกที่พัง → ความผิดปกติ** | จับคู่คำถามลูกศรและ Distractors จาก `Ans_57_Dev_Final` (`Q1–Q20`, `Q34–Q50`) + `Embryo_Dt57_Extra` และรับทราบขอบเขตข้อ `Q21–Q32` (Respiratory ที่ขาดสไลด์) | หน้านี้ (หัวข้อ 4–5) + `ขั้นที่ 3` ท้ายทุกหัวข้อในบท 01–03 |

---

## 1. แผนผังลำดับเวลาการเจริญของอวัยวะ (Master Organogenesis Timeline)

แผนภาพสรุปช่วงเวลาสำคัญ (สัปดาห์ที่ 3 ถึงหลังคลอด) เฉพาะเหตุการณ์ที่ระบุในเอกสารประกอบการสอน `DTAN201`

```mermaid
flowchart LR
    W3["Week 3: Folding + Neurulation + Urogenital ridge"] --> W4["Week 4: Neuropores (D26, D28) + Pronephros + Limb buds + Eye/Ear/Nose placodes + Foregut dilation"]
    W4 --> W5["Week 5: Metanephros + Gonad indifferent + Hand/Foot plates + Esophagus occluded + Tongue + Rhombic lip"]
    W5 --> W6["Weeks 6-7: Midgut 1st 90 CCW + Limb rotation 90 deg + Testis (+TDF) + Eyelids fuse + Hand rays/notches"]
    W6 --> W8["Weeks 8-9: Cloacal membrane ruptures + Metanephros functions (Wk9) + Esophagus recanalizes + Lingual papillae"]
    W8 --> W10["Weeks 10-12: Midgut 2nd/3rd 90 CCW + Ovary (-TDF) + Ext. genitalia complete + Taste buds + Ossification 1 deg"]
    W10 --> LATE["Late Fetal to Postnatal: Eyelids open (7mo) + Meatal plug (8mo) + Tympanic cavity (9mo) + Carpal (1yr) + Lacrimal (6wk)"]
```

### ตารางไทม์ไลน์เปรียบเทียบแยกตามระบบ (Cross-System Quick Timeline)

| ช่วงเวลา | Nervous & Special Senses | Circulatory & Digestive | Urogenital & Limbs |
| :--- | :--- | :--- | :--- |
| **สัปดาห์ที่ 2–3 (2nd–3rd wk)** | `Notochord` ชักนำเกิด `neural plate` → `neural groove`/`fold` → `neural tube` (ปลายสัปดาห์ที่ 3) | สัปดาห์ที่ 2: ท่อหัวใจคู่ผนังบางใต้ pharynx (`01_Circulatory` p35); `Cephalocaudal` & `lateral folding` (3rd–4th wk) สร้าง `primitive gut tube` | เกิด `intermediate mesoderm` → `urogenital ridge` |
| **วันที่ 24–36 (Day 24–36)** | `Anterior neuropore` ปิด **day 26**, `Posterior neuropore` ปิด **day 28** | วันที่ 25: ท่อหัวใจรวมเป็นห้องเดียว เริ่มสูบฉีด (`truncus arteriosus`) | **Critical period** ของความผิดปกติรยางค์ (`limbs`) ถ้าได้รับ teratogen |
| **สัปดาห์ที่ 4 (4th wk)** | `Alar`/`basal plates` ในไขสันหลัง; `Olfactory placode` & nasal prominences; `Optic cup` (retina); `Otic placode`/`vesicle` | Heart looping รูป S-curve; `Oropharyngeal membrane` สลาย; `Stomach` พองเป็น fusiform dilation ใต้ `septum transversum`; `Cloaca` เริ่มแบ่ง (4–6 wk) | **`Pronephros`** (early 4th wk, cervical); **`Mesonephros`** (late 4th–11th wk); **Forelimb (`C5–T2`) & Hindlimb (`L2–S2`, ช้ากว่า 2 วัน)**; `External genitalia` indifferent stage (4–7 wk) |
| **สัปดาห์ที่ 5 (5th wk)** | `Rhombic lip` (cerebellum); `Tongue` (`lateral lingual swellings` & `hypopharyngeal eminence`); `Pars superior/inferior` ของหูชั้นใน | Interatrial & interventricular septa เริ่มแบ่งห้อง; `Esophagus` **ตันชั่วคราว (occluded)**; `Stomach` dorsal wall โตเร็วกว่า ventral; `Midgut` ต่อ `yolk sac` ผ่าน `vitelline duct` | **`Metanephros`** เริ่มเจริญ (pelvic); **`Indifferent gonad`** (cortex + medulla); `Hand & foot plates`; `Chondrification center` (5–6 wk) |
| **สัปดาห์ที่ 6 (6th wk)** | `Olfactory receptor cells` (bipolar neurons); `Eyelid` folds; `1st pharyngeal cleft` → `external acoustic meatus` | `Midgut` ยืดตัว + herniation + หมุน **1st 90° counterclockwise**; `Urorectal septum` แบ่ง `cloaca` (4–6 wk) | `Hand plate` → `digital ray` → `digital notch` (6–7 wk) |
| **สัปดาห์ที่ 7 (7th wk)** | `Optic cup` & `primary lens fibers` ชัด (`07_Special_Sense` p12) | `Stomach` หมุน 2 แกน (7–8 wk) | **`Testis`** เจริญ (`+TDF`); `Urogenital sinus` แบ่ง 3 ส่วน (7–8 wk); **Limb rotation 90°** (upper lateral / lower medial); `Primary ossification center` (7–12 wk) |
| **สัปดาห์ที่ 8 (8th wk)** | `Eyelids` เชื่อมกัน (`conjunctival sac`); `Circumvallate`, `foliate`, `fungiform` papillae (ปลาย wk 8) | `Cloacal membrane` สลาย | `Foot plate` (7–8 wk); **`Tactile pad`** ที่ปลายนิ้ว |
| **สัปดาห์ที่ 9 (9th wk)** | — | `Esophagus` **เปิดโล่ง (recanalizes)** | **`Metanephros` เริ่มทำงาน** ขับปัสสาวะเข้า amniotic cavity |
| **สัปดาห์ที่ 10–11 (10th–11th wk)** | `Filiform papillae` (10–11 wk); `Taste buds` เริ่มปรากฏ (ปลาย 11–13 wk) | Wk 10: `Midgut` กลับเข้าช่องท้อง + **2nd 90° CCW**; Wk 11: **3rd 90° CCW** (รวม 270° CCW) | `Mesonephros` ทำงานถึง wk 11 แล้วเสื่อมปลาย wk 12 |
| **สัปดาห์ที่ 12 / เดือนที่ 2–4** | Cerebellum ฟิวส์ (`vermis` + `hemispheres`, 2 mo); Telencephalon ขยายรูป `C-shape` (4 mo) | ช่วง fetal ตอนปลาย: cecum & appendix ลงสู่ RLQ | **`Ovary`** (`-TDF`, 12th wk); **`External genitalia`** แยกเพศสมบูรณ์ (12th wk) |
| **เดือนที่ 7–9 & หลังคลอด** | เดือน 7: เปลือกตาแยก; เดือน 8: `meatal plug` สลาย; เดือน 9: mesenchyme รอบกระดูกหูสลาย; **6 wk หลังคลอด**: `lacrimal gland` ทำงาน | **หลังคลอด**: `umbilical vein` ฝ่อ, `ductus arteriosus` & `foramen ovale` ปิด (อายุ 1 ปีเห็น `fossa ovalis` ชัด) | **1 yr หลังคลอด**: primary ossification ของ `carpal bones`; **2–3 yrs หลังคลอด**: secondary ossification center |

---

## 2. ตารางแม่บท: Germ-Layer Derivatives ข้ามทั้ง 6 ระบบ

จุดออกสอบยอดนิยมที่สุดของ DTAN201 คือการถามว่า **"โครงสร้างใดเจริญมาจากเนื้อเยื่อชั้นใด"** ตารางนี้รวบรวมเฉพาะอนุพันธ์ที่ยืนยันได้จากสไลด์ทั้ง 6 บท

| Embryonic Germ Layer / Source | Circulatory & Digestive | Urogenital & Limbs | Nervous System & Special Senses |
| :--- | :--- | :--- | :--- |
| **Surface Ectoderm** | `Proctodeum` (ส่วนล่าง ⅓ ของ `anal canal` — อยู่ใต้ `pectinate line`) | **`Epithelial tissue` (ผิวหนัง) ของรยางค์** | **`Olfactory (nasal) placode`** → `olfactory epithelium` (ไม่ใช่ neuroectoderm!); **`Lingual papillae`** & taste epithelium; **`Lens`**, ผิว **`cornea`**, **`eyelid` folds**, **`lacrimal gland`**; **`Otic placode`/`vesicle`** → `membranous labyrinth`, `vestibular` & `spiral ganglia` |
| **Neuroectoderm (Neural tube / Neuroepithelium)** | — | — | `Neuroblasts` (CNS neurons), `Glioblasts` (CNS glia), `Ependymal lining`; **`Optic cup`** → `neural retina`, `RPE`, **`optic nerve (CN II)`**; **`Iris`** (`epithelium` + **`sphincter/dilator pupillae`**); **`Ciliary body`** (`epithelium` + **`suspensory ligaments`**); `Posterior pituitary` (`infundibulum`); `Olfactory bulb & tract` (2° neurons) |
| **Neural Crest Cells** | **`Cardiac neural crest`**: สร้าง `spiral orientation` ของ `truncal ridge` (แบ่ง `aorta` & `pulmonary trunk`) | **`Nerve`** ของรยางค์ (จาก neural crest ตามสไลด์) | **Cranial NC**: CN sensory ganglia (+ placode), **CN parasympathetic ganglia (NC เท่านั้น)**; **Trunk NC**: DRG, sympathetic & parasympathetic terminal ganglia; **ทั้งคู่**: `Schwann cells`, `satellite cells`, **`pia & arachnoid mater`**; **ตา**: **`choroid`**, **`sclera`**, **`anterior stroma of iris`**, **`ciliary muscle`**, `vitreous body`, `corneal mesenchyme` |
| **Ectodermal Placode** | — | — | ร่วมกับ neural crest สร้าง **`cranial nerve sensory ganglia`** (ออกข้อสอบตรงๆ!) |
| **Paraxial Mesoderm (Somite / Myotome)** | — | **Limb muscles (`hypaxial` myotome เท่านั้น!)**; **Limb `blood vessels`** (ระบุตามสไลด์ `05_Limbs_2568` หน้า 4) | **`Occipital myotome`** → กล้ามเนื้อลิ้น (`tongue muscles`) |
| **Intermediate Mesoderm** | — | **Urinary & Reproductive systems** ทั้งระบบ (`urogenital ridge` → `nephrogenic cord` + `gonadal ridge`); *ในรยางค์*: ส่งสัญญาณ **กระตุ้น (initiate)** `limb bud` เท่านั้น **ไม่ได้กลายเป็นเนื้อเยื่อแขนขา!** | — |
| **Lateral Plate Mesoderm — Somatic** | — | **Limb skeletal tissue** (appendicular bone) และ **connective tissue** ของรยางค์ | — |
| **Lateral Plate Mesoderm — Splanchnic** | **Heart tube** ทั้งหมด (`endocardial tube`, `cardiac jelly`, `myoepicardium` → atrium/ventricle/conducting system/endothelium) | — | — |
| **Mesoderm (ทั่วไป / Pharyngeal arch / Periocular)** | — | Underlying mesenchyme ของ `gonad` (`Leydig` interstitium / connective tissue — ดูหมายเหตุข้อสอบในบท 02) | **Eyelid muscles**: `orbicularis oculi`, `levator palpebrae superioris`; **Ear ossicles & muscles**: 1st arch (`Meckel's` → `malleus, incus`, `tensor tympani`), 2nd arch (`Reichert's` → `stapes`, `stapedius`), `6 auricular hillocks` (1st & 2nd arches); **`Otic capsule`** → `bony labyrinth` |
| **Endoderm** | **`Primitive gut tube`** (foregut, midgut, hindgut → esophagus ถึง superior ⅔ anal canal); **`Digestive glands`** (`liver bud`, `cystic diverticulum`/gallbladder, `dorsal & ventral pancreatic buds`); `Epithelium of urinary bladder` & most of `urethra` | `Vesical/pelvic/phallic` epithelial lining ต่อเนื่องจาก `urogenital sinus` / `hindgut` | **`1st pharyngeal pouch`** → `tympanic cavity` & **`auditory tube`** |

> [!TIP]
> **กฎเหล็กจำไว้ออกสอบ: 3 กับดัก Germ Layer ยอดฮิต**
> 1. **Olfactory placode & Otic placode = Surface Ectoderm** (ไม่ใช่ `neuroectoderm`!)
> 2. **ในลูกตา**: `Sphincter/dilator pupillae` & `suspensory ligaments` = **`Neuroectoderm`** ส่วน `Ciliary muscle`, **`Choroid` & `Sclera`** = **`Neural crest (mesenchyme)`**!
> 3. **ในแขนขา**: `Intermediate mesoderm` เป็นแค่ **ตัวสั่งงาน (signal initiator)** ไม่ได้กลายเป็นกระดูกหรือกล้ามเนื้อแขนขา!

---

## 3. สัญญาณชีวโมเลกุลและตัวควบคุมการเจริญ (Key Signaling Molecules & Switches)

รวบรวมเฉพาะโมเลกุล/โครงสร้างควบคุมที่ปรากฏจริงในสไลด์ `DTAN201`

| โครงสร้าง / ตัวควบคุม | โมเลกุล / ฮอร์โมน | บทบาท / ผลลัพธ์ | ความผิดปกติเมื่อบกพร่อง |
| :--- | :--- | :--- | :--- |
| **`AER` (Apical Ectodermal Ridge)** | **`Fgf-4, -8, -9, -10`** | คุม **proximodistal axis** (ความยาวรยางค์) รักษา mesenchyme ใกล้เคียงให้ยังไม่ differentiate | รยางค์สั้น / ขาดส่วนปลาย (`meromelia`, `amelia`) |
| **`ZPA` (Zone of Polarizing Activity)** | **`Sonic hedgehog (Shh)`** (+ ภาพสไลด์แสดง `Retinoic Acid` & `Hox genes`) | อยู่ด้าน **caudal** ของ limb bud คุม **craniocaudal axis** (ความหนาและลำดับนิ้ว) | ความผิดปกติของการเรียงนิ้วตามแกนหน้า–หลัง / นิ้วเกินแบบ mirror-image (ดังภาพปลูกถ่าย ZPA ในสไลด์ `05_Limbs_2568` หน้า 8) |
| **`Notochord`** | Induction signal (ไม่ระบุชื่อโปรตีนในสไลด์) | ชักนำ dorsal ectoderm → **`neural plate`** (เริ่ม neurulation) | Neurulation ผิดปกติ |
| **`Cardiac neural crest`** | Cell migration | บังคับ `truncal ridge` ให้หมุนเป็นเกลียว (**`spiral orientation`**) | **`Transposition of the Great Vessels (TGV)`** (aorta หน้า, PA หลัง) |
| **`Optic vesicle`** | Induction signal | ชักนำ surface ectoderm → **`lens placode`** | — |
| **Y chromosome (`SRY`)** | **`TDF` (Testis-determining factor)** | กระตุ้น medulla ของ indifferent gonad → **`testis`** (หากไม่มี `-TDF` → `ovary`) | — |
| **`Sertoli cells` (`sustentacular cells`)** | **`MIS` (Müllerian-inhibiting substance)** | **ยับยั้ง** `paramesonephric (Müllerian) duct` ในเพศชาย (เหลือเป็น `apex of testis`) | — |
| **`Leydig cells` (`interstitial cells`)** | **`Testosterone` (`TH`), `Androstenedione`** | ส่งเสริม `mesonephric (Wolffian) duct` พัฒนาเป็นท่อสืบพันธุ์เพศชาย | — |
| **Gustatory sensory nerve fibers** | **`CN VII`, `CN IX`, `CN X`** | รักษาสภาพ (`maintenance`) ของ **`taste buds`** | — |

---

## 4. คลังวิเคราะห์แนวข้อสอบเก่า (`Ans_57_Dev_Final` & `Embryo_Dt57_Extra`)

ไฟล์ `Ans_57_Dev_Final.txt` เป็นแนวข้อสอบปลายภาค 2/2568 (DTMU57, ปรนัย 50 ข้อ) และ `Embryo_Dt57_Extra.txt` เป็นกระดาษโน้ตสรุปโจทย์เก่า ตารางด้านล่างรวม **จุดหลอก (Exam Traps)** ที่ตรวจสอบเทียบกับภาพสไลด์จริงทุกข้อแล้ว

### 4.1 ตารางถอดรหัสข้อสอบสำคัญและจุดหลอก (`Q1–Q20`, `Q34–Q50`)

| หัวข้อ | ข้อสอบ / ประเด็นจาก `Ans_57_Dev_Final` | คำตอบที่ถูกต้อง (Grounded) | กับดัก / Distractor ที่ต้องระวัง |
| :--- | :--- | :--- | :--- |
| **Nervous** | **Q1**: Cavity ใน `mesencephalon` | **`Cerebral aqueduct`** | สับสนกับ `3rd ventricle` (`diencephalon`), `4th ventricle` (`pons/upper medulla`) |
| **Nervous** | **Q2**: ทั้ง `neural crest` + `ectodermal placode` | **`Cranial nerve sensory ganglia`** | `CN parasympathetic ganglia` มาจาก **neural crest เท่านั้น**; `DRG`/sympathetic มาจาก trunk neural crest |
| **Nervous** | **Q3**: การติดเชื้อใดทำลายสมองน้อยสุด | **`Normal flu`** | `Zika`, `Chickenpox`, `Mercury`, `Whooping cough` ล้วนอยู่ในสไลด์หน้า 21 |
| **Nervous** | **Q4**: อะไรเจริญจาก `metencephalon` | **`Pons`** (และ cerebellum) | `Medulla` = `myelencephalon`, `Thalamus` = `diencephalon` |
| **Nervous** | **Q5**: กลายเป็น `ventral motor root` | **Elongation of axons of neurons in `basal plate`** | `Alar plate` = sensory; `spinal ganglion` central process = dorsal sensory root |
| **Nervous** | **Q6**: `Vermis` & `cerebellar hemisphere` | **Dorsolateral part of `alar plate` of `metencephalon`** | หลอกสลับ `basal` vs `alar` และ `telencephalon`/`mesencephalon` vs `metencephalon` |
| **Special Senses** | **Q7**: `Merkel's [Meckel's] cartilage` (1st arch) | **`Malleus & incus`** (`D`: A, B) | `Stapes` มาจาก **`Reichert's cartilage`** (2nd arch) |
| **Special Senses** | **Q8**: ข้อใดมาจาก `neuroectoderm` | **`Epithelium of iris`** (`B`) | ตัวเลือกอื่นเป็นของ surface ectoderm / neural crest |
| **Special Senses** | **Q9**: `Auditory tube` เจริญจากอะไร | **`1st pharyngeal pouch`** (`E`) | หลอกด้วย `1st pharyngeal cleft` (=`EAM`), `1st arch` (=กระดูกหู/กล้ามเนื้อ) |
| **Special Senses** | **Q10**: `Dorsum of nose` (external nose) | *สไลด์หน้า 4 ระบุเพียง `Medial & lateral nasal prominences`* | ตรวจสอบภาพจริง `07_Special_Sense` หน้า 4 แล้ว ไม่มีข้อความพิมพ์ระบุ `dorsum of nose` โดยตรง (ภาพแสดง `nasomedial` อยู่แนวกลางและ `nasolateral` อยู่ด้านข้างในสัปดาห์ 6–7) โปรดอ้างอิงคำบรรยายอาจารย์ |
| **Special Senses** | **Q11**: ข้อใด **ไม่ได้** มาจาก `neuroectoderm` | **`Choroid`** (`C`) | กับดักหนัก! **`Sphincter pupillae`** และ **`suspensory ligament`** **เป็น `neuroectoderm`**! |
| **Special Senses** | **Q12**: ข้อใด **ไม่พบ** taste placode/buds | **`Filiform` papillae** (`A`) | **`Palate`, `epiglottis`, `fungiform`, `palatoglossal arches`** ล้วนมี taste buds |
| **Special Senses** | **Q13**: ข้อใดผิด | **`Olfactory placode` จาก `neuroectoderm`** (`B`, ผิด!) | ที่ถูกคือ **`surface ectoderm`**! ตัวเลือกอื่นถูกทั้งหมด |
| **Circulatory** | **Q14**: `Internal iliac artery` | **`Proximal part of umbilical artery`** (`C`) | `Vitelline a.` → GI arteries (`SMA`/`IMA`); distal umbilical a. → ฝ่อ/ligament |
| **Circulatory** | **Q15**: `Sinus venarum cavarum` | **`Right horn of sinus venosus`** (`A`) | `Left horn` → `oblique vein of Marshall` |
| **Circulatory** | **Q16**: `Left brachiocephalic vein` | **`Oblique anastomosis`** (`E`, ระหว่าง ant. cardinal v.) | หลอกว่าเป็น `left anterior cardinal vein` เฉยๆ |
| **Circulatory** | **Q17**: `Pars membranacea septi` | **`Bulbus cordis` + `Endocardial cushion`** | ตรวจสอบภาพสไลด์ `01_Circulatory` หน้า 21 ชัดเจนแล้ว: เกิดจาก **3 ชิ้น** คือ **`right bulbar ridge` + `left bulbar ridge` + `fused endocardial cushions`** (ข้อสอบมีทั้ง `B` และ `D`) |
| **Circulatory** | **Q18**: `Arch of azygos vein` | **`Right posterior cardinal vein`** (`A`, proximal part) | — |
| **Circulatory** | **Q19**: `Renal vein` | **`Right subsupracardinal anastomosis`** (`B`, ตามป้ายในสไลด์หน้า 33 ภาพ C) | ภาพ C เขียน `+ right renal vein` ไว้ใต้ `Renal segment of IVC (subsupracardinal anastomosis)` ส่วน `left renal v.` เกี่ยวข้องกับ `subcardinal + supracardinal anastomosis` (ดูคำหลอก `cranial`/`caudal` ในบท 01!) |
| **Circulatory** | **Q20**: `Renal segment of IVC` | **`Right subsupracardinal anastomosis`** (`D`, ยืนยันจากภาพสไลด์ `01_Circulatory` หน้า 33 ภาพ C!) | กับดักหนัก! **`B. Right subcardinal vein`** คือ **`Prerenal segment of IVC`**, **`C. Right supracardinal vein`** คือ **`Postrenal segment of IVC`** และ **`A. Right vitelline vein`** คือ **`Hepatic segment`**! |
| **Digestive** | **Q34**: อวัยวะใด **ไม่หมุน** | **`Esophagus`** (`A`) | `Stomach` หมุน 2 แกน; `midgut` หมุน 270° CCW |
| **Digestive** | **Q35**: ข้อใดผิด | **`Rotation of midgut 270° clockwise`** (`A`, ผิด!) | ต้องเป็น **`counterclockwise` (ทวนเข็มนาฬิกา)**! |
| **Digestive** | **Q36**: ข้อใดถูก | **`Perineum` = จุดเชื่อมระหว่าง `cloacal membrane` & `urorectal septum`** (`D`) | หลอกว่า ventral mesentery โตช้ากว่า dorsal (จริงๆ **ผนัง ventral ของ stomach** ที่โตช้ากว่า dorsal, และ vitelline duct สลายหมด) |
| **Digestive** | **Q37**: เจริญมาจากทั้ง **foregut & midgut** | **`Duodenum`** (`C`) | `Midgut` เริ่มใต้จุดเปิดของ bile duct เข้า `duodenum` |
| **Digestive** | **Q38**: `Vitelline artery` ผิดปกติกระทบอะไร | **`Duodenum`** (`E`, ตามเฉลยในไฟล์ `Ans_57_Dev_Final`!) | *หมายเหตุ*: `Embryo_Dt57_Extra` เขียน `vitelline a. - Ascending colon` คู่กับ `duodenum` ด้วย — เพราะ `SMA/vitelline a.` เลี้ยงกลุ่ม `midgut` ทั้งหมด (distal duodenum ถึง proximal ⅔ transverse colon) |
| **Limbs** | **Q39**: Regulator ของ `proximodistal axis` | **`AER`** (`A`, `Fgf-4,-8,-9,-10`) | `ZPA` (`Shh`) คุม `craniocaudal axis` |
| **Limbs** | **Q40**: ข้อความใดถูกเกี่ยวกับการพัฒนาแขน | **`E. ถูกมากกว่า 1 ข้อ`** (`A`: `hypaxial`, `B`: `endochondral`, `D`: `vein superficial` กว่า artery) | C หลอกว่า `supinator` มาจาก **epaxial** (ที่ถูกคือ **dorsal mass ของ `hypaxial`**!) |
| **Limbs** | **Q41**: สัปดาห์ใดรับ teratogen → `meromelia` | **ความคลุมเครือในไฟล์เฉลย!** `Ans_57_Dev_Final` เขียน `1-3 (Ans? ไม่ชัวร์)` และโน้ต `Embryo_Dt57_Extra` เขียน `5-7` | **ยึดหลักสไลด์ `05_Limbs_2568` หน้า 23**: **Critical point = วันที่ 24–36 หลังปฏิสนธิ** (ปลายสัปดาห์ที่ 4 ถึงต้นสัปดาห์ที่ 6!) |
| **Limbs** | **Q42**: Cellular process → `syndactyly` | **`Cellular apoptosis`** (`C`, เมื่อล้มเหลวทำให้นิ้วติดกัน) | หลอกเป็น `necrosis`, `migration`, `differentiation` |
| **Limbs** | **Q43**: เจริญเป็นแขนขา **ยกเว้น** | **`Intermediate mesoderm`** (`A`) | มีบทบาทแค่ **กระตุ้น** ให้เกิด limb bud |
| **Limbs** | **Q44**: สิ่งแรกที่เจริญเป็นแขน (ในตัวเลือก) | **`Hand plate`** (`C`, 5th wk) | ลำดับ: `hand plate` → `digital ray` → `digital notch` → `tactile pad` |
| **Limbs** | **Q45 (ชุด Limbs)**: ข้อใดผิดเรื่อง `rotation` | **`Extensor` ของ `hindlimb` อยู่ทาง `posterior`** (`C`, ผิด!) | ขาหมุน **medially 90°** → `extensor` อยู่ทาง **`anterior`**! |
| **Urogenital** | **Q45 (ชุด Urogenital, เลขซ้ำ!)**: `Ureter <- Y <- X (no adult derivative)` | `X` = `pronephros` (cervical), `Y` = **`mesonephric / Wolffian duct`** (`C`) | หลอก `X` = upper thoracic (`mesonephros`), หลอก `Y` = `uterus` (`paramesonephric`) |
| **Urogenital** | **Q46**: ข้อใดพัฒนาจาก Structure เดียวกัน | **`Ureter` + `Seminal gland`** (`B`, เชื่อมโยงผ่าน `mesonephric duct` ตามสไลด์!) | `Straight tubule` (seminiferous cord) ≠ `Straight collecting tubule` (ureteric bud); `Leydig` ≠ `Sertoli`; `Uterus` ≠ `Urethra` |
| **Urogenital** | **Q47**: `urogenital sinus -> X -> Y -> membranous urethra` | `Y` = **`pelvic part`** (พบทั้งชายและหญิง → หญิงเป็น `urethra`, ชายเป็น `prostatic` + `membranous urethra`) | — |
| **Urogenital** | **Q48**: `X <- (-TDF) Y (+TDF) -> Z --- penile urethra` | `Y` = `urethral folds` → `Z` = **`body of penis`** (`D`) | หลอก `X` = `glans clitoris` (อันนั้นมาจาก `primordial phallus`!) |
| **Urogenital** | **Q49**: `Rete testis <- Z <- Y -> X` | `Y` = `gonadal cord`; เป็น `seminiferous cord/rete testis` เมื่อ **`+TDF`** (`E`) | สลับ `MIS` vs `Testosterone` vs **`TDF`** |
| **Urogenital** | **Q50**: `Z` สร้าง `Hormone Y` ยับยั้ง `X` เป็น `apex of testis` | `Z` = `Sertoli cell`, `Y` = **`MIS`**, `X` = **`paramesonephric duct`** → ในหญิงกลายเป็น **`uterus`** (`C`) | `D. Interstitial cell` (`Leydig`) สร้าง Testosterone ไม่ใช่ MIS! |

### 4.2 กล่องอ้างอิงเฉพาะข้อสอบเก่า: Respiratory System (ไม่มีไฟล์สไลด์ Lecture 2 ใน Drive)

> [!WARNING]
> ข้อมูลด้านล่างคัดมาจาก **ข้อความคำถามในไฟล์ `Ans_57_Dev_Final` ข้อ 21–32 เท่านั้น** เนื่องจากไม่พบไฟล์บรรยาย Lecture 2 ในโฟลเดอร์ต้นฉบับ จึงไม่ถือเป็นบทสรุปเต็มและไม่มีการเติมข้อมูลนอกเหนือจากไฟล์
> - **Q21**: `T-shaped of larynx` — ตัวเลือกที่ปรากฏ: `Arytenoid swelling`
> - **Q22**: ระยะของปอดที่เริ่มแลกเปลี่ยนแก๊ส vs เริ่มสร้าง surfactant — ตัวเลือก: `Pseudoglandular`, `Canaliculi`, `Terminal sac`
> - **Q23**: `Larynx` เริ่ม `recanalize` สัปดาห์ใด — ตัวเลือกที่ปรากฏ: `10 week`
> - **Q24**: `Hypobrachial eminence` — ตัวเลือก: `Epiglottis`, `Thyroid cartilage`, `Cricoid cartilage`
> - **Q25**: `Trachealis muscle` — ตัวเลือก: `splanchnic myotome`, `occipital myotome`, `ectomesenchyme` ฯลฯ
> - **Q26**: `Malformation of Tracheoesophageal` — ตัวเลือก: `Pneumositis`, `Trachea atresia`, `Polyhydramnios`
> - **Q27**: แบ่งปอด 17 ครั้งได้อะไร — ตัวเลือกที่ปรากฏ: `Respiratory bronchioles`
> - **Q28**: `Vomeronasal organ of Jacobson` (`Voronasal` ในไฟล์) — ตัวเลือกที่ปรากฏ: `Ectoderm`
> - **Q32**: อะไรพัฒนาแบบ `monopodeal branching` — ตัวเลือก: `Primary / Secondary / Tertiary bronchus`

*(ข้อ 29–31 และ 33 เว้นว่างในไฟล์ `Ans_57_Dev_Final`)*

---

## 5. สารบัญบทเรียนและภาพสไลด์จริงประจำบท (Study Route & Figure Index)

| ลำดับ | บทเรียน | ไฟล์อ้างอิงหลัก | ภาพสไลด์จริงที่ฝังในบท | ประเด็นต้องเก็บให้ได้ 100% |
| :---: | :--- | :--- | :---: | :--- |
| **01** | **Circulatory & Digestive Development** | `01_Circulatory`, `03_Digestive_2568` | **5 ภาพ** | Heart tube looping & septation, `TGV`/`TOF`/`ASD`/`PDA`/`Coarctation`, Aortic arches 1–6 & `RLN`, Cardinal veins & IVC (`Q20` subsupracardinal!), Fetal shunts, Foregut/Midgut/Hindgut, `270° CCW` rotation, `pectinate line` |
| **02** | **Urogenital & Limb Development** | `04_Urogenital`, `05_Limbs_2568` | **4 ภาพ** | Pronephros/Mesonephros/Metanephros, Dual origin ไต, `TDF`/`MIS`/`Testosterone`, Wolffian vs Müllerian, External genitalia, `AER`/`Fgf` vs `ZPA`/`Shh`, Rotation 90°, Hypaxial, Limb anomalies |
| **03** | **Nervous System & Special Senses** | `06_Nervous_System`, `07_Special_Sense` | **5 ภาพ** | Neurulation (D26/28), 5 brain vesicles & cavities, Neural crest vs placode, Alar vs Basal & 7 columns, Olfactory/Otic = surface ectoderm, Eye germ layers, Lingual papillae, Ear (Meckel's/Reichert's/1st pouch & cleft) |
