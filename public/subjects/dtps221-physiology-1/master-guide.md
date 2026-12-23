# DTPS221 Physiology I — Master Guide

คู่มือภาพรวมรายวิชา **DTPS221 Physiology for Dental Students I (Year 2, Term 2 — Midterm)** รวบรวมแก่นกลไกจากสไลด์บรรยายทั้ง 8 ไฟล์ (**Cell Membrane & Osmosis**, **Membrane Potential**, **Membrane Transport**, **Nerve**, **Synaptic & Junctional Transmission**, **Muscle Physiology**, **Autonomic Nervous System in Dentistry**, **Reflexes**) และแนวข้อสอบรุ่นพี่ **`Ans_57_PhysioI.txt`** พร้อมสมการคำนวณ ตารางตัวรับ (Receptors) และจุดดักข้อสอบครบในหน้าเดียว

> [!IMPORTANT]
> **โครงสร้างบทเรียนทั้ง 3 บทในชุดสรุปนี้**
> - **Ch 01 (`ch01_Membrane_Potential`)**: `01_Cell_Membrane_Osmosis_2025` + `02_Membrane_Potential` + `03_Membrane_Transport_2022` — Fluid Mosaic Model, Lipid rafts, Fick's law, Osmosis / van 't Hoff / Starling / Osmolarity vs Tonicity, Passive & Active transport (Na⁺-K⁺ ATPase, SGLT, NKCC2, NCC, NHE, NCX), Vesicular transport, Nernst & GHK equations, RMP genesis, Hyperkalemia และ **ตัวอย่างโจทย์คำนวณครบ 6 รูปแบบ**
> - **Ch 02 (`ch02_Nerve_Synapse`)**: `04_Nerve` + `05_Synaptic_Transmission_2024` — Neuron & Glia, Axonal transport (kinesin/dynein), Graded vs Action Potential, Voltage-gated Na⁺/K⁺ channels, ARP vs RRP, Strength–Duration (Rheobase/Chronaxie), Saltatory conduction & MS, Erlanger–Gasser / Lloyd fiber classification, Local anesthetics / TTX, Electrical vs Chemical synapses, SNARE & Clostridial toxins, EPSP/IPSP & Summation, **กลไกปวดฟันใน Medullary Dorsal Horn (อัตนัยข้อ 2!)**, และ NMJ / Myasthenia Gravis
> - **Ch 03 (`ch03_Muscle_ANS_Reflex`)**: `06_Muscle` + `07_ANS_2025` + `08_Reflexes_2025` + **เฉลยวิเคราะห์ตัวหลอก `Ans_57_PhysioI` ครบทุกข้อ (ปรนัย 23 ข้อ + อัตนัย 3 ข้อ)** — Skeletal / Cardiac / Smooth EC coupling, Cross-bridge cycle, Length–tension & Force–velocity, Pacemaker vs Non-pacemaker AP, Sympathetic vs Parasympathetic, Cholinergic/Adrenergic receptors & dental correlations, Reflex pathways (Stretch / GTO / Withdrawal / Crossed Extensor), และ UMN vs LMN lesion signs

---

## 1. Exam Blueprint (จากแนวข้อสอบ `Ans_57_PhysioI.txt`)

จากบันทึกข้อสอบรุ่นพี่ DTMU57 รายวิชา DTPS221 มีอาจารย์ผู้สอน 4 ท่าน โดยหัวข้อและรูปแบบข้อสอบที่เน้นเป็นพิเศษมีดังนี้ (หมายเหตุ: หน้าปกบันทึกเดิมระบุ *ปรนัย 36 ข้อ อัตนัย 6 ข้อ* แต่ในส่วนรีวิวจริงระบุ *ปรนัย 48 ข้อ + อัตนัย 3 ข้อ* เนื่องจาก อ.อารี ปรับอัตนัยเป็นปรนัย — ให้เตรียมพร้อมทั้ง 2 รูปแบบ):

