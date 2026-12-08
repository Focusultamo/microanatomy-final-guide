# DTAN202 Midterm Lab Spotter & Past Paper Master Guide (แนวข้อสอบจริง DTMU52–57 & จุดปักแล็บ 40 ข้อ)

> [!IMPORTANT]
> **Exam Coach Briefing (คู่มือพิชิต DTAN202 Midterm ครบทั้ง Lecture + Lab):**
> เอกสารฉบับนี้สังเคราะห์จาก **คลังข้อสอบจริงและเฉลย DTMU รุ่น 52, 54, 55, 56, 57, ชุดสอบแล็บสำรอง (`exam_lab_midterm_alt`), คู่มือปฏิบัติการมหกายวิภาคศาสตร์ (`lab_manual_dtan202`), Checklist Lab Larynx 2024, โน้ต SCALP ฉบับ Approved by Aj. PJ & KJ / พี่เปา** และสไลด์สอนสดของอาจารย์ประจำวิชา (อ.จิรัฏติกาล, อ.วรัญญา, อ.ปานจิตต์, อ.กนกวรรณ, รศ.ทพ.ทวีพงศ์, อ.ขจรเกียรติ / อ.อนุพงศ์)
> - **โครงสร้างข้อสอบจริง DTAN202 Midterm:**
>   - **ภาค Lecture (50 ข้อ MCQ 5 ตัวเลือก A–E, 2 ชุดสลับข้อ):** ออกข้อสอบเก่า (`ขสก.`) ผสมโจทย์ประยุกต์ 2nd/3rd-order clinical vignette สูงถึง ~60–75%
>   - **ภาค Lab Spotter (30–45 สถานี, มักเป็น 40 ข้อใหญ่ แบ่งข้อย่อย ก. / ข. ต่อ 1 สถานี):** จุดปักใน **ร่างอาจารย์ใหญ่ + โมเดล + กระดูกจริง + ภาพมือ/กล้ามเนื้อ** โดยถาม **ก. Identify structure / "ใช่หรือไม่"** คู่กับ **ข. 2nd-order follow-up** (Action, Nerve, Artery, Origin/Insertion, Relation/Fascial Space, หรือ Lymph node drainage!)

---

## ผังตัดสินใจ 5 วินาที: How to Crack Gross Midterm Questions Fast

```mermaid
flowchart TD
    START["เริ่มทำข้อสอบ DTAN202 Midterm"] --> SPLIT{"ข้อสอบภาค Lecture (MCQ) หรือ Lab Spotter (ก./ข.)?"}
    SPLIT -- "ภาค Lab Spotter (ก./ข.)" --> LAB1{"แยกประเภทจุดปัก/มัดเชือกให้ขาดก่อน"}
    LAB1 -- "Pharynx / Larynx" --> LAB_PL["เช็กระดับกระดูก/กระดูกอ่อน (C4=Bifurcation, C6=Esophagus) + เส้นเสียง (Above=Int.Laryngeal, Below=RLN)"]
    LAB1 -- "Vessels & Nerves" --> LAB_VN["เช็ก Landmark กล้ามเนื้อแบ่งส่วน (Hyoglossus->Lingual a., Lat.Pterygoid->Maxillary a., ICA vs ECA->CN IX)"]
    LAB1 -- "Lymph Nodes & Ducts" --> LAB_LN["เช็กกลุ่มผิว vs ลึก (Submental=ฟันหน้าล่าง/ปลายลิ้น, Submandibular=ฟันบนทั้งหมด+ฟันหลังล่าง, ข้างซ้าย=Thoracic duct)"]
    LAB1 -- "Fascia / SCALP" --> LAB_FC["แยกคำถาม 2 แบบ: Barrier กั้น Space (กล้ามเนื้อ) vs ชั้น SCALP (A=SMAS/Sup.Vein, C=Auriculotemporal, P=Investing, None=Deep)"]
    LAB1 -- "Upper Limb" --> LAB_UL["เช็กตำแหน่งบาดเจ็บ (Surgical neck=Axillary, Spiral groove=Radial, Med.epicondyle=Ulnar, Carpal tunnel=Median) + ข้อยกเว้น Brachioradialis / Adductor pollicis"]

    SPLIT -- "ภาค Lecture (MCQ)" --> LEC1{"หาคำสำคัญและจุดหลอกของอาจารย์ (Professor Traps)"}
    LEC1 -- "ถาม ข้อยกเว้น / จุดตัดตรงข้าม" --> LEC_EX["นึกถึงกฎยกเว้นทันที: Stylopharyngeus (CN IX), Cricothyroid (Ext.Laryngeal n.), Post.Cricoarytenoid (Safety m.), Asc.Pharyngeal a. (ไม่เลี้ยงต่อมน้ำลาย), Brachioradialis (Radial n. แต่ Flex!)"]
    LEC1 -- "ถาม เคสคลินิก / การแพร่เชื้อ / บาดเจ็บ" --> LEC_CL["ไล่ Anatomical Pathway ทีละด่าน: จุดเริ่มต้น -> Barrier/Foramen -> เป้าหมายปลายทาง (เช่น Angular v. -> Sup.Ophthalmic v. -> Cavernous sinus)"]
    LEC1 -- "เจอตัวเลือกคล้ายกัน / สะกดหลอก" --> LEC_TR["ระวังคำหลอก DTMU: Middle pterygoid (ไม่มีจริง!), Stylohyoid lig. vs Stylomandibular lig., Scapulothoracic vs Glenohumeral stability"]
```

---

## Part 1: 40-Station Lab Gross Spotter Pinning Checklist (อ้างอิงแล็บ 40 ข้อของอาจารย์ + คู่มือปฏิบัติการ)

> [!TIP]
> **วิธีใช้ตาราง 40 สถานีนี้ให้คุ้มที่สุด:** ข้อสอบ Lab จริงมักออก **2 คำถามย่อย (ก. และ ข.) ต่อ 1 สถานี** (หรือใช้คำถามแบบ **"ใช่หรือไม่"** ตามสไตล์ รศ.ทพ.ทวีพงศ์ และ อ.อนุพงศ์/อ.ขจรเกียรติ) ให้ฝึกปิดคอลัมน์คำตอบแล้วไล่เช็กทีละสถานีทั้ง 40 จุด พร้อมดูภาพประกอบทั้ง 8 ภาพด้านล่างควบคู่กัน

### หมวด A: Pharynx & Four Gaps (สถานี 1–6)

| สถานี | จุดปัก / มัดเชือก (Structure Pin) | ข้อ ก. (Identify / ใช่หรือไม่) | ข้อ ข. (2nd-Order Follow-Up ที่ออกสอบซ้ำ!) | อ้างอิงข้อสอบจริง |
| :--- | :--- | :--- | :--- | :--- |
| **Station 1** | **Pharyngeal tonsil (Adenoid) & Auditory tube orifice** *(โมเดลผ่าซีก Nasopharynx)* | **ก.** Identify: **Pharyngeal tonsil (Adenoid)** หรือ **Orifice of auditory (Eustachian) tube** | **ข.** ถ้าติดเชื้อที่ **หูชั้นนอก (External ear)** จะลามผ่านท่อนี้มาที่จุดปักได้หรือไม่? -> **ไม่ได้!** เพราะ Auditory tube เชื่อม **Middle ear (Tympanic cavity)** กับ Nasopharynx *(ระวังคำหลอก Inner ear ด้วย!)* | `54` Lab Q1<br>`55` Lab Q1a<br>`57` Lab Q11a |
| **Station 2** | **Salpingopharyngeal fold & Torus levatorius** *(ผนังด้านข้าง Nasopharynx)* | **ก.** ปักบน **Salpingopharyngeal fold** ถามชื่อกล้ามเนื้อลึกต่อ fold -> **Salpingopharyngeus m.** | **ข.** ปักบน **Torus levatorius** ถามกล้ามเนื้อด้านล่าง -> **Levator veli palatini m.**; ทั้งสองมัดเลี้ยงด้วย **Pharyngeal plexus (CN X)** *(ต่างจาก Salpingopalatine fold ที่อยู่ด้านหน้ากว่า)* | `54` Lab Q3a–b<br>`57` Lab Q31a |
| **Station 3** | **Palatine tonsil & Tonsillar fossa** *(ระหว่าง Palatoglossal & Palatopharyngeal arches)* | **ก.** ปัก **Palatine tonsil** (ต่อมทอนซิลใดเกิด **Tonsil stone / Tonsillolith** ได้?) -> **Palatine tonsil** | **ข.** บอก **Venous drainage / Artery / Primary lymph node**: **External palatine (paratonsillar) vein** -> Facial vein; **Tonsillar br. of facial a.**; **Jugulodigastric node** | `55` Lab Q1b, Q5a<br>`56` Lec Q13 |
| **Station 4** | **Middle Pharyngeal Constrictor & Buccopharyngeal Fascia** *(ด้านหลัง Pharynx ในร่าง)* | **ก.** ชี้ **Middle constrictor m.** ถาม Origin & รูปร่าง -> **Greater & lesser horns of hyoid bone + Stylohyoid ligament**, **Fan-shaped** | **ข.** จิ้มผิวนอกของ Constrictor ถามว่าด้านหลังต่อโครงสร้างนี้ใช่ **Retropharyngeal space** หรือไม่? -> **ใช่!** (อยู่หลัง **Buccopharyngeal fascia** หน้าต่อ Alar/Prevertebral fascia) | `54` Lab Q2a<br>`55` Lab Q4b<br>`56` Lec Q5B |
| **Station 5** | **Inferior Pharyngeal Constrictor (2 Parts) & Esophagus Transition** | **ก.** ชี้ **Inferior constrictor m.** ถาม Origin ทั้ง 2 ส่วน -> **Thyropharyngeus** (Oblique line of thyroid cartilage) & **Cricopharyngeus** (Side of cricoid cartilage) | **ข.** ปักต่ำกว่า **Lower border of cricoid cartilage** เล็กน้อย ถามว่าเป็น Laryngopharynx หรือ Esophagus? -> **Esophagus!** (ระดับ **C6** คือจุดสิ้นสุด Laryngopharynx) | `52` Lab p.5<br>`55` Lab Q2b<br>`57` Lab Q11b |
| **Station 6** | **Stylopharyngeus m. & Glossopharyngeal n. (CN IX) ใน Gap 2** | **ก.** มัดเชือก **Stylopharyngeus m.** ถาม Origin & Insertion -> Origin: **Medial side of base of styloid process**; Insertion: **Posterior & superior borders of thyroid cartilage** (แทรก **Gap 2**) | **ข.** กล้ามเนื้อนี้เลี้ยงด้วย **Pharyngeal plexus** ใช่หรือไม่? -> **ไม่ใช่!** เป็นกล้ามเนื้อเพียงมัดเดียวของ Pharynx ที่เลี้ยงโดย **Glossopharyngeal nerve (CN IX)** โดยตรง! (Action: Elevate pharynx & larynx) | `52` Lab p.5<br>`55` Lab Q4a, Q5b<br>`57` Lab Q31b<br>`Alt` Lab Q15a–b |

#### Visual Landmark Walkthrough 1: Pharynx & Four Gaps (`ch01_pharyngeal_four_gaps.webp`)

![](../images/ch01_pharyngeal_four_gaps.webp)

**วิธีไล่ Landmark 4 ช่องว่าง (Four Gaps) บนร่างและโมเดลใน 10 วินาที:**
1. **Gap 1 (เหนือต่อ Superior constrictor):** อยู่ใต้ฐานกะโหลกศีรษะและเหนือขอบบนของ Superior constrictor (ซึ่งเกาะที่ Hamulus และ Pterygomandibular raphe) มี 3 โครงสร้างผ่าน คือ **Levator veli palatini m.**, **Auditory (pharyngotympanic) tube**, และ **Ascending palatine artery** *(แขนงจาก Facial a. ที่ขึ้นไปเลี้ยง Soft palate — ออกใน `Alt` Lab Q25!)*.
2. **Gap 2 (ระหว่าง Superior & Middle constrictor):** สังเกตกล้ามเนื้อ **Middle constrictor** รูปพัดเกาะที่ Greater/Lesser horn of hyoid bone; กล้ามเนื้อเรียวยาวที่สอดแทรกเข้ามาคือ **Stylopharyngeus m.** มาพร้อม **Glossopharyngeal nerve (CN IX)** (ให้ดูด้านหลังของกล้ามเนื้อใกล้ Styloid process!) และ **Stylohyoid ligament**.
3. **Gap 3 (ระหว่าง Middle & Inferior constrictor):** ทะลุผ่านแผ่น **Thyrohyoid membrane** (เหนือขอบบน Thyroid cartilage) มี **Internal laryngeal nerve** (รับความรู้สึกเหนือ vocal fold) และ **Superior laryngeal artery** (แขนงของ Superior thyroid a.).
4. **Gap 4 (ใต้ขอบล่าง Inferior constrictor / Cricopharyngeus):** ช่องใต้กล้ามเนื้อที่เกาะ Side of cricoid cartilage มี **Recurrent laryngeal nerve** (มุดเข้าใต้ขอบล่าง Inferior constrictor ในร่อง Tracheoesophageal groove) และ **Inferior laryngeal artery** (แขนงจาก Inferior thyroid a.).

---

### หมวด B: Larynx Cartilages, Membranes, Cavities & Muscles (สถานี 7–13)

| สถานี | จุดปัก / มัดเชือก (Structure Pin) | ข้อ ก. (Identify / ใช่หรือไม่) | ข้อ ข. (2nd-Order Follow-Up ที่ออกสอบซ้ำ!) | อ้างอิงข้อสอบจริง |
| :--- | :--- | :--- | :--- | :--- |
| **Station 7** | **Thyrohyoid Membrane vs. Median Cricothyroid Ligament** *(ด้านหน้าโมเดล/ร่าง)* | **ก.** ชี้ระหว่าง Hyoid กับ Thyroid (**Thyrohyoid membrane**) ถามว่าตรงนี้ใช้ **เจาะคอฉุกเฉิน (Emergency airway)** ใช่หรือไม่? -> **ไม่ใช่!** ต้องเจาะที่ **Median cricothyroid ligament** (ระหว่าง Thyroid กับ Cricoid)! | **ข.** ชี้ **Thyrohyoid membrane** ถามโครงสร้างที่แทงทะลุ -> **Internal laryngeal n. & Superior laryngeal vessels**; หรือชี้ **Median cricothyroid ligament** -> เป็นส่วนหน้าของ **Conus elasticus** | `56` Lec Q7<br>`57` Lab Q7a, p.13<br>`Alt` Lab Q6b |
| **Station 8** | **Epiglottis & Cricothyroid Joint** *(โมเดล Larynx)* | **ก.** ชี้ **Epiglottis** ถาม: (1) เกี่ยวข้องกับการออกเสียงโดยตรงใช่หรือไม่? -> **ไม่ใช่!** (2) กล้ามเนื้อใดมาเกาะ Epiglottis? -> **Aryepiglottic & Thyroepiglottic muscles** | **ข.** ชี้ **Cricothyroid joint** ถามว่า: การขยับของ Joint นี้ (หรือกล้ามเนื้อที่ขับเคลื่อนมัน) ทำให้เกิดเสียงสูงขึ้นใช่หรือไม่? -> **ใช่!** (ขยับโดย **Cricothyroid m.** ดึง Thyroid forward/downward -> ตึง vocal ligament -> Pitch UP) | `52` Lab p.3, p.5<br>`55` Lab Q3a–b<br>`56` Lab Q7a–b<br>`57` Lab p.13 |
| **Station 9** | **Arytenoid Cartilage (Vocal & Muscular Processes) & Cricoarytenoid Joint** | **ก.** กระดูกอ่อนใดเคลื่อนไหวมากที่สุดและควบคุมความกว้างของ **Rima glottidis** โดยตรง? -> **Arytenoid cartilage** | **ข.** ปัก **Muscular process of arytenoid cartilage** ถามกล้ามเนื้อที่มาเกาะ -> **Posterior cricoarytenoid** & **Lateral cricoarytenoid** (ส่วน Vocal process เป็นที่เกาะของ Vocal ligament & Vocalis) | `54` Lec Q4<br>`56` Lec Q12<br>`Alt` Lab Q50a |
| **Station 10** | **Quadrangular Membrane, Vestibular Fold & Laryngeal Ventricle** | **ก.** ปัก **Vestibule / Lateral wall of vestibule** ถามว่าถ้าลอก Mucosa ออกจะเจอ Vocal ligament หรือไม่? -> **ไม่เจอ!** จะเจอ **Quadrangular membrane** (ขอบบน=Aryepiglottic lig., ขอบล่าง=**Vestibular ligament / False vocal fold**) | **ข.** ชี้โพรงระหว่าง **Vestibular fold กับ Vocal fold** -> **Middle part of larynx (Ventricle & Saccule)** ซึ่งมี **Mucous glands** หลั่งเมือกป้องกันการเสียดสีของ Vocal fold; Sensory ที่ Vestibular fold = **Internal laryngeal n.** | `52` Lab p.3<br>`54` Lab Q3b<br>`56` Lab Q2b, Lec Q10–11<br>`57` Lab Q27a, Lec Q10/12 |
| **Station 11** | **Conus Elasticus (Cricovocal Membrane) & Infraglottic Cavity** | **ก.** ปัก **Conus elasticus** ถามชื่อ & ขอบอิสระด้านบน -> **Conus elasticus** (ขอบบนอิสระ = **Vocal ligament**, เป็น Lateral wall ของ **Infraglottic cavity**) | **ข.** ปัก **Infraglottic cavity** (หรือ Conus elasticus) ถาม Artery & Sensory nerve ที่มาเลี้ยง -> **Inferior laryngeal artery** (จาก Inferior thyroid a.) และ **Recurrent laryngeal nerve**! | `52` Lab p.5<br>`54` Lab Q1a<br>`55` Lab Q1a<br>`57` Lab Q27b, Lec Q9 |
| **Station 12** | **Cricothyroid m. vs. Thyroarytenoid / Vocalis m.** | **ก.** ปัก **Cricothyroid m.** ถาม Nerve & ผลต่อเสียง -> เลี้ยงด้วย **External laryngeal n.** (ข้อยกเว้น!), หดตัวแล้ว **Pitch UP (เสียงสูงขึ้น)** | **ข.** กล้ามเนื้อใดทำหน้าที่ **Pitch ตรงข้าม** กับ Cricothyroid (Lowering pitch / หย่อน Vocal ligament)? -> **Vocalis & Thyroarytenoid** (เลี้ยงด้วย **RLN**) | `56` Lab Q22b<br>`57` Lab Q17b, Q40<br>`Alt` Lab Q41a, Q49b |
| **Station 13** | **Posterior Cricoarytenoid vs. Lateral Cricoarytenoid & Transverse/Oblique Arytenoids** | **ก.** กล้ามเนื้อใดหดตัวตอน **หายใจเข้าลึก (Forced inspiration)** / เปิด Rima glottidis? -> **Posterior cricoarytenoid m.** (**Safety muscle of larynx** — Abductor เดียวของกล่องเสียง!) | **ข.** ปัก **Lateral cricoarytenoid, Transverse arytenoid (เดี่ยว), Oblique arytenoid (รูป X)** ถาม Action ร่วมกัน -> **Adduct vocal ligaments / ปิด Rima glottidis** (เลี้ยงด้วย **Recurrent laryngeal n.** ทั้งหมด) | `52` Lab p.4<br>`54` Lab Q3a<br>`55` Lab Q1b<br>`56` Lab Q22a<br>`Alt` Lab Q45b, Q46a |

#### Visual Landmark Walkthrough 2: Intrinsic Laryngeal Muscles & Cricoid Landmarks (`ch02_larynx_intrinsic_muscles_cricoid.webp`)

![](../images/ch02_larynx_intrinsic_muscles_cricoid.webp)

