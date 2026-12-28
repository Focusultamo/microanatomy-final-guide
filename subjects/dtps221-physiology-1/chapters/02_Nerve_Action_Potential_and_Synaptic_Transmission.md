# บทที่ 2: Nerve, Action Potential & Synaptic Transmission

> **แหล่งอ้างอิงหลัก:** `04_Nerve.txt` และ `05_Synaptic_Transmission_2024.txt` (อ.ขนิษฐา กิจสมานมิตร), `02_Membrane_Potential.txt` (ส่วน AP & Local Anesthetics), `06_Muscle.txt` (p.8 ยาที่ NMJ) และแนวข้อสอบ **`Ans_57_PhysioI.txt`** (Q2, Q3, Q10, Q16, Q17, **อัตนัย 1 & อัตนัย 2!**)

> **บทบาทในแผนผังการเรียน (Learning Path):** บทที่ 1 สร้าง “แบตเตอรี่” (Ion gradients และ RMP $\approx -70\text{ mV}$) ไว้เรียบร้อยแล้ว บทนี้จะพาดูว่าเซลล์ประสาท **เปลี่ยนสัญญาณรับรู้ → ยิง Action Potential (AP) แบบ All-or-none → วิ่งกระโดดแบบ Saltatory conduction → ส่งไม้ต่อข้ามไซแนปส์ด้วย $\text{Ca}^{2+}$ และ SNARE → ประมวลผลความปวดฟันที่ Medullary Dorsal Horn → และสั่งกล้ามเนื้อลายผ่าน NMJ** ได้อย่างไร

---

## 1. โครงสร้างเซลล์ประสาท, เซลล์เกลีย และ Axonal Transport (`04_Nerve`)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Why is a neuron shaped like a wire?)

ลองจินตนาการถึง **สายส่งไฟฟ้าจากสมองไปปลายนิ้วเท้า** — เซลล์ประสาท (**Neuron**) จึงถูกออกแบบให้มี **“เสารับสัญญาณ” (Dendrites)**, **“ห้องผลิตและสั่งงาน” (Soma)**, **“สวิตช์จุดไฟ” (Initial segment / Axon hillock)** และ **“สายส่งระยะไกล” (Axon)** จุดสำคัญที่สุดคือ **Neuron ไม่มี Centrosome → จึงแบ่งตัวไม่ได้ (cannot divide)** ต่างจาก **Glia** ที่แบ่งตัวซ่อมแซมได้ตลอดชีวิต!

- **จำแนกตามหน้าที่:** *Motor / Efferent* (CNS → effector; axon ยาว, dendrite สั้น) vs *Sensory / Afferent* (periphery → CNS; dendrite ยาว, axon สั้น)
- **จำแนกตามจำนวนขั้ว:**
  - **Pseudounipolar (Unipolar):** พบใน **sensory afferent** (เช่น DRG / Trigeminal ganglion)
  - **Bipolar:** พบใน **retina** และ special senses อื่นๆ
  - **Multipolar:** พบมากที่สุด (brain, spinal cord, autonomic ganglia)

---

### ขั้นที่ 2: ไล่กลไกโครงสร้างและระบบขนส่งทีละขั้น (Parts, Glia & Axonal Transport)

| ส่วนของ Neuron | หน้าที่หลัก (`Ans_57` Q3!) | โครงสร้าง/จุดจำแนกสำคัญ |
| :--- | :--- | :--- |
| **Cell body (Soma)** | ศูนย์กลางเมแทบอลิซึม / สังเคราะห์โปรตีน | มี nucleus ใหญ่, **Nissl bodies (RER)**, neurofibrils, mitochondria, Golgi |
| **Dendrites** | **รับสัญญาณ (Receive signal)** | มี **Nissl bodies** *(ใช้แยกจาก axon ใต้กล้องจุลทรรศน์!)* |
| **Axon hillock / Initial segment** | **จุดเริ่มต้นสร้าง Action Potential (Initiate AP)** | **ไม่มี Nissl bodies!** แต่มี voltage-gated $\text{Na}^+$ channels หนาแน่นที่สุด |
| **Axon** | **ส่งสัญญาณ (Send/conduct signal)** | ยาว ไม่มี Nissl bodies หุ้มด้วย myelin เป็นช่วงๆ |

**Glial Cells (แบ่งตัวได้ตลอดชีวิตเมื่อบาดเจ็บ/ติดเชื้อ!):**

| ชนิดของ Glia | ระบบ | หน้าที่สำคัญ |
| :--- | :---: | :--- |
| **Oligodendrocytes** | CNS | สร้าง **Myelin sheath** ใน white matter (1 เซลล์หุ้มหลายแอกซอน); ใน gray matter ค้ำจุน neuron |
| **Schwann cells** | **PNS** | สร้าง **Myelin sheath** ใน PNS; ช่องว่างระหว่างปลอกไมอีลิน = **Nodes of Ranvier** |
| **Astrocytes** *(fibrous & protoplasmic)* | CNS | พบ **มากที่สุด** ใน CNS รูปดาว; ค้ำจุน neuron + ร่วมสร้าง **Blood–Brain Barrier (BBB)** |
| **Microglia** | CNS | ระบบภูมิคุ้มกัน (**Immune function / phagocytosis**) ใน CNS |
| **Ependymal cells** | CNS | บุโพรงสมองและร่วมสร้าง **Blood–CSF Barrier** |

**เนื้อเยื่อเกี่ยวพันหุ้มเส้นประสาทส่วนปลาย (Peripheral Nerve):** **Endoneurium** (หุ้ม axon แต่ละเส้น) → **Perineurium** (หุ้มมัด fasciculus) → **Epineurium** (หุ้มทั้งเส้นประสาท)