| หัวข้อ (Lecture Topic) | อาจารย์ผู้สอน | รูปแบบที่ออกบ่อย | จุดเน้นความจำ & Keyword สำคัญ |
| :--- | :--- | :--- | :--- |
| **1. Cell Membrane & Osmosis** | อ.สวิช (Aj. Swit) | ปรนัย 4 ข้อ | Fluid mosaic, integral protein ("TRACIE"), carbohydrate/glycocalyx (immune), Fick's law & partition coefficient ($\beta$), osmosis vs tonicity, 1.8% urea trap, Starling/edema, Brännström theory |
| **2. Membrane Transport** | อ.ดุจมณี (Aj. Dutmanee) | ปรนัย | Simple vs facilitated diffusion (saturation/specificity/competition), primary vs secondary active (NKCC2, NCC, SGLT, NHE, NCX), epithelial polarity (paracellular/tight junction vs transcellular), aldosterone/ENaC, clathrin/dynamin endocytosis |
| **3. Membrane Potential** | อ.ดุจมณี (Aj. Dutmanee) | ปรนัย | Nernst equation, K⁺ leak channels, Na⁺-K⁺ ATPase (<10% direct electrogenic), hyperkalemia vs hypokalemia (ECF K⁺ change → hyper/depolarization), lidocaine size rule |
| **4. Nerve** | อ.ขนิษฐา (Aj. Kanittha) | **ปรนัย + อัตนัย 1 ข้อ** | **วาดกราฟ Action Potential** (แกน X/Y, activation vs inactivation gate, ARP/RRP, all-or-none), axonal transport (kinesin/dynein), initial segment vs dendrite vs axon, Erlanger–Gasser fiber speed (C ช้าสุด), saltatory conduction & MS |
| **5. Synaptic & Junctional Transmission** | อ.ขนิษฐา (Aj. Kanittha) | **ปรนัย + อัตนัย 1 ข้อ** | Electrical synapse (connexon/gap junction) vs Chemical synapse, **กลไกส่งสัญญาณปวดฟัน (Glutamate + Substance P + AMPA/NMDA/NK1 ที่ medullary dorsal horn)**, SNARE/botulinum/tetanus, NMJ & Myasthenia gravis |
| **6–8. Skeletal, Cardiac & Smooth Muscle** | อ.ดุจมณี (Aj. Dutmanee) | ปรนัย | Isotonic vs isometric, skeletal EC coupling (DHPR–RyR1–Troponin C), cardiac CICR & no tetanus & β₁/PLB/M₂, smooth muscle (no troponin! calmodulin–MLCK–MLCP, responds to multiple neurotransmitters) |
| **9. Autonomic Nervous System (ANS)** | อ.อารี (Aj. Aree) | ปรนัย (ตรงตัว!) | **อวัยวะใดใช้ Receptor ตัวไหน**, preganglionic vs postganglionic NT, ganglion blocker ($N_n$), bronchodilation ($\beta_2$), Epi vasoconstrictor ใน LA ($\alpha_1$), hyperthyroidism ($\beta$-receptor upregulation), salivary gland, pulp, vasovagal syncope |
| **10. Reflexes** | อ.สวิช (Aj. Swit) | **ปรนัย + อัตนัย 1 ข้อ** | **เลือกสถานการณ์แล้ววาด + อธิบาย pathway ของ reflex** (Stretch / Inverse stretch-GTO / Withdrawal / Crossed extensor), α–γ co-activation, Ia vs Ib, reflex grading, UMN vs LMN signs (Babinski, clonus, clasp-knife) |

---

## 2. Excitable Tissue & Neural Control Roadmap

แผนภาพแสดงความเชื่อมโยงของระบบควบคุมระดับเซลล์จนถึงการหดตัวของกล้ามเนื้อและรีเฟล็กซ์ในร่างกายมนุษย์