**วิธีชี้กล้ามเนื้อบนโมเดลกล่องเสียงภายใน 5 วินาที (ดูทิศทางดึง Muscular Process!):**
1. **ด้านหน้า-ข้าง (Anterolateral):** **Cricothyroid m.** วิ่งเฉียงขึ้นจาก Arch of cricoid ไป Thyroid lamina — เลี้ยงด้วย **External laryngeal n.** เพียงมัดเดียว ทำหน้าที่ดึง Thyroid ก้มไปข้างหน้าเพื่อ **Tense vocal ligament (เสียงสูงขึ้น)**.
2. **ด้านหลังบน Lamina of cricoid (Posterior view):** เห็นแผ่นกล้ามเนื้อคู่รูปพัด 2 ข้าง = **Posterior cricoarytenoid m.** ดึง Muscular process มาด้านหลัง-ใน ทำให้ Vocal process **หมุนกางออก (Abduction)** → **เปิด Rima glottidis** (*Safety muscle of the larynx* — ขาดไม่ได้ในการหายใจเข้าลึก!).
3. **ด้านหลังบนขอบ Arytenoids (เหนือต่อ Post. cricoarytenoid):** เส้นใยขวาง = **Transverse arytenoid** (มัดเดี่ยว!) และเส้นใยไขว้ตัว **X** = **Oblique arytenoid** (ปลายบนต่อเนื่องเข้า Aryepiglottic fold เป็น **Aryepiglottic m.**).
4. **เมื่อตัด Cricothyroid & ผนังข้าง Thyroid lamina ออก (Posterolateral view):** เห็น **Lateral cricoarytenoid m.** (เกาะที่ Upper border of cricoid arch ด้านข้าง) ดึง Muscular process มาข้างหน้า ทำให้ Vocal process **หมุนหุบเข้าหากัน (Adduction)** → **ปิด Rima glottidis**; เหนือต่อมัดนี้คือแผ่น **Thyroarytenoid m.** (ขอบล่างด้านในติด Vocal ligament คือ **Vocalis m.** → ทั้งคู่ **Relax vocal ligament / เสียงต่ำลง!**).

---

### หมวด C: Vascular Supply & Nerves of Head & Neck (สถานี 14–20)

| สถานี | จุดปัก / มัดเชือก (Structure Pin) | ข้อ ก. (Identify / ใช่หรือไม่) | ข้อ ข. (2nd-Order Follow-Up ที่ออกสอบซ้ำ!) | อ้างอิงข้อสอบจริง |
| :--- | :--- | :--- | :--- | :--- |
| **Station 14** | **Carotid Sheath Contents (Vagus n., IJV, CCA/ICA) & Superior Cervical Sympathetic Ganglion** | **ก.** ปัก **Superior cervical ganglion** (หลังต่อ Carotid sheath ระดับ C2–C3) ถามชื่อโครงสร้าง *(ระวังสับสนกับ Vagus n.!)* | **ข.** มัด **Vagus nerve (CN X)** ถามว่า: (1) คลุมด้วย Carotid sheath ใช่หรือไม่? -> **ใช่!** (2) แขนงของเส้นนี้สร้าง Brachial plexus ใช่หรือไม่? -> **ไม่ใช่!** (Brachial plexus มาจาก C5–T1) | `56` Lab Q8b<br>`57` Lab Q26a–b<br>`Alt` Lab Q35a |
| **Station 15** | **Carotid Bifurcation (C4) & Intercarotid Nerves (CN IX, SLN) vs. CN XII** | **ก.** ชี้เส้นประสาทที่แทรกอยู่ **ระหว่าง ICA กับ ECA** -> **Glossopharyngeal n. (CN IX)** (หรือ Sup. laryngeal n.); ส่วนที่พาด **Lateral** ต่อทั้งคู่คือ **Hypoglossal n. (CN XII)** | **ข.** ถามหน้าที่ **Carotid sinus** (กระเปาะ) vs **Carotid body** (ปุ่มที่มุมแยก): Sinus = **Baroreceptor/Pressoreceptor** (จำ S-Pressure); Body = **Chemoreceptor** (ทั้งคู่เลี้ยงด้วย **CN IX**) | `55` Lab Q1b, Q2b<br>`57` Lec P4<br>Lab Manual L3 |
| **Station 16** | **Internal Jugular Vein (IJV), Retromandibular Vein & Subclavian Artery** | **ก.** ปัก **Internal jugular vein** ถาม **Very first tributary** -> **Inferior petrosal sinus**! *(ส่วน Retromandibular v.: ฟันบน drain ทางอ้อมเข้าทาง Pterygoid plexus -> Maxillary v. ใช่หรือไม่? -> **ใช่!**)* | **ข.** ปัก **Right Subclavian Artery** ถาม Origin -> **Brachiocephalic trunk** (ต่างจาก Left Subclavian a. และ Left CCA ที่ออกจาก **Arch of aorta** โดยตรง!) | `54` Lab p.9<br>`57` Lab Q23a–b, Lec Q17 |
| **Station 17** | **Superior Thyroid Artery & Lingual Artery (3 Parts by Hyoglossus)** | **ก.** ปัก **Lingual artery** ถามกล้ามเนื้อที่ใช้แบ่งเป็น 3 ส่วน -> **Hyoglossus m.** (ส่วน 1 หลัง, ส่วน 2 ลึกต่อกล้ามเนื้อ, ส่วน 3 หน้าต่อกล้ามเนื้อ) | **ข.** แขนงปลายของ Lingual a. ที่เลี้ยง **Tip of tongue** -> **Arteria profunda linguae (Deep lingual a.)**; ส่วน **Superior laryngeal a.** แตกจาก **Superior thyroid a.** | `54` Lec Q8<br>`Alt` Lab Q11a, Q1a |
| **Station 18** | **Facial Artery, Angular Artery & Dorsal Nasal Branch (Anastomosis)** | **ก.** ปัก **Facial artery** (โผล่ที่ขอบล่าง Mandible หน้าต่อ Masseter) ถามว่าเลี้ยง **จมูก (Nose)** และ **Soft palate** หรือไม่? -> **ใช่!** (ให้ **Lateral nasal br.** และ **Ascending palatine a.**) | **ข.** ชี้ **Angular a. & Dorsal nasal br.** ที่หัวตา ถามว่าเป็น Communication ของ **ECA และ ICA** ใช่หรือไม่? -> **ใช่!** (`Angular a. [ECA]` ↔ `Dorsal nasal br. of ophthalmic a. [ICA]`) | `52` Lab p.5–6<br>`54` Lab p.9, Lec Q2/Q7<br>`Alt` Lab Q26b |
| **Station 19** | **Occipital, Posterior Auricular & Ascending Pharyngeal Arteries** | **ก.** ปักแขนงด้านหลังของ ECA: ล่างคู่กับ Facial a. = **Occipital a.** (มี Descending br. เชื่อม **Deep cervical a.** = **ECA ↔ Subclavian**); บน = **Posterior auricular a.** | **ข.** ปัก **Ascending pharyngeal a.** (ด้าน **Medial** ใกล้จุดแยก CCA, แขนงเล็กที่สุดของ ECA) ถามว่า: เลี้ยง Major salivary glands หรือไม่? -> **ไม่เลี้ยง!** | `52` Lab p.6<br>`55` Lab Q1a, Q2a<br>`57` Lec Q16, Q22<br>`Alt` Lab Q26a |
| **Station 20** | **Maxillary Artery (Middle Meningeal, PSA, Buccal, Infraorbital) & Vertebral/Basilar a.** | **ก.** ปัก **Middle meningeal a.** (ถูกโอบด้วย **Auriculotemporal n.**, เลือดออก **Epidural**), **Buccal a.** (ส่วน 2 พาดบน Buccinator), หรือ **Posterior superior alveolar a.** | **ข.** ปัก **Vertebral a.** (ลอด Transverse foramina C6–C1) -> รวมกันเป็น **Basilar a.**; และถ้าห้ามเลือด **เบ้าฟันเขี้ยวบน (Upper canine)** ต้องผูก **Infraorbital a.** (ให้ ASA)! | `54` Lab Q3a–b<br>`57` Lec Q19<br>`Alt` Lab Q16a–b, Q31b |

#### Visual Landmark Walkthrough 3: External Carotid Artery & Relations (`ch03_eca_branches_overview.webp`)

![](../images/ch03_eca_branches_overview.webp)

**สูตรจำ 8 แขนง ECA บนร่างและภาพวาด (3 หน้า – 2 หลัง – 1 ใน – 2 ปลาย):**
1. **3 Anterior (ไล่จากล่างขึ้นบน):**
   - **Superior thyroid a.:** วิ่งลงล่างไปที่ต่อมไทรอยด์ แตกแขนง **Superior laryngeal a.** ทะลุ Thyrohyoid membrane คู่กับ Internal laryngeal n.
   - **Lingual a.:** โค้งเหนือ Greater horn of hyoid mุดลึกใต้ **Hyoglossus m.** แบ่งเป็น 3 ส่วน; ปลายทางคือ **Arteria profunda linguae** เลี้ยงปลายลิ้น.
   - **Facial a.:** แยกจากด้านหน้า **ในระดับเดียวกับ Occipital a.** ทอดผ่านลึกต่อ Post. belly of digastric & Stylohyoid (ให้ **Ascending palatine a.** เลี้ยง Soft palate และ **Tonsillar br.** เลี้ยง Palatine tonsil) แล้วโค้งพ้นขอบล่าง Mandible ที่ **ขอบหน้า Masseter m.** ขึ้นใบหน้าจนถึงหัวตาเป็น **Angular a.** (เชื่อม **Dorsal nasal br.** ของ ICA!).
2. **2 Posterior (ไล่จากล่างขึ้นบน):**
   - **Occipital a.:** วิ่งเฉียงขึ้นหลังตามขอบล่างของ Post. belly of digastric พาด **Superficial** ต่อ CN XII และ IJV; แขนง **Descending br.** เชื่อม **Deep cervical a.** (จาก Costocervical trunk ของ Subclavian a.).
   - **Posterior auricular a.:** แยกสูงกว่าอยู่ตามขอบบนของ Post. belly of digastric ขึ้นหลังใบหู (ให้ **Stylomastoid br.**).
3. **1 Medial (1 ใน):** **Ascending pharyngeal a.** — แขนงเล็กที่สุด ออกจากด้าน Medial ใกล้ Carotid bifurcation **ไม่ได้เลี้ยง Major salivary glands!**
4. **2 Terminal (ที่ Neck of mandible ใน Parotid gland):** **Superficial temporal a.** (ให้ Transverse facial a.) และ **Maxillary a.** (แบ่งเป็น 3 ส่วนโดย **Lateral pterygoid m.**).

---

### หมวด D: Lymphatic Drainage of Head & Neck & Major Ducts (สถานี 21–26)

| สถานี | จุดปัก / มัดเชือก (Structure Pin) | ข้อ ก. (Identify / ใช่หรือไม่) | ข้อ ข. (2nd-Order Follow-Up ที่ออกสอบซ้ำ!) | อ้างอิงข้อสอบจริง |
| :--- | :--- | :--- | :--- | :--- |
| **Station 21** | **Submental Lymph Nodes** *(ใต้คางระหว่าง Ant. bellies of digastric, บน Mylohyoid)* | **ก.** Identify: **Submental lymph nodes** (กลุ่มต่อมน้ำเหลืองผิว) | **ข.** ระบุบริเวณที่ Drain เข้าที่นี่ & Secondary node: **ฟันหน้าล่าง (Mandibular incisors/canines), ปลายลิ้น (Tip of tongue), กลางริมฝีปากล่าง, Anterior floor of mouth, คาง** -> ส่งต่อไป **Submandibular & Jugulo-omohyoid nodes**! | `52` Lab p.4<br>`55` Lab Q5b<br>`Alt` Lab Q18a–b |
| **Station 22** | **Submandibular Lymph Nodes & Sublingual Salivary Gland** | **ก.** ปัก **Submandibular lymph nodes** (หรือปัก **Sublingual gland** ถาม Primary node -> **Submandibular nodes**) | **ข.** ถ้าเป็นมะเร็งที่ **Hard palate (Anterior)** หรือ **Maxillary anterior teeth / 1st molar** จะมาที่นี่ได้หรือไม่? -> **ได้!** *(ฟันบนทุกซี่ + ฟันหลังล่าง + Anterior hard palate + Lateral body of tongue + Submandibular/Sublingual glands -> Submandibular nodes!)* | `52` Lab p.5<br>`55` Lab Q1a–b, Q5a<br>`57` Lab Q14–15<br>`Alt` Lab Q3a–b, Q13a–b |
| **Station 23** | **Parotid Nodes (Superficial/Deep), Mastoid Nodes & Occipital Nodes** | **ก.** ปัก **Parotid nodes** (หน้าหู/ในเนื้อต่อม) หรือ **Mastoid/Occipital nodes** | **ข.** (1) มะเร็งที่ **Angle of mandible** ลามมา Parotid node ได้ไหม? -> **ไม่ได้!** (ไป **External jugular / Superficial cervical nodes**!) (2) **Occipital nodes** ส่งน้ำเหลืองลงตรงไหน? -> **Inferior deep cervical nodes!** | `52` Lab p.2<br>`55` Lab Q2a–b<br>`Alt` Lab Q28a–b, Q33b |
| **Station 24** | **Superior Deep Cervical Nodes & Jugulodigastric (Tonsillar) Node** | **ก.** ปัก **Jugulodigastric node** (ใต้ Post. belly of digastric บน IJV) | **ข.** (1) รับน้ำเหลืองโดยตรงจากอะไร? -> **Palatine tonsil & Base (Posterior 1/3) of tongue** (2) Drain ต่อไปยัง **Inferior deep cervical nodes -> Jugular trunk** | `52` Lab p.5<br>`56` Lab Q9a–b, Q24a–b<br>`Alt` Lab Q8a–b, Q23a–b |
| **Station 25** | **Inferior Deep Cervical Nodes & Jugulo-omohyoid Node** | **ก.** ปัก **Inferior deep cervical / Jugulo-omohyoid node** (ใกล้ **Intermediate tendon of omohyoid**) | **ข.** รับตรงจากส่วนใดของลิ้น & Drain ลงท่อใด? -> **Central body of anterior 2/3 of tongue (Bilateral)** + Secondary จาก Submental/Occipital -> เทเข้า **Jugular trunk** -> **Thoracic duct (ซ้าย) / Right lymphatic duct (ขวา)** | `52` Lab p.2<br>`55` Lab Q4a–b<br>`Alt` Lab Q33a–b |
| **Station 26** | **Thoracic Duct (Left) & Right Lymphatic Duct (Right)** *(ที่ Root of neck)* | **ก.** ปัก **Thoracic duct** (ซ้าย) หรือ **Right lymphatic duct** (ขวา) ที่ **Venous angle** | **ข.** (1) เปิดเข้าจุดตัดของหลอดเลือดใด? -> **Junction of Internal jugular vein & Subclavian vein** (ซ้าย/ขวาตามข้าง!) (2) **Thoracic duct** รับจากไหน? -> **ครึ่งล่างของร่างกายทั้ง 2 ข้าง + ครึ่งบนฝั่งซ้าย (3/4 ของร่างกาย)** *(อยู่หลัง L CCA & Vagus n., หน้า L Subclavian a.)* | `52` Lab p.5<br>`55` Lab Q3a–b<br>`Alt` Lab Q38a–b |

#### Visual Landmark Walkthrough 4: Cadaver & Model Lymph Nodes + Ducts (`lab_lymph_nodes_cadaver.webp`)

![](../images/lab_lymph_nodes_cadaver.webp)

**คู่มือชี้จุดจริงบนภาพสไลด์แล็บ (`lab_lymph_nodes_cadaver.webp`):**
1. **ภาพบนซ้าย (Model — Superficial Lymph Nodes):** ไล่แนว **Pericraniocervical ring** จากหลังมาหน้า: **Occipital** (หลังสุด, เหนือ Trapezius) → **Retroauricular / Mastoid** (หลังใบหูบน Mastoid process) → **Superficial parotid** (หน้า Tragus บน Parotid capsule) → **Facial / Buccal** (ตามแนว Facial v.) → **Submandibular** (ใต้ขอบล่าง Mandible) → **Submental** (ใต้คาง); และเรียงลงด้านข้างคอตาม EJV = **Superficial cervical (External jugular) nodes**.
2. **ภาพบนกลาง & บนขวา (Cadaver Dissection):**
   - **บนกลาง:** ใต้คางปัก **Submental node** (เข็มสีชมพู), ด้านข้างหน้าต่อรูหูเห็น **Deep parotid nodes** (วงเหลือง 2 เม็ดฝังในเนื้อต่อม), แนวด้านหน้าคอ = **Anterior jugular node** (เข็มสีฟ้า), ตามแนว IJV ส่วนบน = **Superior deep cervical node** (เข็มสีแดง).
   - **บนขวา (Submandibular Triangle):** สังเกตแถบสีเขียวคือ **Posterior belly of digastric m.**; เหนือต่อมันในแอ่งใต้ขากรรไกรคือ **Submandibular node** (เข็มแดง), **ต่ำกว่า/ใต้ต่อ Post. belly of digastric บน IJV** คือ **Jugulodigastric (Tonsillar) node** (เข็มขาว!).
3. **ภาพล่างซ้าย (Model — Deep Lymph Nodes):** ใช้กล้ามเนื้อ 2 มัดสีเขียวเป็นหมุดหลัก: ใต้ **Post. belly of digastric** = **Jugulodigastric node**; ไล่ลงมาตาม IJV ผ่าน **Superior deep cervical node** จนถึงจุดตัด **Intermediate tendon of omohyoid** = **Jugulo-omohyoid node** และ **Inferior deep cervical node**!
4. **ภาพล่างกลาง (Left Root of Neck Cadaver):** ท่อสีขาว-เหลืองขนาดใหญ่โค้งเป็นรูปคันศรจากด้านหลังของ L CCA พาดลงหน้าต่อ First part of left subclavian a. มาเทเข้ามุมบรรจบระหว่าง **Left internal jugular vein (เส้นสีฟ้า)** กับ **Left subclavian vein** = **Thoracic duct**!
5. **ภาพล่างขวา (Right Root of Neck Cadaver + Schematic):** ฝั่งขวาใช้คีมชี้ท่อสั้นๆ เล็กกว่า (**Right lymphatic duct**, เส้นเหลือง) เทเข้ามุมบรรจบระหว่าง **Right IJV** และ **Right subclavian vein** (**Right venous angle**).

---

### หมวด E: Fascial Planes, Spaces & SCALP Classification (สถานี 27–32)