**Axonal Transport (วิ่งบนราง Microtubules โดยใช้ ATP — `Ans_57` Q2!):**

| ทิศทาง | ชื่อเรียก | Motor Protein | ตัวอย่างสารที่ขนส่ง / ความสำคัญทางคลินิก |
| :--- | :--- | :--- | :--- |
| **Soma → Axon terminal** | **Orthograde (Anterograde)** | **Kinesin** | โปรตีน, เอนไซม์, synaptic vesicles, neuropeptides, mitochondria *(fast ~400 mm/day, slow ~0.5–10 mm/day)* |
| **Axon terminal → Soma** | **Retrograde** | **Dynein** | NGF (neurotrophins), ของเสียมารีไซเคิล, **เชื้อไวรัส (Herpes, Rabies, Polio) และ Tetanus toxin!** |

---

### ขั้นที่ 3: เชื่อมโยงคลินิกและจุดหลอกข้อสอบ

> [!TIP]
> **สูตรจำไม่สลับตลอดกาล:** **“K-O”** = **K**inesin **O**rthograde (ออกจาก Soma) | **“D-R”** = **D**ynein **R**etrograde (ย้อนกลับเข้า Soma — ดัก **`Ans_57` Q2**!)

- **จุดหลอก `Ans_57` Q2:** ไวรัส (*Rabies, Herpes, Polio*) และ *Tetanus toxin* เดินทางจากปลายแอกซอนเข้าสู่ cell body ด้วย **Retrograde transport (Dynein)** — อย่าสลับกับ Kinesin!
- **จุดหลอก `Ans_57` Q3:** จุด **สร้าง AP** = **Initial segment** (ไม่ใช่ Soma!) · **รับสัญญาณ** = **Dendrite** · **ส่งสัญญาณ** = **Axon**

---

## 2. Graded Potentials vs Action Potential & Ion Channels (**อัตนัยข้อ 1!**)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Local Ripple vs All-or-None Spike)

ก่อนเข้าสู่กราฟ ให้แยก **2 ภาษาไฟฟ้า** ของเซลล์ประสาทให้ขาด:
- **Graded Potential** (เช่น Receptor potential, EPSP, IPSP, EPP) = **“คลื่นน้ำเล็กๆ”** — ยิ่งโยนก้อนหินแรง คลื่นยิ่งใหญ่ แต่ยิ่งวิ่งไกลยิ่งจางหาย (*decremental*) และรวมคลื่นซ้อนกันได้ (*summation*)
- **Action Potential (AP)** = **“โดมิโนล้ม”** — ถ้าผลักไม่ถึงจุด **Threshold** จะไม่ล้มเลย แต่ถ้าถึงเมื่อไร จะล้มเต็มความสูงเท่าเดิมทุกตัว (**All-or-none**), วิ่งไกลแค่ไหนก็ไม่เล็กลง (*nondecremental*), และส่งรหัสความแรงสิ่งเร้าด้วย **ความถี่ (Frequency coding)** แทนความสูง!

| คุณสมบัติ | **Graded / Receptor / Synaptic Potential (EPSP, IPSP, EPP)** | **Action Potential (AP / Nerve Impulse)** |
| :--- | :--- | :--- |
| **1. Amplitude** | แปรผันตามความแรงสิ่งเร้า (**graded**) | **คงที่ (Stereotypical size & shape)**, **All-or-none** |
| **2. Threshold** | **ไม่มี** threshold | **มี** threshold (**$-55\text{ ถึง }-60\text{ mV}$**) |
| **3. Refractory period** | **ไม่มี** | **มี** (Absolute & Relative) |
| **4. Duration** | ขึ้นกับระยะเวลาของสิ่งเร้า | สั้นและคงที่ (ใน neuron $\approx 1\text{ ms}$) |
| **5. Conduction** | **Decremental** (ลดลงตามระยะทาง) | **Nondecremental** (ส่งไกลความสูงคงที่, self-propagating) |
| **6. ทิศทางการเปลี่ยนศักย์** | เป็นได้ทั้ง **Depolarizing** หรือ **Hyperpolarizing** | Depolarize ขึ้นบวกเสมอ แล้ว repolarize/hyperpolarize กลับ |
| **7. Summation** | **เกิดได้** (Spatial & Temporal) | **เกิดไม่ได้** (เข้ารหัสความแรงด้วย **Frequency** ของ AP!) |
| **8. ช่องไอออนหลัก** | **Ligand-gated** หรือ **mechanically-gated** channels | **Voltage-gated $\text{Na}^+$ ($\text{Na}_v$) & $\text{K}^+$ ($\text{K}_v$) channels** |

---

### ขั้นที่ 2: ไล่กลไกประตูช่องไอออนและกราฟ AP ทีละขั้น (`02_Membrane_Potential` p.23 & `04_Nerve` p.10)

ทำความรู้จัก “ประตู” ของ **2 พระเอก** ก่อนดูกราฟ:
- **$\text{Na}_v$ Channel (2 ประตู):** **Activation gate ($m$, ด้านนอก)** เปิดเร็วเมื่อ depolarize + **Inactivation gate ($h$, ด้านใน)** ปิดช้ากว่าเล็กน้อย → **Positive feedback** — **3 สถานะ:** *(1) Resting* ($m$ ปิด, $h$ เปิด) → *(2) Activated* ($m$ เปิด, $h$ เปิด = Upstroke!) → *(3) Inactivated* ($m$ เปิด, $h$ ปิด = **ARP!**)
- **$\text{K}_v$ Channel (Delayed rectifier, 1 ประตู):** เปิดช้า ~**1 ms** หลัง depolarize และปิดช้า → **Negative feedback** ดึงศักย์กลับลงมาเป็นลบ