```mermaid
flowchart TD
    MEM["Cell Membrane (Lipid Bilayer + TRACIE Proteins)"] --> TRANS["Transport: Diffusion, Osmosis, Carriers & Na+/K+ ATPase"]
    TRANS --> GRAD["Electrochemical Gradients (K+ high ICF, Na+/Cl-/Ca2+ high ECF)"]
    GRAD --> RMP["Resting Membrane Potential (Nernst / GHK: K+ leak dominates)"]
    RMP --> GRADED["Graded Potentials (Receptor / Generator / EPSP / IPSP)"]
    GRADED --> SEG["Initial Segment / Axon Hillock (Threshold -55 to -60 mV)"]
    SEG --> AP["Action Potential (Nav m/h gates + Delayed Rectifier Kv)"]
    AP --> COND["Axonal Conduction (Saltatory in Myelinated / Continuous in C-fibers)"]
    COND --> SYN["Synaptic Transmission (Ca2+ influx + SNARE Exocytosis)"]
    SYN --> CNS["CNS Integration & Pain (Medullary Dorsal Horn: Glu + SP)"]
    SYN --> NMJ["Somatic NMJ (ACh -> Nm -> EPP -> Skeletal Muscle)"]
    SYN --> ANS["ANS 2-Neuron Pathway (Preganglion ACh -> Nn)"]
    ANS --> SYM["Sympathetic T1-L2 (Postganglion NE -> alpha1/alpha2/beta1/beta2)"]
    ANS --> PARA["Parasympathetic CN III, VII, IX, X + S2-S4 (Postganglion ACh -> M1-M3)"]
    NMJ --> SKEL["Skeletal Muscle (DHPR-RyR1 -> Troponin C -> Cross-Bridge)"]
    SYM --> CARD["Cardiac Muscle (CICR, PLB/SERCA2, No Tetanus)"]
    PARA --> CARD
    SYM --> SMOOTH["Smooth Muscle (Calmodulin -> MLCK -> MLCP, No Troponin)"]
    PARA --> SMOOTH
    SKEL --> REF["Spinal Reflexes (Spindle Ia, GTO Ib, FRA -> Alpha MN Final Common Path)"]
    CNS --> REF
```

> [!TIP]
> **วิธีมองภาพรวม DTPS221 ใน 30 วินาที**
> 1. **Na⁺-K⁺ ATPase คือหัวใจของทุกบท:** สร้างความต่างศักย์ (RMP) + ขับเคลื่อน Secondary active transport (SGLT, NKCC2, NCC, NHE, NCX) + ป้องกันเซลล์บวม
> 2. **Ca²⁺ คือสวิตช์หลักของทั้งระบบ:** นอกเซลล์สูง (stabilize เมมเบรนประสาท) → ไหลเข้าปลายแอกซอนเพื่อปล่อย NT (SNARE) → ปลดล็อกกล้ามเนื้อทุกชนิด (Troponin C ในลาย/หัวใจ, Calmodulin ในเรียบ) → จุดชนวน AP ของ SA node
> 3. **ทุกบทจบที่ "คลินิกทันตกรรม":** Hydrodynamic pain (Aδ), Hot tooth & Lidocaine block (Nav), Medullary dorsal horn pain (Glu/SP), Epinephrine ในยาชา (α₁ hemostasis vs β₁ tachycardia), Xerostomia (M₃ vs α/β), Self-strangulation ในโพรงประสาทฟัน, และ Vasovagal syncope

---

## 3. Master Physiology Equation Cheat-Sheet