| สถานี | จุดปัก / มัดเชือก (Structure Pin) | ข้อ ก. (Identify / ใช่หรือไม่) | ข้อ ข. (2nd-Order Follow-Up ที่ออกสอบซ้ำ!) | อ้างอิงข้อสอบจริง |
| :--- | :--- | :--- | :--- | :--- |
| **Station 27** | **Platysma & Facial Expression Muscles / Facial n. / EJV & AJV** *(กติกา SCALP Layer A)* | **ก.** ปัก **Platysma m.** ถามว่าคลุมด้วย **Superficial cervical fascia** ใช่หรือไม่? -> **ใช่!** (และเทียบเป็นชั้น **A** ของ SCALP!) | **ข.** **Botox injection** ริ้วรอยใบหน้า, **Facial n. (motor)**, **Angular a.**, **External & Anterior jugular veins** เทียบเป็นชั้นใดใน SCALP? -> **ชั้น A (SMAS / Muscular / Superficial veins)** *(ยกเว้น Buccal br. to buccinator = None!)* | `54` Lec Q1–2<br>`56` Lab Q18a, Lec Q25/27<br>`57` Lec Q27 |
| **Station 28** | **Investing Fascia (SLDCF), Masseter, SCM, Submandibular & Parotid Glands** | **ก.** ปัก **Submandibular gland** หรือ **SCM** ถามว่าหุ้มด้วย **Investing fascia (P)** ใช่หรือไม่? -> **ใช่!** (แต่ถ้าปัก **Sublingual gland** ตอบ **ไม่ใช่!**) | **ข.** ปัก **Parotid gland** ถามว่าคลุมด้วยชั้น **L** ของ SCALP ใช่หรือไม่? -> **ระวัง 2 สำนัก!** ตามสไลด์ `05_fascia_ppao` ชิ้นส่วนตื้นของ Parotid นับใน **L** (ส่วน Deep capsule เป็น **P**, Superficial capsule เป็น **A**), แต่ในชีทเก่าพี่เปานับตัวต่อมใน **P** (Investing fascia)! | `56` Lab Q8a<br>`57` Lab Q20b, Q40b<br>`Alt` Lab Q19 |
| **Station 29** | **Mylohyoid m. & Anterior Belly of Digastric m.** *(Floor of mouth)* | **ก.** ปัก **Mylohyoid m.** ถามว่าเป็นตัวกั้นระหว่าง **Sublingual space** และ **Submandibular space** ใช่หรือไม่? -> **ใช่!** | **ข.** ปัก **Anterior belly of digastric m.** ถามว่ากั้น Space ใด? -> **Submental space** กับ **Submandibular space** (และ **Mentalis m.** กั้น Vestibular กับ Mental space) | `54` Lab p.9<br>`55` Lab Q1<br>`57` Lab Q40a<br>`Alt` Lab Q14b, Q29a |
| **Station 30** | **Buccinator m. & Zygomaticus Major m.** *(แก้มและมุมปาก)* | **ก.** ปัก **Buccinator m.** ถามว่า: (1) กั้นระหว่าง **Vestibular space** กับ **Buccal space**? -> **ใช่!** (2) กั้น Pterygomandibular กับ Lateral pharyngeal space? -> **ไม่ใช่!** | **ข.** ปัก **Zygomaticus major m.** ถามว่ากั้น Space ใด? -> **Canine space** กับ **Buccal space**! *(และ Buccinator / Buccal br. / Buccal fat pad อยู่ในชั้น SCALP หรือไม่? -> **ไม่ตรงกับชั้นใดเลย / None!**)* | `54` Lab Q3, Q4<br>`55` Lab Q2<br>`56` Lab Q18b, Lec Q26<br>`57` Lec Q26<br>`Alt` Lab Q9a–b |
| **Station 31** | **Medial Pterygoid, Lateral Pterygoid & Temporalis Muscles** | **ก.** มัด **Medial pterygoid m.** ถามว่ากั้น **Pterygomandibular space** กับ **Lateral pharyngeal space** ใช่หรือไม่? -> **ใช่!** | **ข.** มัด **Temporalis m.** ถาม: (1) กั้น **Superficial กับ Deep temporal spaces** (2) อยู่ในชั้น SCALP หรือไม่? -> **ไม่ตรงกับชั้นใดเลย (None)!** *(ส่วน Lateral pterygoid กั้น Deep temporal/Infratemporal กับ Pterygomandibular)* | `54` Lab Q1, p.9<br>`56` Lec Q24<br>`57` Lec Q30<br>`Alt` Lab Q34a |
| **Station 32** | **Pretracheal Fascia, Thyroid Gland, Buccopharyngeal, Alar & Prevertebral Fascia** | **ก.** ปัก **Thyroid gland** ถามว่าคลุมด้วย **Pretracheal fascia** ใช่หรือไม่? -> **ใช่!** (Visceral division of MLDCF) | **ข.** ปัก **Prevertebral fascia / Retropharyngeal space**: หน้าที่ของ Retropharyngeal space? -> **Allowing free movement of pharynx during deglutition**; **Alar fascia** สิ้นสุดที่ **C7** โดยเชื่อมกับ Buccopharyngeal fascia (ทะลุ Alar = **Danger space** -> Posterior mediastinum!) | `55` Lab Q3a–b<br>`Alt` Lab Q4a, Q24a, Q39b |

#### Visual Landmark Walkthrough 5: Approved SCALP Layer Map & Neck Fascia (`lab_scalp_pacs_approved.webp` + `ch05_neck_fascia_cross_section.webp`)

![](../images/lab_scalp_pacs_approved.webp)

**สรุปวิธีเทียบชั้น S-C-A-L-P ของศีรษะและคอจากภาพ Approved Sheet (`lab_scalp_pacs_approved.webp`):**
1. **แถบ P – A – C – S (ซ้าย→ขวา บนภาพกลางขวา):**
   - **S (Skin):** ผิวหนัง, Cutaneous nerves (และ Sensory br. of facial n. ตามชีท).
   - **C (Connective tissue / Subcutaneous fat):** ชั้นไขมันใต้ผิวหนัง, **Auriculotemporal n. (C)**; *(หมายเหตุ: กลุ่ม Superficial lymph nodes เช่น Occipital, Mastoid, Facial nodes ในชีทเก่าพี่เปาจัดเป็น **C**, แต่ในการสอนสดยุคใหม่บางคาบจัดเป็น **L** — ดูรายละเอียดใน Part 2!)*.
   - **A (Aponeurosis / Galea / TP fascia / SMAS / Platysma):** กล้ามเนื้อแสดงสีหน้าทุกมัด (**Frontalis, Platysma**), **Botox injection** เพื่อลดริ้วรอย, **Facial n. (motor branches)** ยกเว้นแขนงไป Buccinator, **Facial a., Angular a., Supraorbital/Infraorbital n.**, และ **Superficial veins (External jugular vein & Anterior jugular vein)**.
   - **L (Loose CT / Subgaleal danger plane):** ชั้นหลวมระหว่าง SMAS-Platysma กับ Investing fascia; มี **Emissary / Communicating veins**, **Temporal br. of facial n.** (บางจุดขณะข้าม zygoma), และตามคลิป P'Pao ยุคใหม่รวมถึง **Superficial part of parotid gland**.
   - **P (Pericranium / Deep Temporal Fascia / Parotideomasseteric Fascia / SLDCF-Investing Fascia):** แผ่น **Investing fascia**, **Masseter m.**, **SCM**, **Submandibular gland** (หุ้มด้วย Investing fascia!), **Zygomatico-orbital a.**, **Stylomandibular ligament** (ส่วนหนาตัวของ Investing fascia!).
   - **ลึกกว่า P ("ไม่ตรงกับชั้นใดเลย / None of the above"):** **Buccinator m., Buccal br. of facial n. (ที่เลี้ยง buccinator), Buccal fat pad, Temporalis m., Stylohyoid m., Stylohyoid ligament, External carotid artery (ECA), Carotid sheath, IJV, CN X**.

![](../images/ch05_neck_fascia_cross_section.webp)

**จุดชี้สำคัญบนภาคตัดขวางคอ (`ch05_neck_fascia_cross_section.webp`):**
- **ชั้นนอกสุดใต้ Platysma (สีแดงวงใหญ่รอบคอ) = Investing fascia:** แตกออก 2 ชั้นหุ้ม **SCM** และ **Trapezius** (จำลักษณะเป็นรูป **"เลข 8 นอน / ราเม็ง"**).
- **วงด้านหน้าคอ (สีฟ้า-เขียว) = Cervical visceral fascia (MLDCF):** ด้านหน้าหุ้ม **Thyroid gland & Trachea** = **Pretracheal fascia** (ขึ้นบนติดแค่ Hyoid bone/Thyroid cartilage!); ด้านหลังหุ้ม **Pharynx & Esophagus** = **Buccopharyngeal fascia** (ขึ้นบนติดถึง **Skull base**!).
- **วงด้านข้าง 2 ข้าง = Carotid sheath:** บรรจุ CCA/ICA + IJV + CN X (Vagus n.).
- **วงด้านหลังรอบกระดูกสันหลังและกล้ามเนื้อหลังคอ (สีส้ม) = Prevertebral fascia**.
- **แผ่นกั้นบางๆ ระหว่าง Buccopharyngeal กับ Prevertebral fascia = Alar fascia** (ฟิวส์รวมกับ Buccopharyngeal fascia ที่ **C7** แบ่ง **Retropharyngeal space** ด้านหน้า กับ **Danger space** ด้านหลัง!).

---

### หมวด F: Upper Limb Bones, Joints, Muscles, Vessels & Nerves (สถานี 33–40)

