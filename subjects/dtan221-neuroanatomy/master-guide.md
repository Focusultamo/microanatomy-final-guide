# DTAN221 — Principle of Functional Neuroanatomy (Midterm Master Guide)

> **Faculty of Dentistry, Mahidol University — Year 2, Term 2 (Midterm)**
> สรุปเนื้อหาแบบ **"งอกเงยความรู้" (ปูจากศูนย์ → ไล่โครงสร้างและภาพสไลด์จริงทีละขั้น → เชื่อมโยงคลินิก แล็บ และข้อสอบ)** ครอบคลุมสไลด์บรรยาย 9 เลกเชอร์, เอกสารสัมมนา 4 กลุ่มอาการ (`Anterior Cord Syndrome`, `Poliomyelitis`, `Wallenberg Syndrome`, `Benedikt Syndrome`), **เอกสารปฏิบัติการ Midterm ที่กู้คืนครบชุด** (`Lab_Manual_Neuro_2568` เฉพาะ **Labs 1–7**, `Lab_Sheet_Spinal_Cord`, `Lab_Sheet_Medulla`, `Assignment_Spinal_Cord_II`), แนวข้อสอบกลางภาค `Neuro_Mid_57` (50 ข้อ + Lab 40 ข้อ) และเฉลย `Quiz_1_7` (ครบทั้ง 8 ชุด 40 ข้อ)

> [!IMPORTANT]
> **ขอบเขตการอ้างอิง (Strict Grounding):** ทุกชื่อ tract, nucleus, cranial nerve, หลอดเลือด, ตัวเลขระดับ spinal cord และ clinical sign อ้างอิงจากเอกสารบรรยาย สัมมนา ใบงานแล็บ Midterm Labs 1–7 และข้อสอบเก่าในชุด DTAN221 เท่านั้น *(ข้าม Lab 8 ขึ้นไปซึ่งเป็นขอบเขต Final)* จุดที่สไลด์ต่างอาจารย์หรือคู่มือแล็บเขียนต่างกัน หรือมี typo ถูกปักหมุดไว้ชัดเจนในกล่อง `[!WARNING]`

---

## แผนผังลำดับการเรียน (Learning Path)

ประสาทกายวิภาคศาสตร์ **ห้ามท่องแยกเป็นชิ้น!** ทุกระดับสมองต่อกันเป็นท่อทางเดินเดียวจากล่างขึ้นบน (ไขสันหลัง → เมดัลลา → พอนส์ → มิดเบรน) โดยมีซีรีเบลลัมคุมความแม่นยำอยู่ด้านหลัง อ่านเรียงตาม 4 ขั้นนี้แล้วภาพรวมจะ "งอกเงย" เชื่อมกันเองทันที:

```mermaid
flowchart TD
    C1["บทที่ 1: Brain Organization & Spinal Cord (ปูแผนที่สมอง + สายส่งขึ้นลง + ANS + Lab 1-3)"]
    C2["บทที่ 2: Medulla Oblongata & CN IX-XII (จุดไขว้ Motor/Sensory + 4th Ventricle + 6 Reflexes + Lab 4-5)"]
    C3["บทที่ 3: Pons, Midbrain & CN III-VIII (Tonotopy + Facial Canal + Gaze/MLF + Basis Pedunculi + Lab 6-7)"]
    C4["บทที่ 4: Cerebellum & 4 Seminar Syndromes (Glomerulus/Circuit + รวมอาการแยกโรคทั้ง CNS)"]
    C1 --> C2 --> C3 --> C4
```