![กราฟ Action Potential เทียบกับ Relative Membrane Permeability ของ Na+ และ K+ และสถานะประตูช่องไอออน จากสไลด์ 02_Membrane_Potential หน้า 23](../images/ch02_nerve_ap_permeability.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (กราฟซ้าย — Resting `-70 mV` → Threshold `-55 mV`):** ถ้าสิ่งเร้าแรงไม่ถึง threshold จะเกิดแค่ *Failed initiations* (subthreshold) แต่ถ้าถึง threshold **$\text{Na}_v$ activation gate ($m$)** จะเปิดรวดเดียว (**All-or-none!**)
- **จุดที่ 2 (กราฟซ้ายเทียบขวา — Upstroke → Peak `+40 mV` / เส้นสีน้ำเงิน $P_{Na}$):** **$\text{Na}^+$** ทะลักเข้าเซลล์อย่างรวดเร็ว (*positive feedback*) ทำให้เส้น **$P_{Na}$** พุ่งสูงสุดก่อนใครและยอดกราฟ voltage ตามขึ้นไปแตะ **+30 ถึง +40 mV** *(ไม่ถึง $E_{Na}=+65\text{ mV}$ เพราะ $h$-gate เริ่มปิดและ $\text{K}_v$ เริ่มเปิด)*
- **จุดที่ 3 (กราฟขวา — เส้นสีน้ำเงินตก + เส้นสีแดง $P_K$ พุ่งขึ้น):** ที่ peak ประตู **Inactivation gate ($h$)** ของ $\text{Na}_v$ ปิดลงทันที (= **ARP**) ขณะที่ **Delayed rectifier $\text{K}_v$** เปิดกว้าง → **$\text{K}^+$** ไหลออกนอกเซลล์ → **Repolarization!**
- **จุดที่ 4 (กราฟซ้ายช่วงท้าย — Undershoot `-80 ถึง -90 mV` / *Refractory period*):** เพราะ $\text{K}_v$ ปิดช้า $P_K$ จึงยังสูงค้างอยู่ ทำให้ $V_m$ ดิ่งเข้าใกล้ $E_K \approx -90\text{ mV}$ เกิด **Hyperpolarizing afterpotential (RRP)** ก่อนกลับสู่ `-70 mV`

```mermaid
flowchart LR
    P1["1. Resting (-70 mV): Nav m-closed h-open, Kv closed"] --> P2["2. Threshold (-55 to -60 mV): Stim opens Nav m-gate"]
    P2 --> P3["3. Depolarization / Upstroke (Peak +30 to +40 mV): Massive Na+ influx (Pos. feedback)"]
    P3 --> P4["4. Repolarization: Nav h-gate closes (ARP) + Delayed Kv opens -> K+ efflux"]
    P4 --> P5["5. Hyperpolarizing Afterpotential (-80 to -90 mV): High PK near EK (RRP)"]
    P5 --> P1
```

**ตาราง Absolute vs Relative Refractory Period:**

| ช่วง | ขอบเขตบนกราฟ | สถานะของประตู $\text{Na}_v$ / $\text{K}_v$ | ต้องใช้สิ่งเร้าแรงแค่ไหน? |
| :--- | :--- | :--- | :--- |
| **Absolute Refractory Period (ARP)** | จาก **firing level (threshold)** จนถึง **repolarization ครบ ~1/3** | $\text{Na}_v$ **Inactivation gate ปิด** (หรือกำลังเปิดอยู่แล้ว) | **กระตุ้นไม่ได้เลย** ไม่ว่าสิ่งเร้าจะแรงเท่าใด! *(กำหนดความถี่สูงสุดของ AP และบังคับวิ่ง **ทิศทางเดียว**)* |
| **Relative Refractory Period (RRP)** | จาก **~1/3 repolarization** จนจบ **hyperpolarizing afterpotential** | $\text{Na}_v$ บางส่วนกลับสู่ resting แล้ว แต่ $\text{K}_v$ ยังเปิดค้าง ($P_K$ สูง) | ต้องใช้ **stronger-than-normal stimulus** จึงจะเกิด AP ได้ (ขนาดอาจเล็กกว่าปกติ) |

---

### ขั้นที่ 3: เชื่อมโยงคลินิกและคู่มือเขียนตอบ “อัตนัยข้อ 1” ให้เต็ม

> [!IMPORTANT]
> **เช็กลิสต์เขียนตอบ “อัตนัยข้อ 1” (`Ans_57_PhysioI` p.7)**
> 1. **วาดแกน X & Y ชัดเจน:** แกน X = **Time (ms)**, แกน Y = **Membrane Potential (mV)** + วาดกราฟซ้อนด้านล่างแสดง **$P_{Na}$ และ $P_K$**
> 2. **ระบุตัวเลขทั้ง 2 ชุดอ้างอิงในสไลด์:** RMP = **$-70\text{ mV}$** · Threshold = **$-60\text{ mV}$** (`04_Nerve`) หรือ **$-55\text{ mV}$** (`02_Membrane_Potential`) · Peak = **$+30\text{ mV}$** (`04_Nerve`) หรือ **$+40\text{ mV}$** (`02_Membrane_Potential`) · Undershoot = **$-80\text{ mV}$** (`04_Nerve`) หรือ **$-90\text{ mV}$** (`02_Membrane_Potential`)
> 3. **อธิบายประตูช่องไอออนทีละเฟส:** Activation gate เปิด (Depolarization) → Inactivation gate ปิดที่ peak (**ARP**) → $\text{K}_v$ เปิดช้า (Repolarization) และปิดช้า (Undershoot / **RRP**)
> 4. **เขียนคุณสมบัติ AP แถมท้าย:** *All-or-none*, *Stereotypical size & shape*, *Nondecremental propagation*, *Unidirectional conduction*, *Frequency coding*!

---

## 3. Excitability, Cable Properties, Saltatory Conduction & Fiber Types

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (How to Trigger AP Easily & Send It Fast?)

เมื่อสร้าง AP ได้แล้ว มีคำถาม 2 ข้อใหญ่: **(1) ต้องใช้ไฟฟ้าแรงและนานแค่ไหนจึงจะจุดติด?** (*Strength–Duration Curve*) และ **(2) ทำไมบางเส้นประสาทวิ่งเร็ว 120 m/s แต่บางเส้นวิ่งช้าเหมือนหอยทาก 0.5 m/s?** — คำตอบคือ **ขนาดเส้นผ่านศูนย์กลาง ($\downarrow r_i$)** และ **ปลอกไมอีลิน ($\uparrow r_m$, $\downarrow c_m$)** ที่ทำให้ AP “กระโดด” ข้ามฉนวนได้!

---

### ขั้นที่ 2: ไล่กลไก สมการ และภาพ Saltatory Conduction ทีละขั้น

1. **Strength–Duration Curve (Weiss–Lapicque Law):**
   $$I = I_{\text{rh}}\left(1 + \frac{t_{\text{ch}}}{t}\right)$$
   - **Rheobase ($I_{\text{rh}}$):** กระแสไฟฟ้า **ต่ำสุด** ที่ยังจุด AP ได้หากกระตุ้นนานพอ
   - **Utilization time:** เวลาสั้นสุดที่กระแสระดับ **Rheobase** จุด AP ได้
   - **Chronaxie ($t_{\text{ch}}$):** เวลาสั้นสุดที่กระแสระดับ **$2 \times \text{Rheobase}$** จุด AP ได้ — **Chronaxie สั้น = Excitability สูง!** (เช่น $A\alpha$ สั้น; กล้ามเนื้อเรียบ/denervated muscle ยาว)

2. **Cable Properties:**
   $$\lambda = \sqrt{\frac{r_m}{r_i}} \quad (\text{Length constant}), \qquad \tau = r_m \cdot c_m \quad (\text{Time constant})$$

![กลไก Saltatory Conduction ตามเส้นประสาทที่มีปลอกไมอีลิน Point A ถึง C จากสไลด์ 04_Nerve หน้า 13](../images/ch02_saltatory_conduction.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ขวาบน — โครงสร้าง Node of Ranvier):** ระหว่างปลอกไมอีลิน (ฉนวนไขมันจาก Oligodendrocyte/Schwann) มีช่องว่างเล็กๆ ที่อัดแน่นด้วย **voltage-gated $\text{Na}^+$ channels**
- **จุดที่ 2 (ขวากลาง-ล่าง — กระแสกระโดด Point A → B → C):** เมื่อ AP เกิดที่ **Node A** ($\text{Na}^+$ เข้า, สีแดง) กระแสภายในจะพุ่งยาวใต้ปลอกไมอีลินที่ไม่รั่ว ($\uparrow r_m$, $\uparrow \lambda$) ไปจุด **Node B** และ **Node C** โดยไม่ต้องเสียเวลาสร้าง AP ทีละจุด!
- **จุดที่ 3 (ซ้าย — กราฟเวลา `t=1`, `t=1.5`, `t=2`):** สังเกต spike เกิดแบบ **กระโดดเป็นจังหวะเวลาสั้นมาก** ที่ Point A → B → C พร้อมรักษาความสูงเท่าเดิม (Threshold → Peak `0/+30 mV` → `-65 mV`)

| คุณสมบัติ | **Unmyelinated Axon** | **Myelinated Axon (Saltatory Conduction)** |
| :--- | :--- | :--- |
| **การเดินทางของ AP** | ต่อเนื่องทีละจุด (Continuous conduction) | กระโดดข้ามจาก **Node of Ranvier → Node** |
| **Resistance ($r_m$) & Capacitance ($c_m$)** | $r_m$ ต่ำ, $c_m$ สูง (รั่วออกง่าย) | **$\uparrow r_m$** (เพิ่ม $\lambda$) และ **$\downarrow c_m$ ~50 เท่า** (depolarize เร็ว!) |
| **ความเร็ว & พลังงาน** | ช้า ($0.5\text{–}2\text{ m/s}$), เสียไอออนเยอะ | เร็วขึ้น **5–50 เท่า**, ประหยัดพลังงาน ($\text{Na}^+/\text{K}^+$ loss **น้อยลง ~100 เท่า**!) |

**Erlanger–Gasser & Lloyd Sensory Fiber Classification (`Ans_57` Q16!):**

| Erlanger–Gasser | Lloyd (Sensory) | Myelin | Diameter ($\mu\text{m}$) | Velocity (m/s) | หน้าที่สำคัญ / Dental Correlation |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **$A\alpha$** | **Ia, Ib** | มี (หนามาก) | **12–20** | **70–120** *(เร็วสุด!)* | Somatic motor (extrafusal), **Proprioception** (Ia = spindle, Ib = GTO) |
| **$A\beta$** | **II** | มี (หนา) | **5–12** | **30–70** | Touch, pressure, static spindle (flower-spray) |
| **$A\gamma$** | — | มี | **3–6** | **15–30** | Motor to **muscle spindle (intrafusal)** |
| **$A\delta$** | **III** | มี (บาง) | **2–5** | **12–30** | **Fast sharp pain** (**เสียวฟัน / Dentin pain**), cold, touch |
| **$B$** | — | มี (บาง) | $<3$ | **3–15** | **Preganglionic autonomic** fibers |
| **$C$** | **IV** | **ไม่มี** | **0.4–1.2** | **0.5–2** *(ช้าสุด!)* | **Slow dull burning pain** (**pulpitis/ปวดตื้อลึก**), temp., **postganglionic symp.** |

*วิธีบันทึก AP (`04_Nerve` p.13):* Intracellular microelectrode, Extracellular electrode, Oscilloscope และ **Patch-clamp** (ปลาย pipette $0.5\;\mu\text{m}$, **gigaohm seal** วัดกระแส single channel)

---

### ขั้นที่ 3: เชื่อมโยงคลินิกทันตกรรม (TTX, Hot Tooth, MS) และจุดหลอกข้อสอบ

- **$\text{Ca}^{2+}$ (Membrane Stabilizer):** **Hypercalcemia** → ลด $P_{Na}$ → ลด excitability | **Hypocalcemia** → เพิ่ม $P_{Na}$ → กระตุ้นง่ายผิดปกติ → **Tetany / muscle spasm!**
- **Safety Factor:** $\frac{\text{AP strength}}{\text{excitability threshold}}$ หากยาชาลดจน **$< 1.0$** → conduction block!
- **Tetrodotoxin (TTX, จากปลาปักเป้า):** รุนแรงกว่า cyanide $>10{,}000$ เท่า! แบ่ง $\text{Na}_v$ เป็น **TTX-S** (บล็อกที่ **nanomolar $10^{-9}\text{ M}$**) vs **TTX-R** (ทนถึง **micromolar $10^{-6}\text{ M}$** — พบเด่นใน nociceptors C-fibers!)
- **Local Anesthetics & “Hot Tooth” (Pulpitis, `04_Nerve` p.2):** ยาชาจับด้านในช่อง $\text{Na}_v$ ยืด ARP และลด safety factor $< 1.0$ — **ทำไมฟันอักเสบถึงชาไม่สนิท?** เพราะเนื้อเยื่ออักเสบมี **pH ต่ำ (เป็นกรด)** → ยาชาเป็นรูปมีประจุ (ionized) เข้ายาก + เพิ่มช่อง **TTX-R $\text{Na}_v$** + เกิด *central sensitization* และเลือดไหลพาออกเร็ว!
- **Multiple Sclerosis (MS Case, `04_Nerve` p.13–14):**
  - Autoimmune ทำลาย **CNS myelin** (หญิง:ชาย 2:1, อายุ 20–50 ปี, เขตอบอุ่น; กระตุ้นโดย EBV/ไวรัสอื่น)
  - **กลไก:** เสีย Myelin → **$\downarrow r_m$** → กระแสรั่ว (**$\downarrow \lambda$**) และ $\text{K}_v$ รั่วออก → hyperpolarization → **conduction block / ช้าลง** *(อาการแย่ลงเมื่อ **อุณหภูมิสูงขึ้น**)*
  - **อาการ:** ตามัว/ภาพซ้อน (*optic neuritis*), ชาซ่า (*pins and needles*), ขาอ่อนแรง, ปัสสาวะผิดปกติ, พูดไม่ชัด
  - **วินิจฉัย:** **VEP prolonged latency**, **CSF oligoclonal bands**, **MRI** (*definitive* — sclerotic plaques แยกกันใน *time and space*) | **รักษา:** **$\beta$-interferon**

> [!WARNING]
> **ความไวต่อการถูกบล็อกของเส้นใย A, B, C (Ganong 26th ed. p.92 ที่ `04_Nerve` อ้างอิง):**
> - **Hypoxia:** **B** (ไวสุด) $>$ **A** $>$ **C** (ทนสุด)
> - **Pressure (กดทับ/แขนชา):** **A** (ไวสุด) $>$ **B** $>$ **C** (ทนสุด)
> - **Local Anesthetics:** **C** (ไวสุด) $>$ **B** $>$ **A** (ทนสุด) — *สอดคล้องกับ Size rule ใน `02_Membrane_Potential` p.26: C → small myelinated ($A\delta$) → large A!* *(หมายเหตุเสริมทางวิสัญญี: ใน Miller's Anesthesia บางการทดลอง in vivo พบ small myelinated $A\delta/A\gamma$ บล็อกก่อน C ได้)*

- **จุดหลอก `Ans_57` Q16:** เส้นใยส่งกระแสช้าที่สุด = **C fiber** (unmyelinated, $0.5\text{–}2\text{ m/s}$)

---

## 4. Synaptic & Junctional Transmission (**อัตนัยข้อ 2 — ปวดฟัน!**)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Electrical vs Chemical Synapses)

เมื่อ AP วิ่งถึงปลายแอกซอน มันต้องข้ามช่องว่างไปคุยกับเซลล์ถัดไป — ร่างกายมี **2 วิธี** (`Ans_57` Q17!):
1. **Electrical synapse:** เจาะอุโมงค์เชื่อมกันตรงๆ ด้วย **Gap junction (Connexon)** → กระแสไอออนไหลข้ามทันที **สองทิศทาง**, แทบไม่มี delay
2. **Chemical synapse:** กั้นด้วยช่องว่าง **Synaptic cleft** → ต้องปล่อย **สารสื่อประสาท (Neurotransmitter)** ไปเคาะประตูอีกฝั่ง → วิ่ง **ทางเดียว** มี **delay ~0.5 ms** แต่ยืดหยุ่นและปรับเพิ่ม/ลดความแรงได้มหาศาล!

| คุณสมบัติ | **Electrical Synapse** | **Chemical Synapse** |
| :--- | :--- | :--- |
| **โครงสร้าง / ระยะห่าง** | **Gap junctions (Connexon)**; ชิดกันมาก (~3.5 nm) | **Synaptic cleft** กว้างกว่า (~20–40 nm) + *postsynaptic density* |
| **ตัวกลาง** | **ไอออนไหลผ่านโดยตรง** (low-resistance bridge) | **Neurotransmitter** (บรรจุใน vesicles) |
| **ทิศทาง** | **สองทิศทาง (Bidirectional)** *(ส่วนมาก)* | **ทางเดียว (Unidirectional)** |
| **ความเร็ว / Delay** | **เร็วมาก แทบไม่มี synaptic delay** | มี **synaptic delay ~0.5 ms** ($\text{Ca}^{2+}$ influx + exocytosis + diffusion) |
| **การพบในร่างกาย** | Cardiac, smooth muscle (uterus/bladder), ส่วนน้อยใน CNS | **รูปแบบส่วนใหญ่ใน CNS** และ NMJ |

*โครงสร้าง Terminal bouton:* มี mitochondria และ vesicles 3 ชนิด — (1) **Small clear** (ACh, Gly, GABA, Glu), (2) **Small dense-core** (Catecholamines), (3) **Large dense-core** (Neuropeptides — สร้างที่ **Soma** แล้วส่งทาง Orthograde!)
*Loewi's experiment (1921):* กระตุ้น vagus หัวใจกบดวงที่ 1 → HR ลด → นำน้ำหล่อเลี้ยงไปรดดวงที่ 2 → HR ลดด้วย! พิสูจน์ **Chemical neurotransmission (ACh)**
*เกณฑ์ 3 ข้อของ NT:* (1) อยู่ใน presynaptic neuron, (2) หลั่งเมื่อ depolarize และต้อง **$\text{Ca}^{2+}$-dependent**, (3) มี specific receptor บน postsynaptic cell

---

### ขั้นที่ 2: ไล่กลไก 3 ภาพสำคัญทีละขั้น (Chemical Synapse → Pain Dorsal Horn → NMJ)

#### A. 5 ขั้นตอน Chemical Synapse & SNARE Exocytosis

![โครงสร้างและกลไก Chemical Synapse จากสไลด์ 05_Synaptic_Transmission_2024 หน้า 6](../images/ch02_chemical_synapse.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ซ้ายบน — AP มาถึงและเปิดช่อง $\text{Ca}^{2+}$):** สัญญาณ AP กระตุ้น **voltage-gated $\text{Ca}^{2+}$ channels** ทำให้ **$\text{Ca}^{2+}$** ไหลเข้าสู่ presynaptic terminal (ตัวกระตุ้นหลักของการหลั่ง NT!)
- **จุดที่ 2 (กลาง — Synaptic vesicle + SNARE → Exocytosis):** **$\text{Ca}^{2+}$** จับ *synaptotagmin* เร่ง **v-SNARE (*synaptobrevin*)** และ **t-SNARE (*syntaxin, SNAP-25*)** ดึง vesicle หลอมรวมและปล่อย NT ข้าม **Synaptic cleft (200–300 Å = 20–30 nm)** *(รีไซเคิลด้วย clathrin-coated endocytosis)*
- **จุดที่ 3 (ล่าง — Ionotropic vs Metabotropic Receptors):** NT จับ **Ionotropic receptor** (direct ion channel → Fast PSP) หรือ **Metabotropic receptor** (GPCR → Second messenger → Slow PSP / ชีวเคมี / คุมยีน!)

| โรค / สารพิษ | ตำแหน่งที่ออกฤทธิ์ | กลไก | ผลทางคลินิก |
| :--- | :--- | :--- | :--- |
| **Botulism** (*Botulinum toxin*) | **NMJ / Peripheral cholinergic** | Protease **ตัด SNARE** → ห้ามหลั่ง **ACh** | **Flaccid paralysis** (กล้ามเนื้อคลายตัวอ่อนแรง + visceral dysfunction) |
| **Tetanus** (*Tetanus toxin*) | **Inhibitory interneurons ในไขสันหลัง** *(ผ่าน retrograde!)* | Protease **ตัด SNARE** → ห้ามหลั่ง **Glycine / GABA** | **Spastic / Tetanic paralysis** (เสียการยับยั้ง → $\alpha$-MN ทำงานล้น!) |
| **LEMS** (*Lambert–Eaton*) | Presynaptic terminal | Autoantibody ต่อ **presynaptic VGCC ($\text{Ca}^{2+}$)** | หลั่ง ACh ลดลง → กล้ามเนื้ออ่อนแรง |

**Fast/Slow PSP & Summation:**

| ชนิดของ PSP | Latency | กลไกไอออน | ผลต่อ AP |
| :--- | :---: | :--- | :--- |
| **Fast EPSP** | **~0.5 ms** | เปิด **$\text{Na}^+ / \text{Ca}^{2+}$** เข้า (หรือลด $\text{Cl}^-/\text{K}^+$) | Depolarize → **เพิ่มโอกาสเกิด AP** |
| **Fast IPSP** | **~0.5 ms** | เปิด **$\text{Cl}^-$** เข้า (เช่น $\text{GABA}_A$, Glycine) | Hyperpolarize → **ลดโอกาสเกิด AP** |
| **Slow EPSP** | **100–500 ms** | **ปิดช่อง $\text{K}^+$** ($\downarrow g_K$) | Depolarize นาน (autonomic ganglia, smooth/cardiac, cortex) |
| **Slow IPSP** | **100–500 ms** | **เปิดช่อง $\text{K}^+$** ($\uparrow g_K$) หรือปิด $\text{Ca}^{2+}$ ($\text{GABA}_B$) | Hyperpolarize นาน |

- **Dendritic Attenuation:** Dendrite ที่มี $\lambda$ ยาวกว่า ($1\text{ mm}$ vs $0.1\text{ mm}$) นำ EPSP ถึง axon hillock ได้สูงกว่า
- **Spatial Summation:** หลาย terminal ส่งมาพร้อมกัน | **Temporal Summation:** terminal เดียวส่งมาถี่ๆ ต่อเนื่อง | **Convergence:** หลาย neuron มารวมที่เซลล์เดียว | **Divergence:** 1 neuron แตกแขนงไปคุมหลายเซลล์

#### B. สารสื่อประสาทสำคัญ & กลไกปวดฟันใน Medullary Dorsal Horn (**อัตนัยข้อ 2!**)

| สารสื่อประสาท | กลุ่ม / Receptor หลัก | กลไกสำคัญ / ยาที่เกี่ยวข้อง |
| :--- | :--- | :--- |
| **Glutamate (Glu)** | Main excitatory CNS; Ionotropic (**AMPA, Kainate, NMDA**) + mGluR | **AMPA:** $\text{Na}^+$ เข้า, $\text{K}^+$ ออก *(ไม่ผ่าน $\text{Ca}^{2+}$!)* · **NMDA:** ถูกอุดด้วย **$\text{Mg}^{2+}$** ต้องถูก depolarize ก่อนเพื่อดีด $\text{Mg}^{2+}$ → **$\text{Na}^+$ & $\text{Ca}^{2+}$ เข้า!** |
| **Substance P (SP)** | **11-aa tachykinin neuropeptide**; **NK1 (GPCR)** | กระตุ้น **PLC → $\text{IP}_3$/DAG**; ปวดที่ dorsal horn + *axon reflex* (แดง/บวมผิวหนัง) |
| **GABA** | Major inhibitory in **brain** (สร้างจาก Glu โดย **GAD**); **$\text{GABA}_{A/C}$** (ionotropic), **$\text{GABA}_B$** (GPCR) | $\text{GABA}_A$: $\text{Cl}^-$ เข้า (**Diazepam**, **Phenobarbital**) · $\text{GABA}_B$: $\downarrow$cAMP, $\uparrow\text{K}^+$ ออก, $\downarrow\text{Ca}^{2+}$ เข้า |
| **Glycine** | Inhibitory in **brainstem & spinal cord** (marker: **GLYT2**) | เพิ่ม **$\text{Cl}^-$ influx** (บางเซลล์เก็บ Gly + GABA ใน vesicle เดียวกัน!) |
| **Opioids** (*Met-enkephalin, MENK*) | GPCR (**$\mu, \kappa, \delta$**) | ที่ dorsal horn/DRG: **$\downarrow\text{Ca}^{2+}$ เข้า** + **$\uparrow\text{K}^+$ ออก** → **ลด EPSP / Analgesia** |
| **Serotonin (5-HT)** | Raphe nuclei (**NRM**); 7 ชนิด (ส่วนใหญ่ GPCR) | Tryptophan → 5-HT → VMAT → reuptake / ทำลายด้วย mitochondrial **MAO** |
| **Norepinephrine (NE)** | **Locus coeruleus (LC)**; $\alpha$ (NE$>$Epi) & $\beta$ (Epi$>$NE) GPCR | **PNMT** เปลี่ยน NE→Epi; **MAO (intracellular)** vs **COMT (extracellular)** |
| **Acetylcholine (ACh)** | Choline + Acetyl-CoA (**ChAT**); **nAChR** vs **mAChR** | สลายโดย **AChE** → Choline กลับทาง **$\text{Na}^+$-choline cotransporter** |

![แผนภาพ Synaptic Transmission ใน Medullary Dorsal Horn สำหรับความปวดฟัน จากสไลด์ 05_Synaptic_Transmission_2024 หน้า 3](../images/ch02_pain_medullary_dorsal_horn.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ขวา — เส้นทางกายวิภาคจากฟันสู่สมอง):** สัญญาณปวดจากโพรงประสาทฟัน ($A\delta$ และ C fibers) วิ่งผ่าน **Trigeminal ganglion (TGG)** เข้าสู่ **Medullary dorsal horn (Subnucleus caudalis)** → ส่งต่อไป **Thalamus** → **Cerebral cortex**
- **จุดที่ 2 (ซ้าย — ปลายประสาท Primary Afferent ปล่อย Glu + SP):** เส้นใย C/$A\delta$ หลั่ง **Glutamate (จับ AMPA และ NMDA)** + **Substance P (จับ NK1)** เพื่อกระตุ้น *Projection neuron* (`+`)
- **จุดที่ 3 (ซ้ายล่าง/บน — กลไกควบคุมทั้ง 4 ฝ่ายที่เหลือ):**
  - **Local Interneurons:** ตัวกระตุ้น (Glu/SP) vs ตัวยับยั้ง (**GABA, Glycine, MENK**)
  - **Descending Inhibition:** จาก **Locus coeruleus (LC → NE จับ $\alpha_2$)** และ **Nucleus raphe magnus (NRM → 5-HT จับ $5\text{HT}_{1A/D}$)**
  - **Autocrine/Paracrine + Glia:** Projection neuron หลั่ง **PGs (COX)** & **NO (NOS)**; **Glia** หลั่ง **TNF-$\alpha$, IL-1$\beta$, PGs**!

```mermaid
flowchart TD
    STIM["Noxious Stimulus (เช่น กัดกระดูกหมูบนฟันผุ #36)"] --> DET["1. Detection (Pulp/Periradicular A-delta & C-fibers): Nav -> AP"]
    DET --> TG["Primary Afferent Soma (Trigeminal Ganglion)"]
    TG --> MDH["2. Processing: Medullary Dorsal Horn (Subnucleus Oralis / Interpolaris / CAUDALIS)"]
    MDH --> M1["(1) Primary Afferent -> Projection Neuron: GLUTAMATE (AMPA, NMDA) + SUBSTANCE P (NK1)"]
    MDH --> M2["(2) Local Interneurons: Excitatory (Glu, SP) vs Inhibitory (Glycine, GABA, MENK)"]
    MDH --> M3["(3) Descending Inhibition: Locus Coeruleus (NE) + Nucleus Raphe Magnus (5-HT)"]
    MDH --> M4["(4) Autocrine/Paracrine: PGs (via COX) + NO (via NOS)"]
    MDH --> M5["(5) Glial Modulation: Cytokines (TNF-alpha, IL-1beta) + PGs"]
    MDH --> THAL["Thalamus (Second-order relay)"]
    THAL --> CTX["3. Perception: Cerebral Cortex (รู้สึกปวด + อารมณ์/พฤติกรรม)"]
```

#### C. Neuromuscular Junction (NMJ — 7 ขั้นตอนเรียงลำดับ)

ลักษณะเฉพาะของ **NMJ (`Ans_57` Q10):** กล้ามเนื้อลาย 1 เส้นรับ **motor neuron เพียงตัวเดียว** · **Excitatory เท่านั้น** · NT เดียว (**ACh**) · Receptor เดียว (**$N_m$ Nicotinic AChR** บน *junctional folds*)

![ลำดับเหตุการณ์ 1–7 ที่ Neuromuscular Junction จากสไลด์ 05_Synaptic_Transmission_2024 หน้า 24](../images/ch02_nmj_junction.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (เลข 1 → 2 → 3 Presynaptic terminal):** AP มาถึงปลายประสาท **(1)** → เปิดช่อง **$\text{Ca}^{2+}$** ให้ไหลเข้า **(2)** → **ACh** หลั่งออกทาง exocytosis **(3)**
- **จุดที่ 2 (เลข 4 → 5 → 6 Motor end-plate):** ACh จับ **$N_m$ receptor** **(4)** → เปิดช่อง **$\text{Na}^+$ เข้า / $\text{K}^+$ ออก** **(5)** → เกิด **EPP** ใหญ่พอจุด **AP บนกล้ามเนื้อ** **(6)**
- **จุดที่ 3 (เลข 7 การสิ้นสุดฤทธิ์):** เอนไซม์ **AChE** สลาย ACh เป็น Acetate + **Choline** แล้วดึง Choline กลับเข้าปลายประสาทผ่าน **$\text{Na}^+$-choline cotransporter**!

---

### ขั้นที่ 3: เชื่อมโยงคลินิกและจุดหลอกข้อสอบ (Myasthenia Gravis & Essay 2)

> [!IMPORTANT]
> **เฉลยทอง “อัตนัยข้อ 2” (`Ans_57_PhysioI` p.7 — อาจารย์เฉลยในห้อง!)**
> เมื่อโจทย์ถามการส่งสัญญาณปวดฟันต้องตอบครบ: **Primary Afferent NTs = Glutamate (Glu) + Substance P (SP)** · **Receptors = AMPA & NMDA (Glu) + NK1 (SP)** · **ตำแหน่ง = Medullary dorsal horn (subnuclei oralis, interpolaris, caudalis)** · **กลไกปรับสัญญาณ 5 ข้อ** (Primary afferent, Local interneurons, Descending inhibition LC/NRM, PGs/NO, Glial cytokines TNF-$\alpha$/IL-1$\beta$) → อธิบาย *Hyperalgesia / Analgesia / Referred pain*!

- **Myasthenia Gravis (MG Case, `05_Synaptic` p.1 & p.26):** หญิง 18 ปี **หนังตาตก (*ptosis*), ล้าเมื่อใช้ (*fatigability*), ดีขึ้นเมื่อพัก (*improves with rest*)** — **กลไก:** Autoantibody โจมตี **$N_m$ AChR** → EPP ลด → จุด AP ไม่ติด (*repetitive nerve stimulation* แสดง **decreased responsiveness**) — **รักษา:** **Pyridostigmine** (long-acting **AChE inhibitor**)
- **ยาและสารพิษที่ NMJ (`06_Muscle` p.8 & `05_Synaptic` p.14):**

| ผลต่อ NMJ | ตัวอย่างยา/สารพิษ | กลไกการออกฤทธิ์ |
| :--- | :--- | :--- |
| **Enhance (กระตุ้น)** | **Methacholine, Carbachol, Nicotine** | เลียนแบบ ACh แต่ **ไม่ถูกสลายโดย AChE** → muscle spasm |
| **Enhance (AChE inhibitor)** | **Neostigmine, Physostigmine, Pyridostigmine, DFP** | ยับยั้ง AChE → ACh สะสม (เกินขนาดเกิด *laryngeal spasm* ได้!) |
| **Block (ยับยั้ง)** | **Curare** | Competitive antagonist แย่งจับ **$N_m$ receptor** |
| **Block (ยับยั้ง)** | **Botulinum toxin** | ตัด **SNARE** → ลดการหลั่ง ACh ที่ปลายประสาท |

- **จุดหลอก `Ans_57` Q10:** NT ที่ NMJ = **Acetylcholine** (ไม่ใช่ Neostigmine ที่เป็น AChE inhibitor!)
- **จุดหลอก `Ans_57` Q17:** Electrical synapse = **ไอออนผ่าน gap junction จาก connexon** (สองทิศทาง, ชิดมาก, ไม่มี NT!)