| สถานี | จุดปัก / มัดเชือก (Structure Pin) | ข้อ ก. (Identify / ใช่หรือไม่) | ข้อ ข. (2nd-Order Follow-Up ที่ออกสอบซ้ำ!) | อ้างอิงข้อสอบจริง |
| :--- | :--- | :--- | :--- | :--- |
| **Station 33** | **Pectoralis Major, Pectoralis Minor & Serratus Anterior + Long Thoracic n.** | **ก.** ปัก **Serratus anterior** (หรือ Long thoracic n.) ถาม Action: ช่วย **Stabilize shoulder (glenohumeral) joint** ใช่หรือไม่? -> **ไม่ใช่!** (ใช้ **Stabilize scapula** บนผนังอก; ถ้า **Long thoracic n.** เสีย -> **Winged scapula**!) | **ข.** ปัก **Pectoralis minor** ถาม Nerve & Insertion -> **Medial pectoral n.** (จาก Medial cord), เกาะที่ **Coracoid process**; ส่วน **Pec major** เลี้ยงด้วย **Medial & Lateral pectoral n.** เกาะ Lateral lip of bicipital groove | `52` Lab p.1, p.3<br>`55` Lab Q3a–b<br>`57` Lab Q38a<br>`Alt` Lab Q17a, Q47a |
| **Station 34** | **Rotator Cuff Muscles (SITS), Teres Major & Axillary Nerve** | **ก.** ปัก **Teres minor** (เทียบ Teres major / กระดูก Humerus) ถามว่าใช่ **Rotator cuff** มั้ย? -> **ใช่!** (ครบ 4 มัด: **Supraspinatus, Infraspinatus, Teres minor, Subscapularis** — ทำหน้าที่ **Stabilize shoulder joint!**) | **ข.** Innervation ของ **Teres minor** คือ Suprascapular n. ใช่หรือไม่? -> **ไม่ใช่!** **Teres minor** เลี้ยงด้วย **Axillary n.** (ตัวเดียวกับ Deltoid; บาดเจ็บที่ **Surgical neck of humerus / ฉีดยาด้านข้างไหล่** -> แขนกางไม่ได้, หัวไหล่ลีบ!) | `52` Lab p.1<br>`55` Lab Q5<br>`56` Lab Q21a–b<br>`57` Lab Q5b, Lec Q42–46<br>`Alt` Lab Q7b, Q42a |
| **Station 35** | **Biceps Brachii, Brachialis, Triceps Brachii & Radial Nerve (Spiral Groove)** | **ก.** มัด **Biceps brachii** ถาม: (1) เคลื่อนไหว Joint ใดได้บ้าง? -> **Shoulder joint & Elbow joint (+ Prox. radioulnar supination!)** (2) ถ้าตัด **Brachialis** จะทำ **Pronation/Supination** ไม่ได้ใช่หรือไม่? -> **ไม่ใช่!** Brachialis งอข้อศอกอย่างเดียว! | **ข.** มัด **Triceps brachii** (หรือ Radial n. ใน Spiral groove) ถาม Nerve & อาการบาดเจ็บ: **Radial n.** -> บาดเจ็บกลางต้นแขน / พาดพนักเก้าอี้ (**Saturday night palsy**) -> **Wrist drop** (เหยียดข้อมือ/นิ้วโป้งไม่ได้!) | `52` Lab p.1<br>`55` Lab Q4b<br>`57` Lab Q5a, Lec Q39/48<br>`Alt` Lab Q27a, Q43a, Q48a–b |
| **Station 36** | **Axillary Artery, Brachial Artery, Cubital Fossa & Superficial Veins** | **ก.** มัด **Axillary a.** (ถึงขอบล่าง Teres major -> **Brachial a.**) หรือ **Brachial a.** ใน **Cubital fossa** (เรียงจาก Lat -> Med: **Biceps tendon – Brachial a. – Median n.**) | **ข.** เส้นเลือดดำที่ใช้ **เจาะเลือด/ฉีดยาเข้าหลอดเลือดดำ (IV injection)** บ่อยที่สุด? -> **Median cubital vein** (เชื่อม **Cephalic v.** [ด้านข้าง, ทะลุ Deltopectoral triangle] กับ **Basilic v.** [ด้านใน]) | `54` Lec Q5<br>`55` Lab Q3b<br>`56` Lec Q19<br>`57` Lab Q32a<br>`Alt` Lab Q42b |
| **Station 37** | **Forearm Flexors (Medial Epicondyle) vs. Brachioradialis (Lateral! Radial n.)** | **ก.** มัด **Brachioradialis** ถามว่าเป็น **Flexor** หรือ **Extensor muscle**? -> อยู่ Posterior/Extensor compartment & เลี้ยงด้วย **Radial nerve** เดียวกับ Triceps **แต่ทำหน้าที่ FLEX forearm!** | **ข.** ปัก **Medial epicondyle** หรือ **Palmaris longus** -> ต้นกำเนิด **Common flexor origin** (PT, FCR, PL, FCU, FDS); เลี้ยงด้วย **Median n.** ยกเว้น **FCU & Ulnar half of FDP (Ulnar n.)** | `52` Lab p.2–3<br>`55` Lab Q6a<br>`57` Lab Q32b, Lec Q40<br>`Alt` Lab Q47b |
| **Station 38** | **Flexor/Extensor Retinacula, Interosseous Membrane & Palmar Aponeurosis** | **ก.** ปัก **Palmar aponeurosis** (ต่อจาก tendon ของ **Palmaris longus**) หรือ **Extensor retinaculum** (ด้านหลังข้อมือ, ป้องกัน bowstringing ของ extensor tendons) | **ข.** ปัก **Median nerve** (หรือ **Flexor retinaculum** ใน Carpal tunnel) ถามอาการทางคลินิก: **Carpal tunnel syndrome, Ape hand, Hand of benediction (Pope hand)**, ทำ **O sign** ไม่ได้ | `52` Lab p.2<br>`55` Lab Q1a–b, Q2a, Q5a<br>`57` Lab Q1a, Lec Q28<br>`Alt` Lab Q2a, Q37a–b |
| **Station 39** | **Anatomical Snuffbox & Radial Artery** *(โคนนิ้วโป้งด้านหลัง)* | **ก.** ระบุขอบเขต **Anatomical snuffbox**: Medial = **Extensor pollicis longus**; Lateral = **Extensor pollicis brevis & Abductor pollicis longus** (อักเสบ = **De Quervain's**, **Finkelstein test**) | **ข.** ชี้หลอดเลือดแดงบนพื้น (**Scaphoid & Trapezium**) ถามชื่อ & ใช้คลำชีพจรได้หรือไม่? -> **Radial artery**, **คลำ Pulse ได้!** | `55` Lab Q2b, Q6b<br>`56` Lec Q23<br>`57` Lab Q1b, Lec Q29 |
| **Station 40** | **Intrinsic Hand Muscles (Thenar, Adductor Pollicis, Lumbricals, DAB/PAD) & Hand Joints** | **ก.** ปัก **Adductor pollicis** (หรือ **1st Dorsal interosseous**) กับ **Abductor pollicis brevis (Thenar)** ถามว่าเลี้ยงด้วย **Ulnar n.** ทั้งคู่ใช่หรือไม่? -> **ไม่ใช่!** Adductor pollicis & Interossei = **Ulnar n.**, แต่ 3 Thenar + 2 Lateral lumbricals = **Median n.**! | **ข.** ภาพมือ **กางนิ้ว (Abduction)** vs **หุบนิ้ว (Adduction)**: กาง = **Dorsal interossei (DAB)**; หุบ = **Palmar interossei (PAD)**; ชี้ **MCP joint** = **Ellipsoidal/Condyloid**, **1st CMC** = **Saddle/Biaxial**; Dermatome นิ้วชี้ = **C7**! | `52` Lab p.1–2<br>`55` Lab Q1a–b, Q4a–b, Q6a–b<br>`56` Lab Q6a–b<br>`57` Lab Q38b, Lec Q44<br>`Alt` Lab Q2b, Q12a |

#### Visual Landmark Walkthrough 6: Brachial Plexus & Anatomical Snuffbox (`ch06_brachial_plexus_diagram.webp` + `ch06_anatomical_snuffbox_boundaries.webp`)

![](../images/ch06_brachial_plexus_diagram.webp)

**วิธีไล่ Brachial Plexus (`C5–T1`) จาก Roots → Branches ในห้องแล็บ:**
1. **Supraclavicular (Roots & Trunks):**
   - จาก Roots (`C5`–`C7`): **Dorsal scapular n.** (`C5` → Levator scapulae, Rhomboids) และ **Long thoracic n.** (`C5, C6, C7` → **Serratus anterior**).
   - จาก **Upper trunk** (`C5, C6`): **Suprascapular n.** (เลี้ยง **Supraspinatus + Infraspinatus** — *ห้ามเผลอตอบ Teres minor!*).
2. **Infraclavicular (Cords & 5 Terminal Nerves — "รูปตัว M" หน้า Axillary a.):**
   - **Lateral cord** (สีเขียว): ให้ **Lateral pectoral n.** (เลี้ยง **Pectoralis major** — *จึงเป็นคำตอบของ `54` Q10 "Lateral cord บาดเจ็บกระทบกล้ามเนื้อใด"*) และแตกเป็น **Musculocutaneous n.** (แทงทะลุ Coracobrachialis เลี้ยง Anterior arm) + Lateral root of Median n.
   - **Medial cord** (สีเหลือง): ให้ **Medial pectoral n.** (เลี้ยง **Pec minor + Pec major**) และแตกเป็น **Ulnar n.** (`C8–T1` — อ้อมหลัง Medial epicondyle!) + Medial root of Median n.
   - **Posterior cord** (สีเทา — รวม Posterior divisions ทั้งหมด): ให้ Upper/Lower **Subscapular n.** (Subscapularis & Teres major), **Thoracodorsal n.** (Latissimus dorsi), และ 2 แขนงปลายใหญ่ คือ **Axillary n.** (`C5–C6` — อ้อม Surgical neck เลี้ยง **Deltoid & Teres minor**) กับ **Radial n.** (`C5–T1` — ลอด Spiral groove เลี้ยง **Triceps, Anconeus, Extensors of forearm & Brachioradialis**).

![](../images/ch06_anatomical_snuffbox_boundaries.webp)

**วิธีไล่ Anatomical Snuffbox บนโมเดลมือและมือตัวเอง:**
- เหยียด (Extend) นิ้วหัวแม่มือเต็มที่จะเห็นแอ่งสามเหลี่ยมที่โคนนิ้วโป้งด้านหลัง:
  - **Medial (Ulnar) border:** เส้นเอ็นเดี่ยวที่ชี้ไปถึงปลายนิ้วหัวแม่มือ = **Extensor pollicis longus (EPL)**.
  - **Lateral (Radial) border:** เส้นเอ็นคู่ที่ชิดด้านฝ่ามือ/ข้างนอกกว่า = **Extensor pollicis brevis (EPB)** และ **Abductor pollicis longus (APL)** (วิ่งผ่าน Synovial sheath เดียวกัน → อักเสบเกิด **De Quervain's syndrome**, ตรวจด้วย **Finkelstein test**).
  - **Floor:** กระดูกข้อมือ **Scaphoid** และ **Trapezium** ที่มี **Radial artery** พาดผ่านให้คลำชีพจรได้ชัดเจน!

---

## Part 2: DTMU52–57 Top Recurring Exam Traps & Professor Signatures

> [!WARNING]
> **ทำไมข้อสอบ DTAN202 Midterm ถึงมีอัตราพลาดสูง?** เพราะอาจารย์ไม่ค่อยถามตรงๆ แบบจำชื่อเดียว แต่ชอบเอา **"ข้อยกเว้น (Exceptions)"**, **"คู่ตรงข้าม (Opposite Pairs)"**, **"ตัวสะกดหลอก (Fake Distractors)"** และ **"คำอธิบายของอาจารย์ที่ต่างจากตำราทั่วไป"** มาผูกเป็นโจทย์ 2–3 ชั้น! ด้านล่างคือ 6 หมวดจุดตายที่ออกซ้ำทุกปีตั้งแต่รุ่น 52–57:

### 1. Pharynx Traps (อ.จิรัฏติกาล — พี่ปู)
- **Inferior constrictor 2 Parts (`57` Lec Q6, `52` Lab p.5):**
  - **Thyropharyngeus:** Origin ที่ **Oblique line of thyroid cartilage**
  - **Cricopharyngeus:** Origin ที่ **Side of cricoid cartilage** (ทำหน้าที่เป็น Upper esophageal sphincter ที่ระดับ C6)
  - *Trap:* **Middle constrictor** เป็นรูปพัด (**Fan-shaped**, origin = Hyoid horns + Stylohyoid lig.) ส่วน **Superior constrictor** เป็นสี่เหลี่ยม (**Quadrilateral**, origin = Hamulus + Medial pterygoid plate + Pterygomandibular raphe + Mylohyoid line); **Inferior constrictor** เป็น Posterior wall of laryngopharynx (`56` Lec Q5)!
- **Four Gaps & 1 Muscle Exception (`55` Lec Q4, `54` Lec Q2 & Q7, `56` Lec Q3):**
  - **Gap 1:** Levator veli palatini, Auditory tube, Ascending palatine a.
  - **Gap 2:** **Stylopharyngeus m., CN IX, Stylohyoid lig.** -> **Stylopharyngeus** เป็นกล้ามเนื้อเพียงมัดเดียวของ Pharynx ที่เลี้ยงด้วย **CN IX โดยตรง** (อีก 5 มัดเลี้ยงด้วย **Pharyngeal plexus [CN X]**!)
  - **Gap 3 (Thyrohyoid membrane):** **Internal laryngeal n. + Superior laryngeal a.** (แทงคอระหว่าง Middle & Inferior constrictors = โดน 2 เส้นนี้! `54` Lec Q2)
  - **Gap 4:** **Recurrent laryngeal n. + Inferior laryngeal a.**
- **Folds & Recesses (`56` Lec Q6/Q14, `57` Lec Q2–Q7, `55` Lab Q1):**
  - **Pharyngeal isthmus (Nasopharyngeal hiatus)** เชื่อม **Nasopharynx ↔ Oropharynx** (เส้นทางแพร่เชื้อ COVID-19 / ATK หรือเชื้อจากจมูก-คอหอย! `55` Q2, `54` Q1, `57` Q7) ≠ **Oropharyngeal isthmus (Fauces)** ที่เชื่อม **Oral cavity ↔ Oropharynx**!
  - **Salpingopharyngeal fold** (มี Salpingopharyngeus m.) อยู่ **Posterior** ต่อ Torus levatorius (Levator veli palatini m.) — *ข้อสอบ `56` Q6C หลอกว่าอยู่ Anterior = ผิด!*
  - **Salpingopalatine fold** อยู่ด้านหน้าของรูเปิด Auditory tube (โน้ต Lecture 58 เขียนกำกับ Tensor veli palatini m. บริเวณนี้ แต่ตัวกล้ามเนื้อ Tensor veli palatini จริงๆ อยู่นอก Pharyngobasilar fascia ไม่ได้อยู่ใต้เยื่อบุแบบ Torus levatorius — จึงเป็นจุดหลอกใน `55` Q1D!).
  - **Fossa of Rosenmüller (Pharyngeal recess)** = แอ่งหลังต่อ Torus tubarius ใน **Nasopharynx** (แหล่งพบ **Tubal tonsil** และมะเร็งโพรงจมูกบ่อย) ≠ **Piriform recess** = แอ่ง 2 ข้าง Laryngeal inlet ใน **Laryngopharynx** (มี Internal laryngeal n. & RLN วิ่งใต้เยื่อบุ).
  - **Pharyngobasilar fascia** = **หนา (Thick) อยู่ด้านใน** กล้ามเนื้อ ≠ **Buccopharyngeal fascia** = **บาง (Thin) อยู่ด้านนอก** กล้ามเนื้อ (`55` Q1B, `54` Q5)!

### 2. Larynx Traps (อ.วรัญญา — พี่พลอย / อ.ปานจิตต์)
- **Pitch UP vs. Pitch DOWN & Opposite Pairs (`57` Lec Q11, Lab Q17b & Q40, `56` Lec Q8):**
  - **Pitch UP (ตึงเสียง):** **Cricothyroid m.** (ขยับ Cricothyroid joint → Stretches & tenses vocal ligament) — **กล้ามเนื้อ Intrinsic มัดเดียวที่เลี้ยงด้วย External laryngeal n.!**
  - **Pitch DOWN (หย่อนเสียง):** **Thyroarytenoid m.** และ **Vocalis m.** (เลี้ยงด้วย **Recurrent laryngeal n.** → Relax vocal ligament).
  - คู่กล้ามเนื้อที่มีผลต่อ Vocal ligament tension **ตรงข้ามกัน**: **Cricothyroid vs. Vocalis**!
- **The ONLY Abductor ("Safety Muscle") (`57` Lec Q13, `55` Lec Q5, `56` Lab Q22a):**
  - **Posterior cricoarytenoid m.** เป็นกล้ามเนื้อมัดเดียวที่ **Abduct vocal ligaments / เปิด Rima glottidis** (จำเป็นตอน **หายใจเข้าเต็มที่ / Forced inspiration**); ส่วน Lateral cricoarytenoid, Transverse arytenoid, Oblique arytenoid ทั้งหมด **Adduct / ปิด Rima glottidis**!
- **Conus Elasticus vs. Quadrangular Membrane (`57` Lec Q9–12, `56` Lec Q10–11, `55` Lec Q4):**
  - **Quadrangular membrane:** ขอบบน = Aryepiglottic lig., ขอบล่าง = **Vestibular ligament (False vocal fold)** → อยู่ด้านข้างของ **Vestibule** (กระดูกไก่ติด Vestibular fold → ปวดผ่าน **Internal laryngeal n.** และบาดเจ็บ **Lower border of quadrangular membrane**!).
  - **Conus elasticus (Cricovocal membrane):** ขอบบนอิสระ = **Vocal ligament (True vocal fold)**, ด้านหน้า = **Median cricothyroid ligament** (**Emergency cricothyrotomy**! `56` Q7, `57` Lab Q7a), เป็น **Lateral wall of infraglottic cavity** (`57` Q9!), ผิวนอกติดกับ **Thyroarytenoid & Vocalis muscles** (`55` Q4!).
  - **Ventricle & Saccule (Middle cavity):** มี **Mucous glands** หลั่งเมือกเคลือบป้องกันการเสียดสีของ Vocal fold (`57` Lec Q10, Q12!).
- **Dividing Line = Vocal Fold:**
  - **Above vocal fold (รวม Epiglottis & Vestibular fold):** Sensory = **Internal laryngeal n.**; Artery = **Superior laryngeal a.** (จาก Sup. thyroid a.).
  - **Below vocal fold (Infraglottic cavity):** Sensory = **Recurrent laryngeal n.**; Artery = **Inferior laryngeal a.** (จาก Inf. thyroid a. ← Thyrocervical trunk ← Subclavian a.).
  - **Most movable cartilage controlling Rima glottidis:** **Arytenoid cartilage** (`56` Q12, `54` Q4). **Muscles inserting on Epiglottis:** **Aryepiglottic & Thyroepiglottic** (`56` Lab Q7a).

### 3. Vascular Supply Traps (อ.ปานจิตต์)
- **First Tributary of Internal Jugular Vein (IJV) (`57` Lec Q17, Lab Q23a):** **Inferior petrosal sinus**! (IJV เริ่มจาก Sigmoid sinus ที่ Jugular foramen แล้วรับ Inferior petrosal sinus เป็น Tributary แรกทันทีใต้ฐานกะโหลก).
- **Major Arterial Anastomoses (`55` Lec Q4, `54` Lec Q7, `57` Sheet P4):**
  - **ECA ↔ ICA:** **Angular a.** (ปลาย Facial a.) ↔ **Dorsal nasal br.** (ของ Ophthalmic a. จาก ICA)!
  - **ECA ↔ Subclavian a.:** **Descending br. of occipital a.** (ECA) ↔ **Deep cervical a.** (จาก Costocervical trunk ของ Subclavian a.)!
- **Carotid Sinus vs. Carotid Body (`57` Lec P4, `55` Lec Q2):**
  - **Carotid **S**inus** = Pre**SS**oreceptor (Baroreceptor, ควบคุม BP) | **Carotid Body** = **Chemoreceptor** (ไวต่อ Anoxemia / O₂ / CO₂) — ทั้งคู่เลี้ยงด้วย **CN IX**!
- **Venous Danger Triangle: Pterygoid Plexus ↔ Cavernous Sinus & Facial Vein:**
  - **Pterygoid venous plexus ↔ Cavernous sinus:** ผ่าน **Foramen ovale & Sphenoidal emissary foramen (of Vesalius)** (`55` Lec Q3, `57` Lec Q21)!
  - **Facial vein ↔ Cavernous sinus (`54` Q4, `56` Q35, Lab 54 p.9):**
    - *ทางตรง (Anterior / Upper lip / Nose):* Facial v. → Angular v. → **Superior ophthalmic vein** → Cavernous sinus (*ตามตำราหลักและ `03_vascular_hn_notes` หน้า 49–50 นี่คือทางเชื่อมหลักที่ อ.ปานจิตต์ เฉลยแก้ตอนท้าย!*).
    - *ทางอ้อม (Cheek / Maxillary molars):* Facial v. → **Deep facial vein** → **Pterygoid venous plexus** → **Inferior ophthalmic vein** (หรือ Emissary veins ผ่าน Foramen ovale) → Cavernous sinus (*จึงพบตัวลวง `Inferior ophthalmic vein` และ `Deep facial vein` โผล่คู่กันใน `54` & `56`!*).
- **ECA & Maxillary Artery Traps:**
  - แขนง ECA ที่ **ไม่ได้เลี้ยง Major salivary glands (`57` Q16, Q22):** **Ascending pharyngeal artery**! (อีก 5 เส้น: Facial, Lingual, Maxillary, Superficial temporal ล้วนให้แขนงเลี้ยง Parotid/Submandibular/Sublingual glands).
  - แขนงที่ออก **ด้านตรงข้ามกับ Occipital a.** (`55` Q1): **Facial artery**.
  - ผูกหลอดเลือดเพื่อหยุดเลือดจาก **เบ้าฟันเขี้ยวบน (Upper canine socket)** (`57` Q19): **Infraorbital artery** (ให้ Anterior superior alveolar a. เลี้ยงฟันหน้าบน; ส่วน PSA เลี้ยงฟันกรามบน!).
  - **Major blood supply of soft palate (`54` Q2):** **Ascending palatine a.** (จาก Facial a.)! **Blood supply to tip of tongue (`54` Q8):** **Arteria profunda linguae** (ส่วนที่ 3 ของ Lingual a.)! **Epidural hemorrhage (`54` Q6):** **Middle meningeal a.** (ถูกโอบด้วย Auriculotemporal n.).

### 4. Lymphatic Drainage Traps (อ.กนกวรรณ — พี่มาย)
- **กฎทองทางทันตกรรม (Dental & Tongue Triage — `55`, `56`, `57` ออกทุกปี!):**
  - **Submental nodes:** **ฟันหน้าล่าง (Mandibular incisors & canines)** + **ปลายลิ้น (Tip of tongue)** + **Lingual frenulum** + **กลางริมฝีปากล่าง** + **Anterior floor of mouth** + คาง.
  - **Submandibular nodes:** **ฟันบนทุกซี่ (Maxillary teeth ทั้งหน้าและหลัง!)** + **ฟันหลังล่าง (Mandibular premolars & molars!)** + **Anterior hard palate** + **ขอบข้างลิ้น (Lateral body of tongue)** (`55` Q3, `54` Q7) + **Posterior floor of mouth** + **Submandibular & Sublingual glands** (`57` Lab Q14–15) + ริมฝีปากบนและข้างริมฝีปากล่าง.
  - **Inferior deep cervical (Jugulo-omohyoid) nodes:** **กลางลิ้นด้านหน้า 2/3 (Central body of tongue, Bilateral!)** + รับ Secondary จาก Submental และ **Occipital nodes**!
  - **Superior deep cervical (Jugulodigastric / Tonsillar) nodes:** **Palatine tonsil** (`56` Q13!) + **โคนลิ้น / Posterior 1/3 & Lingual tonsil (Bilateral!)**.
  - **Retropharyngeal nodes:** **Soft palate** (`56` Q18, `57` Q24!), **Pharyngeal tonsil / Adenoid** (`55` Q1!), **Posterior hard palate**, Nasopharynx, Posterior nasal cavity, Paranasal sinuses, Auditory tube & Middle ear! *(ระวัง: ฟันกรามล่าง / แผลมุมขากรรไกร / Floor of mouth ไม่ใช่ Primary ของ Retropharyngeal!)*.
  - **External jugular (Superficial cervical) nodes:** **Angle of mandible** & External ear *(Angle of mandible ไม่ drain เข้า Parotid node! `55` Lab Q2b)*.
- **Lymphatic Pathway & Ducts (`55` Q4–6, `57` P5):**
  - ลำดับ: **Lymphatic capillaries → Collecting vessels (Vessel) → Lymph nodes → Lymphatic trunks (Trunk) → Lymphatic ducts (Duct) → Venous angle**.
  - หน้าที่: **Drain excess interstitial fluid จาก Tissue ไป Venous blood** + ขนส่ง **Dietary lipids & Fat-soluble vitamins (A, D, E, K)** (ไม่ขนน้ำตาล/กรดอะมิโน/วิตามินละลายน้ำ!).
  - **Thoracic duct** เทเข้า **Left venous angle (Junction of Left IJV & Left subclavian v.)** *(ระวังตัวลวง EJV ในช้อยส์ `55` Q6A/B/E!)*; รับจาก **Lower half + Upper left half (3/4)** ส่วน **Right lymphatic duct** เทเข้า **Right venous angle** รับเฉพาะ **Upper right quadrant (1/4)**.

### 5. Fascial Planes & Approved P'Pao / Aj. PJ & KJ SCALP Rules (รศ.ทพ.ทวีพงศ์ — พี่เปา)

> [!IMPORTANT]
> **ตารางเทียบชั้น SCALP ฉบับสมบูรณ์ (รวมข้อสังเกตระหว่าง "ชีท P'Pao ดั้งเดิม" vs "แนวอธิบาย Aj. PJ & KJ / `05_fascia_ppao`"):**
> ใช้ตอบคำถาม **"โครงสร้างใดอยู่ในระนาบเดียวกับชั้นใดของ SCALP"** ซึ่งออกสอบ Lecture แทบทุกปี (`54` Q1–7, `55` Q1–6, `56` Q24–34, `57` Q27–30)!

| ชั้น SCALP | เทียบเท่าโครงสร้างใน Head & Neck | รายการที่ **ตรงกันทุกสำนัก (`ขสก.` ชัวร์ 100%)** | จุดแยกวิเคราะห์เมื่อความเห็นชีทต่างกัน (P'Pao vs Aj. PJ/KJ/P'Nung) |
| :--- | :--- | :--- | :--- |
| **S (Skin)** | ผิวหนังศีรษะและคอ | - **Cutaneous nerves**<br>- **Sensory branches of facial n.** (ที่เลี้ยงผิวหนังตามชีท) | โจทย์มักไม่ค่อยหลอกชั้นนี้ แต่มักใช้เป็นตัวลวงคู่กับ **Auriculotemporal n.** (ต้องตอบ **C** ไม่ใช่ S!) |
| **C (Connective tissue)** | Subcutaneous fibroadipose tissue (ก่อนถึง SMAS / Platysma) | - **Auriculotemporal nerve (`C`)** *(ออก `54` Q6, `55` Q5, `56` Q28, `57` Q28 — ตอบ `C`!)* | - **Occipital / Mastoid / Facial lymph nodes:** ใน **ชีทเก่าพี่เปา (`approved_kj_pj_notes_p1.png`)** และเฉลย `55` Q6 / `56` Q29 ตอบ **`C`**; แต่ใน **เลคเชอร์สอนสด/โน้ต P'Nung (`lab_scalp_pacs_approved.webp` & `05_fascia_ppao`)** มองว่าอยู่ช่องหลวมระหว่างกล้ามเนื้อกับ Deep fascia จึงบอก **`L`** — *เข้าห้องสอบ: หากถามตามแนวเก่า ขสก. พี่เปา เลือก `C`, ยกเว้นอาจารย์เน้นในห้องปีนั้นว่าเป็น `L`* |
| **A (Aponeurosis / SMAS)** | Galea aponeurotica, Temporoparietal fascia, **SMAS**, **Platysma** (Deep layer of superficial fascia) | - **Frontalis m., Platysma m., Muscles of facial expression**<br>- **Botox injection** (สำหรับกล้ามเนื้อแสดงสีหน้า `56` Q27, `57` Q27, `05_fascia_ppao`)<br>- **Facial n. (motor)** *(ยกเว้นแขนงเลี้ยง Buccinator)*<br>- **Facial a., Angular a., Supraorbital n., Infraorbital n.**<br>- **External jugular vein (`A`) & Anterior jugular vein (`A`)** *(กฎพี่จ้อน/พี่เปา: "vein ดูว่าเป็น superficial vein มั้ย ถ้าใช่ = ชั้น A"! `54` Q2, `56` Q25)* | - หมายเหตุ **Botox injection (`55` Q4 vs `56`/`57` Q27):** ถ้าโจทย์หมายถึงฉีดลดริ้วรอยหน้าผาก/ใบหน้า = **`A`** (กล้ามเนื้อแสดงสีหน้า); มีเฉพาะรุ่น `55` ที่เฉลยโน้ตเถียงว่าเป็น `E. none` (อ้างว่าฉีด Masseter = `P`) แต่ตัว `05_fascia_ppao` ระบุ **`ฉีด botox -> A`** ชัดเจน!<br>- หมายเหตุ **EJV / AJV:** ใน `05_fascial_plane_2025_blank.txt` บางบันทึกจดว่า EJV/AJV อยู่ช่อง `L` ระหว่าง Platysma กับ SCM, แต่กติกาตาราง **Approved (`approved_kj_pj_notes_p1.png` & `56` Q25)** ฟันธงให้ Superficial veins อยู่ที่ชั้น **`A`**! |
| **L (Loose CT)** | Subgaleal / Danger space (ระหว่าง SMAS/Platysma กับ Deep fascia) | - **Communicating / Emissary veins (`L`)** *(เชื่อมหลอดเลือดชั้นตื้น-ลึก)* | - **Parotid gland & Temporal fat pad & Submandibular gland:**<br>  • ตาม **`05_fascia_ppao` & โน้ต Lab 57:** ช่องว่างที่มี **Parotid gland (ส่วน superficial)** วางตัวอยู่ระหว่าง SMAS (`A`) กับ Investing fascia (`P`) จัดเป็น **`L`**!<br>  • ตาม **ชีท Approved พี่เปา (`lab_scalp_pacs_approved.webp`):** **Parotid gland (`P` หรือ `L`)**, **Submandibular gland (`P` — หุ้มด้วย Investing fascia!)**, **Temporal fat pad (`P` หรือ `L` ขึ้นกับชั้น Intermediate/Deep temporal fascia)** |
| **P (Pericranium / Deep Fascia)** | Pericranium, **Deep temporal fascia**, Parotideomasseteric fascia, **Investing layer of deep cervical fascia (SLDCF)** | - **Investing fascia (`P`)**<br>- **Sternocleidomastoid (SCM) (`P`)**<br>- **Masseter m. (`P`)**<br>- **Submandibular gland (`P`)** *(หุ้มด้วย Investing fascia — ออก Lab 56 Q8a!)*<br>- **Zygomatico-orbital a. (`P`)** | **คำถาม 3 กฎทอง (`approved_kj_pj_notes_p1.png`):**<br>1. **Nerve/Artery** ดูว่าไปเลี้ยง Structure ใด Structure นั้นอยู่ชั้นไหน -> ตอบชั้นนั้น<br>2. **Vein** ถ้าเป็น Superficial vein -> ตอบ **`A`**<br>3. ถ้าอยู่ **ระหว่าง 2 ชั้นที่ติดกัน** (เช่น C กับ A) -> ตอบชั้นบน/ตื้นกว่า (**`C`**)! |
| **ไม่ตรงชั้นใดเลย (`None of the above`)** | อยู่ **ลึกกว่า** Investing fascia (P) หรือไม่เข้าพวกในแผนผัง SCALP | - **Buccinator m.** & **Buccal br. of facial n.** (ที่เลี้ยง Buccinator)<br>- **Buccal fat pad**<br>- **Temporalis m.**<br>- **Stylohyoid m.** (`54` Q3)<br>- **Stylohyoid ligament** (`54` Q7, `56` Q25b — *ระวังสลับกับ Stylomandibular lig. ซึ่งเป็น Investing fascia [P]!*)<br>- **External carotid artery (ECA)** (`54` Q5, `56` Q34!) | **ห้ามตอบ P เด็ดขาด!** เพราะโครงสร้างเหล่านี้อยู่ลึกกว่า Investing fascia / Deep temporal fascia หรือแยกเป็น Visceral/Masticator/Deep cervical plane แล้ว! |

- **Muscle Barriers & Neck Spaces Traps (`54`–`57`):**
  - **Medial pterygoid m.** (กั้น Pterygomandibular ↔ Lateral pharyngeal) — *ระวังข้อสอบ `57` Q30 ใช้คำหลอกว่า `"middle pterygoid"` (ไม่มีจริง!) ทำให้ตัวเลือกถูกกลายเป็น **`None of the above`**!*
  - **Zygomaticus major m.** (กั้น Canine ↔ Buccal), **Buccinator m.** (กั้น Vestibular ↔ Buccal), **Mylohyoid m.** (กั้น Sublingual ↔ Submandibular), **Ant. belly of digastric m.** (กั้น Submental ↔ Submandibular).
  - **Alar fascia** สิ้นสุดที่ **C7** โดยเชื่อมกับ Buccopharyngeal fascia → ด้านหน้าคือ **Retropharyngeal space** (ช่วยการเคลื่อนไหวของ Pharynx ตอนกลืน) → ทะลุ Alar fascia ด้านหลังคือ **Danger space** (ไหลลง **Posterior mediastinum** ถึง Diaphragm!).

### 6. Upper Limb Traps (อ.ขจรเกียรติ / อ.อนุพงศ์)
- **Brachioradialis Paradox (`54` Q9, `55` Lab Q6a, `56` Q21, `57` Lab Q32b):** อยู่ **Posterior/Extensor compartment** (เกาะฝั่ง Lateral), เลี้ยงด้วย **Radial nerve** เหมือนกล้ามเนื้อเหยียดทุกมัด — **แต่ Action คือ FLEXION of forearm (elbow)!**
- **Brachialis vs. Biceps Brachii (`54` Q8, `57` Q39/Q48):**
  - **Supination of forearm** = **Biceps brachii + Supinator** (Biceps ข้ามทั้ง Shoulder & Elbow & Radioulnar!).
  - **Brachialis** เกาะที่ Ulna → ทำได้แค่ **Elbow flexion** เท่านั้น (**ไม่เกี่ยวข้องกับ Radioulnar joint!**).
- **Scapula vs. Shoulder Joint Stabilization (`57` Lab Q38a, `54` Q2):**
  - **Serratus anterior** (Long thoracic n.) → Stabilizes **Scapula** against rib cage (เสียแล้วเกิด **Winged scapula**) — **ไม่ได้ stabilize shoulder (glenohumeral) joint!**
  - **Rotator cuff muscles (SITS)** → Stabilizes **Shoulder (Glenohumeral) joint**! (โดย **Teres minor** เลี้ยงด้วย **Axillary n.**, ส่วน **Supraspinatus & Infraspinatus** เลี้ยงด้วย **Suprascapular n.**, **Subscapularis** เลี้ยงด้วย **Subscapular n.**).
- **Hand Intrinsic Exceptions & Clinical Signs (`56` Q22, `57` Q28/42–46, `54` Q12):**
  - **Adductor pollicis** อยู่ที่โคนนิ้วโป้งแต่เลี้ยงด้วย **Ulnar nerve**! (Median n. เลี้ยงแค่ **LOAF**: 2 Lateral lumbricals + OP, APB, FPB).
  - **Dorsal interossei = DAB (Abduct)** | **Palmar interossei = PAD (Adduct)** — ทั้งหมดเลี้ยงด้วย **Ulnar n.**!
  - **Surgical neck fracture / Lateral shoulder IM injection** → **Axillary n.** (Abduct แขนไม่ได้ / หัวไหล่ลีบ).
  - **Midshaft humerus / Spiral groove / Saturday night palsy** → **Radial n.** (**Wrist drop**, เหยียดนิ้วโป้ง/ข้อมือไม่ได้).
  - **Carpal tunnel / Flexor retinaculum** → **Median n.** (**Ape hand**, **Hand of benediction / Pope hand**, ทำ **O sign** ไม่ได้).
  - **Cubital tunnel (หลัง Medial epicondyle)** → **Ulnar n.** (**Claw hand**, กาง/หุบนิ้วไม่ได้).

---

## Part 3: 30 High-Yield Mock Exam Questions (2nd/3rd-Order MCQ + Lab Spotter Scenarios)

> [!NOTE]
> **คำแนะนำในการทำข้อสอบจำลอง:** ข้อสอบชุดนี้ออกแบบครบทั้ง **6 หัวข้อ (หัวข้อละ 5 ข้อ = 30 ข้อ)** โดยผสมผสานโจทย์ประยุกต์ 2nd/3rd-order (ข้อ 1–4, 6–9, 11–14, 16–19, 21–24, 26–29) กับโจทย์จำลองสถานีแล็บ ก./ข. (ข้อ 5, 10, 15, 20, 25, 30) แนะนำให้ทำรวดเดียวก่อนแล้วตรวจวิเคราะห์จุดตัดตัวเลือกในเฉลยด้านล่าง

### หมวด A: Pharynx (ข้อ 1–5)

**ข้อ 1.** นักศึกษาทันตแพทย์ทำหัตถการในช่องปากแล้วสังเกตเชื้อจาก **Nasopharynx** แพร่ลงสู่ **Oropharynx** พร้อมทั้งตรวจพบการติดเชื้อทะลุผนังคอหอยออกสู่ **Retropharyngeal space** จงเรียงลำดับช่องเปิดที่เชื้อผ่านจาก Nasopharynx ลงสู่ Oropharynx และชั้นที่เชื้อต้องเจาะทะลุจากชั้นในสุดออกนอกสุดของผนังคอหอยให้ถูกต้อง:
- A. Oropharyngeal isthmus | Mucosa → Buccopharyngeal fascia → Muscular layer → Pharyngobasilar fascia
- B. Pharyngeal isthmus | Mucosa → Pharyngobasilar fascia → Muscular layer → Buccopharyngeal fascia
- C. Pharyngeal recess | Mucosa → Pharyngobasilar fascia → Muscular layer → Prevertebral fascia
- D. Choanae | Mucosa → Buccopharyngeal fascia → Muscular layer → Investing fascia
- E. Auditory tube | Mucosa → Prevertebral fascia → Muscular layer → Buccopharyngeal fascia

**ข้อ 2.** ผู้ป่วยชายถูกของมีคมแทงบริเวณข้างคอ ลึกผ่านช่องว่างระหว่าง **Middle pharyngeal constrictor** และ **Inferior pharyngeal constrictor** โครงสร้างใดมีโอกาสได้รับบาดเจ็บมากที่สุด และหากกล้ามเนื้อ **Stylopharyngeus** สูญเสียการทำงานร่วมด้วยจะเกิดจากความเสียหายของเส้นประสาทใด?
- A. Internal laryngeal nerve & Superior laryngeal artery | Glossopharyngeal nerve (CN IX)
- B. Recurrent laryngeal nerve & Inferior laryngeal artery | Pharyngeal plexus (CN X)
- C. External laryngeal nerve & Superior thyroid artery | Glossopharyngeal nerve (CN IX)
- D. Glossopharyngeal nerve & Stylohyoid ligament | Vagus nerve (CN X)
- E. Levator veli palatini & Ascending palatine artery | Maxillary nerve (V2)

**ข้อ 3.** ข้อใดกล่าวถึง **กล้ามเนื้อคอหอย** และ **Palatine tonsil** ได้ **ถูกต้องทั้งหมด**?
- A. Inferior constrictor muscle เป็นกล้ามเนื้อรูปพัด (Fan-shaped) ที่มี Origin จาก Greater horn ของ Hyoid bone เพียงแห่งเดียว
- B. Palatine tonsil ได้รับเลือดแดงหลักจาก Lingual artery และระบายเลือดดำเข้าสู่ Pterygoid venous plexus โดยตรงเพียงทางเดียว
- C. Salpingopharyngeal fold วางตัวอยู่ด้านหน้า (Anterior) ต่อ Torus levatorius และหุ้มกล้ามเนื้อ Tensor veli palatini
- D. ส่วน Thyropharyngeus ของ Inferior constrictor มี Origin ที่ Oblique line of thyroid cartilage และกล้ามเนื้อนี้ประกอบเป็นผนังด้านหลังของ Laryngopharynx
- E. Palatopharyngeus muscle มี Origin ที่กระดูก Styloid process และมีหน้าที่ Constriction เพื่อบีบอาหารลงสู่หลอดอาหาร

**ข้อ 4.** ผู้ป่วยเด็กมาตรวจด้วยอาการหูชั้นกลางอักเสบ (Otitis media) ร่วมกับคัดจมูกเรื้อรัง แพทย์ส่องกล้องตรวจบริเวณหลังโพรงจมูก (Nasopharynx) พบต่อมน้ำเหลืองโตผิดปกติบริเวณแอ่งหลังต่อ Torus tubarius ข้อใดกล่าว **ถูกต้อง** เกี่ยวกับโครงสร้างทางกายวิภาคในบริเวณนี้?
- A. Auditory tube เชื่อมต่อระหว่าง Inner ear กับ Nasopharynx จึงทำให้เชื้อจากคอหอยลามเข้าสู่ Cochlea ได้โดยตรง
- B. บริเวณแอ่งด้านหลังและเหนือต่อ Torus tubarius เรียกว่า Piriform recess ซึ่งเป็นตำแหน่งที่พบ Tubal tonsil ได้บ่อยที่สุด
- C. การขยายโตของ Pharyngeal tonsil (Adenoid) ในเด็กอาจไปอุดกั้นรูเปิดของ Auditory tube และพบ Tubal tonsil ได้ภายใน Nasopharynx
- D. เยื่อบุของ Nasopharynx ได้รับความรู้สึกหลักจาก Glossopharyngeal nerve (CN IX) ผ่านทาง Pharyngeal plexus
- E. Torus levatorius เกิดจากการนูนของกล้ามเนื้อ Salpingopharyngeus ซึ่งเลี้ยงด้วย CN IX โดยตรง

**ข้อ 5. [Lab Spotter Scenario — Pharynx]** ในห้องปฏิบัติการมหกายวิภาคศาสตร์ อาจารย์ปักเข็มหมุด **สีแดง** ที่บริเวณ **แอ่งข้างทางเข้ากล่องเสียง** ที่มีขอบเขตด้านในเป็น Aryepiglottic fold และขอบเขตด้านนอกเป็น Thyroid cartilage กับ Thyrohyoid membrane และปักเข็มหมุด **สีเขียว** ที่ท่อทางเดินอาหารที่เริ่มต่อลงไป **ต่ำกว่า Lower border of cricoid cartilage (ระดับ C6)**:
- **ก.** โครงสร้างที่เข็มสีแดงปักอยู่มีชื่อว่าอะไร และเส้นประสาทใดทอดอยู่ลึกต่อเยื่อเมือกในแอ่งนี้?
- **ข.** โครงสร้างที่เข็มสีเขียวปักอยู่เป็น Laryngopharynx หรือ Esophagus และหากผู้ป่วยก้างปลาติดในแอ่งที่เข็มสีแดงปักอยู่จะมีอาการทางคลินิกอย่างไร?

---

### หมวด B: Larynx (ข้อ 6–10)

**ข้อ 6.** ผู้ป่วยหญิงรับประทานต้มยำไก่แล้วมีอาการเจ็บแปลบเวลากลืนและออกเสียง แพทย์ส่องกล้อง Laryngoscope พบเศษกระดูกไก่ติดอยู่ระหว่าง **Vestibular folds (False vocal cords)** ทั้ง 2 ข้าง โครงสร้างที่เป็นแกนเอ็นของพับดังกล่าวที่ได้รับบาดเจ็บ และเส้นประสาทที่นำความรู้สึกเจ็บในตำแหน่งนี้คือข้อใด?
- A. Upper free border of quadrangular membrane | External laryngeal nerve
- B. Lower free border of quadrangular membrane | Internal laryngeal nerve
- C. Upper free border of conus elasticus | Recurrent laryngeal nerve
- D. Median cricothyroid ligament | Internal laryngeal nerve
- E. Lower free border of conus elasticus | Pharyngeal plexus (CN IX)

**ข้อ 7.** ภายหลังการผ่าตัดต่อมไทรอยด์ (Total thyroidectomy) ผู้ป่วยเกิดภาวะหายใจลำบากอย่างรุนแรง เนื่องจาก **Rima glottidis ปิดแคบลงไม่สามารถกางเปิดออกได้ขณะหายใจเข้าเต็มที่ (Forced inspiration)** ภาวะนี้เกิดจากอัมพาตของกล้ามเนื้อใดมากที่สุด และผู้ป่วยจะสูญเสียการรับความรู้สึก (Sensory) ที่บริเวณใดของกล่องเสียง?
- A. Cricothyroid muscle | Mucosa เหนือ Vocal fold และ Epiglottis
- B. Lateral cricoarytenoid muscle | Mucosa ใน Ventricle of larynx
- C. Posterior cricoarytenoid muscle | Mucosa ต่ำกว่า Vocal fold (Infraglottic cavity)
- D. Transverse arytenoid muscle | Mucosa ใน Piriform recess
- E. Vocalis muscle | Mucosa เหนือ Vestibular fold

**ข้อ 8.** พิจารณากลไกการปรับระดับเสียงสูง–ต่ำ (Pitch) และการเคลื่อนไหวของข้อต่อกล่องเสียง ข้อใดจับคู่ **กล้ามเนื้อที่ทำให้เกิด Pitch ตรงข้ามกัน** และระบุ **กล้ามเนื้อที่มาเกาะที่ Epiglottis** ได้ถูกต้อง?
- A. Cricothyroid vs. Vocalis | Aryepiglottic และ Thyroepiglottic muscles
- B. Thyroarytenoid vs. Vocalis | Posterior และ Lateral cricoarytenoid muscles
- C. Transverse arytenoid vs. Oblique arytenoid | Cricothyroid และ Sternothyroid muscles
- D. Cricothyroid vs. Lateral cricoarytenoid | Stylopharyngeus และ Palatopharyngeus muscles
- E. Thyroepiglottic vs. Aryepiglottic | Transverse arytenoid และ Vocalis muscles

**ข้อ 9.** ผู้ป่วยเกิดภาวะทางเดินหายใจส่วนบนอุดกั้นเฉียบพลันเหนือระดับ Vocal fold แพทย์จำเป็นต้องทำหัตถการ **Emergency cricothyrotomy** เพื่อเปิดทางเดินหายใจ ตำแหน่งที่แพทย์กรีดเปิดเข้าไปเป็นส่วนหน้าของเยื่อแผ่นใด เยื่อแผ่นนั้นทำหน้าที่เป็นผนังด้านข้างของช่องใด และมีกล้ามเนื้อใดวางแนบอยู่ด้านนอกของมัน?
- A. Quadrangular membrane | Vestibule of larynx | Aryepiglottic & Oblique arytenoid muscles
- B. Thyrohyoid membrane | Middle part (Ventricle) | Sternohyoid & Omohyoid muscles
- C. Conus elasticus | Infraglottic cavity | Thyroarytenoid & Vocalis muscles
- D. Conus elasticus | Vestibule of larynx | Posterior cricoarytenoid & Cricothyroid muscles
- E. Cricotracheal membrane | Trachea | Transverse arytenoid & Lateral cricoarytenoid muscles

**ข้อ 10. [Lab Spotter Scenario — Larynx]** บนโมเดลกล่องเสียง อาจารย์ชี้ **หมายเลข 1** ไปยังกระดูกอ่อนคู่รูปพีระมิดที่ตั้งอยู่บนขอบบนของ Lamina of cricoid cartilage และชี้ **หมายเลข 2** ไปยังช่องด้านล่างของ Vocal folds ที่มีเยื่อบุสีชมพู:
- **ก.** กระดูกอ่อน **หมายเลข 1** มีชื่อว่าอะไร เป็นกระดูกอ่อนที่เคลื่อนไหวมากที่สุดเพื่อควบคุมความกว้างของ Rima glottidis ใช่หรือไม่ และจงระบุชื่อ Processes ทั้ง 2 ของมัน?
- **ข.** ช่อง **หมายเลข 2** มีชื่อว่าอะไร และได้รับเลือดแดงมาเลี้ยงจากหลอดเลือดแดงชื่อใด (ระบุหลอดเลือดต้นทางด้วย)?

---

### หมวด C: Vascular Supply of Head & Neck (ข้อ 11–15)

**ข้อ 11.** ทันตแพทย์ถอนฟัน **เขี้ยวบน (Maxillary canine)** ให้ผู้ป่วย แล้วพบเลือดแดงพุ่งไม่หยุดจากเบ้าฟัน (Socket) หากจำเป็นต้องพิจารณาผูกหลอดเลือดที่ใกล้ที่สุดเพื่อควบคุมเลือดออกดังกล่าว หลอดเลือดใดคือต้นตอโดยตรง และหากเทียบกับหลอดเลือดที่เลี้ยง **Soft palate** และ **ปลายลิ้น (Tip of tongue)** จะเป็นหลอดเลือดใดตามลำดับ?
- A. Posterior superior alveolar artery | Sphenopalatine artery | Dorsal lingual artery
- B. Infraorbital artery | Ascending palatine artery | Arteria profunda linguae
- C. Inferior alveolar artery | Greater palatine artery | Submental artery
- D. Sphenopalatine artery | Descending palatine artery | Suprahyoid branch
- E. Buccal artery | Tonsillar branch of facial artery | Sublingual artery

**ข้อ 12.** ข้อใดกล่าวถึง **แขนงและการเชื่อมโยง (Anastomoses) ของ External carotid artery (ECA)** ได้ **ถูกต้องที่สุด**?
- A. Ascending pharyngeal artery เป็นแขนงที่ใหญ่ที่สุดของ ECA และให้แขนงหลักไปเลี้ยงต่อมน้ำลาย Submandibular และ Parotid
- B. การเชื่อมโยงระหว่างระบบ **ECA และ ICA** เกิดขึ้นที่มุมตาด้านในผ่าน **Angular artery** กับ **Dorsal nasal branch** ของ Ophthalmic artery
- C. การเชื่อมโยงระหว่างระบบ **ECA และ Subclavian artery** เกิดขึ้นผ่าน Sphenopalatine artery กับ Infraorbital artery
- D. Facial artery แยกออกจากด้านหลังของ ECA ในระดับเดียวกับ Posterior auricular artery
- E. ปลายของ ECA แตกเป็น Superficial temporal artery และ Maxillary artery ที่ระดับ Lower border of thyroid cartilage

**ข้อ 13.** ผู้ป่วยเกิดฝีอักเสบรุนแรงบริเวณริมฝีปากบนและข้างจมูก (Danger triangle of face) ต่อมาเกิดภาวะแทรกซ้อนรุนแรงคือ **Cavernous sinus thrombosis** และตรวจพบระดับออกซิเจนในเลือดต่ำกระตุ้น Chemoreceptor ที่บริเวณคอ ข้อใดกล่าวถูกต้องเกี่ยวกับ **ทางเชื่อมหลอดเลือดดำเข้าสู่ Cavernous sinus**, **Tributary แรกของ IJV**, และ **ตัวรับที่ Carotid bifurcation**?
- A. หลอดเลือดดำเชื่อม Pterygoid venous plexus ↔ Cavernous sinus ผ่าน Foramen spinosum & rotundum | Tributary แรกของ IJV = Common facial vein | Carotid sinus = Chemoreceptor
- B. หลอดเลือดดำเชื่อม Facial vein ↔ Cavernous sinus ทางตรงผ่าน **Superior ophthalmic vein** (และจาก Pterygoid plexus ผ่าน **Foramen ovale / Sphenoidal emissary foramen**) | Tributary แรกของ IJV = **Inferior petrosal sinus** | Carotid body = **Chemoreceptor**
- C. หลอดเลือดดำเชื่อม Pterygoid plexus ↔ Cavernous sinus ผ่าน Carotid canal | Tributary แรกของ IJV = Lingual vein | Carotid sinus = Chemoreceptor
- D. หลอดเลือดดำเชื่อม Facial vein ↔ Cavernous sinus ผ่าน Transverse facial vein | Tributary แรกของ IJV = Inferior petrosal sinus | Carotid body = Pressoreceptor
- E. หลอดเลือดดำเชื่อม Anterior jugular vein ↔ Cavernous sinus ผ่าน Jugular foramen | Tributary แรกของ IJV = Superior thyroid vein | Carotid body = Proprioceptor

**ข้อ 14.** พิจารณาความสัมพันธ์ของ **Maxillary artery, Lingual artery และ Epiglottis/Neck vessels** ข้อใดกล่าว **ถูกต้อง**?
- A. Middle meningeal artery เป็นแขนงของ Pterygoid (2nd) part ของ Maxillary artery ถูกโอบด้วย Lingual nerve และทำให้เกิด Subdural hemorrhage
- B. Hyoglossus muscle แบ่ง Lingual artery ออกเป็น 3 ส่วน โดย Dorsal lingual branches ออกจากส่วนที่ 3 หน้าต่อขอบกล้ามเนื้อ
- C. Maxillary artery ถูกแบ่งเป็น 3 ส่วนโดย Lateral pterygoid muscle โดยส่วนที่ 1 (Mandibular part) ให้ Inferior alveolar artery และ Middle meningeal artery
- D. ทุกแขนงของ Pterygopalatine (3rd) part ของ Maxillary artery ให้แขนงไปเลี้ยงกล้ามเนื้อบดเคี้ยว (Muscles of mastication) เป็นหลัก
- E. Transverse facial artery เป็นแขนงของ Facial artery ที่ทอดอยู่ใต้ต่อ Parotid duct และเหนือต่อ Zygomatic arch

**ข้อ 15. [Lab Spotter Scenario — Vascular Supply]** ในร่างอาจารย์ใหญ่ อาจารย์ผูกเชือก **สีแดง** ที่หลอดเลือดดำบริเวณหลังต่อ Ramus of mandible (เกิดจาก Superficial temporal v. + Maxillary v.) และผูกเชือก **สีฟ้า** ที่หลอดเลือดแดงด้านหลังคอซึ่งลอดผ่าน Transverse foramina ของกระดูกคอ C6–C1:
- **ก.** โครงสร้างที่ผูกเชือกสีแดงมีชื่อว่าอะไร และเลือดดำจาก **ฟันบน (Upper teeth)** สามารถระบายทางอ้อม (Drain indirectly) เข้าสู่โครงสร้างนี้ได้หรือไม่ เพราะเหตุใด?
- **ข.** โครงสร้างที่ผูกเชือกสีฟ้ามีชื่อว่าอะไร เป็นแขนงของหลอดเลือดใด และเมื่อเข้าสู่กะโหลกศีรษะแล้วทั้ง 2 ข้างจะรวมกันเป็นหลอดเลือดแดงชื่อใด?

---

### หมวด D: Lymphatic Drainage of Head & Neck (ข้อ 16–20)

**ข้อ 16.** ผู้ป่วยหญิงอายุ 70 ปี มาพบทันตแพทย์ด้วยแผลเรื้อรังและเลือดออกง่ายที่ **ขอบด้านข้างของตัวลิ้น (Lateral border of body of tongue)** ตรวจคลำพบต่อมน้ำเหลืองโตที่ใต้ขากรรไกรและด้านหน้าต่อกล้ามเนื้อ SCM จงระบุ **Superficial lymph node ที่เป็น Primary node ของรอยโรคนี้** และเปรียบเทียบกับกรณีที่รอยโรคอยู่ที่ **Central body of anterior 2/3 of tongue** กับ **Posterior 1/3 (Base) of tongue** ตามลำดับ:
- A. Submental nodes | Superior deep cervical nodes | Inferior deep cervical nodes
- B. Submandibular nodes | Inferior deep cervical nodes (bilateral) | Superior deep cervical / Jugulodigastric nodes (bilateral)
- C. Facial (buccal) nodes | Submandibular nodes | Submental nodes
- D. Superficial parotid nodes | Retropharyngeal nodes | Pretracheal nodes
- E. External jugular nodes | Submental nodes | Jugulo-omohyoid nodes

**ข้อ 17.** ผู้ป่วยมีอาการฟันผุทะลุโพรงประสาทและเป็นหนองที่ปลายรากฟัน **Mandibular left 1st molar** เปรียบเทียบกับผู้ป่วยอีกรายที่มีแผลอักเสบเรื้อรังที่ **Mandibular central incisor และกึ่งกลางริมฝีปากล่าง (Central part of lower lip)** ต่อมน้ำเหลืองกลุ่มแรก (Primary lymph node) ที่จะบวมโตในผู้ป่วยทั้งสองรายนี้คือกลุ่มใดตามลำดับ?
- A. Submental nodes | Submandibular nodes
- B. Retropharyngeal nodes | Submental nodes
- C. Submandibular nodes | Submental nodes
- D. Jugulodigastric nodes | Parotid nodes
- E. Submandibular nodes | Superior deep cervical nodes (โดยตรงไม่ผ่านกลุ่มผิว)

**ข้อ 18.** ภาวะติดเชื้อหรือมะเร็งในข้อใดที่มีโอกาสทำให้เกิดการบวมโตของ **Retropharyngeal lymph nodes** มากที่สุด และหากเป็นมะเร็งที่ **Angle of mandible** กับ **Palatine tonsil** จะแพร่กระจายไปยังต่อมน้ำเหลืองใดตามลำดับ?
- A. การติดเชื้อที่ Soft palate / Pharyngeal tonsil | External jugular (Superficial cervical) nodes | Jugulodigastric node
- B. ฟันผุที่ Mandibular 3rd molar | Deep parotid nodes | Submental nodes
- C. แผลที่ Floor of mouth ด้านหน้า | Buccal (Facial) nodes | Prelaryngeal nodes
- D. ต่อมน้ำลาย Submandibular อักเสบ | Submental nodes | Jugulo-omohyoid node
- E. แผลที่ปลายลิ้น | Occipital nodes | Pretracheal nodes

**ข้อ 19.** ข้อใดกล่าวถึง **หน้าที่, ลำดับการระบายน้ำเหลือง และ Thoracic duct** ได้ **ถูกต้องทั้งหมด**?
- A. หน้าที่ของระบบน้ำเหลืองคือขนส่ง Carbohydrates, Amino acids และวิตามินละลายน้ำเข้าสู่กระแสเลือด
- B. ลำดับการระบายน้ำเหลืองคือ Lymphatic trunk → Lymphatic duct → Lymphatic vessel → Venous angle
- C. Thoracic duct เทน้ำเหลืองลงสู่ **Junction ของ Right internal jugular vein และ Right subclavian vein**
- D. Thoracic duct รับน้ำเหลืองจากครึ่งล่างของร่างกายทั้ง 2 ข้าง และครึ่งบนฝั่งซ้ายของศีรษะ คอ ทรวงอก และแขนซ้าย แล้วเทลงสู่ **Left venous angle (Junction of Left IJV & Left subclavian v.)**
- E. Occipital lymph nodes ระบายน้ำเหลืองเข้าสู่ Parotid nodes ก่อนส่งต่อไปยัง Submandibular nodes

**ข้อ 20. [Lab Spotter Scenario — Lymphatics]** อาจารย์ปักเข็มที่ **Sublingual salivary gland (สถานี ก.)** และผูกเชือกที่ **Thoracic duct ที่ Root of neck ด้านซ้าย (สถานี ข.)**:
- **ก.** น้ำเหลืองจาก **Sublingual salivary gland** จะระบายไปยัง Primary lymph node ชื่ออะไร และหากเกิดมะเร็งที่ **Hard palate (บริเวณ Anterior)** สามารถแพร่กระจายเข้าสู่ Lymph node ชนิดเดียวกันนี้ได้หรือไม่?
- **ข.** **Thoracic duct** มีความสัมพันธ์ทางกายวิภาคอย่างไรกับ **Left common carotid artery, Vagus nerve และ 1st part of Left subclavian artery** ในร่างอาจารย์ใหญ่?

---

### หมวด E: Fascial Planes & SCALP Classification (ข้อ 21–25)

**ข้อ 21.** พิจารณาการเทียบโครงสร้างศีรษะและคอเข้ากับชั้นของ **SCALP (ตามแนวขสก. พี่เปา & Approved by Aj. PJ/KJ)** ข้อใดจับคู่ **ถูกต้องทุกตัว**?
- A. Auriculotemporal nerve = C | Botox injection (กล้ามเนื้อแสดงสีหน้า) & External jugular vein = A | Investing fascia & Masseter m. = P
- B. Auriculotemporal nerve = A | Stylohyoid ligament = P | External carotid artery = P
- C. Buccinator muscle = A | Anterior jugular vein = C | Temporalis muscle = L
- D. Facial nerve (motor to frontalis) = C | Communicating vein = P | Buccal branch of facial nerve (to buccinator) = A
- E. Submandibular gland = S | Cutaneous nerve = L | Mastoid lymph node = P

**ข้อ 22.** ในการแพร่กระจายของการติดเชื้อจากฟัน (Odontogenic infection) กล้ามเนื้อใดทำหน้าที่เป็น **ตัวกั้น (Barrier)** เพื่อป้องกันการลุกลามระหว่างช่องพังผืดตามลำดับต่อไปนี้: **(1) Pterygomandibular space ↔ Lateral pharyngeal space**, **(2) Canine space ↔ Buccal space**, **(3) Vestibular space ↔ Buccal space**, และ **(4) Sublingual space ↔ Submandibular space**?
- A. Middle pterygoid | Orbicularis oculi | Masseter | Anterior belly of digastric
- B. Medial pterygoid | Zygomaticus major | Buccinator | Mylohyoid
- C. Lateral pterygoid | Buccinator | Zygomaticus major | Geniohyoid
- D. Medial pterygoid | Quadratus labii superioris | Masseter | Platysma
- E. Buccinator | Zygomaticus major | Medial pterygoid | Mylohyoid

**ข้อ 23.** ผู้ป่วยเกิดการติดเชื้อจาก **Mandibular 3rd molar** ที่มีปลายรากอยู่ **ต่ำกว่า Mylohyoid line** เกิดภาวะบวมแข็งตึงทั้ง 2 ข้างใต้คางและใต้ลิ้น (Ludwig's angina) ต่อมาการติดเชื้อลุกลามเข้าสู่ **Retropharyngeal space** และทะลุเข้าไปใน **Danger space** ทำให้ติดเชื้อลงช่องอกอย่างรวดเร็ว ข้อใดอธิบายขอบเขตและการลุกลามนี้ได้ **ถูกต้อง**?
- A. เชื้อจาก Mandibular 3rd molar ทะลุเข้า Sublingual space โดยตรงก่อน แล้วจึงข้าม Mylohyoid ลง Submandibular space
- B. Retropharyngeal space อยู่ระหว่าง Prevertebral fascia กับ Investing fascia และสิ้นสุดที่ C4
- C. **Retropharyngeal space** อยู่ระหว่าง **Buccopharyngeal fascia** กับ **Alar fascia** (ซึ่งสิ้นสุดที่ **C7** โดยเชื่อมกับ Buccopharyngeal fascia) เมื่อทะลุ Alar fascia จะเข้า **Danger space** (ระหว่าง Alar กับ Prevertebral fascia) แล้วลงสู่ **Posterior mediastinum**!
- D. Danger space อยู่หน้าต่อ Pretracheal fascia จึงนำเชื้อลงสู่ Anterior mediastinum เหนือต่อหัวใจโดยตรง
- E. Submasseteric space อยู่ระหว่าง Medial pterygoid กับ Ramus of mandible จึงเป็นช่องที่ก่อให้เกิด Ludwig's angina โดยตรง

**ข้อ 24.** ข้อใดกล่าวถึง **ชั้นพังผืดของคอและใบหน้า (Cervical & Facial Fasciae)** ได้ **ถูกต้องที่สุด**?
- A. Investing layer of deep cervical fascia หุ้มกล้ามเนื้อ SCM, Trapezius, Submandibular gland, และสร้างเป็น **Stylohyoid ligament**
- B. Pretracheal fascia (Visceral division ของ MLDCF) หุ้ม **Thyroid gland, Trachea และ Esophagus** โดยด้านบนยึดติดกับ Hyoid bone และ Thyroid cartilage
- C. Carotid sheath ประกอบด้วย Common/Internal carotid artery, Internal jugular vein, Vagus nerve และ Cervical sympathetic trunk อยู่ภายใน sheath ทั้งหมด
- D. Deep layer ของ Parotid capsule เจริญต่อเนื่องมาจาก SMAS (Superficial musculoaponeurotic system)
- E. Middle cervical fascia หุ้มกลุ่มกล้ามเนื้อ Prevertebral และ Longus colli เป็นพื้นของ Posterior triangle of neck

**ข้อ 25. [Lab Spotter Scenario — Fascial Planes]** อาจารย์ปักหมุดสีแดงที่กล้ามเนื้อ **Platysma** (จุด ก.), ปักหมุดสีฟ้าที่ **Sublingual salivary gland** (จุด ข.1), และปักหมุดสีเขียวที่กล้ามเนื้อ **Buccinator** (จุด ข.2) โดยถามแบบ **"ใช่หรือไม่"** ตามแนวข้อสอบอาจารย์ทวีพงศ์:
- **ก.** โครงสร้างจุดสีแดง (Platysma) ถูกหุ้มด้วย **Superficial cervical fascia** ใช่หรือไม่ และจัดอยู่ในชั้น **A** ของ SCALP ใช่หรือไม่?
- **ข.** (1) โครงสร้างจุดสีฟ้า (Sublingual gland) ถูกหุ้มด้วย **Investing fascia** ใช่หรือไม่? และ (2) โครงสร้างจุดสีเขียว (Buccinator) ทำหน้าที่แบ่งระหว่าง **Pterygomandibular space กับ Lateral pharyngeal space** ใช่หรือไม่?

---

### หมวด F: Upper Limb (ข้อ 26–30)

**ข้อ 26.** ผู้ป่วยชายมารับการตรวจระบบประสาทของแขนและมือด้วยวิธี **Kumar's 3-Nerve Test** พบผลการตรวจดังนี้: (1) สามารถ **เหยียดแขนและกระดกข้อมือ (Dorsiflex wrist)** ได้ปกติ, (2) สามารถ **หงายมือ (Supinate forearm)** ได้ปกติ, (3) **ไม่สามารถใช้นิ้วโป้งกับนิ้วชี้แตะเป็นรูปตัว "O"** ได้, และ (4) **ไม่สามารถกาง (Abduct) นิ้วกลาง นาง ก้อย** ได้ เส้นประสาทคู่ใดที่ได้รับบาดเจ็บ?
- A. Radial nerve และ Median nerve
- B. Radial nerve และ Ulnar nerve
- C. Median nerve และ Ulnar nerve
- D. Axillary nerve และ Radial nerve
- E. Musculocutaneous nerve และ Median nerve

**ข้อ 27.** ผู้ป่วยประสบอุบัติเหตุล้มไหล่กระแทกพื้น เอกซเรย์พบกระดูก **Humerus หักบริเวณ Surgical neck** (เคสที่ 1) เปรียบเทียบกับผู้ป่วยอีกรายที่ถูกมีดแทงข้างลำตัวบริเวณ **Axilla** ทำให้เกิดภาวะ **Winged scapula** (เคสที่ 2) เส้นประสาทที่เสียหายและอาการที่พบในเคสที่ 1 และ เคสที่ 2 คือข้อใดตามลำดับ?
- A. Radial nerve (Wrist drop) | Thoracodorsal nerve (กางแขนไม่ได้)
- B. Axillary nerve (หัวไหล่ลีบ & Shoulder abduction ไม่ได้) | Long thoracic nerve (Serratus anterior อัมพาต ทำให้ Stabilize scapula ไม่ได้)
- C. Suprascapular nerve (Teres minor อัมพาต) | Dorsal scapular nerve (Deltoid อัมพาต)
- D. Musculocutaneous nerve (งอศอกไม่ได้) | Medial pectoral nerve (Pec major อัมพาต)
- E. Axillary nerve (คลำชีพจรที่ Anatomical snuffbox ไม่ได้) | Long thoracic nerve (Stabilize shoulder/glenohumeral joint ไม่ได้)

**ข้อ 28.** ข้อใดกล่าวถึง **กลุ่มกล้ามเนื้อต้นแขน ปลายแขน และข้อต่อ** ได้ **ถูกต้องทั้งหมด**?
- A. กล้ามเนื้อ **Brachialis** ทำหน้าที่ทั้ง Elbow flexion และ Forearm pronation ที่ข้อต่อ Proximal radioulnar joint
- B. กล้ามเนื้อ **Brachioradialis** มีจุดเกาะฝั่ง Lateral อยู่ใน Extensor compartment และเลี้ยงด้วย Radial nerve แต่ทำหน้าที่ **Flex forearm (Elbow)**
- C. กล้ามเนื้อ **Palmaris longus** มีจุดเกาะต้นที่ **Lateral epicondyle of humerus** และเลี้ยงด้วย Radial nerve
- D. ข้อต่อ **1st Carpometacarpal (CMC) joint** เป็นชนิด Ellipsoidal/Condyloid ส่วน **Metacarpophalangeal (MCP) joint** เป็นชนิด Saddle joint
- E. การบาดเจ็บที่ **Lateral cord of brachial plexus** จะไม่ส่งผลกระทบต่อกล้ามเนื้อ Pectoralis major เลย

**ข้อ 29.** พิจารณาโครงสร้างใน **Cubital fossa, Anatomical snuffbox และ Intrinsic hand muscles** ข้อใดกล่าว **ถูกต้อง**?
- A. ใน **Anatomical snuffbox** มี Tendon ของ **Extensor pollicis longus** อยู่ด้าน **Lateral (Radial)** และคลำชีพจรของ Ulnar artery ได้บนพื้นของแอ่ง
- B. กล้ามเนื้อ **Adductor pollicis** อยู่ในบริเวณ Thenar eminence จึงได้รับเส้นประสาทจาก **Median nerve** เช่นเดียวกับ Abductor pollicis brevis
- C. การงอ MCP joints พร้อมกับเหยียด PIP และ DIP joints เป็นหน้าที่หลักของ **Lumbrical muscles** โดยนิ้วชี้และนิ้วกลางเลี้ยงด้วย **Median nerve**
- D. ภายใน **Cubital fossa** เรียงลำดับโครงสร้างจาก Lateral ไป Medial คือ Median nerve → Brachial artery → Biceps brachii tendon
- E. เส้นเลือดดำ **Cephalic vein** ทอดอยู่ด้านใน (Medial) ของแขนแล้วไปรวมกับ Brachial vein เป็น Axillary vein ส่วน **Basilic vein** ทะลุ Deltopectoral triangle

**ข้อ 30. [Lab Spotter Scenario — Upper Limb]** อาจารย์มัดเชือกที่กล้ามเนื้อ **Teres minor** (จุด ก.) และในสถานีข้างกันชี้ให้ดูภาพผู้ป่วยกำลัง **กางนิ้วชี้ (Abduction of index finger)** พร้อมปักเข็มที่ **ผิวหนังด้านฝ่ามือของนิ้วชี้** (จุด ข.):
- **ก.** กล้ามเนื้อ **Teres minor** จัดเป็น Rotator cuff muscle ใช่หรือไม่ และเลี้ยงด้วย **Suprascapular nerve** ใช่หรือไม่?
- **ข.** กล้ามเนื้อใดทำหน้าที่ **กางนิ้วชี้ (Abduction)** และเลี้ยงด้วยเส้นประสาทใด; อีกทั้ง **ผิวหนังนิ้วชี้** รับความรู้สึกจากเส้นประสาทส่วนปลายใด และตรงกับ **Dermatome** ระดับใด?

---

## เฉลยละเอียดพร้อมวิเคราะห์ตัวเลือกที่ผิดทุกข้อ (Complete Answer Key & Distractor Analysis)

### เฉลยหมวด A: Pharynx (ข้อ 1–5)

**ข้อ 1: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q1/Q5, `55` Q1B/Q2, `56` Q1, `57` Q7)*
- **เหตุผลที่ถูก:** ช่องติดต่อระหว่าง **Nasopharynx → Oropharynx** คือ **Pharyngeal isthmus (Nasopharyngeal hiatus)**; และผนังคอหอย 4 ชั้นเรียงจาก **ในสุด → นอกสุด** คือ **Mucous membrane → Pharyngobasilar fascia (แผ่นหนาด้านใน) → Muscular layer (Constrictors/Longitudinal) → Buccopharyngeal fascia (แผ่นบางด้านนอก)** แล้วจึงออกสู่ Retropharyngeal space!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** *Oropharyngeal isthmus* กั้น **Oral cavity ↔ Oropharynx** ไม่ใช่ Nasopharynx; และสลับตำแหน่ง Pharyngobasilar กับ Buccopharyngeal fascia!
  - **C ผิด:** *Pharyngeal recess* เป็นแอ่งตันข้าง Nasopharynx และ *Prevertebral fascia* เป็นผนังด้านหลังของ Retropharyngeal space ไม่ใช่ชั้นผนังคอหอย
  - **D ผิด:** *Choanae* กั้น Nasal cavity ↔ Nasopharynx
  - **E ผิด:** *Auditory tube* เชื่อม Nasopharynx ↔ Middle ear

**ข้อ 2: ตอบ A** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q2/Q7, `56` Q3, `57` Q2 & Lab Q31b)*
- **เหตุผลที่ถูก:** ช่องว่างระหว่าง Middle และ Inferior pharyngeal constrictors คือ **Gap 3** (ทะลุ Thyrohyoid membrane) มี **Internal laryngeal nerve & Superior laryngeal artery**; และกล้ามเนื้อ **Stylopharyngeus** เป็นข้อยกเว้นเพียงมัดเดียวของ Pharynx ที่เลี้ยงโดย **Glossopharyngeal nerve (CN IX)** โดยตรง!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **B ผิด:** *Recurrent laryngeal n. & Inferior laryngeal a.* ผ่าน **Gap 4** (ใต้ Inferior constrictor); Stylopharyngeus ไม่ได้เลี้ยงด้วย Pharyngeal plexus
  - **C ผิด:** *External laryngeal n.* ทอดอยู่นอกเยื่อเมือกไปเลี้ยงกล้ามเนื้อ Cricothyroid (ไม่ได้ผ่าน Gap 3)
  - **D ผิด:** *CN IX & Stylohyoid lig.* ผ่าน **Gap 2** (ระหว่าง Superior & Middle constrictor)
  - **E ผิด:** *Levator veli palatini & Ascending palatine a.* ผ่าน **Gap 1** (เหนือ Superior constrictor)

**ข้อ 3: ตอบ D** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q4/Q5, `56` Q5/Q6/Q14, `57` Q6)*
- **เหตุผลที่ถูก:** **Inferior pharyngeal constrictor** มี 2 ส่วนคือ **Thyropharyngeus** (Origin: **Oblique line of thyroid cartilage**) และ **Cricopharyngeus** (Origin: Side of cricoid cartilage) และก่อตัวเป็นผนังด้านหลังของ Laryngopharynx (`56` Q5C).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** กล้ามเนื้อรูปพัด (**Fan-shaped**) และเกาะที่ Greater/Lesser horns of hyoid bone + Stylohyoid ligament คือ **Middle constrictor** (ส่วน Superior เป็น Quadrilateral)
  - **B ผิด:** Palatine tonsil เลี้ยงหลักด้วย **Tonsillar br. of facial artery** (+ Ascending palatine a.) ไม่ใช่ Lingual a. (`56` Q6A/14A); และระบายเลือดดำหลักผ่าน **External palatine (paratonsillar) vein** เข้าสู่ Facial vein (`55` Lab Q5a)
  - **C ผิด:** **Salpingopharyngeal fold** อยู่ **Posterior** ต่อ Torus levatorius และหุ้ม **Salpingopharyngeus m.** (`56` Q6C/14B)
  - **E ผิด:** **Palatopharyngeus** มี Origin ที่ **Soft palate & Palatine aponeurosis** (ไม่ใช่ Styloid process!) และเป็น Longitudinal elevator (ช่วย **ยก** pharynx/larynx ไม่ใช่ constriction!)