1. **เริ่มจาก Ch 01 (`Brain Organization & Spinal Cord`):** เข้าใจว่าสมองแบ่งเป็นกี่ช่อง (Vesicles/Ventricles) น้ำ CSF ไหลอย่างไร และรู้จัก **"ภาษาของไขสันหลัง"** (Dorsal = รับเข้า, Ventral = สั่งออก, Lateral horn = ANS, จุดข้าม midline ของ Pain/Temp vs การขึ้นตรงของ Fine Touch/Proprioception) พร้อมเชื่อม `Lab 1–3`, `Lab_Sheet_Spinal_Cord` และ `Assignment_Spinal_Cord_II`
2. **ต่อยอดสู่ Ch 02 (`Medulla Oblongata & CN IX–XII`):** เอาสายไฟจาก Ch 01 มาดูตอน **"ไขว้จริง"** ใน Closed medulla (Pyramidal & Sensory decussation) และตอนท่อ `central canal` **กางออก** เป็น `4th ventricle` (Open medulla) เพื่อจำตำแหน่ง CN IX–XII, Inferior olivary complex, 6 Reflexes และเชื่อม `Lab 4–5` + `Lab_Sheet_Medulla`
3. **ขึ้นชั้นสูงที่ Ch 03 (`Pons, Midbrain & CN III–VIII`):** ดูตอน `Medial lemniscus` นอนราบแบ่ง Pons เป็นฐานกับหลังคา เรียนรู้ระบบทรงตัว/การได้ยิน (Tonotopy), หน้าเบี้ยว (CN VII), กลอกตา (CN VI/PPRF/MLF), เส้นประสาทฟัน/ใบหน้า (CN V) แล้วทะลุสู่ Midbrain (CN III/IV, Red nucleus, SN, Aberrant CBT) พร้อม `Lab 6–7`
4. **ปิดท้ายและประกอบร่างที่ Ch 04 (`Cerebellum & CNS Lesion Syndromes`):** เพิ่ม **"ตัวช่วยคุมจังหวะ"** (Cerebellum) ที่เชื่อมกับทั้ง 3 ระดับข้างต้นผ่าน SCP/MCP/ICP แล้วเอาความรู้ทุกบทมาถอดรหัส **4 โรคสัมมนา** (`ACS`, `Poliomyelitis`, `Wallenberg`, `Benedikt`) ให้เห็นเหตุผลของทุกอาการโดยไม่ต้องท่องจำ!

> [!TIP]
> **วิธีใช้ภาพสไลด์จริง 16 ภาพในชุดสรุปนี้:** ในทุกบทมีภาพสไลด์/หน้าตัดจริงจากวิชา DTAN221 (บทละ 4 ภาพ รวม 16 ภาพ) คู่กับกล่อง **"ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น)"** บน iPad/เดสก์ท็อปจะเปิดแสดงเคียงข้างกันอัตโนมัติ ให้ใช้นิ้วไล่ชี้ตามหมายเลขทีละจุดเพื่อฝึกเตรียมสอบ Lab กริ๊ง!

---

## 1. Midterm Roadmap & Study Map

ข้อสอบกลางภาคจริง (`Neuro_Mid_57`) เป็นข้อสอบปรนัย **50 ข้อ** และ Lab กริ๊ง **40 ข้อ** แบ่งน้ำหนักตามอาจารย์ผู้สอนและหัวข้อ ดังนี้

| บทสรุปในชุดนี้ | เลกเชอร์ & เอกสารแล็บ Midterm ที่ครอบคลุม | ภาพสไลด์จริง | น้ำหนักข้อสอบจริง (`Neuro_Mid_57`) | จุดเน้น `Quiz_1_7` (Moodle Lab) |
| :--- | :--- | :---: | :--- | :--- |
| **Ch 01: Brain Organization & Spinal Cord** | Lec 1 (อ.แพน), Lec 2 (อ.กนกวรรณ), Lec 3 + ANS (อ.อนุพงศ์), **`Lab 1–3`**, **`Lab_Sheet_Spinal_Cord`**, **`Assignment_Spinal_Cord_II`** | 4 ภาพ | Q1–Q6 (Gross), Q7–Q15 + Rexed (Spinal Cord) | Quiz 1 (Gross Brain/Cord), Quiz 2 (SC Nuclei I), Quiz 3 (SC Tracts II) |
| **Ch 02: Medulla Oblongata & CN IX–XII** | Lec 4 Medulla I, Lec 5 Medulla II (อ.กนกวรรณ), **`Lab 4–5`**, **`Lab_Sheet_Medulla`** | 4 ภาพ | Q16–Q25 (Tracts, CN IX–XII, Reflexes, RF) | Quiz 4 (Medulla I), Quiz 5 (Medulla II) |
| **Ch 03: Pons, Midbrain & CN III–VIII** | Lec 6–7 Pons I–II (อ.ทวีพงศ์), Lec 8 Midbrain (อ.ปานจิตต์), **`Lab 6–7`** | 4 ภาพ | **Q26–Q38 (Pons เยอะที่สุด!)**, Q39–Q44 (Midbrain) | Quiz 6 (Pons), Quiz 7 (Midbrain) |
| **Ch 04: Cerebellum & CNS Lesion Syndromes** | Lec 9 Cerebellum (อ.ขจรเกียรติ) + 4 Seminars (ACS, Polio, Wallenberg, Benedikt) *(ข้าม Final Lab 8+)* | 4 ภาพ | Q45–Q49 (Cerebellum) + Lab & Clinical cases | Quiz 8 (Cerebellum) |