| สมการ (Equation) | สูตรคำนวณ (KaTeX) | ค่าคงที่ / เงื่อนไขสำคัญ | ใช้เมื่อไร / จุดหลอก |
| :--- | :--- | :--- | :--- |
| **Fick's First Law (Porous)** | $J = -D \cdot A \cdot \frac{\Delta C}{\Delta x}$ | $J$ = flux (mol/s), $D$ = diffusion coeff., $A$ = area, $\Delta x$ = thickness | ระยะทาง ($\Delta x$) ยิ่งหนา ยิ่งแพร่ช้า; $\Delta C$ ยิ่งมาก ยิ่งแพร่เร็ว |
| **Modified Fick's Law (Lipid)** | $\frac{J}{A} = -P \cdot \Delta C, \quad P = \frac{\beta \cdot D}{\Delta x}$ | $\beta = \frac{[\text{A}]_{\text{octanol}}}{[\text{A}]_{\text{water}}}$ (Partition coeff.) | $\beta > 1$ = ชอบไขมัน แพร่ผ่านเมมเบรนได้ดี (ไม่มีขั้ว) |
| **Osmolarity / Osmolality** | $\text{Osm} = i \times C$ | Glucose/Urea: $i = 1$; NaCl: $i_{\text{ideal}} = 2$ (real $1.86\text{–}1.88$) | คำนวณรวมอนุภาค **ทั้งหมด** (ทั้งผ่านได้และผ่านไม่ได้) — ไม่ขึ้นกับเมมเบรน |
| **van 't Hoff Law** | $\pi = iCRT$ | $R = 0.082\text{ L}\cdot\text{atm/mol}\cdot\text{K}$, $T$ = Kelvin ($^\circ\text{C} + 273.15$) | แรงดึงน้ำสูงสุดเมื่อตัวถูกละลายผ่านไม่ได้ ($\sigma = 1$) |
| **Modified van 't Hoff (Tonicity)** | $\pi_{\text{eff}} = iC\sigma RT$ | $\sigma = 0$ (Urea), $0 < \sigma < 1$, $\sigma = 1$ (Albumin) | **Tonicity** = $iC\sigma$ คิดเฉพาะตัวถูกละลายที่ผ่านเมมเบรน **ไม่ได้** เท่านั้น! |
| **Starling's Equation** | $J_{\text{CAP}} = L_p \left[(P_{\text{CAP}} - P_{\text{IF}}) - \sigma(\pi_{\text{CAP}} - \pi_{\text{IF}})\right]$ | NFP $> 0$ = filtration ออกนอกหลอดเลือด | $\pi_{\text{CAP}}$ ลด (เช่น โรคตับ/ไต/ขาดสารอาหาร) → NFP เพิ่ม → **Edema** |
| **Nernst (Electrochemical Cell)** | $E_{\text{cell}} = E^0 - \frac{RT}{nF}\ln Q = E^0 - \frac{0.0592}{n}\log_{10} Q$ | ที่ $25^\circ\text{C}$ ($298\text{ K}$); $R = 8.314$, $F = 96{,}485$ | ไม่ใส่ของแข็ง (s) ในค่า $Q$ |
| **Nernst (Physiological Ion)** | $E_X = \frac{RT}{zF}\ln\frac{[X]_o}{[X]_i} \approx \frac{61.5}{z}\log_{10}\frac{[X]_o}{[X]_i}$ | ที่ $37^\circ\text{C}$ ($310\text{ K}$); (ที่ $25^\circ\text{C}$ ใช้ $59.2$) | $E_{K^+} \approx -90\text{ ถึง } -94\text{ mV}$, $E_{Na^+} \approx +60\text{ ถึง } +65\text{ mV}$, $E_{Cl^-} \approx -70\text{ mV}$ |
| **GHK Equation** | $V_m = 61.5\log_{10}\frac{P_K[K^+]_o + P_{Na}[Na^+]_o + P_{Cl}[Cl^-]_i}{P_K[K^+]_i + P_{Na}[Na^+]_i + P_{Cl}[Cl^-]_o}$ | สังเกต **$\text{Cl}^-$ สลับ $i$ ขึ้นบน, $o$ ลงล่าง!** | RMP จริงขึ้นกับไอออนที่มีค่า $P$ สูงสุด (ขณะพัก $P_K \gg P_{Na}$ ~100 เท่า) |
| **Length Constant & Time Constant** | $\lambda = \sqrt{\frac{r_m}{r_i}}, \qquad \tau = r_m \cdot c_m$ | Myelin: $\uparrow r_m$, $\downarrow c_m$ (~50 เท่า) | $\lambda$ ยาว + $\tau$ สั้น → นำกระแสประสาทเร็ว (**Saltatory conduction**) |
| **Strength–Duration (Weiss–Lapicque)** | $I = I_{\text{rh}}\left(1 + \frac{t_{\text{ch}}}{t}\right)$ | $I_{\text{rh}}$ = Rheobase; $t_{\text{ch}}$ = Chronaxie (เวลาที่ $2 \times I_{\text{rh}}$) | Chronaxie **สั้น** = เส้นประสาทถูกกระตุ้นได้ง่าย (Excitability สูง) |