**ข้อ 4: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Lab Q1, `55` Q1C/Q3 & Lab Q1a, `56` Q2, `57` Q3–4)*
- **เหตุผลที่ถูก:** **Pharyngeal tonsil (Adenoid)** อยู่ที่ Roof/Posterior wall ของ Nasopharynx เมื่ออักเสบบวมโตในเด็กสามารถอุดกั้นรูเปิด **Auditory tube** ทำให้หูชั้นกลางอักเสบได้; และ **Tubal tonsil** อยู่บริเวณรอบรูเปิด Auditory tube ใน **Nasopharynx** (`56` Q2, `57` Q3–4).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** Auditory tube เชื่อม **Middle ear (Tympanic cavity)** กับ Nasopharynx — ไม่ใช่ Inner ear (`55` Q1C)!
  - **B ผิด:** แอ่งหลังและเหนือต่อ Torus tubarius คือ **Pharyngeal recess (Fossa of Rosenmüller)** (ส่วน Piriform recess อยู่ใน Laryngopharynx!)
  - **D ผิด:** เยื่อบุของ **Nasopharynx** รับความรู้สึกหลักจาก **Maxillary nerve (V2)** (CN IX รับที่ Oropharynx, CN X รับที่ Laryngopharynx)
  - **E ผิด:** Torus levatorius เกิดจากการนูนของ **Levator veli palatini m.** (เลี้ยงด้วย Pharyngeal plexus)