> [!TIP]
> **กลยุทธ์เก็บคะแนนสอบจริงจากรีวิวรุ่นพี่ (`Neuro_Mid_57`):** พาร์ต **Pons (อ.ทวีพงศ์)** ออกเยอะมาก (มากกว่าครึ่งในบางชุดรีวิว ต้องแม่น Somatotopy ของ CN V, Nystagmus/VOR/MLF, Facial nerve lesion level, Auditory tonotopy และ Olivocochlear bundle) ส่วนพาร์ต **Midbrain (อ.ปานจิตต์)** ต้องแม่น Aberrant corticobulbar tracts, Corticobulbar crossing pattern, Basis pedunculi และ Benedikt vs Weber vs Parinaud!

---

## 2. Master Cheat-Sheet: Ascending (Sensory) Tracts

ทุก **Conscious Sensory Pathway** ของร่างกายมี 3 neurons เหมือนกัน: **1st-order** = DRG (ยกเว้น proprioception ของ CN V ที่อยู่ใน **Mesencephalic nucleus of V**!), **2nd-order** = Dorsal horn หรือ Medulla nuclei, **3rd-order** = Thalamus (VPL สำหรับ body / VPM สำหรับ face)

| System / Tract | หน้าที่ (Modality) | 1st-Order Neuron | 2nd-Order Neuron (Origin) | ตำแหน่ง Decussation (ข้ามฝั่ง) | Funiculus ใน Spinal Cord | Termination / 3rd-Order |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Lateral spinothalamic tract** (ALS) | Pain (Aδ: fast/sharp/cold; C: slow/dull/warm) & Temperature | DRG → Lateral division (`Lissauer's tract`) | Dorsal horn (Lamina I & V / II–III → V–VIII; ตำราเก่า: MZ, SG, NP) | **Anterior white commissure** (ระดับ Spinal cord) | **Lateral funiculus** (ventrolateral) | **VPL Thalamus (contralateral)** → Cortex (3,1,2) |
| **Anterior spinothalamic tract** (ALS) | Crude/gross touch & Pressure (nondiscriminative) | DRG → Medial division (myelinated) | Dorsal horn (Lamina I, IV–VIII / Dorsal funicular gray) | **Anterior white commissure** (ระดับ Spinal cord) | **Anterior funiculus** | **VPL Thalamus (contralateral)** → Cortex (3,1,2) |
| **DCML: Fasciculus gracilis (FG)** | Fine touch, 2-point discrimination, Vibration, Stereognosis, Conscious proprioception (**below T6** / lower trunk & legs) | DRG → Medial division | **Nucleus gracilis** (closed medulla) | **Sensory decussation** (`Internal arcuate fibers` ใน closed medulla) | **Posterior (dorsal) funiculus** (medial) | Medulla → **Medial lemniscus** → VPL Thalamus (contra) |
| **DCML: Fasciculus cuneatus (FC)** | Fine touch, 2-point discrimination, Vibration, Stereognosis, Conscious proprioception (**T6 & above** / upper trunk, arms, neck) | DRG → Medial division | **Nucleus cuneatus** (closed medulla) | **Sensory decussation** (`Internal arcuate fibers` ใน closed medulla) | **Posterior (dorsal) funiculus** (lateral, T6↑) | Medulla → **Medial lemniscus** → VPL Thalamus (contra) |
| **Dorsal spinocerebellar tract** | **Subconscious** proprioception (trunk & lower limbs) | DRG | **Nucleus dorsalis of Clarke** (T1–L2 / T1–L3; เอกสารแล็บระบุถึง L3–L4) | **ไม่ข้าม** (ipsilateral) | Periphery of dorsal part of **lateral funiculus** | **ICP** → Cerebellum (**ipsilateral**) |
| **Ventral spinocerebellar tract** | **Subconscious** proprioception (trunk & lower limbs) | DRG | Lamina V–VII **spinal border cells** (L, S, Co levels) | **ข้าม 2 ครั้ง** (Anterior white commissure + ภายใน cerebellum หลังเข้า upper pons) | Periphery of ventral part of **lateral funiculus** | **SCP** → Cerebellum (**ipsilateral**) |
| **Cuneocerebellar tract** | **Subconscious** proprioception (neck & upper limbs) | DRG (via FC) | **Accessory (lateral) cuneate nucleus** (medulla) | **ไม่ข้าม** (ipsilateral) | Dorsal funiculus (as FC) | **ICP** (`posterior external arcuate fibers`) → Cerebellum (**ipsilateral**) |
| **Rostral spinocerebellar tract** | **Subconscious** proprioception (neck & upper limbs) | DRG | **Centrobasal nucleus** (lamina VI–VII, cervical enlargement) | ส่วนใหญ่ **ไม่ข้าม** (uncrossed) | Anterior part of **lateral funiculus** | **ICP & SCP** → Cerebellum (ipsilateral) |
| **Ventral trigeminothalamic** | Pain, Temp & Tactile sense of **face** (CN V) | Trigeminal ganglion | **Spinal trigeminal nucleus** (+ Principal nuc. สำหรับ tactile) | **ข้ามฝั่ง** (ระดับ medulla/pons) | (อยู่ใน Brainstem) | **VPM** thalamus → Postcentral gyrus (3,1,2) |
| **Dorsal trigeminothalamic** | Tactile sense of **face** (CN V) | Trigeminal ganglion | **Principal (chief) sensory nucleus of V** | **ไม่ข้าม** (uncrossed) | (อยู่ใน Brainstem) | **VPM** thalamus → Postcentral gyrus (3,1,2) |