---

## 4. Master Autonomic & Synaptic Receptor Cheat-Sheet

| Receptor | ประเภท / G-Protein | Second Messenger / Ion | ตำแหน่งสำคัญ | ฤทธิ์หลัก & Dental / Exam Keyword |
| :--- | :--- | :--- | :--- | :--- |
| **$N_n$ (Neuronal Nicotinic)** | Ionotropic (Na⁺/K⁺) | Direct cation influx → EPSP | **Autonomic ganglia (ทั้ง Symp & Parasymp)**, Adrenal medulla | Ganglion blocker (Hexamethonium) ยับยั้งทั้ง Symp & Parasymp (**`Ans_57` Q20!**) |
| **$N_m$ (Muscle Nicotinic)** | Ionotropic (Na⁺/K⁺) | Direct cation influx → EPP | **NMJ ของกล้ามเนื้อลาย** | Target ของ **Myasthenia Gravis** (anti-nAChR Ab) และ Curare |
| **$M_1$** | GPCR ($G_q$) | $\uparrow\text{IP}_3/\text{DAG}$, $\uparrow\text{Ca}^{2+}$ | CNS, Gastric parietal cells, Enteric nerves | ความจำ/เรียนรู้, หลั่งกรดในกระเพาะ |
| **$M_2$** | GPCR ($G_i$) | $\downarrow\text{cAMP}$, เปิด $K^+$ channel | **Heart (SA/AV node, atrium)** | $\downarrow$ HR, $\downarrow$ AV conduction, $\downarrow$ Contractility (atria/tame cAMP) |
| **$M_3$** | GPCR ($G_q$) | $\uparrow\text{IP}_3/\text{DAG}$, $\uparrow\text{Ca}^{2+}$ | **Salivary glands**, Smooth muscle (bronchi/GI/bladder/iris sphincter), Sweat glands (symp cholinergic!) | **น้ำลายใสปริมาณมาก (watery)**, หลอดลมหด, รูม่านตาหด (miosis), Atropine → **Xerostomia** |
| **$\alpha_1$** | GPCR ($G_q$) | $\uparrow\text{IP}_3/\text{DAG}$, $\uparrow\text{Ca}^{2+}$ | Vascular smooth muscle (skin/mucosa/pulp/viscera), Iris radial m., Sphincters | **Vasoconstriction → $\uparrow$ BP**, Hemostasis ใน LA + Epi (**`Ans_57` Q18!**), Mydriasis |
| **$\alpha_2$** | GPCR ($G_i$) | $\downarrow\text{cAMP}$ | **Presynaptic nerve terminal**, Dental pulp arterioles, Pancreatic $\beta$-cells | **Autoreceptor inhibition** (ลดการหลั่ง NE), $\downarrow$ Insulin, Pulp vasoconstriction |
| **$\beta_1$** | GPCR ($G_s$) | $\uparrow\text{cAMP} \rightarrow \text{PKA}$ | **Heart (SA/AV/ventricle)**, Kidney JG cells | $\uparrow$ HR, $\uparrow$ Contractility (+PLB/RyR/L-Ca²⁺), $\uparrow$ Renin; **Hyperthyroidism ↑ $\beta$!** |
| **$\beta_2$** | GPCR ($G_s$) | $\uparrow\text{cAMP} \rightarrow \text{PKA}$ | **Bronchial smooth muscle**, Skeletal m. arterioles, Liver, Uterus | **Bronchodilation** (**`Ans_57` Q19!**), Vasodilation (skeletal m.), Glycogenolysis, Tremor |
| **$\beta_3$** | GPCR ($G_s$) | $\uparrow\text{cAMP} \rightarrow \text{PKA}$ | Adipose tissue, Bladder detrusor | Lipolysis, **Thermogenesis**, Detrusor relaxation |