**ข้อ 5: เฉลย Lab Spotter (Pharynx)** *(อ้างอิง `57` Lab Q11b, `55` Lab Q2b, `Alt` Lab Q30a–b)*
- **ก.** **Piriform recess (Piriform fossa)**; เส้นประสาทที่อยู่ลึกต่อเยื่อเมือกในแอ่งนี้คือ **Branches of Internal laryngeal nerve & Recurrent laryngeal nerve**!
- **ข.** **Esophagus** (เพราะ **Lower border of cricoid cartilage / ระดับ C6** คือจุดสิ้นสุดของ Laryngopharynx และเริ่มต้นของ Esophagus!); หากก้างปลาหรือสิ่งแปลกปลอมติดที่ Piriform recess ผู้ป่วยจะเกิด **Violent gag reflex / เจ็บเวลากลืน** (อาจบาดเจ็บ Internal laryngeal n. ได้).

---

### เฉลยหมวด B: Larynx (ข้อ 6–10)

**ข้อ 6: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `56` Q10 & Q11)*
- **เหตุผลที่ถูก:** **Vestibular fold (False vocal fold)** เกิดจากเยื่อบุคลุมทับ **Vestibular ligament** ซึ่งเป็น **Lower free border ของ Quadrangular membrane**; และบริเวณนี้อยู่ **เหนือต่อ Vocal fold** จึงรับความรู้สึกเจ็บด้วย **Internal laryngeal nerve** (แขนงของ Superior laryngeal n. ของ CN X).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** Upper free border ของ Quadrangular membrane คือ **Aryepiglottic ligament** และ External laryngeal n. เป็น **Motor** ไปเลี้ยง Cricothyroid เท่านั้น (ไม่รับความรู้สึก!)
  - **C ผิด:** Upper free border ของ Conus elasticus คือ **Vocal ligament (True vocal fold)** (ต่ำกว่า Vestibular fold!) และ RLN รับความรู้สึกเฉพาะระดับ vocal fold ลงมา
  - **D ผิด:** Median cricothyroid ligament อยู่ด้านหน้าสุดระหว่าง Thyroid กับ Cricoid cartilages (ไม่ใช่ภายในกล่องเสียงระหว่าง vestibular folds)
  - **E ผิด:** Conus elasticus ไม่มี Lower free border แยกแบบ vestibular lig. (ขอบล่างยึดติดรอบขอบบนของ Cricoid cartilage) และ Pharyngeal plexus ไม่ได้เลี้ยงภายในกล่องเสียง

