# บทที่ 1: Cell Membrane, Osmosis, Membrane Transport & Membrane Potential

> **แหล่งอ้างอิงหลัก:** `00_Intro_Medical_Physiology.txt` (หน้าคั่นเปิดรายวิชา 1 หน้า), `01_Cell_Membrane_Osmosis_2025.txt` & **`01b_Slide_1.txt`** (ฉบับพร้อมโน้ตคำบรรยายเต็ม 55 หน้า, อ.สวิช เย็นประสิทธิ์), `02_Membrane_Potential.txt` (อ.ดุจมณี เสรีวัฒนาชัย), `03_Membrane_Transport_2022.txt` (อ.ดุจมณี เสรีวัฒนาชัย) และแนวข้อสอบ **`Ans_57_PhysioI.txt`** (Q4, Q5, Q6, Q7, Q8, Q9, Q14)

> **บทบาทในแผนผังการเรียน (Learning Path):** บทนี้คือ “รากฐานและแบตเตอรี่” ของวิชาสรีรวิทยาทั้งหมด — เริ่มจากทำความเข้าใจ **กำแพงไขมันที่แยกในเซลล์ออกจากนอกเซลล์** → **กฎการแพร่และแรงดึงน้ำ (Fick, Stokes–Einstein, Osmosis, Starling/EGL)** → **ประตูและปั๊มลำเลียงสาร** → **การก่อกำเนิดความต่างศักย์ขณะพัก (RMP)** ซึ่งจะกลายเป็นต้นกำเนิดของ **Action Potential** ในบทที่ 2 และ **การหดตัวของกล้ามเนื้อ** ในบทที่ 3

---

## 1. โครงสร้างและหน้าที่ของเยื่อหุ้มเซลล์ (Cell Membrane & Fluid Mosaic Model)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Why do cells need a membrane?)

ก่อนจะจำชื่อไขมันหรือสูตรเคมี ให้จินตนาการว่า **เซลล์คือ “บ้านหนึ่งหลัง”** ที่มีน้ำล้อมรอบทั้งด้านใน (**ICF — Intracellular Fluid**) และด้านนอก (**ECF — Extracellular Fluid**) ผนังบ้านจึงต้องทำหน้าที่กันน้ำไม่ให้ปนกัน **แต่ก็ต้องมีประตูและเสาอากาศ** เพื่อให้สารอาหารเข้า ของเสียออก และคุยกับเซลล์ข้างเคียงได้

เยื่อหุ้มเซลล์ (**Plasma membrane / Plasmalemma**) หนาเพียง **7.5–10 nm** และทำหน้าที่หลัก **5 ประการ**:
1. **Boundary & permeability barrier** — กั้นระหว่าง ICF กับ ECF
2. **Organization & localization** — จัดระเบียบฟังก์ชันเฉพาะตำแหน่ง (เช่น Microdomains / Lipid rafts และแยกเยื่อหุ้มออร์แกเนลล์อย่าง Mitochondria)
3. **Transport processes** — ลำเลียงสารอาหาร อิเล็กโทรไลต์ ของเสีย และผลิตภัณฑ์ของเซลล์
4. **Signal detection & signal transduction** — รับและแปลสัญญาณจากภายนอก (เช่น ฮอร์โมน, สารสื่อประสาท)
5. **Cell adhesion & cell-to-cell communication** — ยึดเกาะและสื่อสารระหว่างเซลล์