> [!WARNING]
> **ข้อระวังเรื่อง Ionotropic Glutamate vs GABA/Glycine ใน CNS**
> - **AMPA**: เปิดรับ $\text{Na}^+$ เข้า (ออก $\text{K}^+$) — **ไม่ให้ $\text{Ca}^{2+}$ ผ่าน** (ในสไลด์ `05_Synaptic` p.18!)
> - **NMDA**: ถูกอุดด้วย **$\text{Mg}^{2+}$** ขณะ RMP; ต้องมีทั้ง **Glutamate + Depolarization** (จาก AMPA) เพื่อดีด $\text{Mg}^{2+}$ ออก → ยอมให้ **$\text{Na}^+$ และ $\text{Ca}^{2+}$** ไหลเข้า!
> - **NK1 (Substance P receptor)**: **Metabotropic GPCR ($G_q$)** → PLC → $\text{IP}_3$/DAG!
> - **$\text{GABA}_A$ / Glycine**: Ionotropic เปิด **$\text{Cl}^-$** ไหลเข้า (Fast IPSP); **$\text{GABA}_B$**: Metabotropic ($G_i$) → เพิ่ม $\text{K}^+$ ออก & ลด $\text{Ca}^{2+}$ เข้า!

---

## 5. Rapid `Ans_57_PhysioI` Pre-Exam Checklist

ตารางเช็กเร็ว 100% จากข้อสอบเก่า DTMU57 (รายละเอียดวิเคราะห์ตัวหลอกครบทุกข้ออยู่ใน **Chapter 03 Section 5**):