**ข้อ 7: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `55` Q2/Q5, `56` Q9, `57` Q13)*
- **เหตุผลที่ถูก:** **Recurrent laryngeal nerve (RLN)** ทอดอยู่ใกล้ขั้วล่างต่อมไทรอยด์ด้านหลังต่อ Inferior thyroid a. เมื่อบาดเจ็บ 2 ข้าง กล้ามเนื้อ **Posterior cricoarytenoid** (**ONLY abductor / Safety muscle of larynx**) จะเป็นอัมพาต ทำให้ไม่สามารถกาง Rima glottidis ออกตอนหายใจเข้าได้ (อุดกั้นทางเดินหายใจ!); พร้อมกันนี้ RLN รับความรู้สึกของเยื่อเมือก **ต่ำกว่า Vocal fold (Infraglottic cavity)** จึงชาบริเวณนี้!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** Cricothyroid เลี้ยงด้วย External laryngeal n. (ช่วย Tense vocal ligament ไม่ได้ Abduct) และเหนือ vocal fold เลี้ยงด้วย Internal laryngeal n.
  - **B & D ผิด:** Lateral cricoarytenoid และ Transverse arytenoid ทำหน้าที่ **Adduct (ปิด)** ไม่ใช่ Abduct; และ Ventricle / Piriform recess เลี้ยงด้วย Internal laryngeal n.
  - **E ผิด:** Vocalis ทำหน้าที่ **Relax** vocal ligament (Pitch down) และเหนือ Vestibular fold เลี้ยงด้วย Internal laryngeal n.

**ข้อ 8: ตอบ A** *(อ้างอิงแนวข้อสอบจริง DTMU `56` Lab Q7a & Q22b, `57` Lec Q11 & Lab Q40)*
- **เหตุผลที่ถูก:** **Cricothyroid m.** ยืดและตึง Vocal ligament (**Pitch UP**) ในขณะที่ **Vocalis (และ Thyroarytenoid) m.** หย่อน Vocal ligament (**Pitch DOWN**) — จึงมีผลต่อ Pitch ตรงข้ามกันชัดเจน! และกล้ามเนื้อ 2 มัดที่เกาะ **Epiglottis** เพื่อปิด Laryngeal inlet ตอนกลืนคือ **Aryepiglottic & Thyroepiglottic muscles**!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **B ผิด:** Thyroarytenoid และ Vocalis ทำหน้าที่ไปในทางเดียวกัน (Relax / Pitch DOWN) และ Posterior/Lateral cricoarytenoids เกาะที่ Arytenoid ไม่ใช่ Epiglottis
  - **C ผิด:** Transverse & Oblique arytenoids ทั้งคู่ **Adduct** arytenoids เหมือนกัน
  - **D ผิด:** Lateral cricoarytenoid ทำ **Adduction** (คุมความกว้าง) ไม่ใช่คู่ตรงข้าม Pitch โดยตรงกับ Cricothyroid; Stylopharyngeus/Palatopharyngeus เกาะที่ Thyroid cartilage
  - **E ผิด:** Thyroepiglottic & Aryepiglottic ทั้งคู่ช่วย **ปิด Laryngeal inlet** (ไม่ได้ตรงข้ามเรื่อง Pitch!)

**ข้อ 9: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `55` Q4, `56` Q7, `57` Q9 & Lab Q7a)*
- **เหตุผลที่ถูก:** **Emergency cricothyrotomy** กรีดทะลุ **Median cricothyroid ligament** ซึ่งเป็นส่วนหน้าของ **Conus elasticus (Cricovocal membrane)**; เยื่อแผ่นนี้เป็น **Lateral wall ของ Infraglottic cavity** (`57` Q9!) และบนผิวนอกของมันมี **Thyroarytenoid & Vocalis muscles** แนบอยู่ (`55` Q4!).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** Quadrangular membrane อยู่สูงระดับ Vestibule เหนือ Vocal fold ไม่ใช่จุดเจาะ Cricothyrotomy
  - **B ผิด:** Thyrohyoid membrane อยู่เหนือ Thyroid cartilage (มี Internal laryngeal n. & Sup. laryngeal a. แทงผ่าน — **ห้ามเจาะ** ใน emergency airway! `57` Lab Q7a)
  - **D ผิด:** Conus elasticus อยู่ที่ **Infraglottic cavity** (ต่ำกว่า Vocal fold) ไม่ใช่ Vestibule
  - **E ผิด:** Cricotracheal membrane อยู่ใต้ Cricoid cartilage (ระหว่าง cricoid กับ 1st tracheal ring) ไม่ใช่ส่วนหน้าของ Conus elasticus

**ข้อ 10: เฉลย Lab Spotter (Larynx)** *(อ้างอิง `54` Lec Q4, `56` Lec Q12, `57` Lab Q27b, `Alt` Lab Q6a & Q50a)*
- **ก.** **Arytenoid cartilage** — **ใช่!** เป็นกระดูกอ่อนที่เคลื่อนไหวมากที่สุด (หมุนและเลื่อนบน Cricoarytenoid joint) เพื่อควบคุมความกว้างของ Rima glottidis; มี 2 processes คือ **(1) Vocal process** (เกาะ Vocal ligament/Vocalis) และ **(2) Muscular process** (เกาะ Post. & Lat. cricoarytenoids).
- **ข.** **Infraglottic cavity** — รับเลือดแดงจาก **Inferior laryngeal artery** ซึ่งเป็นแขนงของ **Inferior thyroid artery** (จาก Thyrocervical trunk ของ Subclavian artery!).

---

### เฉลยหมวด C: Vascular Supply of Head & Neck (ข้อ 11–15)

**ข้อ 11: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q2/Q8, `57` Q19)*
- **เหตุผลที่ถูก:** ฟันหน้าบน (**Upper canine & incisors**) ได้รับเลือดจาก **Anterior superior alveolar artery** ซึ่งเป็นแขนงของ **Infraorbital artery** (จึงต้องผูก Infraorbital a. เพื่อหยุดเลือดเบ้าฟันเขี้ยวบน — `57` Q19!); **Major blood supply of soft palate** คือ **Ascending palatine a.** (จาก Facial a. — `54` Q2!); และ **Tip of tongue** เลี้ยงด้วย **Arteria profunda linguae (Deep lingual a.)** (ส่วนที่ 3 ของ Lingual a. — `54` Q8!).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** *PSA* เลี้ยงฟันกรามบน (ไม่ใช่เขี้ยวบน!); *Sphenopalatine* เลี้ยงโพรงจมูก; *Dorsal lingual* เลี้ยงโคนลิ้น (Posterior 1/3)
  - **C ผิด:** *Inferior alveolar a.* เลี้ยงฟันล่าง; *Submental* เลี้ยงใต้คาง
  - **D ผิด:** *Sphenopalatine* ไม่เลี้ยงฟันเขี้ยวบน; *Suprahyoid br.* เลี้ยงบริเวณ Hyoid bone
  - **E ผิด:** *Buccal a.* เลี้ยงแก้ม/กล้ามเนื้อ Buccinator; *Sublingual a.* เลี้ยงต่อมน้ำลาย Sublingual และพื้นช่องปาก

**ข้อ 12: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q7, `55` Q1/Q4, `57` Q16/Q22 & Sheet P4)*
- **เหตุผลที่ถูก:** **Angular artery** (ปลายของ Facial a. ← **ECA**) เชื่อมต่อ (**Anastomose**) กับ **Dorsal nasal branch** (ของ Ophthalmic a. ← **ICA**) ที่หัวตาด้านใน (`55` Q4E, `54` Q7, `52` Lab p.6)!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด (กลับกัน!):** Ascending pharyngeal a. เป็นแขนงที่ **เล็กที่สุด** ของ ECA และ **ไม่ได้เลี้ยง Major salivary glands** (`57` Q16/Q22)!
  - **C ผิด:** การเชื่อม **ECA ↔ Subclavian a.** เกิดจาก **Descending branch of occipital artery (ECA)** ↔ **Deep cervical artery (Costocervical trunk of Subclavian a.)** (`55` Q4B)!
  - **D ผิด:** Facial artery แยกออกจาก **ด้านหน้า (Anterior)** ของ ECA ในระดับเดียวกับ **Occipital artery** (ซึ่งออกจากด้านหลัง — `55` Q1!)
  - **E ผิด:** ECA แตก 2 แขนงปลายที่ **Neck of mandible (ภายใน Parotid gland)** ไม่ใช่ Lower border of thyroid cartilage (นั่นระดับใกล้จุดเริ่มต้น CCA bifurcation!).

**ข้อ 13: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `55` Q2/Q3, `56` Q35, `57` Q17/Q21 & Lec P4)*
- **เหตุผลที่ถูก:** จาก Danger triangle of face เลือดดำไหลจาก Facial v. → Angular v. → **Superior ophthalmic vein** เข้าสู่ **Cavernous sinus** โดยตรง (และจาก Pterygoid venous plexus เข้า Cavernous sinus ผ่าน Emissary veins ใน **Foramen ovale & Sphenoidal emissary foramen** — `55` Q3, `57` Q21!); **Very first tributary ของ IJV** ที่ใต้ Jugular foramen คือ **Inferior petrosal sinus** (`57` Q17!); และ **Carotid body** ที่มุมแยก CCA ทำหน้าที่ **Chemoreceptor** (`55` Q2!).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** *Foramen spinosum* เป็นทางผ่านของ Middle meningeal a. (ไม่ใช่ตัวเชื่อมหลัก Cavernous sinus); Common facial v. ไม่ใช่ Tributary แรก; **Carotid sinus** = Baroreceptor (ไม่ใช่ Chemoreceptor!)
  - **C ผิด:** Carotid canal มี Sympathetic plexus และ ICA; Lingual v. ไม่ใช่ Tributary แรกของ IJV; Carotid sinus = Baroreceptor
  - **D ผิด:** Transverse facial v. เทเข้า Superficial temporal/Retromandibular v.; Carotid body = Chemoreceptor (ไม่ใช่ Pressoreceptor!)
  - **E ผิด:** Anterior jugular v. อยู่ที่คอ; Superior thyroid v. เทเข้าต่ำกว่าเยอะ; Carotid body ไม่ใช่ Proprioceptor

**ข้อ 14: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q3/Q6 & Lab Q3a, `Alt` Lab Q11a)*
- **เหตุผลที่ถูก:** **Lateral pterygoid muscle** แบ่ง Maxillary artery เป็น 3 ส่วน โดย **1st (Mandibular) part** ให้ 5 แขนงที่ผ่านรู/ร่องกระดูก รวมทั้ง **Middle meningeal artery** และ **Inferior alveolar artery**.
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** Middle meningeal a. ออกจาก **1st (Mandibular) part**, ถูกโอบด้วย **Auriculotemporal nerve** (ไม่ใช่ Lingual n.), และทำให้เกิด **Epidural hemorrhage** (ไม่ใช่ Subdural — `54` Q6)!
  - **B ผิด:** Dorsal lingual branches ออกจาก **2nd part** (ที่อยู่ **ลึกต่อ** Hyoglossus m.), ส่วน 3rd part ให้ Sublingual a. & Profunda linguae
  - **D ผิด:** แขนงเลี้ยง **Muscles of mastication** อยู่ใน **2nd (Pterygoid) part** (เช่น Deep temporal, Masseteric, Pterygoid, Buccal branches); ส่วน 3rd part เลี้ยงฟันบน จมูก เพดานปาก เบ้าตา
  - **E ผิด:** Transverse facial a. เป็นแขนงของ **Superficial temporal artery** (ไม่ใช่ Facial a.) และทอดอยู่ **เหนือต่อ Parotid duct** และ **ใต้ต่อ Zygomatic arch**!

**ข้อ 15: เฉลย Lab Spotter (Vascular Supply)** *(อ้างอิง `54` Lab p.9, `Alt` Lab Q16a–b)*
- **ก.** **Retromandibular vein** — **ได้ (Yes)!** เพราะเลือดดำจากฟันบนระบายเข้า **Pterygoid venous plexus → Maxillary vein → Retromandibular vein** *(นอกจากนี้บางส่วนอาจไปทาง Deep facial v. → Facial v. → Common facial v. ได้เช่นกัน)*!
- **ข.** **Vertebral artery** — แขนงของ **1st part of Subclavian artery**; เมื่อลอด Foramen magnum เข้าสู่กะโหลกศีรษะแล้วทั้ง 2 ข้างจะรวมกันเป็น **Basilar artery**.

---

### เฉลยหมวด D: Lymphatic Drainage of Head & Neck (ข้อ 16–20)

**ข้อ 16: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q7, `55` Q3, `56` Lab Q9b & `04_lymphatics` p.21)*
- **เหตุผลที่ถูก:** มะเร็งที่ **Lateral border of body of tongue** จะระบายเข้า **Submandibular lymph nodes** เป็น Primary superficial node (`55` Q3, `54` Q7!); ส่วน **Central body of anterior 2/3** ระบายเข้า **Inferior deep cervical (Jugulo-omohyoid) nodes แบบ Bilateral**; และ **Posterior 1/3 (Base of tongue)** ระบายเข้า **Superior deep cervical (Jugulodigastric) nodes แบบ Bilateral** (`56` Lab Q9b!).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** *Submental* รับเฉพาะ **Tip of tongue (ปลายลิ้น)** และ Lingual frenulum (ไม่ใช่ขอบข้างลิ้น!) และสลับ Superior/Inferior deep cervical ของ Central กับ Base of tongue!
  - **C, D, E ผิด:** Facial, Parotid และ External jugular nodes ไม่ได้รับน้ำเหลืองโดยตรงจากเนื้อลิ้น