> [!WARNING]
> **จุดหลอกยอดฮิต (`Neuro_Mid_57` Q15, Q24, Lab Q38):**
> - **Dorsal spinocerebellar tract** = **Subconscious** proprioception (ไม่ใช่ conscious!) และ **ไม่เข้าสู่ thalamus** แต่เข้า cerebellum ผ่าน **ICP**
> - **Ventral spinocerebellar tract** ข้าม 2 ครั้ง (anterior white commissure และใน cerebellum หลังเข้าทาง SCP ที่ upper pons) สุดท้ายจึงกลับไปเข้า cerebellum ข้างเดียวกับตัวรับ (**ipsilateral**)
> - **Pain & Temperature ของร่างกาย** ข้ามที่ **spinal cord** (anterior white commissure) ส่วน **Fine touch & Proprioception** ข้ามที่ **closed medulla** (internal arcuate fibers / sensory decussation) — นี่คือเหตุผลที่ **Hemisection / lateral lesion** แสดงอาการคนละข้าง!

---

## 3. Master Cheat-Sheet: Descending (Motor & Autonomic) Tracts

| System / Tract | หน้าที่และกลุ่มกล้ามเนื้อหลัก | Cell of Origin (UMN / Origin) | ตำแหน่งข้ามฝั่ง (Crossing) | Funiculus & ระดับใน Spinal Cord | Termination (LMN) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lateral corticospinal tract** (Pyramidal, **75–90%**) | Fine skilled movement ของ **distal limbs** (โดยเฉพาะ flexors) | Cerebral cortex (area 4, 6, 3,1,2, 5) | **Pyramidal (motor) decussation** (lower closed medulla) | **Lateral funiculus** (ทุกระดับ; 55% จบ C, 20% T, 25% L-S) | Ventral horn **Lateral group** (**contralateral**) |
| **Anterior corticospinal tract** (`bundle of Turk`) | Postural adjustment ของ **axial muscles** (neck & upper limb) | Cerebral cortex | บางเส้น/ส่วนใหญ่ข้ามที่ **anterior white commissure** ระดับ LMN | **Anterior funiculus** (หลักๆ C, บางตำรา C & T) | Ventral horn **Medial group** / Lamina VII |
| **Corticobulbar tract** | Voluntary movement ของกล้ามเนื้อ CN (motor nuclei) | Cerebral cortex | แตกต่างกันราย nucleus (ดูตาราง Ch 03) | Descends via basis pedunculi & basis pontis (± aberrant in ML) | Cranial nerve motor nuclei (III–XII) |
| **Rubrospinal tract** | Facilitates **flexors of upper limbs** | Midbrain (**Red nucleus**) | ข้ามที่ **midbrain** (ventral tegmental decussation) | **Lateral funiculus** (**cervical level**) | Ventral horn (**contralateral**) |
| **Pontine (Medial) reticulospinal tract** | **Facilitates** stretch reflex & extensors (inhibits flexors); posture/tone | **Pons** (reticular formation) | ไม่ข้าม (ipsilateral) | **Anterior funiculus** (ทุกระดับ) | Ventral horn (**ipsilateral**, lam. VIII/VII) |
| **Medullary (Lateral) reticulospinal tract** | **Inhibits** stretch reflex & extensors (facilitates flexors); posture/tone | **Medulla** (medial reticular formation) | ข้ามและไม่ข้าม (bilateral) | **Lateral funiculus** (ทุกระดับ; *Lab Sheet ระบุ ventral part ของ ventral funiculus ในบางตำรา — จำแนกตามสไลด์ Lec 2!*) | Ventral horn (**bilateral**, lam. VII–IX) |
| **Lateral vestibulospinal tract** | Equilibratory reflex; **facilitates extensors** of trunk & limbs (balance of body) | **Lateral vestibular nucleus** (Deiters') | ไม่ข้าม (ipsilateral) | **Anterior funiculus** (ทุกระดับ) | Ventral horn (**ipsilateral**, lam. VIII/VII/IX) |
| **Medial vestibulospinal tract** (Spinal MLF) | Balance of **head & neck** in response to posture change | **Medial vestibular nucleus** | ข้ามและไม่ข้าม (bilateral) | **Anterior funiculus** (**upper cervical**, sulcomarginal) | Ventral horn (**bilateral**, lam. VII–VIII) |
| **Tectospinal tract** | Reflex movement of **head & neck to visual stimuli** | Midbrain (**Superior colliculus**) | ข้ามที่ **midbrain** (dorsal tegmental decussation) | **Anterior funiculus** (**upper cervical**) | Ventral horn (**contralateral**, lam. VI–VIII) |
| **Descending autonomic pathway** | ควบคุม Sympathetic & Parasympathetic outflow | Hypothalamus & Brainstem | ไม่ข้าม (ipsilateral) | **Lateral funiculus** | **IML cell column (T1–L2/L3)** และ **Sacral intermediate gray (S2–S4)** |

> [!TIP]
> **จำ 2 คู่ตรงข้ามให้แม่น (Flexor vs Extensor & Reflex Tone):**
> - **กระตุ้น Extensor / Stretch reflex:** `Pontine (Medial) reticulospinal` (ipsi) + `Lateral vestibulospinal` (ipsi)
> - **กระตุ้น Flexor / ยับยั้ง Extensor:** `Rubrospinal` (upper limb flexors, contra) + `Medullary (Lateral) reticulospinal` (inhibits stretch reflex & extensors, bilateral)
> - **ห้ามสลับ!** `Anterior funiculus` = Pontine reticulospinal + Vestibulospinal + Tectospinal + Anterior CST | `Lateral funiculus` = Lateral CST + Rubrospinal + Medullary reticulospinal + Descending autonomic!

---

## 4. Cranial Nerve Nuclei Overview Across Brainstem

```mermaid
flowchart TD
    subgraph MB["Midbrain (CN III, IV)"]
        EW["Edinger-Westphal (GVE: CN III -> Ciliary g.)"]
        OM["Oculomotor nuc. (GSE: CN III -> SR, IR, MR, IO, LPS)"]
        TR["Trochlear nuc. (GSE: CN IV -> SO, dorsal exit!)"]
        MV["Mesencephalic nuc. of V (GSA proprioception: 1st-order in CNS!)"]
    end

    subgraph PN["Pons (CN V, VI, VII, VIII)"]
        MV5["Motor nuc. of V (SVE: mastication)"]
        PV5["Principal/Chief nuc. of V (GSA tactile)"]
        AB["Abducens nuc. (GSE: CN VI -> LR; facial colliculus)"]
        FN["Facial nuc. (SVE: CN VII -> facial expression)"]
        SS["Superior salivatory nuc. (GVE: CN VII -> PPG & SMG)"]
        STN_P["Spinal trigeminal nuc. (pars oralis/interpolaris)"]
    end

    subgraph MD["Medulla (CN IX, X, XI, XII + VIII, V)"]
        HYP["Hypoglossal nuc. (GSE: CN XII -> tongue except palatoglossus)"]
        DMX["Dorsal motor nuc. of X (GVE: CN X -> viscera)"]
        IS["Inferior salivatory nuc. (GVE: CN IX -> otic g. -> parotid)"]
        AMB["Nucleus ambiguus (SVE: CN IX, X, cranial XI)"]
        SOL["Solitary nuc. (GVA: CN IX, X) & Gustatory nuc. (SVA: VII, IX, X)"]
        VC["Vestibular nuc. (4 groups) & Cochlear nuc. (D & V) (SSA: CN VIII)"]
        STN_M["Spinal trigeminal nuc. (GSA pain/temp: CN V + ear VII, IX, X)"]
    end

    subgraph SC["Spinal Cord C1-C5"]
        ACC["Spinal accessory nuc. (SVE: CN XI -> SCM, Trapezius)"]
    end

    MB --> PN --> MD --> SC
    PV5 -.-> STN_P -.-> STN_M
    MV -.-> PV5
```

> [!IMPORTANT]
> **CN I และ CN II ไม่ใช่ true cranial nerves!** จากสไลด์ Lec 1 (`01_Structure_Brain_Spinal_Cord`): ทั้งสองคู่เป็น **embryological outgrowths of the brain** (central nervous tissue) จึง **ไม่ regenerate** และมีระบบการเชื่อมต่อเฉพาะของตัวเอง ส่วน **CN IV (Trochlear n.)** เป็น **cranial nerve คู่เดียวที่ออกจากด้าน dorsal** ของ brainstem และข้าม midline ก่อนออก!

---

## 5. Arterial Supply & Brainstem / Cord Syndrome Quick Map

| Syndrome / Lesion Site | หลอดเลือดหลักที่อุดตัน | Key Structures เสียหาย | Signature Clinical Findings (จำจุดต่าง!) |
| :--- | :--- | :--- | :--- |
| **Anterior Cord Syndrome** (Ch 04) | **Anterior spinal artery (ASA)** (anterior 2/3) | CST, LST, AST, DSCT/VSCT, extrapyramidal, descending autonomic | Bilateral paralysis + pain/temp & crude touch loss + autonomic/bladder dysfunction; **Dorsal columns (fine touch, vibration, proprioception) ปกติ!** |
| **Poliomyelitis** (Ch 04) | Poliovirus (CD155 tropism; ไม่ใช่หลอดเลือด) | **Anterior horn LMN** (spinal) / CN IX–XII & DRG/VRG (bulbar) | **Pure LMN signs** (flaccid, hypotonia, hyporeflexia, atrophy) แบบ patchy/asymmetric (spinal) หรือ bilateral (bulbar); **No sensory deficit!** |
| **Medial Medullary Syndrome** (Ch 02) | **Anterior spinal artery (ASA)** | CN XII + Pyramid (CST) + Medial lemniscus | **Inferior alternating hemiplegia**: ipsi tongue paralysis/atrophy (deviate to lesion) + contra hemiplegia + contra loss of fine touch & proprioception |
| **Wallenberg / Lateral Medullary** (Ch 02, 04) | **Vertebral a. / PICA** | LST, Spinal trigeminal, N. ambiguus, Solitary, ICP, Vestibular nuc. | **Alternating hemianalgesia** (contra body + ipsi face pain/temp) + dysphagia/hoarseness/↓gag + ipsi taste/visceral/carotid sinus + ipsi ataxia/lateral pulsion + vertigo/nystagmus |
| **Weber's Syndrome** (Ch 03) | PCA (basis pedunculi) | Basis pedunculi (CST/CBT) + CN III fascicles | **Ipsi CN III palsy** (down & out, ptosis, mydriasis) + **contra hemiplegia** (limbs, lower face, tongue) |
| **Benedikt's Syndrome** (Ch 03, 04) | Paramedian branches of **PCA / Basilar** | Midbrain tegmentum: CN III + EW + **Red nucleus** + **SCP** ± ML | **Ipsi CN III palsy** + **contra intention/rubral/Holmes tremor**, choreoathetosis/ataxia ± contra DCML loss *(ไม่มี resting tremor!)* |
| **Parinaud's Syndrome** (Ch 03) | Tectum / dorsal midbrain | Superior colliculus / pretectal / posterior commissure | **Paralysis of upward gaze** |

---

## 6. High-Yield Exam Traps Digest (`Neuro_Mid_57` & `Quiz_1_7`)

> [!WARNING]
> **รวมจุดหลอกที่ออกซ้ำในข้อสอบเก่า `Neuro_Mid_57` (วิเคราะห์ตามหลักในสไลด์บรรยาย):**
> 1. **Q2 & Q6 (Brain vesicles):** โจทย์หลอกว่า *Metencephalon อยู่ rostral สุดของ brainstem และเชื่อม diencephalon กับ pons* → **ผิด!** นั่นคือ **Mesencephalon (midbrain)** ส่วน Metencephalon = Pons + Cerebellum
> 2. **Q4 (Brainstem CN exit):** โจทย์หลอกว่า *CN 3–7 ออกที่ brainstem* → ความจริง brainstem มี CN **III–XII** (Midbrain: III–IV, Pons: V–VIII, Medulla: IX–XII) และ **Arachnoid mater** เป็น web-like แต่หลอดเลือด/เส้นประสาทวิ่งอยู่ใน **subarachnoid space** (ระหว่าง arachnoid กับ pia)
> 3. **Q7 (Spinal cord anatomy):** `Dorsal intermediate sulcus` พบได้ในระดับ **C1–T6 เท่านั้น** (ไม่ใช่ต่ำกว่า T6!) / `Dorsal horn` มีทั้ง **GSA และ GVA** (ไม่ใช่ GSA อย่างเดียว และไม่ใช่ postganglionic sympathetic — preganglionic sympathetic อยู่ใน **lateral horn T1–L2**)
> 4. **Q11 (Functional components):** `Nucleus proprius` = **GSA** (ถูก!) | `Onuf's nucleus` = GSE (S2–S4, pudendal n.) | `Secondary visceral gray` = GVA (ไม่ใช่ GVE!) | `Clarke's nucleus` = GSA (unconscious proprioception)
> 5. **Q19 & Lab Quiz 5 Q4 (`Striae medullares`):** เส้นใยที่ทอดเป็น striae medullares บน floor ของ 4th ventricle คือ **`Arcuatocerebellar fibers`** (จาก arcuate nucleus → ICP → cerebellum)
> 6. **Q21 (CN XII LMN lesion):** ลิ้น **เบ้เข้าหาข้างที่มีรอยโรค (same side)** เมื่อแลบลิ้น เนื่องจากกล้ามเนื้อ genioglossus ข้างเสียฝ่อและข้างดีดันข้ามมา
> 7. **Q25 (Vomiting reflex):** Trigger ที่กระตุ้นผ่าน **Vestibular area** คือ **Rotation of head** (ส่วนฮอร์โมน/ยา/สารพิษ → **Area postrema / CTZ**, กระเพาะยืด/GI irritation → **Solitary nuc. / CN X**, กลิ่นไม่พึงประสงค์ → **Higher centers**)
> 8. **Q33 (Facial palsy PNS vs CNS):** หากมี **ipsilateral hyperacusia** (stapedius n.), **↓ lacrimation** (greater petrosal n.), หรือ **↓ submandibular/sublingual salivation & taste anterior 2/3** (chorda tympani) ล้วนบ่งชี้ **PNS / infranuclear lesion** ที่ต่างระดับกันใน facial canal (เทียบกับ UMNL ซึ่งเสียเฉพาะ lower quadrant ด้านตรงข้าม!)
> 9. **Q36 (Cochlear protection efferent):** Direct efferent pathway ที่สำคัญที่สุดในการปกป้อง cochlea จากเสียงดังคือ **Olivocochlear bundle** ที่ตั้งต้นจาก **Superior olivary nuclear complex** (periolivary nuclei)
> 10. **Q39 & Q42 (Tremor trap!):**
>     - **Resting tremor** = **Substantia nigra** (พื้นที่ระหว่าง tegmentum กับ cerebral peduncle) — **ไม่ใช่ Benedikt's syndrome!**
>     - **Intention (rubral/Holmes) tremor** = **Red nucleus / SCP / Stabilizing circuit** — พบใน **Benedikt's syndrome**!
> 11. **Q43 (Corticobulbar cross = uncross):** เท่าๆ กัน ได้แก่ Oculomotor, Trigeminal motor, **Facial (upper part)**, Ambiguus (except uvula), Accessory | ข้ามล้วน (cross only) = **Facial (lower part)** และ **Ambiguus (for uvula)** | ไม่ข้ามล้วน (uncross only) = **Trochlear nucleus**!
> 12. **Q45 (Brachium conjunctivum / SCP):** **`Pontine nucleus`** ส่งผ่าน **MCP** และ **`Fastigial nucleus`** ส่งผ่าน **juxtarestiform body (ICP)** — ทั้งคู่**ไม่ผ่าน SCP** (SCP ส่งออกเฉพาะ globose, emboliform, dentate!)
> 13. **Q49 (PICA lesion):** **PICA** เลี้ยง **ICP** จึงกระทบ olivocerebellar, reticulocerebellar, arcuatocerebellar, cuneocerebellar แต่ **ไม่กระทบ `Pontocerebellar` tract** (ซึ่งเข้าทาง **MCP** เลี้ยงโดย **AICA**!)

### สรุปคำตอบทั้ง 40 ข้อจาก `Quiz_1_7` (Moodle Lab Spotters — 100% Grounded)

| Quiz | หัวข้อ | 5 โครงสร้างที่ออกสอบใน Quiz (เฉลยจริงในสกรีนช็อต) |
| :--- | :--- | :--- |
| **Quiz 1** | Gross Brain & Spinal Cord | Q1: Central sulcus / Superior frontal gyrus · Q2: Lateral fissure / Precentral gyrus · Q3: Olfactory tract (หรือ sulcus) / Parahippocampal gyrus · Q4: Parieto-occipital fissure / Corpus callosum · Q5: Dorsal rootlets / Dorsolateral sulcus |
| **Quiz 2** | Spinal Cord Internal I (Nuclei) | Q1: `Dorsal funicular gray` (sacral) · Q2: `Intermediolateral cell column` (thoracic) · Q3: `Nucleus dorsalis of Clarke` (thoracic) · Q4: `Medial motor nucleus` (lumbar) · Q5: `Lateral motor nucleus` (lower cervical) |
| **Quiz 3** | Spinal Cord Internal II (Tracts) | Q1: `Fasciculus cuneatus` (cervical) · Q2: `Anterior corticospinal tract` (thoracic) · Q3: `Lateral corticospinal tract` (thoracic) · Q4: `Ventral spinocerebellar tract` (lumbar) · Q5: `Spinothalamic tract` (sacral) |
| **Quiz 4** | Medulla I | Q1: `Foramen of Magendie` · Q2: `Motor decussation` · Q3: `Nucleus cuneatus` · Q4: `Inferior olivary nuclear complex` · Q5: `Dorsal motor nucleus of CN.X` |
| **Quiz 5** | Medulla II | Q1: `Solitary nucleus` · Q2: `Medial vestibular nucleus` · Q3: Cochlear nuc. รับจาก `CN. VIII` · Q4: Striae medullares → `Arcuatocerebellar fibers` · Q5: `Medial lemniscus` |
| **Quiz 6** | Pons | Q1: `Abducens nucleus` · Q2: `Motor nucleus of CN V` · Q3: `Pontocerebellar fibers` · Q4: `Lateral lemniscus` · Q5: `Superior cerebellar peduncle` |
| **Quiz 7** | Midbrain | Q1: `Medial longitudinal fasciculus` (IC level) · Q2: `Oculomotor nucleus` (SC level) · Q3: `Brachium of inferior colliculus` · Q4: `Red nucleus` · Q5: `Posterior commissure` |
| **Quiz 8** | Cerebellum | Q1: `Superior cerebellar artery` · Q2: `Primary fissure` · Q3: `Brachium conjunctivum` (SCP) · Q4: `Flocculus` · Q5: `Dentate nucleus` |

---

## 7. Next Steps — อ่านเจาะลึกทีละบท

1. **Ch 01 — Brain Organization & Spinal Cord** (`ch01_Brain_Spinal_Cord`): Gross brain, CSF flow, Lab 1–3, Spinal cord levels, Rexed laminae I–X, ANS pathways, Ascending/Descending tracts, `Lab_Sheet_Spinal_Cord`, `Assignment_Spinal_Cord_II` & 4 clinical vignettes
2. **Ch 02 — Medulla Oblongata & CN IX–XII** (`ch02_Medulla`): Rhomboid fossa, Closed vs Open sections, ICP tracts, CN IX–XII & VIII, Reticular formation, Lab 4–5, `Lab_Sheet_Medulla`, 6+1 Medullary reflexes, Medial vs Lateral medullary syndrome
3. **Ch 03 — Pons, Midbrain & CN III–VIII** (`ch03_Pons_Midbrain`): Vestibular/VOR, Auditory/Tonotopy, CN VII lesion sites, CN VI/PPRF/INO, CN V somatotopy & reflexes, Rostral pons, Aberrant CBT, Lab 6–7, Weber/Benedikt/Parinaud
4. **Ch 04 — Cerebellum & CNS Lesion Syndromes** (`ch04_Cerebellum_Syndromes`): Cerebellar cortex/nuclei/glomerulus/divisions/dysfunctions + เจาะลึก 4 Seminar Syndromes + Cross-Syndrome Matrix + Mock Practice