| ข้อ | โจทย์สั้น (`Ans_57_PhysioI`) | คำตอบที่ถูกต้อง | กฎจำบรรทัดเดียว |
| :---: | :--- | :--- | :--- |
| **Q1** | Isotonic contraction ข้อใดถูก | **D (A & C: muscle moves & load moves)** | Isotonic = **ความตึงคงที่ ความยาวเปลี่ยน** (load moves!) |
| **Q2** | Retrograde vs Orthograde | **A (virus ใช้ retrograde: terminal → body)** | **D-R** = Dynein-Retrograde (เข้า Soma); **K-O** = Kinesin-Orthograde |
| **Q3** | จุดสร้าง AP / รับสัญญาณ / ส่งสัญญาณ | **B (initial segment, dendrite, axon)** | Initial segment (axon hillock) มี Nav หนาแน่นสุด → เกิด AP |
| **Q4, Q8** | Hyperpolarization → ไอออนใดลดใน ECF | **K⁺ (Potassium)** | Hypokalemia (↓$[\text{K}^+]_o$) → $E_K$ ลบมากขึ้น → Hyperpolarization! |
| **Q5** | Carbohydrate บนผิวเซลล์ทำหน้าที่อะไร | **C (immune response / cell recognition)** | Glycocalyx (glycolipids/glycoproteins) = เสาอากาศเซลล์/หมู่เลือด |
| **Q6** | หน้าที่ของ Integral protein | **E (All of the above)** | สูตร **"TRACIE"**: Transport, Receptor, Anchoring, Cell rec., Intercellular, Enzyme |
| **Q7** | ข้อใด simple diffusion ผ่าน lipid bilayer ไม่ได้ | **C (Glucose)** | โมเลกุลใหญ่มีขั้ว → ต้องใช้ **GLUT** (Facilitated diffusion) |
| **Q9** | Hyperkalemia ข้อใดถูกต้อง | **A + B (D)** *(ระวัง wording ในช้อยส์ A)* | ↑$[\text{K}^+]_o$ → gradient **ออก** น้อยลง → RMP ลบน้อยลง → กระตุ้นง่ายขึ้น |
| **Q10** | NT ที่ NMJ ของกล้ามเนื้อลาย | **D (Acetylcholine)** | Somatic α-MN หลั่ง **ACh** จับ **$N_m$** เสมอ |
| **Q11** | คุณสมบัติกล้ามเนื้อเรียบทั่วไป | **B (ตอบสนองต่อ NT ได้หลายชนิด)** | Smooth muscle ไวต่อ ACh, NE, Epi, hormones และ local factors หลายตัว |
| **Q12** | ข้อใดผิดเกี่ยวกับ smooth muscle contraction | **C (phosphorylation of troponin...)** | **กล้ามเนื้อเรียบไม่มี Troponin!** ใช้ **Calmodulin + MLCK** |
| **Q14** | ข้อใดถูกเรื่อง permeability | **C (partition coefficient สูงแพร่ดีกว่า)** | $P = \beta D / \Delta x$ → $\beta \uparrow, D \uparrow, \Delta x \downarrow \Rightarrow P \uparrow$ |
| **Q16** | เส้นใยใดส่งกระแสประสาทช้าที่สุด | **E (C fiber)** | Unmyelinated เล็กสุด → $0.5\text{–}2\text{ m/s}$ (ปวดตื้อเรื้อรัง) |
| **Q17** | Electrical synapse ข้อใดถูกต้อง | **5 (ไอออนผ่าน gap junction จาก connexon)** | สองทิศทาง (bidirectional), เร็วมาก ไม่มี delay, พบส่วนน้อยใน CNS |
| **Q18** | ยาชาผสม Epi → ความดันสูง ผ่าน receptor ใด | **A (Alpha — α₁)** | $\alpha_1$ = vasoconstriction → $\uparrow$ TPR → $\uparrow$ BP |
| **Q19** | คลายกล้ามเนื้อเรียบหลอดลมผ่าน receptor ใด | **B (Beta — β₂)** | $\beta_2$ ($G_s$) → $\uparrow$ cAMP → Bronchodilation |
| **Q20** | ยับยั้ง autonomic ganglion (ทั้ง Symp & Parasymp) | **C (Nicotinic — $N_n$)** | ทุก preganglionic fiber ทั้งสองระบบหลั่ง ACh จับ **$N_n$** |
| **Q21** | NE หลั่งจากปลาย Symp โดยตรง เซลล์แรกคืออะไร | **C (Preganglionic sympathetic fiber)** *(ดูข้อควรระวัง wording!)* | Postganglionic หลั่ง NE; **เซลล์ตัวแรก** ที่ส่งมาสั่งคือ Preganglionic symp! |
| **Q22** | ยาระงับ autonomic เฉพาะเจาะจง ไม่กระตุ้นโดยตรง | **C/D/A — ต้องดูโจทย์เต็ม** | ดูการจับคู่ agonist/antagonist และ Indirect blocker ใน Ch 03 Section 5 |
| **Q23** | Hyperthyroidism เกี่ยวข้องกับ receptor ใด | **C (Beta receptor)** | Thyroid hormone (T3/T4) **upregulate $\beta_1$-receptors** → ใจสั่น/ชีพจรเร็ว |
| **อัตนัย 1** | วาดกราฟ AP + membrane potential & permeability | ครบแกน X/Y, $m/h$ gates, ARP/RRP, All-or-none | ดูสคริปต์วาดครบคะแนนเต็มใน **Ch 02 Section 2.3** |
| **อัตนัย 2** | Pain impulse: NT, primary receptor, กลไก | **Glutamate + Substance P** (AMPA/NMDA/NK1) | ดูกลไก 5 ข้อใน **Medullary Dorsal Horn** (**Ch 02 Section 4.4**) |
| **อัตนัย 3** | เลือกเหตุการณ์ 1 ข้อ แล้ววาด/อธิบาย reflex pathway | Stretch / GTO / Withdrawal + Crossed Extensor | ดูไดอะแกรมพร้อมเขียนตอบทั้ง 4 เส้นทางใน **Ch 03 Section 3.4** |