**ข้อ 17: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q1, `55` Lab Q5b, `56` Q16/Q17 & Lab Q29, `57` Q25)*
- **เหตุผลที่ถูก:** **ฟันกรามล่าง (Mandibular molars/premolars)** รวมถึงฟันบนทุกซี่ ระบายเข้า **Submandibular nodes** (`56` Q16, `57` Q25!); ส่วน **ฟันหน้าล่าง (Mandibular anterior teeth) และ Central part of lower lip** ระบายเข้า **Submental nodes** (`56` Q17, `54` Q1)!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** สลับกันระหว่าง Submental กับ Submandibular
  - **B ผิด:** Retropharyngeal รับจาก Soft palate/Nasopharynx ไม่ใช่ฟันกรามล่าง
  - **D ผิด:** Jugulodigastric รับ Palatine tonsil & Posterior 1/3 of tongue; Parotid รับต่อม Parotid/Eyelids/Ear
  - **E ผิด:** ฟันหน้าล่างระบายเข้ากลุ่มผิว **Submental** ก่อน (ไม่ใช่ตรงเข้า Superior deep cervical!)

**ข้อ 18: ตอบ A** *(อ้างอิงแนวข้อสอบจริง DTMU `55` Q1 & Lab Q2b, `56` Q13 & Q18, `57` Q24)*
- **เหตุผลที่ถูก:** **Retropharyngeal lymph nodes** รับจาก **Soft palate, Posterior hard palate, Pharyngeal tonsil (Adenoid), Nasopharynx, Posterior nasal cavity, Auditory tube** (`55` Q1, `56` Q18, `57` Q24!); **Angle of mandible** ระบายเข้า **External jugular (Superficial cervical) nodes** (`55` Lab Q2b); และ **Palatine tonsil** ระบายเข้า **Jugulodigastric (Superior deep cervical) node** (`56` Q13!).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **B–E ผิด:** *Lower 3rd molar* & *Submandibular gland* → **Submandibular nodes**; *Anterior floor of mouth* & *Tip of tongue* → **Submental nodes**; *Angle of mandible* → **ไม่ได้ไป Deep parotid nodes**!

**ข้อ 19: ตอบ D** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q4/Q6, `55` Q4/Q5/Q6 & Lab Q3b, `56` Q15)*
- **เหตุผลที่ถูก:** **Thoracic duct** รับน้ำเหลืองจาก **ครึ่งล่างของร่างกายทั้ง 2 ข้าง + ครึ่งบนฝั่งซ้าย (3/4 ของร่างกาย)** แล้วเปิดเทเข้า **Left venous angle** ซึ่งคือจุดตัดระหว่าง **Left internal jugular vein กับ Left subclavian vein** (`55` Q6C, `54` Q6B!).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** ระบบน้ำเหลืองขนส่ง **Dietary lipids & Fat-soluble vitamins (A, D, E, K)** — ไม่ขน Carbohydrates, Amino acids, หรือ Water-soluble vitamins (`55` Q5, `56` Q15)!
  - **B ผิด:** ลำดับที่ถูกต้องคือ **Vessel → (Node) → Trunk → Duct → Venous angle** (`55` Q4A, `57` P5)!
  - **C ผิด:** Junction ด้านขวาเป็นที่เปิดของ **Right lymphatic duct** (ไม่ใช่ Thoracic duct; และห้ามสับสนระหว่าง *Subclavian v.* กับ *External jugular v.*)
  - **E ผิด:** **Occipital nodes** ระบายเข้า **Inferior deep cervical nodes** (`04_lymphatics_hn_notes` หน้า 10 & 18)!

**ข้อ 20: เฉลย Lab Spotter (Lymphatics)** *(อ้างอิง `57` Lab Q14–15, `04_lymphatics` p.15/20–22 & `lab_manual` L4)*
- **ก.** **Submandibular lymph nodes** — **ได้ (Yes)!** เพราะมะเร็งบริเวณ **Anterior part of hard palate** จะระบายเข้า **Submandibular nodes** เช่นเดียวกัน *(ส่วน Posterior hard palate ระบายเข้า Retropharyngeal และ Superior deep cervical nodes)*.
- **ข.** **Thoracic duct** โค้งอยู่ **ด้านหลัง (Posterior) ต่อ Left common carotid artery และ Vagus nerve**, แต่อยู่ **ด้านหน้า (Anterior) ต่อ First part of left subclavian artery** (บริเวณระดับขอบล่างของ Thyroid gland).

---

### เฉลยหมวด E: Fascial Planes & SCALP Classification (ข้อ 21–25)

**ข้อ 21: ตอบ A** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q1–7, `55` Q2/Q4–6, `56` Q25/Q27–29/Q34, `57` Q27–28 & `approved_kj_pj_notes_p1.png`)*
- **เหตุผลที่ถูก:** ตามกฎ **SCALP ฉบับ Approved (`lab_scalp_pacs_approved.webp`)**:
  - **Auriculotemporal nerve** อยู่ในชั้นไขมันใต้ผิวหนัง (**C**);
  - **Botox injection (ริ้วรอยใบหน้า)** และ **Superficial veins (EJV, AJV)** อยู่ในชั้นกล้ามเนื้อแสดงสีหน้า/SMAS (**A**);
  - **Investing fascia & Masseter m.** อยู่ในชั้นพังผืดลึก (**P**)!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **B ผิด:** Auriculotemporal n. = **C** (ไม่ใช่ A); **Stylohyoid ligament & ECA** = **None of the above** (ไม่ตรงชั้นใดเลย — ไม่ใช่ P! `54` Q5/Q7, `56` Q25b/34)!
  - **C ผิด:** **Buccinator m. & Temporalis m.** = **None of the above**! และ Anterior jugular vein = **A**
  - **D ผิด:** Facial n. (motor to frontalis) = **A**; Communicating v. = **L**; **Buccal br. of facial n. (ที่เลี้ยง Buccinator)** = **None of the above**!
  - **E ผิด:** Submandibular gland = **P** (Investing fascia); Cutaneous n. = **S**; Mastoid LN = **C** (หรือ L ตามโน้ตสอนสด แต่ไม่ใช่ P!).

**ข้อ 22: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Lab Q1–4, `55` Q1–3, `56` Q24/Q26, `57` Q26/Q30)*
- **เหตุผลที่ถูก:**
  1. **Medial pterygoid m.** กั้น **Pterygomandibular space ↔ Lateral pharyngeal (Parapharyngeal) space** *(หมายเหตุสำคัญ: หากในห้องสอบเจอตัวเลือกเขียนหลอกว่า `"Middle pterygoid"` แบบรุ่น 57 Q30 ให้ตัดทิ้งแล้วตอบ **`None of the above`** ทันที เพราะไม่มีกล้ามเนื้อชื่อ Middle pterygoid ในร่างกาย!)*
  2. **Zygomaticus major m.** กั้น **Canine space ↔ Buccal space** (`57` Q26, `56` Q26)
  3. **Buccinator m.** กั้น **Vestibular space ↔ Buccal space** (`55` Lab Q2)
  4. **Mylohyoid m.** กั้น **Sublingual space ↔ Submandibular space** (`57` Lab Q40a).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** *Middle pterygoid* ไม่มีจริง!; *Orbicularis oculi* กั้น Canine ↔ Periorbital; *Ant. belly of digastric* กั้น Submental ↔ Submandibular
  - **C ผิด:** *Lateral pterygoid* กั้น Deep temporal/Infratemporal ↔ Pterygomandibular; *Geniohyoid* กั้นซ้าย–ขวาของ Sublingual space
  - **D & E ผิด:** *Quadratus labii superioris / Masseter / Platysma / Buccinator* ไม่ตรงคู่กั้นช่องทั้ง 4 ตามลำดับ

**ข้อ 23: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `05_fascial_plane_2025_blank` p.12, `05_sheet482` p.4/10, `ch05_neck_fascia_cross_section.webp`)*
- **เหตุผลที่ถูก:** ปลายรากฟันกรามล่างซี่ที่ 2 และ 3 อยู่ **ต่ำกว่า Mylohyoid line** จึงทะลุเข้า **Submandibular space** โดยตรงก่อน (แล้วอ้อมขอบหลังของ Mylohyoid เข้าสู่ Sublingual space และ Submental space เกิด **Ludwig's angina**!); จากนั้นเชื้อลามไป **Lateral pharyngeal → Retropharyngeal space** (อยู่ระหว่าง **Buccopharyngeal fascia** กับ **Alar fascia** ซึ่ง **Alar fascia สิ้นสุดที่ระดับ C7** โดยรวมกับ Buccopharyngeal fascia); เมื่อทะลุ Alar fascia ไปด้านหลังจะเข้า **Danger space** (ระหว่าง Alar กับ Prevertebral fascia) ซึ่งเปิดยาวลงสู่ **Posterior mediastinum** ถึง Diaphragm!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** ฟันกรามล่างซี่ที่ 2–3 ทะลุเข้า **Submandibular space** ก่อน (ฟันที่ทะลุเข้า Sublingual ก่อนคือฟันหน้าล่าง/กรามน้อยที่ปลายรากอยู่ **เหนือ** Mylohyoid line!)
  - **B ผิด:** Retropharyngeal space อยู่ระหว่าง **Buccopharyngeal fascia กับ Alar fascia** และสิ้นสุดระดับ C7 / Superior mediastinum
  - **D ผิด:** ด้านหน้าต่อ Pretracheal fascia คือ **Pretracheal (Previsceral) space** (ไม่ใช่ Danger space!) ซึ่งลงสู่ Anterior/Superior mediastinum
  - **E ผิด:** **Submasseteric space** อยู่ระหว่าง **Masseter m. กับด้านนอกของ Ramus of mandible** (ทำให้เกิด Severe trismus — ไม่ใช่ระหว่าง Medial pterygoid กับ Ramus ซึ่งนั่นคือ Pterygomandibular space!)

**ข้อ 24: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `55` Lab Q3a, `56` Lab Q8a–b, `05_fascial_plane_2025_blank` p.6–14)*
- **เหตุผลที่ถูก:** **Cervical visceral fascia (Visceral division ของ MLDCF)** แบ่งเป็นด้านหน้า = **Pretracheal fascia** (หุ้ม **Thyroid gland, Trachea, Esophagus** โดยด้านบนเกาะถึงแค่ **Hyoid bone และ Thyroid cartilage**) และด้านหลัง = **Buccopharyngeal fascia** (ขึ้นไปถึง Skull base).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด (กับดัก Stylomandibular vs Stylohyoid!):** Investing fascia สร้างเป็น **Stylomandibular ligament** (ไม่ใช่ Stylohyoid ligament!)
  - **C ผิด:** **Cervical sympathetic trunk** ทอดอยู่ **ด้านหลังนอก Carotid sheath** (ไม่ใช่อยู่ภายใน!)
  - **D ผิด:** **Superficial layer** ของ Parotid capsule ต่อเนื่องกับ **SMAS (`A`)**, ส่วน **Deep layer** มาจาก **Investing fascia (`P`)**!
  - **E ผิด:** **Prevertebral fascia** (ไม่ใช่ Middle cervical fascia!) หุ้ม Prevertebral/Scalene muscles และเป็นพื้นของ Posterior triangle (Middle cervical fascia หุ้ม **Infrahyoid strap muscles**)

**ข้อ 25: เฉลย Lab Spotter (Fascial Planes)** *(อ้างอิง `56` Lab Q18a–b, `57` Lab Q40a–b & P13)*
- **ก.** **ใช่ (Yes)** ทั้งสองข้อ! กล้ามเนื้อ **Platysma** อยู่ในและถูกหุ้มด้วย **Superficial cervical fascia** และเทียบเท่าชั้น **A (SMAS / Muscular layer)** ของ SCALP.
- **ข.** (1) **ไม่ใช่ (No)!** **Sublingual gland** วางตัวอยู่เหนือต่อ Mylohyoid muscle ใน Floor of mouth จึง **ไม่ได้ถูกหุ้มด้วย Investing fascia** *(ต่างจาก Submandibular gland ที่หุ้มด้วย Investing fascia!)*; (2) **ไม่ใช่ (No)!** **Buccinator m.** กั้น **Vestibular space กับ Buccal space** (กล้ามเนื้อที่กั้น Pterygomandibular กับ Lateral pharyngeal space คือ **Medial pterygoid m.**!).

---

### เฉลยหมวด F: Upper Limb (ข้อ 26–30)

**ข้อ 26: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `56` Q22 & `06_upper_limb_2568_blank` p.73 Kumar Test)*
- **เหตุผลที่ถูก:** ตาม **Kumar 3-Nerve Test**:
  - เหยียดแขนและกระดกข้อมือได้ = **Radial nerve ปกติ**;
  - หงายมือ (Supination) ได้ = **Musculocutaneous (Biceps) + Radial (Supinator) ปกติ**;
  - **ทำตัว "O" ไม่ได้** (FPL + FDP ของนิ้วชี้ / Thenar opposition เสีย) = **Median nerve เสีย!**
  - **กางนิ้ว 3, 4, 5 (Dorsal interossei) ไม่ได้** = **Ulnar nerve เสีย!**
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A, B, D, E ผิด:** Radial, Axillary และ Musculocutaneous nerves ปกติดีจากอาการที่ผู้ป่วยยังสามารถเหยียดแขน/กระดกข้อมือ/หงายมือได้

**ข้อ 27: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q11, `55` Q1 & Lab Q3, `57` Q42–46 & Lab Q38a)*
- **เหตุผลที่ถูก:** กระดูก **Surgical neck of humerus** มี **Axillary nerve** (กับ Posterior circumflex humeral a.) พาดอ้อม เมื่อหักจะเกิดอัมพาตของ Deltoid & Teres minor → **หัวไหล่ลีบ (Deltoid atrophy) และไม่สามารถ Abduct ข้อไหล่ได้**; ส่วนภาวะ **Winged scapula** เกิดจาก **Long thoracic nerve (`C5–C7`)** บาดเจ็บ ทำให้ **Serratus anterior** ไม่สามารถดึงยึดขอบในของ **Scapula** ให้แนบติดผนังอกได้!
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** *Wrist drop* เกิดจาก **Radial nerve** ที่ **Midshaft (Spiral groove) of humerus**; *Thoracodorsal n.* เลี้ยง Latissimus dorsi (ไม่ทำให้เกิด Winged scapula)
  - **C ผิด:** *Suprascapular n.* เลี้ยง Supraspinatus/Infraspinatus (**ไม่ได้เลี้ยง Teres minor!**); *Dorsal scapular n.* เลี้ยง Rhomboids/Levator scapulae (ไม่ใช่ Deltoid)
  - **D ผิด:** Musculocutaneous n. อยู่ด้านหน้าต้นแขน; Medial pectoral n. เลี้ยง Pectoralis major/minor
  - **E ผิด (กับดัก Lab 57 Q38a!):** **Radial artery** ใน Snuffbox ไม่ได้เป็นผลจาก Axillary n.; และ Serratus anterior ช่วย **Stabilize scapula** — **ไม่ได้ stabilize shoulder (glenohumeral) joint!** (หน้าที่นั้นเป็นของ **Rotator cuff muscles**)

**ข้อ 28: ตอบ B** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q8–10, `55` Lab Q6a, `57` Q40 & Lab Q32b)*
- **เหตุผลที่ถูก:** **Brachioradialis** เป็นกล้ามเนื้อในกลุ่ม **Posterior/Extensor compartment** ที่เกาะด้าน Lateral และเลี้ยงด้วย **Radial nerve** เหมือนตัวอื่นๆ ในกลุ่ม — **แต่ Action ที่ข้อศอกคือ Flexion of forearm!** (`54` Q9, `55` Lab Q6a, `57` Lab Q32b).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** **Brachialis** เกาะปลายที่ Ulna จึงทำได้แค่ **Elbow flexion** ไม่เคลื่อนไหว Radioulnar joint เลย (`54` Q8)! (กล้ามเนื้อที่ทำ Pronation คือ **Pronator teres & Pronator quadratus**)
  - **C ผิด:** **Palmaris longus** เป็นกล้ามเนื้อกลุ่ม Flexor จึงมีจุดเกาะต้นที่ **Medial epicondyle of humerus** (`57` Q40!) และเลี้ยงด้วย **Median nerve**
  - **D ผิด (สลับชนิดข้อต่อ!):** **1st CMC joint (Thumb)** เป็น **Saddle / Biaxial joint** (จึงทำ Opposition ได้!), ส่วน **MCP joints** เป็น **Ellipsoidal / Condyloid / Biaxial joint**!
  - **E ผิด:** **Lateral cord** ให้ **Lateral pectoral nerve** ไปเลี้ยง **Pectoralis major** ด้วย (`54` Q10)! (กล้ามเนื้อที่เลี้ยงโดย Medial cord อย่างเดียวคือ *Pectoralis minor*!)

**ข้อ 29: ตอบ C** *(อ้างอิงแนวข้อสอบจริง DTMU `54` Q1/Q4/Q13, `56` Q23, `57` Q29 & Lab Q1b, `review_questions` Q5a)*
- **เหตุผลที่ถูก:** **Lumbrical muscles** (เกาะจาก Tendon ของ FDP ไป Extensor hood) ทำหน้าที่เฉพาะคือ **Flex MCP joints พร้อมกับ Extend PIP & DIP joints** โดย **2 Lateral lumbricals (นิ้วชี้ & นิ้วกลาง)** เลี้ยงด้วย **Median nerve** (ส่วน 2 Medial เลี้ยงด้วย Ulnar n.).
- **วิเคราะห์ตัวเลือกที่ผิด:**
  - **A ผิด:** **Extensor pollicis longus (EPL)** เป็นขอบ **Medial (Ulnar)** ของ Snuffbox (ขอบ Lateral คือ EPB & APL); และบนพื้นแอ่งคลำชีพจรของ **Radial artery** (ไม่ใช่ Ulnar a.!)
  - **B ผิด (ข้อยกเว้นของ Thenar!):** **Adductor pollicis** เลี้ยงด้วย **Ulnar nerve** (ไม่ใช่ Median n.!)
  - **D ผิด:** ใน **Cubital fossa** จาก Lateral → Medial คือ **Biceps brachii tendon (`T`) → Brachial artery (`A`) → Median nerve (`N`)**
  - **E ผิด (สลับหลอดเลือดดำ!):** **Cephalic vein** อยู่ด้าน **Lateral** และทะลุ **Deltopectoral triangle** เทเข้า Axillary vein ส่วน **Basilic vein** อยู่ด้าน **Medial** และไปรวมกับ Brachial vein เป็น Axillary vein!

**ข้อ 30: เฉลย Lab Spotter (Upper Limb)** *(อ้างอิง `55` Lab Q4a–b, `56` Lab Q21a–b, `57` Lab Q38b, `Alt` Lab Q7b)*
- **ก.** (1) **ใช่!** **Teres minor** เป็นหนึ่งใน 4 กล้ามเนื้อ **Rotator cuff (SITS)**; (2) **ไม่ใช่!** **Teres minor** เลี้ยงด้วย **Axillary nerve** *(มีเฉพาะ Supraspinatus และ Infraspinatus เท่านั้นที่เลี้ยงด้วย Suprascapular nerve!)*
- **ข.** กล้ามเนื้อที่กางนิ้วชี้ (Index finger abduction) คือ **1st Dorsal interosseous muscle (DAB)** เลี้ยงด้วย **Ulnar nerve**; ผิวหนังด้านฝ่ามือของนิ้วชี้รับความรู้สึกโดย **Median nerve** (และด้านหลังปลายนิ้วบางส่วน + โคนนิ้วด้านหลังโดย Radial/Median) โดยตรงกับ **Dermatome C7**!

---

## Part 4: Interactive Flashcard Quiz — ตะลุยเก็งข้อสอบรุ่นพี่ & Lab Spotter (Interactive Deck)

```flashcards
chapter: all
category: lab-spotter
title: ตะลุยแฟลชการ์ด Lab Spotter 40 สถานี & ขสก. รุ่นพี่ DTMU52–57
subtitle: ค่าเริ่มต้นกรองเฉพาะโจทย์ Lab ปักเข็ม ก./ข. — แตะชิป "ทั้งหมด (72)" เพื่อทวนครบทั้งชุด!
```