**สัดส่วน Protein / Lipid แปรผันตามหน้าที่ของเยื่อหุ้ม** (เสริมจาก **`01b_Slide_1` p.7**, *Becker's World of the Cell* 9th ed., p.181):

| เยื่อหุ้ม (Membrane) | Protein (%) | Lipid (%) | Carbohydrate (%) | Protein/Lipid Ratio | ทำไมจึงเป็นเช่นนั้น? |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Myelin sheath of nerve axon** | 18 | **79** | 3 | **0.23** *(ไขมันสูงมาก!)* | ทำหน้าที่เป็น **ฉนวนไฟฟ้า** (ลดรั่วไหลของกระแส) |
| **Human erythrocyte (RBC)** | 49 | 43 | 8 | **1.14** | สมดุลระหว่างเกราะไขมันและโปรตีนขนส่ง |
| **Mammalian liver cell** | 54 | 36 | 10 | **1.50** | เมแทบอลิซึมและขนส่งสารค่อนข้างสูง |
| **Mitochondrial inner membrane** | **78** | 22 | 0 | **3.54** *(โปรตีนสูงมาก!)* | อัดแน่นด้วยเอนไซม์ **ETC & ATP synthase** |
| **Gram-positive bacterium** | 75 | 25 | 0 | **3.00** | ทำหน้าที่ทั้งเยื่อหุ้มและกระบวนการสร้างพลังงาน |

*(ข้อมูลเพิ่มเติมจากตารางเดียวกัน: Amoeba 54/42/4 = 1.29, Nuclear envelope 66/32/2 = 2.06, ER 63/27/10 = 2.33, Golgi 64/26/10 = 2.46, Chloroplast thylakoids 70/30/0 = 2.33, Mitochondrial outer membrane 55/45/0 = 1.22)*

---

### ขั้นที่ 2: ไล่กลไกและองค์ประกอบทีละขั้น (Fluid Mosaic Model + 3 Classes)

**Fluid Mosaic Model (1972)** โดย **Seymour Jonathan Singer & Garth L. Nicolson** อธิบายเยื่อหุ้มเซลล์เป็น “**โปรตีนลอยอยู่บนทะเลไขมัน**”:
- **“FLUID”** = **Phospholipid Bilayer** (Outer leaflet + Inner leaflet) ก่อตัวจาก *Hydrophobic effect* และขยับได้ด้วย *Phospholipid diffusion*
- **“MOSAIC”** = **Membrane Proteins** ที่ฝังหรือเกาะอยู่ในชั้นไขมัน

![Fluid Mosaic Model จากสไลด์ 01_Cell_Membrane_Osmosis_2025 หน้า 5](../images/ch01_fluid_mosaic_model.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ซ้ายล่าง — Phospholipid Bilayer “FLUID”):** ชั้นไขมันสองชั้นแบ่งเป็น **Outer leaflet** (หันออกด้าน ECF) และ **Inner leaflet** (หันเข้าด้าน ICF) เกิดจากหัวมีขั้วชอบน้ำหันออก และหางไร้ขั้วหนีน้ำหันชนกัน (*Hydrophobic effect*)
- **จุดที่ 2 (กลางขวา — Membrane Proteins “MOSAIC”):** โปรตีนก้อนสีเหลือง/ฟ้าแทรกฝังอยู่ในทะเลไขมัน ทำหน้าที่เป็นประตู/ตัวรับ/เอนไซม์เฉพาะจุด เพราะ **Bilayer เพียวๆ ไม่ยอมให้โมเลกุลใหญ่และมีขั้วผ่าน**
- **จุดที่ 3 (กล่องกลางล่าง — คุณสมบัติ Selective Permeability):** หนา **~7.5–10 nm**, **กันโมเลกุลใหญ่/มีขั้ว** (*impermeable to large/polar*), แต่ **เปิดทางให้โมเลกุลเล็ก/ไม่มีขั้ว** (*selectively permeable to small/non-polar*)
- **จุดที่ 4 (ขวา — ผู้คิดแบบจำลอง):** **Singer & Nicolson (1972)** วางแนวคิดที่ว่าไขมันและโปรตีนไม่แข็งทื่อเป็นแผ่น แต่เคลื่อนที่ลื่นไหล (*fluidity*) ได้ตลอดเวลา

#### A. Membrane Lipids (Amphipathic Molecules — ใน RBC: Phospholipids 70%, Cholesterol 25%, Glycolipids 5%)

| ชนิดของไขมัน | โครงสร้างย่อย | ตัวอย่างสำคัญ | ลักษณะเด่น / หน้าที่ |
| :--- | :--- | :--- | :--- |
| **Glycerophospholipids** | Fatty acids + Glycerol + $\text{PO}_4^{3-}$ + Amino/Sugar alcohol | **PC** (Phosphatidylcholine), **PE**, **PS** (Phosphatidylserine), **PI** (Phosphatidylinositol) | พบมากสุด; หางกรดไขมันไม่อิ่มตัว (**cis-double bond**) มีรอยหักงอ (**kinks**) เพิ่มความไหลลื่น |
| **Sphingophospholipids** | Fatty acid + Sphingosine + $\text{PO}_4^{3-}$ + Amino/Sugar alcohol | **Sphingomyelin (SM)** | พบเด่นใน Lipid rafts และ Myelin sheath |
| **Cholesterol (Sterol)** | **27-carbon** compound: Polar **–OH head** + Rigid planar **steroid nucleus** (Cyclopentanoperhydrophenanthrene) + Non-polar **alkyl side chain** | **Cholesterol** (สัตว์) · ***Ergosterol*** *(เชื้อรา — `01b_Slide_1` p.17!)* | แทรกระหว่าง phospholipids ทั้ง 2 leaflet; หมู่ –OH สร้าง H-bond กับหัวมีขั้ว (ester bond region); flip-flop ง่าย; เป็น **Fluidity Buffer** |

**3 คุณสมบัติเด่นของ Membrane Lipids (เสริมรายละเอียดจาก `01b_Slide_1` p.15–17):**
1. **Phospholipid movement** (เรียงจากเกิดบ่อยสุด → น้อยสุด):
   - **Flexion / Rotation:** บิดงอ/หมุนตัว ($\sim 10^{-9}\text{ s}$) — เกิดบ่อยสุด
   - **Lateral diffusion:** เลื่อนข้างใน leaflet เดียวกัน ($\sim 10^{-6}\text{ s}$) — เกิดเร็วและบ่อย
   - **Transversal diffusion (Flip-flop):** พลิกข้าม leaflet ($\sim 10^{5}\text{ s}$) — **เกิดน้อยมากตามธรรมชาติ!** แต่เร่งได้ด้วยเอนไซม์ **Flippase / Scramblase** *(ยกเว้น Cholesterol ที่ flip-flop ได้ง่ายเอง)*
2. **Membrane asymmetry (`01b_Slide_1` p.16, Karp 8th ed. p.122):** ไขมันทั้งสองชั้น **กระจายไม่เท่ากัน!**
   - **Outer (exoplasmic) leaflet:** เด่น **PC, SM และ Glycolipid**
   - **Inner (cytosolic) leaflet:** เด่น **PS และ PE** *(+ PI เล็กน้อย)*
   - **Cholesterol:** กระจาย **ค่อนข้างเท่ากันทั้ง 2 ด้าน (quite equally)**
3. **Membrane fluidity** (ควบคุม permeability, การทำงานของโปรตีน, การแบ่งเซลล์ และการปรับตัวต่ออุณหภูมิ) — **4 ปัจจัยหลัก:**
   - **Temperature:** สูง → Fluidity สูง; ต่ำ → Gel (Crystal); **$T_m$** = Gel-to-fluid transition temperature
   - **Degree of unsaturation:** พันธะคู่ (*cis* kinks) มาก → อัดตัวหลวม → **Fluidity สูง**
   - **Length of fatty acid tails:** หาง **สั้น** → แรง van der Waals น้อย → **Fluidity สูง**
   - **Cholesterol (Bi-directional Fluidity Buffer):**
     - อุณหภูมิ **สูง** → ลดการเคลื่อนที่ (*restrains*) → **ลด** fluidity (กันเหลวเกิน)
     - อุณหภูมิ **ต่ำ** → กันการอัดตัวแน่น (*prevents tight packing*) → **เพิ่ม** fluidity (กันแข็งเป็นเจล)

**Lipid Rafts (Microdomains):** หย่อมขนาดเล็กที่เคลื่อนที่ได้ (*dynamic patches*) อัดแน่นด้วย **Cholesterol, Sphingolipids, Glycolipids และ GPI-anchored proteins** → **หนากว่าและไหลน้อยกว่า (less fluid)** รอบข้าง ทำหน้าที่จัดกลุ่ม *Cell signaling, protein sorting, และ trafficking*

#### B. Membrane Proteins — 3 ประเภท & 6 หน้าที่สูตร “TRACIE”

| ประเภทโปรตีนเมมเบรน | การยึดเกาะกับ Bilayer | ลักษณะโครงสร้าง |
| :--- | :--- | :--- |
| **1. Integral proteins** | ฝังแน่นในชั้นไขมัน (บางตัวทะลุข้าม 2 ฝั่ง = *transmembrane proteins*) | มี $\alpha$-helices หรือ $\beta$-barrels ที่ผิวด้านสัมผัสไขมันเป็น hydrophobic |
| **2. Peripheral proteins** | ไม่ฝังในชั้นไขมัน และไม่ยึดด้วยพันธะโควาเลนต์ | เกาะผ่าน electrostatic/H-bond กับหัวไขมันหรือโปรตีนอื่น |
| **3. Lipid-anchored proteins** | ยึดผ่านพันธะโควาเลนต์กับหมู่ไขมัน | แนบกับ **prenyl group**, **fatty acyl group**, หรือ **GPI** (*glycosylphosphatidylinositol*) |

**สูตรจำ 6 หน้าที่ของ Membrane Proteins: “TRACIE” (`Ans_57` Q6!)**
- **T** — **Transport:** Channels และ Carriers
- **R** — **Receptor:** Ionotropic และ Metabotropic signals
- **A** — **Anchoring:** Cell Adhesion Molecules (**CAMs**, เช่น **selectin, integrin** — `01b_Slide_1` p.19) & Cytoskeleton
- **C** — **Cell Recognition:** Major Histocompatibility Complex (**Class I MHC**)
- **I** — **Intercellular Joining:** **Gap junctions** (*connexin / connexon*)
- **E** — **Enzymatic Activity:** เช่น **Adenylyl cyclase** ($\text{ATP} \rightarrow \text{cAMP}$)

#### C. Membrane Carbohydrates & Glycocalyx (“Fuzzy Sugar Coat”)
- สาย **Oligo/Polysaccharide** อยู่ที่ **Outer leaflet เท่านั้น!** ทำหน้าที่เป็น “เสาอากาศเซลล์” (*cell antenna*) สำหรับ **cell interaction, cell recognition, immune responses และหมู่เลือด (ABO blood types)** (`Ans_57` Q5!)
- **3 รูปแบบ:**
  - **Glycolipids:** Glyceroglycolipids, Cerebrosides (simplest), Sulfatides, Gangliosides
  - **Glycoproteins:** คาร์โบไฮเดรตเชื่อมโควาเลนต์กับโปรตีน (Protein $>$ Carbohydrate)
  - **Proteoglycans (PGs):** โครงสร้างคล้ายแปรงล้างขวด (*bottlebrush*); **Core protein + GAGs** เช่น **chondroitin 6-sulfate** และ **dermatan sulfate** (`01b_Slide_1` p.20) มี **ประจุลบ** จึงจับ cations และ $\text{H}_2\text{O}$ เกิด **hydrated gel cushion** กันแรงกระแทก
- **Glycocalyx:** เครือข่าย Proteoglycans + Glycolipids + Polysaccharides ปกคลุมผิวเซลล์ (ย้อมเห็นด้วย Ruthenium red / Alcian blue 8GX ใน TEM/SEM) — ป้องกันเซลล์, ยึดเกาะ, จดจำภูมิคุ้มกัน และเป็น receptor

---

### ขั้นที่ 3: เชื่อมโยงคลินิกทันตกรรมและจุดหลอกข้อสอบ

> [!TIP]
> **ความสำคัญของ Lipid Rafts & Glycocalyx ทางทันตกรรม (`01_Cell_Membrane_Osmosis_2025` p.6 & `01b_Slide_1` p.21)**
> - **Lipid rafts:** การอักเสบในโรคปริทันต์ (*Periodontal disease*) · การบุกรุกของเชื้อและสร้าง Biofilm · การเปลี่ยนสภาพ (*differentiation*) ของ **Osteoblast & Odontoblast** · รวมตัวของ **EGFRs** ในมะเร็งช่องปาก (**Oral squamous cell carcinoma**) · ตอบสนองของเซลล์ต่อรากฟันเทียม (**Dental implants**)
> - **Glycocalyx & Biofilm:** ในสไลด์ `01b_Slide_1` p.21 เน้นเชื่อมโยงเชื้อ ***Mutans Streptococci*** ที่ใช้พอลิแซ็กคาไรด์เหนียว (glucan matrix) ยึดเกาะผิวฟันทำให้เกิด **ฟันผุ (dental caries)**!

- **จุดหลอก `Ans_57` Q5:** Carbohydrate บนผิวเซลล์ → ตอบ **Immune response / cell recognition** (อย่าเผลอเลือกให้พลังงาน!)
- **จุดหลอก `Ans_57` Q6:** Integral protein ทำหน้าที่อะไร → ตอบ **All of the above** (เช็กด้วยสูตร **TRACIE**)
- **จุดหลอกเรื่อง Leaflet:** *Sugar (carbohydrate)* อยู่ **Outer leaflet เท่านั้น** · *Cholesterol* อยู่ **ทั้ง 2 ด้านพอๆ กัน** · *PS/PE* อยู่ **Inner leaflet** · *PC/SM* อยู่ **Outer leaflet**

---

## 2. Simple Diffusion, Fick's First Law & Stokes–Einstein Equation

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (What drives molecules across on their own?)

ลองนึกถึงการหยดหมึกลงแก้วน้ำนิ่งๆ — โมเลกุลวิ่งชนกันแบบสุ่ม (*Brownian motion*) จนกระจายจากฝั่งที่ **แออัด (ความเข้มข้นสูง)** ไปฝั่งที่ **โล่ง (ความเข้มข้นต่ำ)** โดย **ไม่ต้องจ้างรถขนส่งและไม่ต้องจ่ายค่าไฟ (ATP)** นี่คือ **Simple Diffusion**

**คุณสมบัติ 4 ข้อของ Simple Diffusion (`Ans_57` Q7):**
1. **Downhill direction** ตาม concentration gradient ($\Delta C = C_A - C_B$)
2. **ไม่ต้องใช้ carrier และไม่ต้องใช้พลังงานภายนอก (ATP)**
3. ถึง **Dynamic equilibrium** เมื่อ $\Delta C = 0$ (ยังมีโมเลกุลวิ่งไป-กลับเท่ากัน แต่ **net movement = 0**)
4. ผ่าน Lipid bilayer โดยตรงได้เฉพาะ **โมเลกุลเล็กและไม่มีขั้ว** เช่น **$\text{O}_2, \text{CO}_2, \text{N}_2$, ethanol, steroid / thyroid hormones**
   - **$\text{H}_2\text{O}$ เป็นข้อยกเว้น!** (โมเลกุลเล็กมาก, ความเข้มข้นสูง, ไม่มีประจุสมบูรณ์ → ผ่านได้ทั้ง lipid pathway และ **Aquaporin**!)
   - **Glucose** เป็นโมเลกุลใหญ่มีขั้ว → Simple diffusion ผ่าน lipid bilayer **ไม่ได้!** (ต้องใช้ **GLUT**)
   - *ข้อจำกัดด้านระยะทาง:* เร็วในระดับเซลล์ ($\mu\text{m}$) แต่ **ไร้ประสิทธิภาพในระยะมหภาค** ($\ge 1\text{ mm}$) เพราะเวลาแปรผันตามระยะทางยกกำลังสอง

---

### ขั้นที่ 2: ไล่กลไกและสมการทีละขั้น (Fick's Law → Stokes–Einstein → Modified Fick's Law)

ไล่ลำดับความเข้าใจจาก **รูพรุนธรรมดา** ไปสู่ **เยื่อหุ้มไขมันจริง**:

1. **ขั้น A — รูพรุนธรรมดา (Porous Membrane: Fick's First Law):**
   $$J = -D \cdot A \cdot \frac{\Delta C}{\Delta x}$$
   - $J$ = net flux ($\text{mol/s}$), $D$ = diffusion constant ($\text{m}^2/\text{s}$), $A$ = พื้นที่หน้าตัด ($\text{m}^2$), $\Delta C$ = ผลต่างความเข้มข้น ($\text{mol/m}^3$), $\Delta x$ = ความหนา/ระยะทาง ($\text{m}$)
   - เครื่องหมาย **ลบ** บ่งบอกทิศทางจากความเข้มข้น **สูง → ต่ำ**

2. **ขั้น B — ตัวกำหนดค่า $D$ คืออะไร? (Stokes–Einstein Equation, `01b_Slide_1` p.25!):**
   $$D = \frac{kT}{6\pi\eta r}$$
   - $k$ = Boltzmann's constant ($1.38064852 \times 10^{-23}\text{ m}^2\cdot\text{kg}\cdot\text{s}^{-2}\cdot\text{K}^{-1}$), $T$ = อุณหภูมิ (K), $\eta$ = ความหนืดตัวทำละลาย, $r$ = รัศมีโมเลกุล
   - *ความหมายง่ายๆ:* โมเลกุล **ตัวใหญ่** ($r\uparrow$) หรืออยู่ในน้ำ **หนืด** ($\eta\uparrow$) → วิ่งช้า ($D\downarrow$) · **อุ่นขึ้น** ($T\uparrow$) → วิ่งเร็ว ($D\uparrow$)

3. **ขั้น C — เมื่อต้องทะลุ “ชั้นไขมัน” (Lipid Membrane: Modified Fick's Law):**
   ต้องคูณด้วย **Oil–Water Partition Coefficient ($\beta$)** เพื่อวัดว่าสาร “ชอบไขมัน” แค่ไหน:
   $$\beta_A = \frac{[\text{A}]_{\text{n-octanol}}}{[\text{A}]_{\text{water}}}$$
   - $\beta < 1$: ชอบน้ำ (มีขั้ว/มีประจุ) → แพร่ผ่านยาก
   - $\beta = 1$: ละลายในน้ำและไขมันเท่ากัน
   - $\beta > 1$: **ชอบไขมัน (ไม่มีขั้ว)** → **แพร่ผ่านเยื่อหุ้มได้เร็วมาก!** (`Ans_57` Q14)

   $$J = -\beta \cdot D \cdot A \cdot \frac{\Delta C}{\Delta x} \implies \frac{J}{A} = -P \cdot \Delta C, \qquad P = \frac{\beta \cdot D}{\Delta x}$$
   - กราฟ $J/A$ เทียบกับ $\Delta C$ ของ Simple diffusion เป็น **เส้นตรง** (ไม่อิ่มตัว, ไม่มี $T_m/V_{\max}$) โดยมีความชัน (**slope**) เท่ากับ **$P$ ($\text{m/s}$)**!

**ลำดับค่า Permeability Scale ผ่าน Lipid Bilayer (`01b_Slide_1` p.24–25 — หน่วย $\text{cm/s}$):**

| กลุ่มสาร | ตัวอย่างสาร | ค่า $P$ โดยประมาณ | เหตุผลทางสรีรวิทยา |
| :--- | :--- | :---: | :--- |
| **Hydrophobic / Small uncharged** | $\text{O}_2, \text{CO}_2, \text{N}_2$, steroid/thyroid hormones | สูงสุด ($\sim 10^{0}$) | ไม่มีขั้ว, $\beta$ สูง |
| **Water (ข้อยกเว้น!)** | **$\text{H}_2\text{O}$** | $\sim 10^{-3}\text{–}10^{-2}$ | MW ต่ำ + ไม่มีประจุสมบูรณ์ + เสริมด้วย **Aquaporin** |
| **Small uncharged polar** | Indole, Glycerol, Urea, Tryptophan | $\sim 10^{-6}\text{–}10^{-4}$ | ผ่านได้บ้างแต่ช้าลงมาก |
| **Large uncharged polar** | **Glucose**, Sucrose | $\sim 10^{-8}$ | **ใหญ่ + มีขั้ว → ต้องใช้ carrier (GLUT)!** |
| **Ions (มีประจุ)** | $\text{Cl}^-$, $\text{K}^+$, $\text{Na}^+$, $\text{Ca}^{2+}$, $\text{Mg}^{2+}$, $\text{H}^+$, $\text{HCO}_3^-$ | ต่ำสุด ($\sim 10^{-12}\text{–}10^{-10}$) | **มีประจุไฟฟ้า → ต้องผ่าน ion channel!** |

---

### ขั้นที่ 3: เชื่อมโยงคลินิกทันตกรรมและจุดหลอกข้อสอบ

> [!NOTE]
> **รางวัลโนเบลเคมี 2003 (`01_Cell_Membrane_Osmosis_2025` p.21)**
> - **Peter Agre:** ค้นพบช่องผ่านน้ำ (**Aquaporin**)
> - **Roderick MacKinnon:** ศึกษาโครงสร้างและกลไกช่องผ่านไอออน (**Ion channels**)

- **จุดหลอก `Ans_57` Q7:** ข้อใด Simple diffusion ผ่าน lipid bilayer **ไม่ได้** → **Glucose** (อย่าสับสนกับ $\text{O}_2, \text{CO}_2, \text{N}_2, \text{H}_2\text{O}$!)
- **จุดหลอก `Ans_57` Q14:** $P = \beta D/\Delta x$ → **$\beta$ สูงแพร่ดีกว่าต่ำ**; หากความหนา $\Delta x$ เพิ่มขึ้น หรือสารมีขั้วมากขึ้น → $P$ ลดลง!
- **เชื่อมโยงยาชาทันตกรรม (Local Anesthetics):** Lidocaine เป็นเบสอ่อนที่อยู่ในรูป **non-ionized** (ชอบไขมัน, $\beta$ สูง) จึงแพร่ทะลุเยื่อหุ้มแอกซอนได้ — แต่ในฟันอักเสบ (**Hot tooth, pH ต่ำ**) จะกลายเป็นรูป **ionized** มากขึ้น ($\beta$ ต่ำลง) ทำให้ผ่านเข้าเซลล์ประสาทได้ยาก!

---

## 3. Osmosis, Osmolarity, Tonicity & Revised Starling Principle

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Water follows solutes that CANNOT cross!)

เมื่อตัวถูกละลายข้ามเยื่อไม่ได้ **น้ำจึงต้องเป็นฝ่ายวิ่งไปเจือจางแทน** — นั่นคือ **Osmosis** (การแพร่สุทธิของน้ำผ่านเยื่อเลือกผ่านจากฝั่ง **ตัวถูกละลายต่ำ / น้ำมาก** ไปยังฝั่ง **ตัวถูกละลายสูง / น้ำน้อย**) จนกระทั่งแรงดันน้ำ (**hydrostatic pressure**) ผลักต้านเท่ากับแรงดึงน้ำ (**osmotic pressure** — *colligative property* ที่นับเฉพาะ **จำนวนอนุภาค** ไม่สนชนิดของสาร!)

**ความแตกต่างที่ต้องแยกให้ขาดตั้งแต่ต้น:**
- **Osmolarity / Osmolality:** นับอนุภาค **ทั้งหมด** ในสารละลาย (**ไม่ขึ้นกับเยื่อหุ้มเซลล์**)
  - *Osmolarity* = $\text{osmole / L solution}$ | *Osmolality* = $\text{osmole / kg H}_2\text{O}$ *(มาตรฐานคลินิก: พลาสมาปกติ $\approx 280\text{–}295\text{ mOsm/kg}$)*
- **Tonicity (Effective Osmolality):** นับเฉพาะอนุภาคที่ **ข้ามเยื่อหุ้มไม่ได้** (**ขึ้นกับเยื่อหุ้มเซลล์แต่ละชนิด!**) → **ทำนายได้จริงว่าเซลล์จะ “คงที่ / บวมแตก / เหี่ยว”!**

**สัดส่วนน้ำในร่างกาย (ชายผู้ใหญ่ผอม 70 kg, Hct 45% — `01_Cell_Membrane` p.37):**
- Solid **40%** | **TBW = 60% = 42 L** (เลือดทั้งหมด ~**5.5 L**: plasma ~3 L + เม็ดเลือด/เกล็ดเลือด ~2.5 L)
- **ICF:** **60% TBW = 25 L**
- **ECF:** **40% TBW = 17 L** = **IF (75% = 13 L)** + **Plasma (20% = 3 L)** + **Transcellular fluid (5% = 1 L: synovial, peritoneal, pericardial, intraocular, CSF)** *(ไม่รวมน้ำย่อยในทางเดินอาหารและปัสสาวะ!)*

**ตารางองค์ประกอบไอออนใน ICF vs ECF ที่ครบที่สุด (`01b_Slide_1` p.46 / `01_Cell_Membrane` p.38):**

| สาร / ไอออน | ECF (Plasma / IF) | ICF (Skeletal muscle) | หมายเหตุสำคัญ |
| :--- | :---: | :---: | :--- |
| **$\text{Na}^+$** | **142 mEq/L** | 10 mEq/L | Cation หลักของ ECF (Donnan effect: plasma $>$ IF เล็กน้อย) |
| **$\text{K}^+$** | 4 mEq/L | **140 mEq/L** | Cation หลักของ ICF (คุม RMP!) |
| **$\text{Ca}^{2+}$** | **2.4 mEq/L** | 0.0001 mEq/L | ต่างกัน $>10{,}000$ เท่า! (สวิตช์หลั่ง NT และกล้ามเนื้อ) |
| **$\text{Mg}^{2+}$** | 1.2 mEq/L | **58 mEq/L** | Cation เด่นอันดับ 2 ของ ICF |
| **$\text{Cl}^-$** | **103 mEq/L** | 4 mEq/L | Anion หลักของ ECF (Donnan effect: IF $>$ plasma เล็กน้อย) |
| **$\text{HCO}_3^-$** | **28 mEq/L** | 10 mEq/L | Buffer หลักใน ECF |
| **Phosphates ($\text{HPO}_4^{2-}$)** | 4 mEq/L | **75 mEq/L** | Anion หลักใน ICF (ร่วมกับ protein anions) |
| **$\text{SO}_4^{2-}$** | 1 mEq/L | 2 mEq/L | — |
| **Glucose** | 90 mg/dL | 0–20 mg/dL | ถูกใช้/ฟอสโฟรีเลตเร็วในเซลล์ |
| **Amino acids** | 30 mg/dL | **200 mg/dL** | ขนส่งเข้าเซลล์ด้วย active transport |

---

### ขั้นที่ 2: ไล่กลไกและสมการทีละขั้น (van 't Hoff → Reflection Coeff. → Urea Trap → Revised Starling)

1. **van 't Hoff Law (กรณีตัวถูกละลายข้ามไม่ได้ทั้งหมด, $\sigma = 1$):**
   $$\pi = iCRT$$
   - $i$ = **van 't Hoff factor**: ไม่แตกตัว (Glucose, Urea) $i = 1.0$; แตกตัว 2 อนุภาค (NaCl, KCl, $\text{NaHCO}_3$) $i_{\text{ideal}} = 2.0$ *(ในน้ำจริง $i_{\text{real}} \approx 1.86\text{–}1.88$)*
   - $R = 0.082\text{ L}\cdot\text{atm/mol}\cdot\text{K}$, $T = \text{Kelvin}$ ($37^\circ\text{C} = 310.15\text{ K}$)
   - **1 Osmole** = อนุภาคอิสระที่กดจุดเยือกแข็งของน้ำลง **$1.86\text{ K}$ ($1.86^\circ\text{C}$)**

2. **Reflection Coefficient ($\sigma$) & Modified van 't Hoff Law:**
   - **$\sigma = 0$:** ผ่านอิสระ (*freely permeable*, เช่น **Urea** ผ่าน RBC) → แรงดันออสโมติก = **0**
   - **$0 < \sigma < 1$:** ผ่านได้บางส่วน → $\pi_{\text{eff}}$ อยู่ระหว่าง 0 ถึงค่าสูงสุด
   - **$\sigma = 1$:** ผ่านไม่ได้เลย (*impermeable*, เช่น **Albumin**, โปรตีนในเซลล์) → แรงดันออสโมติก **เต็มที่!**
   $$\pi_{\text{eff}} = iC\sigma RT \qquad (\text{พจน์ } iC\sigma = \textbf{Tonicity / Effective Osmolality})$$

| คุณสมบัติ | **Osmolality (Iso-/Hypo-/Hyper-osmotic)** | **Tonicity (Iso-/Hypo-/Hyper-tonic)** |
| :--- | :--- | :--- |
| **อนุภาคที่คิด** | นับ **ทั้งหมด** (ทั้งผ่านได้ + ผ่านไม่ได้) | นับเฉพาะอนุภาคที่ **ผ่านเมมเบรนไม่ได้** ($\sigma > 0$) |
| **ขึ้นกับเมมเบรนหรือไม่?** | **ไม่ขึ้นกับเมมเบรน** | **ขึ้นกับเมมเบรนเฉพาะชนิด** |
| **ทำนายปริมาตรเซลล์** | **ไม่ได้โดยลำพัง!** | **ได้แน่นอน!** (Isotonic = คงที่, Hypotonic = บวม/แตก, Hypertonic = เหี่ยว/crenate) |

![กับดักคลาสสิก 1.8% Urea Iso-osmotic แต่ Hypotonic ทำให้ RBC แตก จากสไลด์ 01_Cell_Membrane_Osmosis_2025 หน้า 33](../images/ch01_osmolality_tonicity_urea.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (กล่อง 1 — Initial Setup):** **1.8% Urea** คำนวณได้ $300\text{ mOsm/L}$ เท่ากับ ICF ของ RBC จึงเป็น **Iso-osmotic** ณ วินาทีแรก — แต่เพราะ $\sigma_{\text{urea}} = 0$ **Urea จึงผ่านเยื่อ RBC เข้าเซลล์ได้อย่างอิสระ!**
- **จุดที่ 2 (กล่อง 2 — Cell swelling):** พอ Urea ไหลเข้าเซลล์ ทำให้อนุภาคสุทธิในเซลล์สูงขึ้น และ **ECF มีความเข้มข้น effective solute ต่ำกว่า (Hypotonic!)** → น้ำ ($\text{H}_2\text{O}$) จึงไหลตาม Urea เข้าสู่ RBC ทำให้เซลล์บวมพอง
- **จุดที่ 3 (กล่อง 3 — Hemolysis):** เมื่อน้ำเข้าต่อเนื่องจนเยื่อหุ้มทนไม่ไหว **RBC จึงแตก (Hemolysis)!** สรุปประโยคทองด้านล่าง: ***“Tonicity is a property of a solution in particular membrane; Osmolality is independent of any membrane.”***

3. **Classical Starling vs Revised Starling Principle (อัปเดตสำคัญจาก `01b_Slide_1` p.33–34!):**
   - **Classical Starling's Equation:**
     $$J_{\text{CAP}} = L_p \cdot \underbrace{\left[(P_{\text{CAP}} - P_{\text{IF}}) - \sigma(\pi_{\text{CAP}} - \pi_{\text{IF}})\right]}_{\text{Net Filtration Pressure (NFP)}}$$
   - **ตัวเลขมาตรฐานปลายหลอดเลือดฝอย (`01b_Slide_1` p.33):**
     - **Arteriolar end:** $P_C = 37$, $\pi_{\text{IF}} = 0$ (รวมออก = **37 mmHg**) vs $\pi_P = 25$, $P_{\text{IF}} = 1$ (รวมเข้า = **26 mmHg**) → **Net outward = +11 mmHg (Ultrafiltration)**
     - **Venular end:** $P_C = 17$, $\pi_{\text{IF}} = 0$ (รวมออก = **17 mmHg**) vs $\pi_P = 25$, $P_{\text{IF}} = 1$ (รวมเข้า = **26 mmHg**) → **Net inward = 9 mmHg (Reabsorption)**

![เปรียบเทียบ Classical vs Revised Starling Principle และ Endothelial Glycocalyx จากสไลด์ 01b_Slide_1 หน้า 34](../images/ch01_revised_starling_egl.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ซ้าย — Classical Starling Model):** สมการเก่า $J_v = K_f[(P_c - P_i) - \sigma(\pi_c - \pi_i)]$ คิดว่าปลายหลอดเลือดดำมีการดูดน้ำกลับ ~90% และน้ำเหลืองเก็บกลับแค่ ~10%
- **จุดที่ 2 (กลาง — Revised Starling “Glycocalyx Model”):** สมการใหม่ $J_v = K_f[(P_c - P_i) - \sigma(\pi_c - \pi_g)]$ โดย **Endothelial Glycocalyx (EGL)** กันโปรตีนพลาสมาไว้ → เกิดช่องว่าง **Sub-glycocalyx space ($\pi_g$)** ที่ควบคุมอัตราการกรองจริง → ในสภาวะปกติเกิด **การกรองออกตลอดแนว (No venous reabsorption rule!)** และ **น้ำใน IF ~100% ถูกดูดกลับผ่านท่อน้ำเหลือง (Lymphatic system)**
- **จุดที่ 3 (ขวาบน — โครงสร้าง Small Pore vs Large Pore):** **Small pore** = ตะแกรง Glycocalyx ปล่อยเฉพาะน้ำ/ไอออนผ่านเกิด $\pi_g$ · **Large pore** = พาโปรตีนพลาสมาผ่านออกไปได้

---

### ขั้นที่ 3: เชื่อมโยงคลินิกทันตกรรมและจุดหลอกข้อสอบ

1. **Brännström's Hydrodynamic Theory (1964) — อาการเสียวฟัน (Dentin Hypersensitivity, `01b_Slide_1` p.43–44):**
   `Stimulus` → `Exposed dentin` → **การเคลื่อนที่ของของเหลวในท่อเนื้อฟัน (Dentinal fluid)** → กระตุ้น **$A\delta$-fiber** ที่รอยต่อ pulp–dentin → **Sharp pain (เสียวฟัน!)**
   - **Inward flow stimulus (ไหลเข้าหาโพรงประสาท):** **ความร้อน (Heat)**
   - **Outward flow stimuli (ไหลออกนอกท่อเนื้อฟัน):** **ลมเป่าให้แห้ง (Desiccation / air dry), ความเย็น (Cold), และสารละลายเข้มข้นสูง (Hyperosmotic solution เช่น น้ำหวาน/ช็อกโกแลต!)**
2. **Edema (Pitting edema):**
   - **$\uparrow P_{\text{CAP}}$:** *Congestive heart failure (CHF)*
   - **$\downarrow \pi_{\text{CAP}}$:** *Malnutrition, Liver dysfunction (ตับสร้าง albumin ลด), Nephrotic syndrome (ไตเสีย albumin)* — เช่น **Check your understanding (`01b_Slide_1` p.33):** ถ้า $\pi_P$ ลดจาก 25 เหลือ **23 mmHg** → NFP เพิ่ม → **ปริมาตร IF เพิ่มขึ้น (Edema)!**
   - **$\uparrow$ Capillary permeability (Inflammatory):** ลด $\sigma$, เพิ่ม $L_p$
3. **Water Intoxication:** เสียทั้งน้ำและ $\text{Na}^+$ (เลือดออก, เหงื่อออกมาก, อาเจียน, ท้องเสีย) แล้วดื่ม **น้ำเปล่าอย่างเดียว** → **Hyponatremia** → osmolarity ECF ลด → **น้ำทะลักเข้า ICF** → สมองบวม → **ชัก (convulsions), โคม่า, เสียชีวิตได้**
4. **Common IV Solutions (`01_Cell_Membrane_Osmosis_2025` p.38 / `01b_Slide_1` p.42 & 47):**

| ชนิดของสารละลาย IV | Isotonic | Hypotonic | Hypertonic |
| :--- | :--- | :--- | :--- |
| **Dextrose in water** | **5% D5W** *(ในถุงเป็น isotonic แต่เมื่อกลูโคสถูกเผาผลาญจะเหลือน้ำเปล่า → พฤติกรรมในร่างกายเป็น hypotonic!)* | — | **10% D10W** |
| **Saline** | **0.9% NaCl (Normal Saline; NS)** | **0.45% NaCl (half NS)**, **0.33% NaCl (1/3 NS)** | **3%–5% NaCl** |
| **Dextrose in saline** | — | **D5 1/4 NS** (5% dextrose in 0.225% NaCl) | **D5 0.9% NS**, **D5 1/2 NS** |
| **Electrolytes** | **Lactated Ringer's (LR)** | — | **D5LR** |
| **ข้อบ่งใช้หลัก** | ชดเชยการสูญเสียน้ำ เพิ่ม intravascular volume | คืนน้ำให้เซลล์ (rehydrate cells), ขาดน้ำจาก diuresis | Severe hyponatremia / hypokalemia |

---

## 4. Membrane Transport & Epithelial Transport (`03_Membrane_Transport_2022`)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Downhill vs Uphill & Polarized Epithelia)

เมื่อโมเลกุลที่มีขั้ว/มีประจุข้ามชั้นไขมันเองไม่ได้ เซลล์จึงต้องติดตั้ง **“ประตู” และ “ปั๊ม”**:
- **Symmetrical cell (เช่น RBC):** โปรตีนขนส่งกระจายสม่ำเสมอทั่วผิวเซลล์
- **Epithelial cell (GI, Renal, Lung, Skin):** มีขั้ว (**polarity**) ชัดเจน — **Apical membrane** (ติด lumen) vs **Basolateral membrane** (ติดเลือด/ECF)
- **2 เส้นทางข้ามชั้น Epithelium:**
  - **Paracellular pathway:** แพร่ผ่าน **Tight junction** (*occludins, claudins, Ig superfamily*) — **Leaky** (สูง: **Proximal tubule, Jejunum**) vs **Tight** (ต่ำ: **Collecting duct, Terminal colon**); ขับเคลื่อนด้วย *Transepithelial concentration gradient* และ *Transepithelial voltage*
  - **Transcellular pathway:** ทะลุผ่านเซลล์ (Apical → Cytoplasm → Basolateral) — **การขนส่งแบบ Active ข้ามเยื่อบุผิวต้องผ่าน Transcellular pathway เสมอ!**
- **Gap junctions:** ช่องความต้านทานต่ำระหว่างเซลล์ (หน่วยย่อย = **Connexon**)

```mermaid
flowchart TD
    MT["Membrane Transport"] --> PASS["Passive Transport (Downhill, No ATP)"]
    MT --> ACT["Active Transport (Uphill, Uses Energy)"]
    MT --> VES["Vesicular Transport (Endo/Exocytosis)"]
    PASS --> SD["Simple Diffusion (O2, CO2, Osmosis/Aquaporin)"]
    PASS --> FD["Facilitated Diffusion (Channels & Carriers: GLUT1-4)"]
    ACT --> PRIM["Primary Active (Direct ATP: Na+/K+ ATPase, SERCA, H+/K+)"]
    ACT --> SEC["Secondary Active (Uses Na+ Gradient)"]
    SEC --> CO["Symport / Co-transport (SGLT, NKCC2, NCC)"]
    SEC --> ANTI["Antiport / Counter-transport (NHE, NCX)"]
    VES --> RME["Receptor-Mediated Endocytosis (Clathrin, Adaptin, Dynamin)"]
    VES --> PINO["Pinocytosis / Phagocytosis / Lysosomal Digestion"]
```

---

### ขั้นที่ 2: ไล่กลไกทีละขั้น (Passive vs Primary/Secondary Active & SGLT/NHE)

![กลไก Glucose/Amino acid co-transport (SGLT), NHE counter-transport, GLUT2 และ Na+-K+ ATPase จากสไลด์ 03_Membrane_Transport_2022 หน้า 14](../images/ch01_epithelial_transport_sglt.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (กล่องประสีน้ำเงินฝั่ง Apical ด้านขวา — Secondary Active Co-transport / Symport):** **$\text{Na}^+$** ไหลตาม gradient จากท่อไตเข้าเซลล์ พร้อมลาก **Glucose (SGLT)** หรือ **Amino acids** ขึ้นเนิน (uphill) ไปใน **ทิศทางเดียวกัน** โดยไม่ต้องจ่าย ATP ตรงจุดนี้!
- **จุดที่ 2 (ภาพ A ด้านซ้ายฝั่ง Basolateral — Facilitated Diffusion):** **Glucose** ที่สะสมสูงในเซลล์ไหลออกสู่เลือดตามความเข้มข้นผ่าน **GLUT2** (bidirectional carrier — กลไกประสีแดง: *Facilitated diffusion*)
- **จุดที่ 3 (ภาพ B ด้านล่าง — Secondary Active Counter-transport / Antiport):** **NHE ($\text{Na}^+/\text{H}^+$ exchanger)** ใช้แรง $\text{Na}^+$ ไหลเข้า เพื่อดีด **$\text{H}^+$** ออกสู่ท่อไตใน **ทิศทางสวนทางกัน**
- **จุดที่ 4 (ฝั่ง Basolateral — ปั๊มตัวแม่ $\text{Na}^+\text{-K}^+$ ATPase):** ปั๊ม $3\text{Na}^+$ ออก / $2\text{K}^+$ เข้า เพื่อรักษา $[\text{Na}^+]_i$ ให้ต่ำตลอดเวลา → เป็น **ตัวจ่ายพลังงานทางอ้อมให้ทั้ง SGLT และ NHE!**

| กลไก | พลังงาน | ลักษณะเด่น / คุณสมบัติ | ตัวอย่างสำคัญในสไลด์ & ยา |
| :--- | :--- | :--- | :--- |
| **Simple Diffusion** | ไม่ใช้ | Downhill, ไม่มี carrier, ไม่เกิด saturation | $\text{O}_2, \text{CO}_2, \text{N}_2, \text{H}_2\text{O}$, steroid hormones |
| **Facilitated Diffusion** | ไม่ใช้ | Downhill ผ่าน channel/carrier; มี **Specificity, Saturation ($T_m / V_{\max}$), Competition** | **GLUT1–4** (ดูตารางล่าง), $\text{Na}^+$-selective channel (apical), $\text{Cl}^-$ channel (basolateral) |
| **Primary Active Transport** | ใช้ **ATP โดยตรง** | Uphill; ใช้ **ATPase pump** | **$\text{Na}^+\text{-K}^+$ ATPase** (basolateral: 3 $\text{Na}^+$ ออก / 2 $\text{K}^+$ เข้า, $\alpha$-subunit ~100 kDa), **SERCA** |
| **Secondary Active: Symport** | ใช้ **$\text{Na}^+$ gradient** | ลำเลียง **ทิศเดียวกัน** กับ $\text{Na}^+$ | **SGLT** (glucose + $\text{Na}^+$), **NKCC2** (1$\text{Na}^+$:1$\text{K}^+$:2$\text{Cl}^-$ ที่ Thick Ascending Limb — ยับยั้งโดย **Loop diuretics: Furosemide, Ethacrynic acid, Bumetanide**!), **NCC** (early DCT — ยับยั้งโดย **Thiazide diuretics**) |
| **Secondary Active: Antiport** | ใช้ **$\text{Na}^+$ gradient** | ลำเลียง **สวนทางกัน** กับ $\text{Na}^+$ | **NHE** ($\text{Na}^+/\text{H}^+$), **NCX** ($3\text{Na}^+ / 1\text{Ca}^{2+}$ ในกล้ามเนื้อหัวใจ) |

**ตารางชนิด Glucose Transporters (`03_Membrane_Transport_2022` p.11):**

| GLUT | ตำแหน่งเนื้อเยื่อ/อวัยวะ |
| :---: | :--- |
| **GLUT-1** | RBC, Endothelial cells และเซลล์ทั่วไป |
| **GLUT-2** | **Bidirectional:** Renal tubular cell, Intestinal epithelial cell, Liver, Pancreas |
| **GLUT-3** | Neurons, Placenta |
| **GLUT-4** | **Adipose tissue, Striated muscle** *(พึ่งพา insulin — สำคัญในเบาหวาน!)* |

**3 ระบบควบคุม Epithelial Transport + Vesicular Transport:**
1. **Neuronal:** Enteric nervous system (GI), Sympathetic nervous system (ท่อไต)
2. **Hormonal:** **Aldosterone** (จาก adrenal cortex) ออกฤทธิ์ที่ **late DCT & cortical collecting tubule** (รวมถึง colon, sweat ducts) → เพิ่ม $\text{Na}^+$ reabsorption & $\text{K}^+$ secretion
3. **Local / Paracrine:** **Histamine** กระตุ้น parietal cell หลั่งกรด $\text{HCl}$ ในกระเพาะ
- **กลไกปรับตัวระดับเซลล์:** *Endocytosis*, *Exocytosis/Insertion*, *Channel gating*
- **Vesicular Transport:** Receptor-mediated endocytosis อาศัย **Clathrin & Adaptin** (สร้าง *coated pit/vesicle*) และ **Dynamin** (ตัดคอ vesicle) · Pinocytosis/Phagocytosis ย่อยใน **lysosome**

---

### ขั้นที่ 3: เชื่อมโยงคลินิกทันตกรรมและจุดหลอกข้อสอบ

> [!IMPORTANT]
> **ทำไมการดูดกลับ $\text{Na}^+$ ข้ามท่อไตจึงเรียกว่า “Active” ทั้งระบบ? (`03_Membrane_Transport` p.13)**
> แม้ขั้นเข้าทาง apical ผ่าน $\text{Na}^+$ channel จะเป็น *passive* แต่ขั้นออกทาง basolateral ต้องใช้ **$\text{Na}^+\text{-K}^+$ ATPase (primary active)** → กระบวนการ **overall transepithelial $\text{Na}^+$ transport จึงถือเป็น Active!**

- **ยาขับปัสสาวะที่ออกข้อสอบบ่อย (`03_Membrane_Transport` p.7, 15, 17):**
  - **Loop diuretics** (*Furosemide, Ethacrynic acid, Bumetanide*) → บล็อก **NKCC2** (ลด paracellular $\text{Na}^+, \text{Mg}^{2+}, \text{Ca}^{2+}, \text{K}^+$ reabsorption)
  - **Thiazide diuretics** → บล็อก **NCC** ที่ early DCT
  - **Aldosterone antagonists** (*Spironolactone, Eplerenone*) → แย่งจับ aldosterone receptor
  - **$\text{Na}^+$ channel (ENaC) blockers** (*Amiloride, Triamterene*) → อุดช่อง $\text{Na}^+$ โดยตรง
- **Dental correlation (`03_Membrane_Transport` p.18):** $\text{Ca}^{2+}$ transport & signaling (PMCA, NCX, SERCA, STIM/Orai1, CFTR) มีบทบาทหัวใจในการสร้างผลึกเคลือบฟันโดย **Ameloblasts** (*Meerim K et al., J Physiol 2017*)

---

## 5. Membrane Potential & Nernst / GHK Equations (`02_Membrane_Potential`)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (A Tug-of-War Between Diffusion & Electricity)

เมื่อ $\text{Na}^+\text{-K}^+$ ATPase กัก **$\text{K}^+$ ไว้สูงในเซลล์ (~126–140 mM)** และดันออกนอกเซลล์เหลือน้อย **(~4 mM)** แล้วเปิด **$\text{K}^+$ leak channels** ทิ้งไว้ **$\text{K}^+$ จะเริ่มหนีออกนอกเซลล์** → พาประจุบวกออกไป ทิ้งประจุลบไว้ด้านใน → ยิ่งข้างในเป็นลบ ก็ยิ่งดึง $\text{K}^+$ กลับเข้ามา → **จุดที่ “แรงผลักจากความเข้มข้น” เท่ากับ “แรงดึงจากประจุไฟฟ้า” พอดี** คือ **Equilibrium Potential ($E_K$)** และนั่นคือที่มาของ **Resting Membrane Potential (RMP)**!

*เทคนิคการวัด:* **Patch-clamp recording** (glass micropipette $0.5\text{–}1\;\mu\text{m}$ สร้าง *gigaohm seal* บันทึกกระแสไอออนระดับ single channel)

---

### ขั้นที่ 2: ไล่กลไกและสมการทีละขั้น (K⁺ Equilibrium → Nernst → GHK)

![กลไกสมดุล Diffusion gradient vs Electrical gradient ของ K+ และตารางผลของแต่ละไอออนต่อ RMP จากสไลด์ 02_Membrane_Potential หน้า 15](../images/ch01_nernst_k_equilibrium.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ขวา — Diffusion gradient สีแดงชี้ซ้าย):** $\text{K}^+$ ในเซลล์ (**126 mM**) สูงกว่านอกเซลล์ (**4 mM**) มาก → ผลัก $\text{K}^+$ **ไหลออกนอกเซลล์**
- **จุดที่ 2 (ขวา — Electrical gradient สีน้ำเงินชี้ขวา):** เมื่อ $\text{K}^+$ ออกไป ขอบเยื่อด้านในเป็นลบ (`-`) ด้านนอกเป็นบวก (`+`) → **ดึง $\text{K}^+$ กลับเข้าเซลล์** เมื่อสองแรงเท่ากัน net flux = 0 ที่ **$E_K \approx -92\text{ mV}$!**
- **จุดที่ 3 (ซ้าย — ตารางสรุป 4 องค์ประกอบ):** **$\text{K}^+$** ออกนอกเซลล์ = **พระเอกทำให้ RMP ลบ** · **$\text{Na}^+$** เข้าเซลล์ = ดึง RMP ขึ้นเป็นบวกเล็กน้อย (จาก $-92$ → **$-70\text{ ถึง }-75\text{ mV}$** ในเซลล์ประสาท) · **$\text{Cl}^-$** และ **Organic anions ($A^-$)** = ทำให้เป็นลบเล็กน้อย

1. **Electrochemical Cell Nernst (มาจาก Gibbs free energy):**
   $$E_{\text{cell}} = E^0 - \frac{RT}{nF}\ln Q \quad \xrightarrow{25^\circ\text{C}\;(298\text{ K})} \quad E_{\text{cell}} = E^0 - \frac{0.0592}{n}\log_{10} Q$$
   *(ข้อควรระวัง: $R = 8.314$, $F = 96{,}485$, **ห้ามใส่ของแข็ง (s) ลงใน $Q$!**)*

2. **Physiological Nernst Equation (ไอออนเดียว):**
   $$E_X = \frac{RT}{zF}\ln\frac{[X]_o}{[X]_i} \approx \begin{cases} \dfrac{59.2}{z}\log_{10}\dfrac{[X]_o}{[X]_i} & \text{ที่ } 25^\circ\text{C} \\[8pt] \dfrac{61.5}{z}\log_{10}\dfrac{[X]_o}{[X]_i} & \text{ที่ } 37^\circ\text{C (ร่างกายมนุษย์)} \end{cases}$$
   *(ค่า $z$: $\text{K}^+/\text{Na}^+ = +1$, $\text{Ca}^{2+} = +2$, $\text{Cl}^- = -1$)*

3. **Goldman–Hodgkin–Katz (GHK) Equation (คิดหลายไอออนพร้อมกันตาม Permeability):**
   $$V_m = 61.5 \log_{10}\left(\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}\right)$$
   *(จุดหลอก: ไอออนประจุลบ **$\text{Cl}^-$** ต้อง **สลับ** $[Cl^-]_i$ ขึ้นเป็นตัวเศษ และ $[Cl^-]_o$ ลงเป็นตัวส่วน!)*

**บทบาทของแต่ละตัวต่อ RMP:**
- **$\text{K}^+$:** เยื่อมี **$\text{K}^+$ leak channels มากกว่า $\text{Na}^+$ ~100 เท่า** → RMP จึงใกล้ $E_K$ ที่สุด!
- **$\text{Na}^+\text{-K}^+$ ATPase:** ผลโดยตรง (electrogenic $3\text{Na}^+/2\text{K}^+$) = **$<10\%$** แต่บทบาทหลักคือ **รักษา gradient และกันเซลล์บวม** ($\alpha$-subunit MW 100,000)

**ค่า RMP ปกติในเซลล์ชนิดต่างๆ (`02_Membrane_Potential` p.19):**

| ชนิดของเซลล์ | ค่า RMP | ชนิดของเซลล์ | ค่า RMP |
| :--- | :---: | :--- | :---: |
| **Skeletal muscle** | **$-95\text{ mV}$** | **Photoreceptors** | $-40\text{ mV}$ |
| **Cardiomyocytes** | **$-90\text{ mV}$** | **Cochlea** | $-15\text{ ถึง }-40\text{ mV}$ |
| **Astroglia** | $-80\text{ ถึง }-90\text{ mV}$ | **Erythrocytes (RBC)** | **$-8.4\text{ mV}$** |
| **Neurons** | **$-60\text{ ถึง }-70\text{ mV}$** | **Chondrocytes** | **$-8\text{ mV}$** |
| **Involuntary muscle** | $-60\text{ mV}$ | **Smooth muscle (aorta)** | $-45\text{ mV}$ |

---

### ขั้นที่ 3: เชื่อมโยงคลินิกทันตกรรมและจุดหลอกข้อสอบ

| ภาวะ | ระดับ $[\text{K}^+]_o$ (ปกติ **3.6–5.2 mmol/L**) | ผลต่อ gradient & $E_K$ | ผลต่อ RMP & Excitability | ผลทางคลินิก |
| :--- | :---: | :--- | :--- | :--- |
| **Hyperkalemia** (`Ans_57` Q9!) | **สูง ($>5.2$)** | Gradient การ **ไหลออก** ของ $\text{K}^+$ **ลดลง** → $E_K$ ลบน้อยลง | **RMP ลบน้อยลง (Depolarize)** ใกล้ threshold → **ระยะแรกกระตุ้นง่ายขึ้น!** *(แต่หากค้างนาน $\text{Na}_v$ inactivate → block!)* | **Cardiac arrhythmias**, ECG complex กว้างขึ้น (*broadening*), conduction blocks |
| **Hypokalemia** (`Ans_57` Q4 & Q8!) | **ต่ำ ($<3.6$)** | Gradient การไหลออกของ $\text{K}^+$ **เพิ่มขึ้น** → $E_K$ ลบมากขึ้น | **RMP ลบมากขึ้น (Hyperpolarization)** ห่าง threshold → **กระตุ้นยากขึ้น** | กล้ามเนื้ออ่อนแรง, arrhythmias |

> [!TIP]
> **สะพานสู่บทที่ 2 — Local Anesthetics (Lidocaine / Xylocaine, `02_Membrane_Potential` p.26)**
> - จับแบบ **reversible** กับ **fast voltage-gated $\text{Na}^+$ channels** → ปิดช่องและ **ยืด ARP** → ไม่เกิด AP
> - Conductance ของ $\text{K}^+, \text{Cl}^-, \text{Ca}^{2+}$ **ไม่เปลี่ยน**
> - **Size rule:** ยับยั้ง **C fibers** → **small myelinated ($A\delta$)** → **large A fibers** ลำดับสุดท้าย!

---

## 6. Worked Calculation Examples (โจทย์คำนวณครบ 6 รูปแบบ)

### โจทย์ที่ 1: Osmolarity, van 't Hoff Osmotic Pressure & Tonicity (0.9% NaCl vs 1.8% Urea vs 5% D5W)
หา Osmolarity และ Effective Osmotic Pressure ($\pi_{\text{eff}}$) ที่ $37^\circ\text{C}$ ($T = 310\text{ K}, R = 0.082\text{ L}\cdot\text{atm/mol}\cdot\text{K}$) สำหรับเม็ดเลือดแดง (ICF $\approx 290\text{–}300\text{ mOsm/L}$):
1. **0.9% NaCl** ($\text{MW} = 58.5\text{ g/mol}$, $i_{\text{ideal}} = 2$, $\sigma_{\text{NaCl}} \approx 1$):
   $$C = \frac{9\text{ g/L}}{58.5\text{ g/mol}} = 0.1538\text{ mol/L} \implies \text{Osmolarity} = 2 \times 0.1538 = \mathbf{0.308\text{ Osm/L} = 308\text{ mOsm/L}}$$
   *(หากใช้ $i_{\text{real}} = 1.86$ จะได้ $286\text{ mOsm/L}$ — เท่ากับพลาสมา!)*
   $$\pi_{\text{eff}} = (2)(0.1538)(1)(0.082)(310) = \mathbf{7.82\text{ atm}} \approx 5{,}943\text{ mmHg} \quad (\textbf{Iso-osmotic \& Isotonic!})$$
2. **1.8% Urea** ($\text{MW} = 60\text{ g/mol}$, $i = 1$, $\sigma_{\text{urea}} = 0$):
   $$C = \frac{18}{60} = 0.30\text{ mol/L} \implies \text{Osmolarity} = 1 \times 0.30 = \mathbf{300\text{ mOsm/L}} \quad (\text{Iso-osmotic!})$$
   $$\pi_{\text{eff}} = (1)(0.30)(0)(0.082)(310) = \mathbf{0\text{ atm}} \quad (\textbf{Hypotonic!} \rightarrow \textbf{Hemolysis!})$$
3. **5% Dextrose (D5W)** ($\text{MW} = 180\text{ g/mol}$, $i = 1$):
   $$C = \frac{50}{180} = 0.278\text{ mol/L} \implies \text{Osmolarity} = \mathbf{278\text{ mOsm/L}} \quad (\text{Iso-osmotic ในถุง; ถูกเผาผลาญในเลือด} \rightarrow \text{น้ำเปล่า!})$$

### โจทย์ที่ 2: Fick's First Law & Permeability Coefficient
เยื่อเมมเบรนหนา $\Delta x = 1 \times 10^{-8}\text{ m}$ พื้นที่ $A = 2\text{ m}^2$ สาร X มี $\beta = 4.0$, $D = 5 \times 10^{-10}\text{ m}^2/\text{s}$, $\Delta C = 10\text{ mol/m}^3$:
$$P = \frac{\beta \cdot D}{\Delta x} = \frac{4.0 \times (5 \times 10^{-10})}{1 \times 10^{-8}} = \mathbf{0.20\text{ m/s}}$$
$$\frac{J}{A} = -P \cdot \Delta C = -(0.20)(10) = -2.0\text{ mol/(m}^2\cdot\text{s)} \implies |J| = 2.0 \times 2 = \mathbf{4.0\text{ mol/s}}$$
*สรุปข้อสอบ:* ความหนา 2 เท่า → $P, J$ ลดครึ่งหนึ่ง; $\beta$ 2 เท่า → $P, J$ เพิ่ม 2 เท่า!

### โจทย์ที่ 3: Starling's Equation & Edema Scenario (`01_Cell_Membrane` p.27 / `01b_Slide_1` p.33)
ปลายหลอดเลือดฝอยด้านหลอดเลือดแดงมี $P_{\text{CAP}} = 35\text{ mmHg}$, $P_{\text{IF}} = 0\text{ mmHg}$, $\pi_{\text{CAP}} = 28\text{ mmHg}$, $\pi_{\text{IF}} = 3\text{ mmHg}$, $\sigma = 1$:
- **ปกติ:** $\text{NFP} = (35 - 0) - 1(28 - 3) = 35 - 25 = \mathbf{+10\text{ mmHg}}$ (กรองออก)
- **เมื่อ $\pi_{\text{CAP}}$ ลดลงเหลือ $23\text{ mmHg}$ (เช่น Hypoalbuminemia):**
  $$\text{NFP} = (35 - 0) - 1(23 - 3) = 35 - 20 = \mathbf{+15\text{ mmHg}} \quad (\text{เพิ่มจาก }+10\text{ เป็น }+15 \implies \textbf{IF volume เพิ่ม, Edema!})$$

### โจทย์ที่ 4: Electrochemical Cell Nernst (`02_Membrane_Potential` p.7)
ปฏิกิริยาที่ $25^\circ\text{C}$: $\text{Pb(s)} + 2\text{Ag}^+\text{(aq)} \rightarrow \text{Pb}^{2+}\text{(aq)} + 2\text{Ag(s)}$ โดย $E^0 = 0.93\text{ V}$, $[\text{Ag}^+] = 0.75\text{ M}$, $[\text{Pb}^{2+}] = 0.1\text{ M}$ ($n = 2$, **ตัดของแข็งทิ้ง!**):
$$Q = \frac{[\text{Pb}^{2+}]}{[\text{Ag}^+]^2} = \frac{0.1}{(0.75)^2} = \frac{0.1}{0.5625} = 0.1778$$
$$E_{\text{cell}} = 0.93 - \frac{0.0592}{2}\log_{10}(0.1778) = 0.93 - 0.0296(-0.7501) = 0.93 + 0.0222 = \mathbf{0.952\text{ V}}$$

### โจทย์ที่ 5: Physiological Nernst Equation (`02_Membrane_Potential` p.16)
คำนวณ $E_K$ เมื่อ $[\text{K}^+]_o = 4\text{ mM}$ และ $[\text{K}^+]_i = 126\text{ mM}$:
- **ที่ $37^\circ\text{C}$ ($61.5\text{ mV}$):**
  $$E_K = \frac{61.5}{+1}\log_{10}\left(\frac{4}{126}\right) = 61.5 \times (-1.498) = \mathbf{-92.1\text{ mV}}$$
  *(ตรงกับค่า **$-92\text{ mV}$** ในสไลด์ p.17 ของ อ.ดุจมณี พอดี!)*
- **ที่ $25^\circ\text{C}$ ($59.2\text{ mV}$):** $E_K = 59.2 \times (-1.498) = -88.7\text{ mV}$
- **เปรียบเทียบไอออนอื่นทั่วไปที่ $37^\circ\text{C}$:**
  - $E_{Na}$ ($[\text{Na}^+]_o = 145, [\text{Na}^+]_i = 12$): $61.5 \log_{10}(145/12) = \mathbf{+66.5\text{ mV}}$
  - $E_{Cl}$ ($[\text{Cl}^-]_o = 110, [\text{Cl}^-]_i = 8$, $z = -1$): $-61.5 \log_{10}(110/8) = \mathbf{-70.0\text{ mV}}$
  - $E_{Ca}$ ($[\text{Ca}^{2+}]_o = 1.2, [\text{Ca}^{2+}]_i = 0.0001$, $z = +2$): $\frac{61.5}{2}\log_{10}(12000) = \mathbf{+125.4\text{ mV}}$

### โจทย์ที่ 6: GHK Equation — Resting Neuron vs Hyperkalemia vs Hypokalemia
สมมติ $P_K : P_{Na} = 1.0 : 0.04$, $[\text{K}^+]_i = 140$, $[\text{Na}^+]_o = 145$, $[\text{Na}^+]_i = 12$:
- **กรณีปกติ ($[\text{K}^+]_o = 4\text{ mM}$):**
  $$V_m = 61.5\log_{10}\left(\frac{1(4) + 0.04(145)}{1(140) + 0.04(12)}\right) = 61.5\log_{10}\left(\frac{9.8}{140.48}\right) = 61.5(-1.156) = \mathbf{-71.1\text{ mV}}$$
- **กรณี Hyperkalemia ($[\text{K}^+]_o = 8\text{ mM}$):**
  $$V_m = 61.5\log_{10}\left(\frac{1(8) + 0.04(145)}{140.48}\right) = 61.5\log_{10}\left(\frac{13.8}{140.48}\right) = 61.5(-1.008) = \mathbf{-62.0\text{ mV}}$$
  *(Depolarize $+9.1\text{ mV}$ เข้าใกล้ threshold!)*
- **กรณี Hypokalemia ($[\text{K}^+]_o = 2\text{ mM}$):**
  $$V_m = 61.5\log_{10}\left(\frac{1(2) + 0.04(145)}{140.48}\right) = 61.5\log_{10}\left(\frac{7.8}{140.48}\right) = 61.5(-1.255) = \mathbf{-77.2\text{ mV}}$$
  *(**Hyperpolarization!** ตอบ `Ans_57` Q4/Q8!)*

---

## 7. Quick Exam Check (`Ans_57_PhysioI` ประจำบทที่ 1)

| ข้อ | ประเด็นที่ถาม | จุดตัดตัวเลือก / ข้อควรจำ |
| :---: | :--- | :--- |
| **Q4, Q8** | Hyperpolarization → ไอออนใดลดใน ECF? | ตอบ **$\text{K}^+$** (Hypokalemia → $E_K$ ลบมากขึ้น → Hyperpolarize ชัดเจนสุด!) |
| **Q5** | หน้าที่ของ Carbohydrate บนผิวเซลล์ | ตอบ **Immune response** (Glycocalyx / Blood types / Cell recognition) |
| **Q6** | หน้าที่ของ Integral protein | ตอบ **All of the above** (Transport, Receptor, Enzyme, Adhesion — *"TRACIE"*) |
| **Q7** | ข้อใด Simple diffusion ผ่าน lipid bilayer **ไม่ได้** | ตอบ **Glucose** (ใหญ่ + มีขั้ว; ส่วน $\text{O}_2, \text{N}_2, \text{CO}_2, \text{H}_2\text{O}$ ผ่านได้) |
| **Q9** | Hyperkalemia ข้อใดถูก | RMP ลบน้อยลง + เซลล์กระตุ้นง่ายขึ้น (ระยะแรก); แก้โดยเปลี่ยน threshold **ไม่ได้** |
| **Q14** | ข้อใดถูกเกี่ยวกับ Permeability ($P = \beta D / \Delta x$) | ตอบ **$\beta$ สูงแพร่ดีกว่าต่ำ**; $\Delta x$ หนา/มีขั้ว/$D$ ลด = แพร่แย่ลง |
