# บทที่ 3: Muscle Physiology, ANS & Reflexes (+ เฉลย `Ans_57_PhysioI` ครบทุกข้อ)

> **แหล่งอ้างอิงหลัก:** `06_Muscle.txt` (อ.ดุจมณี เสรีวัฒนาชัย), `07_ANS_2025.txt` (อ.อารี วนสุนทรวงศ์), `08_Reflexes_2025.txt` (อ.สวิช เย็นประสิทธิ์) และ **`Ans_57_PhysioI.txt`** (วิเคราะห์ข้อสอบเก่าและตัวหลอกครบทุกข้อ!)

---

## 1. Muscle Physiology (`06_Muscle`)

### 1.1 ตารางเปรียบเทียบ 3 กล้ามเนื้อ (สรุปตรงจาก `06_Muscle` p.80 + กลไก EC Coupling)

| คุณสมบัติ | **Skeletal Muscle** | **Cardiac Muscle** | **Smooth Muscle** |
| :--- | :--- | :--- | :--- |
| **Striations / Sarcomeres** | **มี** (ลายชัดเจน) | **มี** (Intercalated discs) | **ไม่มี** (filaments เรียงทแยง → *corkscrew*) |
| **Nucleation & Location** | หลายนิวเคลียส, อยู่ **ขอบ (peripheral)** | นิวเคลียสเดียว, อยู่กลาง/ค่อนข้าง *(สไลด์ p.80: "Aside")* | นิวเคลียสเดียว, อยู่ **ตรงกลาง (middle)** |
| **Innervation / Control** | **Somatic motor ($\alpha$-MN)** / Voluntary | **ANS** / Involuntary | **ANS** / Involuntary (ไวต่อ NT/ฮอร์โมนหลายชนิด — **`Ans_57` Q11!**) |
| **Contraction Trigger** | **AP** จาก NMJ (ACh → $N_m$) | **Intrinsic** (SA node pacemaker) | **AP / Slow waves / Hormones / Stretch** |
| **Functional Syncytium** | **ไม่มี** (แยกเป็น motor unit) | **มี** (Gap junctions ใน intercalated discs) | **มี**ใน Single-unit *(ไม่มี/น้อยใน Multi-unit)* |
| **T-tubules** | **มี** (ระดับ A–I junction; Triad) | **มี** (ใหญ่กว่า, ระดับ Z-disc; Diad) | **ไม่มี** (มีถุงบุ๋ม **Caveolae** แทน!) |
| **แหล่ง $\text{Ca}^{2+}$ หลัก** | **SR เท่านั้น** (เกือบทั้งหมด) | **SR + ECF** (**CICR!**) | **SR + ECF** (ใกล้ caveolae) |
| **กลไกปลดปล่อย $\text{Ca}^{2+}$** | **DHPR ↔ RyR1 (Mechanical coupling)** | **L-type $\text{Ca}^{2+}$ → $\text{Ca}^{2+}$ → RyR2 (CICR)** | **$\text{Ca}^{2+}$ influx (VGCC/ROC) + $\text{IP}_3$** |
| **Regulation / $\text{Ca}^{2+}$ Sensor** | **Actin-linked** (**Troponin C** + Tropomyosin) | **Actin-linked** (**Troponin C** + Tropomyosin) | **Myosin-linked** (**Calmodulin → MLCK!** — **ไม่มี Troponin!!**) |
| **Summation & Tetanus** | **เกิดได้** (AP/ARP สั้นกว่า twitch มาก) | **เกิดไม่ได้!** (AP/ARP ยาวเกือบเท่าการหดตัว) | Tonic / sustained (*latch-like*, *stress-relaxation*) |

### 1.2 Skeletal Muscle: โครงสร้าง, EC Coupling & กลไกเชิงกล

#### A. Sarcomere & Sliding Filament Theory
- **Thick filament:** **Myosin** (cross-bridge heads) · **Thin filament:** **Actin**, **Tropomyosin**, และ **Troponin complex (T, I, C)**
- **A-band:** ความยาวเต็มของ thick filament (**ความยาวคงที่เสมอ** เมื่อหดตัว!)
- **I-band:** มีเฉพาะ thin filament (**หดสั้นลง** เมื่อหดตัว!)
- **H-zone:** กึ่งกลาง A-band ที่มีเฉพาะ thick filament ไม่มี actin ซ้อนทับ (**หดสั้นลง** เมื่อหดตัว!)
- **Z-disc:** ยึด thin filament (ระยะ Z → Z = 1 sarcomere — **สั้นลง** เมื่อหดตัว!)

#### B. Excitation–Contraction Coupling & Cross-Bridge Cycle
1. **AP** วิ่งตาม sarcolemma ลงสู่ **T-tubules** → เปลี่ยนรูปร่างของ **DHPR** (*dihydropyridine receptor*, L-type voltage-gated $\text{Ca}^{2+}$ channel)
2. **DHPR** เชื่อมโยงโดยตรงกับ **RyR1** (*ryanodine receptor*) บน SR → ปล่อย **$\text{Ca}^{2+}$** เข้าสู่ myoplasm
3. **$\text{Ca}^{2+}$** จับกับ **Troponin C** → ดึง **Tropomyosin** เลื่อนหลบเข้าสู่ร่องของ actin → เปิด **myosin-binding site**
4. **Cross-bridge Cycle (States a–d จาก `06_Muscle` p.13):**
   - **State a (Relaxed):** ATP ถูกย่อยบางส่วนเป็น $\text{M}\cdot\text{ADP}\cdot\text{P}_i$ (head ง้างพร้อม)
   - **State b (Binding):** เมื่อ $[\text{Ca}^{2+}]$ สูง → **Actin + Myosin** จับกัน ($\text{A}+\text{M}$)
   - **State c (Power stroke / Ratchet action):** ย่อย ATP สมบูรณ์ (ปล่อย $\text{ADP}+\text{P}_i$) → Myosin head โยกดึง actin เข้าหาศูนย์กลาง sarcomere
   - **State d (Detachment & Re-cocking):** **ATP ตัวใหม่** เข้ามาจับ → Myosin ปล่อยจาก actin (**หากขาด ATP จะปล่อยไม่ได้ → *Rigor mortis*!**) → ย่อยบางส่วนเพื่อง้าง head รอบต่อไป
5. **Relaxation:** ปั๊ม **SERCA** (*Sarcoplasmic Endoplasmic Reticulum $\text{Ca}^{2+}$-ATPase*) ดึง $\text{Ca}^{2+}$ กลับเข้า SR

#### C. Mechanical Properties, Length–Tension & Force–Velocity
- **Isometric vs Isotonic (`Ans_57` Q1!):**
  - **Isometric:** กล้ามเนื้อ **ไม่หดสั้นลง** (ความยาวคงที่, ความตึงเปลี่ยน; load ไม่ขยับ)
  - **Isotonic:** กล้ามเนื้อ **หดสั้นลง / ขยับ (muscle moves)** และ **load moves** ขณะที่ความตึงคงที่! *(Concentric = สั้นลง, Eccentric = ยาวออกขณะต้านแรง)*
- **Single Twitch:** แบ่งเป็น 3 ช่วง — **(1) Latent period** (AP วิ่ง + SR ปล่อย $\text{Ca}^{2+}$), **(2) Contraction phase**, **(3) Relaxation phase**
- **Factors เพิ่มแรงหดตัว:**
  1. **Motor unit recruitment:** กระตุ้น $\alpha$-MN เพิ่ม (ดึงเส้นใยกล้ามเนื้อเข้ามาทำงานมากขึ้น)
  2. **เพิ่มความถี่ AP → Wave Summation & Tetany:** เนื่องจาก $\text{Ca}^{2+}$ ถูกปั๊มกลับไม่ทัน → $[\text{Ca}^{2+}]_i$ สูงค้างตลอดเวลา → แรงมากกว่า twitch หลายเท่า!
- **Length–Tension Relationship:** ที่ความยาวเหมาะสม (**$L_0$ — Optimal length**) actin และ myosin ซ้อนทับพอดี → สร้าง **Active tension สูงสุด!** (สั้นเกินไป = actin ชนกัน/ซ้อนทับ; ยาวเกินไป = cross-bridge จับกันได้น้อยลง)
- **Force–Velocity Relationship (Hill Curve):** ความเร็วในการหดตัว **แปรผกผัน** กับแรงต้าน (load):
  - **Load = 0** → ความเร็วสูงสุด (**$V_{\max}$**)
  - **Load = Maximum isometric force ($P_0$)** → ความเร็ว = **0**
  - **Power ($F \times V$)** สูงสุดที่ประมาณ **1/3 ของ $V_{\max}$**
- **Fiber Types (ตัวอย่างจาก `06_Muscle` p.21):** **Orbicularis oculi** (เร็วมาก), **Gastrocnemius** (ผสม/เร็ว), **Soleus** (ช้า ทนทาน ต้านแรงโน้มถ่วง/posture)
- **Adaptations & Disorders:**
  - **Hypertrophy:** เพิ่มขนาดเส้นใย (เพิ่ม myofibrils แบบขนาน) · **Lengthening:** เพิ่ม sarcomeres ต่อปลาย · **Hyperplasia:** เกิด **น้อยมาก** ในกล้ามเนื้อลาย · **Atrophy:** มวลกล้ามเนื้อลดลง
  - **Muscle Fatigue:** ไม่ใช่แค่พลังงานหมด แต่ **metabolic byproducts** สำคัญมาก (เกิดได้ตั้งแต่สมอง → CV/Resp → กล้ามเนื้อ)
  - **Denervation atrophy:** ขาดเส้นประสาท → เหี่ยวทันที → ถูกแทนที่ด้วย fibrous/fatty tissue → หดสั้นถาวรเรียก **Contracture**
  - **Duchenne Muscular Dystrophy (DMD):** ถ่ายทอดแบบ **X-linked** (พบในชาย **1/3,500**), วินิจฉัยอายุ **2–10 ปี**; กล้ามเนื้อดูใหญ่แต่เป็นไขมันและเนื้อเยื่อเกี่ยวพันแทน (**pseudohypertrophy** ขณะที่เส้นใยกล้ามเนื้อฝ่อ!)

### 1.3 Cardiac Muscle: Pacemaker, Non-Pacemaker, CICR & Autonomic Control

- **เซลล์หัวใจ 3 กลุ่ม:** (1) **Contractile cells** (atria, ventricles), (2) **Impulse-forming / Pacemaker cells** (**SA node ~75/min**, AV node — **AV delay ~0.1 s**), (3) **Conducting cells** (Bundle of His → Bundle branches → **Purkinje fibers**)

| เฟส | **Non-Pacemaker AP (Ventricle / Purkinje)** | **Pacemaker AP (SA / AV Node)** |
| :--- | :--- | :--- |
| **Phase 0** | **Fast $\text{Na}^+$ influx** → rapid depolarization | **Slow L-type $\text{Ca}^{2+}$ influx** *(ไม่มี fast $\text{Na}^+$!)* |
| **Phase 1** | Early repol.: $\text{Na}^+$ inactivate, *inward rectifier $\text{K}^+$* ปิด, L-type $\text{Ca}^{2+}$ เริ่มเปิด | — *(ไม่มีเฟส 1–2)* |
| **Phase 2** | **Plateau:** **L-type $\text{Ca}^{2+}$ เปิด** vs $\text{K}^+$ ต่ำ → ยืด AP และ ARP! | — |
| **Phase 3** | Repol.: **Delayed rectifier $\text{K}^+$ เปิด**, $\text{Ca}^{2+}$ ปิด | Repol.: $\text{K}^+$ efflux, $\text{Ca}^{2+}$ ปิด |
| **Phase 4** | **True RMP $\approx -90\text{ mV}$** ($P_K$ สูงสุด) | **Unstable pacemaker potential** *(ไม่มี true RMP! Slow inward current)* |

- **EC Coupling = CICR (Calcium-Induced Calcium Release):** $\text{Ca}^{2+}$ จาก **ECF** เข้าทาง L-type $\text{Ca}^{2+}$ → กระตุ้น RyR ปล่อย $\text{Ca}^{2+}$ จาก SR
- **Relaxation:** **SERCA2** (หลัก) + **NCX ($3\text{Na}^+ : 1\text{Ca}^{2+}$ antiporter)** + sarcolemmal $\text{Ca}^{2+}$ pump (PMCA)
- **Autonomic Control of Contractility (`06_Muscle` p.34 — High-Yield!):**
  - **Sympathetic (NE/Epi → $\beta_1 \rightarrow G_s \rightarrow \uparrow\text{cAMP} \rightarrow \text{PKA}$):** *(ใช้ AKAP ช่วยจับ)* ฟอสโฟรีเลต **(1) L-type $\text{Ca}^{2+}$ channel & RyR** ($\uparrow\text{Ca}^{2+}$ เข้า → **+Inotropy**), **(2) Phospholamban (PLB)** (*ปกติ PLB เป็นตัวยับยั้ง SERCA2 — เมื่อถูกเติม P จะคลายการยับยั้ง → SERCA2 ปั๊มเร็วขึ้น → **+Lusitropy (คลายตัวเร็ว)** และสะสม $\text{Ca}^{2+}$ ไว้ปล่อยรอบถัดไปแรงขึ้น!*), **(3) Troponin I** (+relaxation!)
  - **Parasympathetic (ACh → $M_2 \rightarrow G_i$):** ยับยั้ง adenylyl cyclase → **$\downarrow$cAMP** → $\downarrow\text{Ca}^{2+}$ influx → **$\downarrow$ แรงและอัตราการเต้น**
- **Frank–Starling Law:** Passive tension พุ่งสูงมากเมื่อถูกยืด (เพราะมี connective tissue เยอะช่วยกันแตก/กันยืดเกิน) → ยืดมาก (preload เพิ่ม) = หดแรงขึ้น!
- **No Summation / No Tetanus:** ระยะเวลาของ AP และ ARP **ยาวเกือบเท่าการหดตัวทั้งรอบ** → กระตุ้นซ้ำกลางคันไม่ได้!
- **Cardiac Hypertrophy:** *Athlete's heart* (ออกกำลังกาย — ดีต่อหัวใจ) vs *Chronic pressure overload* (Concentric หรือ Dilated LVH)

### 1.4 Smooth Muscle: Single vs Multi-Unit & Calmodulin–MLCK

| ชนิด | ตำแหน่งที่พบ | Gap Junctions | การทำงานเด่น |
| :--- | :--- | :---: | :--- |
| **Single-unit (Visceral)** | ผนังอวัยวะกลวง (GI, มดลูก, กระเพาะปัสสาวะ, หลอดเลือดเล็ก) | **มาก** | หดพร้อมกันเป็นหน่วย, **spontaneous AP / slow waves**, *peristalsis*, **stress-relaxation response** |
| **Multi-unit** | หลอดลมใหญ่, หลอดเลือดแดงใหญ่, arrector pili, **internal eye muscles** | **น้อยมาก** | เส้นใยแยกเป็นอิสระ, *rich nerve supply*, **graded contractions**, เกิด spontaneous น้อย |

- **โครงสร้างเด่น:** **Dense bodies** (= Z-discs), ไม่มี T-tubules แต่มี **Caveolae**, **ไม่มี Troponin complex (`Ans_57` Q12!)**, thick filament มี myosin heads ตลอดทั้งเส้น, **Hyperplasia** ได้ (เช่น **Estrogen** ขยายกล้ามเนื้อมดลูกช่วงวัยรุ่นและตั้งครรภ์)
- **EC Coupling Flowchart:**
  `AP / Depolarization / Hormone` → เปิด VGCC (หรือ $\text{IP}_3$/SR) → **$\uparrow[\text{Ca}^{2+}]_i$** → **$\text{Ca}^{2+}$ จับ Calmodulin** → กระตุ้น **MLCK** (*Myosin Light Chain Kinase*) → **Phosphorylate myosin light chain** → Cross-bridge & **Contraction** → **Relaxation** โดย **MLCP** (*Myosin Light Chain Phosphatase*) เอาหมู่ฟอสเฟตออก!

---

## 2. Autonomic Nervous System in Dentistry (`07_ANS_2025`)

### 2.1 Sympathetic vs Parasympathetic: โครงสร้างทางกายวิภาคและสารสื่อประสาท

```mermaid
flowchart LR
    subgraph SYM["Sympathetic (Thoracolumbar: T1-L2)"]
        SPRE["Short Preganglion (ACh)"] --> SGAN["Ganglion (Nn Receptor) near Cord"]
        SGAN --> SPOST["Long Postganglion (NE -> alpha/beta)"]
        SPRE --> AM["Adrenal Medulla (Nn) -> Epi/NE into Blood"]
        SGAN --> SWEAT["Eccrine Sweat Glands (ACh -> M3 Exception!)"]
    end
    subgraph PARA["Parasympathetic (Craniosacral: CN III, VII, IX, X + S2-S4)"]
        PPRE["Long Preganglion (ACh)"] --> PGAN["Terminal Ganglion (Nn Receptor) near/in Organ"]
        PGAN --> PPOST["Short Postganglion (ACh -> M1-M3)"]
    end
```

- **Cholinergic Neurotransmission:** สร้างจาก Choline + Acetyl-CoA (**ChAT**) → เก็บใน vesicle → หลั่ง ($\text{Na}^+/\text{Ca}^{2+}$) → จับ **Nicotinic** (ion channel) / **Muscarinic** (GPCR) → สลายด้วย **AChE**
- **Adrenergic Neurotransmission:** **Tyrosine → DOPA** (*Tyrosine hydroxylase*) → **Dopamine** (*DOPA decarboxylase*) → **NE** (*Dopamine-$\beta$-hydroxylase*, ใน vesicle) → **Epi** (*PNMT*, ใน adrenal medulla)
  - ความชอบจับตัวรับ: **NE: $\alpha > \beta$** · **Epi: $\beta \ge \alpha$** (ทั้งคู่จับ GPCR)
  - การสิ้นสุดฤทธิ์: Diffusion/Reuptake + **MAO** (intracellular) + **COMT** (synaptic/secreted)
  - **$\alpha_2$ = Presynaptic Autoreceptor Inhibition** (ยับยั้งการหลั่ง NE เพิ่ม!)

### 2.2 Master Receptor Signaling Table (`Ans_57` Q18–Q23!)

| Receptor | G-protein / Type | Signal Pathway | ตำแหน่งและฤทธิ์หลัก | จุดออกสอบ `Ans_57` / ทันตกรรม |
| :---: | :---: | :--- | :--- | :--- |
| **$N_n$** | Ion channel | $\text{Na}^+/\text{K}^+$ influx | **Autonomic ganglia (Symp + Parasymp)**, Adrenal medulla | **Q20:** ยับยั้ง ganglion ทั้ง 2 ระบบ = บล็อก **$N_n$** |
| **$N_m$** | Ion channel | $\text{Na}^+/\text{K}^+$ influx | **NMJ กล้ามเนื้อลาย** | **Q10:** ACh ที่ NMJ · Target ของ MG & Curare |
| **$M_1$** | **$G_q$** | $\uparrow\text{IP}_3/\text{DAG}$ | CNS, Parietal cells | Memory, กระตุ้นกรดในกระเพาะ |
| **$M_2$** | **$G_i$** | $\downarrow\text{cAMP}$, $\uparrow\text{K}^+$ out | **Heart** (SA/AV/atria) | $\downarrow$ HR, $\downarrow$ AV conduction, $\downarrow$ contractility |
| **$M_3$** | **$G_q$** | $\uparrow\text{IP}_3/\text{DAG}$ | **Salivary glands**, Bronchi, GI, Bladder, Iris sphincter, Sweat glands | **น้ำลายใสมาก (watery)**, หลอดลมหด; **Atropine → Xerostomia** |
| **$\alpha_1$** | **$G_q$** | $\uparrow\text{IP}_3/\text{DAG}$ | **Blood vessels (skin/mucosa/pulp)**, Iris radial, Sphincters | **Q18:** Epi ในยาชา → **$\alpha_1$** หดหลอดเลือด → **$\uparrow$ BP / Hemostasis** |
| **$\alpha_2$** | **$G_i$** | $\downarrow\text{cAMP}$ | **Presynaptic terminal**, Pulp arterioles, Pancreas $\beta$-cell | ยับยั้งการหลั่ง NE (autoreceptor), $\downarrow$ insulin |
| **$\beta_1$** | **$G_s$** | $\uparrow\text{cAMP}$ | **Heart**, Kidney JG cells | $\uparrow$ HR/Contractility, **tachycardia**; **Q23:** **Hyperthyroidism ↑ $\beta$** |
| **$\beta_2$** | **$G_s$** | $\uparrow\text{cAMP}$ | **Bronchi**, Skeletal m. vessels, Liver, Uterus | **Q19:** **คลายหลอดลม (Bronchodilation)**, skeletal vasodilation, tremor |
| **$\beta_3$** | **$G_s$** | $\uparrow\text{cAMP}$ | Adipose, Bladder | Lipolysis, **Thermogenesis**, Detrusor relaxation |

### 2.3 Target Organ Effects Table (สรุปจาก `07_ANS_2025` p.7–9)

| อวัยวะ | **Sympathetic (Fight or Flight)** | **Parasympathetic (Rest & Digest)** |
| :--- | :--- | :--- |
| **Iris (ตา)** | **Mydriasis** (รูม่านตาขยาย, $\alpha_1$) | **Miosis** (รูม่านตาหด, มองใกล้, $M_3$) |
| **Salivary Glands** | ปริมาณ **น้อย, เหนียวข้น (mucin/enzyme-rich)** ($\alpha, \beta$) | ปริมาณ **มาก, ใส (watery/ion-rich)** ($M_3$; **CN VII, IX**) |
| **Oral / Nasal Mucosa** | ลดการหลั่งเมือก (vasoconstrict) | เพิ่มการหลั่งเมือก (vasodilate) |
| **Heart** | **$\uparrow$ HR & Force** ($\beta_1$) | **$\downarrow$ HR & Force** ($M_2$; **CN X**) |
| **Lung (Bronchi)** | **Bronchodilation** (คลาย, $\beta_2$) | **Bronchoconstriction** (หด, $M_3$) |
| **Stomach / Intestines** | **ลด** motility & peristalsis | **เพิ่ม** secretion, motility & digestion |
| **Liver & Pancreas** | **$\uparrow$ Glucose release** (glycogenolysis), **$\downarrow$ insulin** | (ส่งเสริมการสะสมพลังงาน) |
| **Kidney** | **$\downarrow$ RBF, $\downarrow$ GFR**, $\downarrow$ ปัสสาวะ | เพิ่มการขับปัสสาวะ |
| **Adrenal medulla** | หลั่ง **NE & Epi** เข้ากระแสเลือด | — |
| **Bladder** | **Wall relaxed** ($\beta_3$) – **Sphincter closed** ($\alpha_1$) (*storage*) | **Wall contracted** ($M_3$) – **Sphincter relaxed** (*urination*) |
| **Genitalia** | **Ejaculation** ($\alpha_1$) | **Erection** / Vaginal relaxation |
| **Adipose / Thyroid** | **Thermogenesis** ($\beta_3$) / $\uparrow$ $T_3, T_4$ | — |

### 2.4 ANS กับคลินิกทันตกรรม (High-Yieldจาก `07_ANS_2025`!)

1. **Salivary Glands & Xerostomia:**
   - **Parasymp (CN VII, IX → $M_3$):** น้ำลาย **ใส ปริมาณมาก** (high volume, low protein) → ถูกบล็อกโดย **Atropine** → **ปากแห้ง (xerostomia)**
   - **Symp ($\alpha, \beta$):** น้ำลาย **น้อย เหนียว (sticky/mucin-rich)** → รู้สึกปากแห้งเวลาเครียด/กลัวหมอฟัน!
2. **Dental Pulp & Ischemia / Self-Strangulation Theory:**
   - เนื้อเยื่อโพรงประสาทฟันมีหลอดเลือดสูง แต่อยู่ใน **ผนังเนื้อฟันแข็ง (rigid dentin walls)** ขยายตัวไม่ได้!
   - กระตุ้น Symp (**$\alpha_1, \alpha_2$**) → arteriolar constriction → $\downarrow$ pulpal blood flow
   - **Self-strangulation:** อักเสบ/หดหลอดเลือด → ↑ tissue pressure → กดทับ **venules** → เลือดไหลออกไม่ได้ → *vascular stasis → ischemia → pulp necrosis* (พบได้ใน **high-force orthodontic movement**)
   - **LA + Epinephrine:** ลดเลือดไหลเวียนและ **$\text{O}_2$ delivery ลงได้ถึง ~70%** แต่เป็น **ชั่วคราวและย้อนกลับได้ (temporary & reversible)**
3. **Local Anesthetic + Epinephrine:**
   - **ข้อดี ($\alpha_1$):** ชะลอการดูดซึมยา → ยืดเวลาชาจาก **30 นาที → 60–90 นาที** + **ลดเลือดออก (hemostasis)**
   - **ข้อควรระวัง ($\beta_1, \alpha_1$):** หากดูดซึมเข้าเลือด/ฉีดเข้าหลอดเลือด (**ต้อง aspirate ก่อนฉีดเสมอ!**) → **Tachycardia, palpitations ($\beta_1$) + Hypertension ($\alpha_1$)**; ขนาดสูงสุดที่ปลอดภัยในผู้ใหญ่สุขภาพดี **~0.2 mg**
   - **ความเจ็บปวดเองก็กระตุ้น Symp!** → ในผู้ป่วยโรคหัวใจ การทำให้ชาสนิท (*profound LA*) ช่วยป้องกัน **sympathetic surge**!
4. **Dental Emergency: Vasovagal Syncope (พบบ่อยที่สุดในคลินิกทันตกรรม!)**
   - กลไก: กลัว/ปวด/เครียด → **Parasympathetic (vagal) overactivity กด Symp** → **(1) Trigger** → **(2) Bradycardia ($\downarrow$ HR) + Vasodilation ($\downarrow$ TPR) → Hypotension** → **(3) Cerebral hypoperfusion → หมดสติ** → **(4) แก้ไขโดยจัดท่านอนราบ (Supine position)** *(อาการเตือน prodrome: หน้าซีด pallor, เหงื่อแตก diaphoresis, คลื่นไส้ nausea)*
5. **Stress & Case Study (Mr. Robert S., 48 ปี):**
   - *Acute stress* (ดีระยะสั้น: ตื่นตัว, เสริมภูมิคุ้มกันชั่วคราว) vs *Chronic stress* (แย่: ความจำเสีย, **กดภูมิคุ้มกัน**, สะสมไขมัน, โรคปริทันต์!)
   - **Mr. Robert S.** (ผู้บริหารเครียดจัด, กาแฟ 5–6 แก้ว, บุหรี่ 15 มวน/วัน, **BP 158/96 Stage 2 HTN, HR 94**) → **Autonomic imbalance + Muscle tension** → นอนกัดฟัน (**bruxism/generalized attrition**), **masseter/temporalis hypertrophy**, TMJ clicking, **Positive "Mirror Stick" sign (xerostomia)**, และ **periodontitis (pocket 5 mm)** แม้คุมคราบจุลินทรีย์ปานกลาง!

---

## 3. Spinal & Cranial Reflexes (`08_Reflexes_2025`)

### 3.1 พื้นฐาน, Motor Hierarchy & Spinal Shock
- ศูนย์กลางของ spinal reflex อยู่ที่ **Spinal cord** โดยมี **$\alpha$ motor neuron เป็น "Final Common Path"** (ถูกควบคุมจาก higher centers ผ่าน descending tracts)
- **Spinal cord transection → Spinal shock** (นานได้เป็นเดือน): กล้ามเนื้ออัมพาตอ่อนปวกเปียก (**flaccid paralysis**) + **areflexia** → เมื่อฟื้นตัวเซลล์ประสาทสั่งการจะ **hyperexcitable** → รีเฟล็กซ์กลับมาแต่ **ไวเกินปกติ (hyperactive / spastic)**!
- **ลักษณะ 5 ข้อของ Reflex:** Stereotyped, Involuntary, Localization, Graded response, Need a stimulus | **หน้าที่:** Homeostasis, Balance & Posture, Protective action

### 3.2 Proprioceptors & Alpha–Gamma Co-activation

| ตัวรับ (Proprioceptor) | ตำแหน่ง / การเรียงตัว | เส้นใยนำเข้า | วัดอะไร? / หน้าที่ |
| :--- | :--- | :---: | :--- |
| **Muscle Spindle** *(intrafusal: 2–3 nuclear bag [dynamic/static] + ~5 nuclear chain)* | **ขนาน (Parallel)** กับ extrafusal fibers | **Ia** (annulospiral / $1^\circ$): **dynamic (อัตราเร็ว + ระยะยืด)**<br>**II** (flower-spray / $2^\circ$): **static (ระยะยืดคงตัว)** | **Length sensor** (ความยาว + ความเร็วการยืด) → ป้องกันการถูกยืด/คุม posture *(ปลาย 2 ข้างหดตัวด้วย **$\gamma$-MN**)* |
| **Golgi Tendon Organ (GTO)** | **อนุกรม (Series)** ที่รอยต่อ muscle–tendon | **Ib** | **Tension sensor** → ถูกกระตุ้นทั้งตอน **ยืดและหดตัว!** → ป้องกันกล้ามเนื้อฉีกขาดจากน้ำหนักเกิน |
| **Joint Receptors** | Capsule & ligaments รอบข้อต่อ | — | มุม/การเคลื่อนไหวข้อต่อ → ส่งไป **Cerebellum** |

- **$\alpha$–$\gamma$ Co-activation (`08_Reflexes` p.33–36):**
  - หากกระตุ้น **เฉพาะ $\alpha$-MN** → กล้ามเนื้อหดสั้น → spindle **หย่อน (slack/unloaded)** → **Ia หยุดส่งสัญญาณ (pause!)** → รับรู้ความยาวไม่ได้!
  - **ปกติ:** สมองสั่ง **ทั้ง $\alpha$-MN และ $\gamma$-MN พร้อมกัน!** → $\gamma$ หดปลาย spindle ไว้ตึงเสมอ → **Ia ยังคงส่งสัญญาณได้ต่อเนื่อง (fills in the pause)** → รักษาความไวของ spindle! *(หมายเหตุ: $\gamma$ ตัวเดียวกระตุ้นให้กล้ามเนื้อลายหดตัวไม่ได้)*

**ตารางการทำงานของ Ia vs Ib (`08_Reflexes` p.42):**

| สถานะของกล้ามเนื้อ | **Ia Fiber (Spindle — Length)** | **Ib Fiber (GTO — Tension)** |
| :--- | :---: | :---: |
| **ถูกยืด (Stretched)** | **เพิ่ม ($\uparrow$)** | **เพิ่ม ($\uparrow$)** |
| **หดตัวแบบ Isotonic** *(สั้นลง + ออกแรง)* | **ลด ($\downarrow$)** *(หากไม่คิด $\gamma$)* | **เพิ่ม ($\uparrow$)** |
| **หดตัวแบบ Isometric** *(ความยาวคงที่ + ออกแรง)* | **ไม่เปลี่ยน (Unchanged)** | **เพิ่ม ($\uparrow$) ตามระดับแรง!** |

### 3.3 ส่วนประกอบ 5 อย่างของ Reflex Arc & ชนิดศักย์ไฟฟ้า (`08_Reflexes` p.18–19)
`1. Sensory receptor` (**Generator/graded potential**) → `2. Sensory neuron/afferent` (**Action potentials**) → `3. Integrating center/synapse` (**EPSPs / IPSPs**) → `4. Motor neuron/efferent` (**Action potentials**) → `NMJ` (**EPP**) → `5. Effector organ/muscle` (**Action potentials**)

### 3.4 เส้นทาง Skeletal Muscle Reflex ทั้ง 4 ชนิด (**คู่มือวาดอัตนัยข้อ 3!**)

| ชนิดของ Reflex | Receptor / Afferent | จำนวน Synapse | ผลต่อ **Agonist (Ipsilateral)** | ผลต่อ **Antagonist / Contralateral** | หน้าที่หลัก |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **1. Stretch (Myotatic)** *(Phasic = flexor+extensor; Tonic = extensor only)* | **Muscle spindle / Ia** *(+ II สำหรับ tonic)* | **Monosynaptic** *(1 synapse ที่ agonist!)* | **กระตุ้น $\alpha$-MN → หดตัว** *(homonymous)* | ผ่าน **Ia inhibitory IN** → ยับยั้ง antagonist (*reciprocal inhibition*) | คุมความยาวกล้ามเนื้อ, posture, **load compensation**, tendon jerk |
| **2. Inverse Stretch (GTO / Ib)** | **GTO / Ib** | **Disynaptic** *(2 synapses)* | ผ่าน **Ib inhibitory IN** → **ยับยั้ง $\alpha$-MN → คลายตัว!** | ผ่าน **excitatory IN** → กระตุ้น antagonist หดตัว | ป้องกันกล้ามเนื้อฉีกขาดจาก **แรงตึง/น้ำหนักมากเกินไป** |
| **3. Withdrawal (Flexor)** | Free nerve ending (**FRAs**) | **Polysynaptic** (multi-segmental) | **กระตุ้น flexors → ดึงแขน/ขาหนี** | ยับยั้ง ipsilateral extensors | ป้องกันร่างกายจากสิ่งเร้าอันตราย (noxious stimulus) |
| **4. Crossed Extensor** | Free nerve ending (**FRAs**) | **Polysynaptic** (ข้าม midline!) | Ipsilateral: **Flexion** (ยกเท้าหนี) | **ข้ามฝั่ง** → **กระตุ้น contralateral extensors** (+ ยับยั้ง flexors) | รับน้ำหนัก/ทรงตัว (**weight shifting**) ไม่ให้ล้ม! |

```mermaid
flowchart TD
    subgraph R1["1. Stretch Reflex (Knee Jerk / Jaw Jerk)"]
        S1["Tap Tendon -> Stretch Muscle Spindle"] --> S2["Ia Afferent -> Spinal Cord (Dorsal Horn)"]
        S2 -->|"Excitatory (Monosynaptic)"| S3["Alpha MN -> Agonist Contracts (Leg Kicks)"]
        S2 -->|"Excitatory"| S4["Ia Inhibitory Interneuron"]
        S4 -->|"Inhibitory"| S5["Antagonist Alpha MN -> Relaxes"]
    end
    subgraph R2["2. Inverse Stretch (GTO) Reflex"]
        G1["Excessive Load/Tension -> GTO"] --> G2["Ib Afferent -> Spinal Cord"]
        G2 -->|"Excitatory"| G3["Ib Inhibitory Interneuron"]
        G3 -->|"Inhibitory (Disynaptic)"| G4["Agonist Alpha MN -> Relaxes (Drop Load)"]
        G2 -->|"Excitatory"| G5["Excitatory Interneuron -> Antagonist Contracts"]
    end
    subgraph R3["3 & 4. Withdrawal + Crossed Extensor Reflex"]
        W1["Pain / Pinprick on Foot -> FRAs"] --> W2["Polysynaptic Interneurons"]
        W2 -->|"Ipsilateral"| W3["Excite Flexors + Inhibit Extensors (Pull Foot Up)"]
        W2 -->|"Cross Midline (Contralateral)"| W4["Excite Extensors + Inhibit Flexors (Support Weight)"]
    end
```

*ตัวอย่าง Cranial Reflexes:* **Jaw jerk (Masseter reflex)** = monosynaptic cranial stretch reflex! · **Corneal reflex** = superficial · **Pupillary light reflex** & **Baroreceptor reflex** = visceral/autonomic reflexes!

### 3.5 Reflex Grading, Spinal Segments & UMN vs LMN Lesion Signs

**ระดับไขสันหลังของ Deep Tendon & Superficial Reflexes (`08_Reflexes` p.49):**
- **DTR:** **Biceps** (C5–C6), **Brachioradialis** (C5–C6), **Triceps** (C7–C8), **Patellar** (L2–L4), **Achilles** (L5–S2)
  - *Grades:* **0** = absent (areflexia) · **1+** = hypoactive · **2+** = normal · **3+** = hyperactive · **4+** = hyperactive **with clonus**
- **Superficial** *(Grades: 0 = absent, + = present)*: **Plantar/Babinski** (L4–S2), **Upper abdominal** (T8–T10), **Lower abdominal** (T10–T12), **Cremasteric** (L1–L2 — เกาต้นขาด้านใน → ยกอัณฑะข้างเดียวกัน)

| ลักษณะทางคลินิก | **Upper Motor Neuron Lesion (UMNL)** | **Lower Motor Neuron Lesion (LMNL)** |
| :--- | :--- | :--- |
| **กลไก** | **สูญเสีย descending inhibition** จากสมอง → $\alpha$-MN ไวเกินปกติ | **ตัดขาด reflex arc** โดยตรง (เช่น **Poliomyelitis** ทำลาย $\alpha$-MN) |
| **Deep Tendon Reflexes (DTR)** | **Hyperreflexia (3+ / 4+)** + **Clonus** *(ข้อเท้า dorsiflexion กระตุกเป็นจังหวะ)* | **Hyporeflexia / Areflexia (0 / 1+)** *(พบใน Tabes dorsalis/syphilis ด้วย = เสีย dorsal column!)* |
| **Muscle Tone** | **Spasticity** (**Clasp-knife spasticity** — ต้านช่วงแรกแล้วปล่อยฮวบจาก GTO!) | **Flaccidity / Hypotonia** (อ่อนปวกเปียก) |
| **Babinski's Sign** | **Positive (+ve)** *(นิ้วโป้งกระดกขึ้น dorsiflexion + นิ้วอื่นกางออก; ปกติในเด็ก $<1$ ปี!)* | **Absent / Normal** (งุ้มลง plantar flexion) |
| **Muscle Atrophy** | น้อย/ช้า (disuse atrophy) | **มากและเกิดเร็ว** (denervation atrophy → contracture) |
| **Fasciculations** | ไม่มี | **มี** (กล้ามเนื้อกระตุกเป็นมัดๆ จากความไม่เสถียรของปลายประสาท) |

---

## 4. Comprehensive `Ans_57_PhysioI` Trap & Distractor Analysis (ครบทุกข้อ!)

> วิเคราะห์จากข้อสอบจริงที่รุ่นพี่ DTMU57 รวบรวมไว้ใน `Ans_57_PhysioI.txt` (ปรนัย Q1–Q23 และอัตนัย 1–3) — **หมายเหตุ:** ข้อ Q13 และ Q15 เป็นภาพ/กราฟว่างในไฟล์ต้นฉบับจึงไม่สามารถระบุโจทย์ได้

### 4.1 ข้อสอบปรนัย (MCQs Q1–Q23)

| ข้อ | โจทย์สรุป | เฉลย | เหตุผล + **วิเคราะห์ตัวหลอก (Distractor Analysis)** |
| :---: | :--- | :---: | :--- |
| **Q1** | Isotonic muscle ข้อใดถูก | **D (A & C)** | **Isotonic** = แรงตึงคงที่ ความยาวเปลี่ยน → **muscle moves (A) & load moves (C)**. **ตัวหลอก B:** "force exceeds tension" มั่วคำ/สลับความหมาย (ใน concentric force > load ไม่ใช่ force > tension). |
| **Q2** | Retrograde vs Orthograde | **A** | **Retrograde (Dynein)** พา **virus (Rabies/Herpes/Polio)** และ **tetanus toxin** จาก **axon terminal → cell body (soma)**. **ตัวหลอก B:** Orthograde (Kinesin) เดินจาก soma → terminal. |
| **Q3** | จุดสร้าง AP, รับสัญญาณ, ส่งสัญญาณ | **B** | **Initiate AP** = **Initial segment** (axon hillock, Nav หนาแน่นสุด); **Receive** = **Dendrite**; **Send** = **Axon**. **ตัวหลอก A/E:** Soma ไม่ใช่จุดเริ่ม AP ปกติ; **C/D:** สลับตำแหน่ง. |
| **Q4** | Hyperpolarization → ไอออนใดลดใน ECF | **A ($\text{K}^+$)** | ลด $[\text{K}^+]_o$ (**Hypokalemia**) → $E_K$ ลบมากขึ้นมาก → **Hyperpolarization ชัดเจนสุด!** **ตัวหลอก B ($\text{Cl}^-$):** ลด $\text{Cl}^-_o$ จะทำให้ depolarize; **D ($\text{Ca}^{2+}$):** ลดทำให้กระตุ้นง่าย (tetany); **C ($\text{Na}^+$):** ลดมีผลต่อ RMP น้อยมากเพราะพัก $P_{Na}$ ต่ำ (มีผลหลักลด peak ของ AP). |
| **Q5** | Carbohydrate บนผิวเซลล์ทำหน้าที่ใด | **C** | **Glycocalyx** (glycoprotein/glycolipid) บน outer leaflet = **immune response, cell recognition, blood types** (`01_Cell_Membrane` p.15–16). |
| **Q6** | หน้าที่ของ Integral protein | **E (All)** | สูตร **"TRACIE"**: Transport (A), Receptor (B), Enzyme (C), Adhesion/Anchoring (D) ถูกหมดทุกข้อ! |
| **Q7** | ข้อใด Simple diffusion ผ่าน lipid bilayer **ไม่ได้** | **C (Glucose)** | Glucose โมเลกุลใหญ่มีขั้ว ต้องใช้ **GLUT (Facilitated diffusion)**. **ตัวหลอก A/B/E:** $\text{O}_2, \text{N}_2, \text{CO}_2$ ไม่มีขั้ว; **D:** $\text{H}_2\text{O}$ ผ่าน lipid bilayer + aquaporin ได้. |
| **Q8** | ไอออนใดลดลงใน ECF เมื่อเกิด Hyperpolarization | **B ($\text{K}^+$)** | แนวเดียวกับ Q4 (**$\text{K}^+$** คือตัวหลักที่คุม RMP). |
| **Q9** | Hyperkalemia ($[\text{K}^+]_o$ สูง) ข้อใดถูก | **D (A & B)** *(ดูหมายเหตุ!)* | Hyperkalemia ทำให้ RMP ลบน้อยลง (depolarize) → **กระตุ้นง่ายขึ้นระยะแรก (B)**. **ระวัง wording ที่จำมาในช้อยส์ A:** ที่เขียนว่า *"K+ เข้าเซลล์ยากขึ้น"* จริงๆ ทางสรีรวิทยาคือ **ความต่างความเข้มข้นลดลงทำให้ $\text{K}^+$ ไหล *ออก* จากเซลล์น้อยลง!** **ตัวหลอก C:** การเปลี่ยน threshold ไม่ได้แก้ภาวะนี้. |
| **Q10** | NT ที่ NMJ ของกล้ามเนื้อลาย | **D (ACh)** | Somatic α-MN หลั่ง **Acetylcholine** จับ $N_m$. **ตัวหลอก A (NE):** Symp postganglion; **B (Atropine):** mAChR antagonist; **E (Neostigmine):** AChE inhibitor (ไม่ใช่ NT!); **C (Dopamine):** CNS. |
| **Q11** | คุณสมบัติทั่วไปของ Smooth muscle | **B** | **ตอบสนองต่อ NT ได้หลายชนิด** (ACh, NE, Epi, histamine, hormones). **ตัวหลอก A:** ต่างอวัยวะตอบสนองต่างกัน (เช่น $\alpha_1$ vs $\beta_2$); **C:** ตอบสนองได้; **D:** คุมโดย **ANS** ไม่ใช่ somatic! |
| **Q12** | ข้อใด **ผิด** เกี่ยวกับ smooth muscle contraction | **C** | **Smooth muscle ไม่มี Troponin!** ใช้ **Calmodulin → MLCK** มา phosphorylate **Myosin light chain** (ไม่ใช่ troponin!). |
| **Q13** | *(ข้อว่างในไฟล์ `Ans_57`)* | — | ไม่มีข้อความโจทย์ในต้นฉบับ |
| **Q14** | ข้อใดถูกเรื่อง Permeability ($P = \beta D / \Delta x$) | **C** | **Partition coefficient ($\beta$) สูง → ละลายในไขมันได้ดี → แพร่ดีกว่า**. **ตัวหลอก A:** มีขั้วแพร่แย่กว่า; **B:** $D$ เพิ่ม $P$ ต้องเพิ่ม; **D:** $J \propto A \cdot \Delta C$ (แปรผันตรง ไม่ใช่ผกผัน); **E:** $\Delta x$ หนายิ่งแพร่ช้า. |
| **Q15** | *(ข้อกราฟว่างในไฟล์ `Ans_57`)* | — | ทบทวนกราฟ AP, Length–Tension, Strength–Duration และ $J/A$ vs $\Delta C$! |
| **Q16** | เส้นใยใดส่งกระแสประสาทช้าที่สุด | **E (C fiber)** | Unmyelinated, $0.4\text{–}1.2\;\mu\text{m}$, **$0.5\text{–}2\text{ m/s}$**. เรียงเร็ว→ช้า: $A\alpha > A\beta > A\gamma > A\delta > B > C$. |
| **Q17** | ข้อใดถูกเรื่อง Electrical synapse | **5** | เกิดจากไอออนผ่าน **gap junction (connexon)** ระหว่าง pre- และ post-synaptic neuron. **ตัวหลอก 1:** ส่วนใหญ่ใน CNS เป็น chemical; **2:** ไม่ใช้ NT; **3:** มักส่ง **สองทิศทาง** ไม่ใช่ทางเดียว; **4:** ช่องชิดกันมาก (~3.5 nm) ไม่ใช่ห่าง. |
| **Q18** | ผู้สูงอายุ HTN ได้ยาชาผสม Epi → ความดันสูง ผ่าน receptor ใด | **A (Alpha — $\alpha_1$)** | **$\alpha_1$** บนกล้ามเนื้อเรียบหลอดเลือดทำให้ **vasoconstriction → $\uparrow$ TPR → $\uparrow$ BP** (`07_ANS` p.23 & p.33). **ตัวหลอก B ($\beta$):** $\beta_1$ เพิ่ม HR/contractility หลัก (ช่วยดัน SBP ด้วย แต่ตัวหลักของ vasoconstrictor/BP ในบริบทสไลด์คือ **$\alpha_1$**); **C/D:** ACh receptors. |
| **Q19** | คลายกล้ามเนื้อเรียบหลอดลม ผ่าน receptor ใด | **B (Beta — $\beta_2$)** | **$\beta_2$ ($G_s$)** → $\uparrow$ cAMP → **bronchodilation**. **ตัวหลอก D (Muscarinic $M_3$):** ทำให้หลอดลม *หดตัว*! **E (AMPA):** Glutamate ใน CNS. |
| **Q20** | ยับยั้ง autonomic ganglion (ทั้ง Symp & Parasymp) | **C (Nicotinic — $N_n$)** | ทุก **preganglionic neuron** ทั้งสองระบบหลั่ง ACh จับ **$N_n$**. **ตัวหลอก A/B/D:** อยู่ที่ target organ (ไม่ใช่ ganglion). |
| **Q21** | NE หลั่งจากปลาย Symp โดยตรง อะไรคือ **"เซลล์ประสาทตัวแรก"** | **C (Preganglionic symp.)** *(ระวัง wording!)* | หากโจทย์ถาม **"เซลล์ประสาทตัวแรก (first neuron)"** ที่ส่งสัญญาณมาก่อน → **Preganglionic sympathetic fiber (C)**! *แต่ถ้าถามว่า **"ตัวไหนหลั่ง NE โดยตรง"** → **Postganglionic sympathetic fiber (D)*** — อ่านคำว่า *"ตัวแรก"* vs *"ที่หลั่ง NE"* ในห้องสอบให้ดี! |
| **Q22** | ยาระงับ autonomic เฉพาะเจาะจง ไม่กระตุ้นโดยตรง *(โจทย์จำมาไม่ครบ)* | **ตรวจสอบบริบท** | มักออกเรื่อง **Indirect blocker / Antagonist** (เช่น **Atropine** = muscarinic blocker, **Propranolol** = $\beta$-blocker, **Phentolamine/Prazosin** = $\alpha$-blocker, **Hexamethonium** = $N_n$ ganglion blocker) — ต้องดู target organ ในโจทย์เต็ม! |
| **Q23** | Hyperthyroidism เกี่ยวข้องกับ receptor ใด | **C (Beta receptor)** | **Thyroid hormone ($T_3/T_4$) เพิ่มจำนวน (upregulate) $\beta_1$-adrenergic receptors** ที่หัวใจ → ใจสั่น (palpitations), HR เร็ว (tachycardia), มือสั่น (tremor) — จึงรักษาอาการด้วย **$\beta$-blocker**! |

### 4.2 ข้อสอบอัตนัย (Essays 1–3 — จุดเก็บคะแนนใหญ่!)

1. **อัตนัยข้อ 1 — กราฟ Action Potential & Membrane Permeability:**
   - อ้างอิงคู่มือเขียนครบคะแนนเต็มใน **Ch 02 Section 2.3**: วาดแกน X (**Time, ms**) & แกน Y (**Voltage, mV** + $P_{Na}/P_K$), ระบุ RMP ($-70$), Threshold ($-55/-60$), Peak ($+30/+40$), Undershoot ($-80/-90$), **Activation vs Inactivation gate** → **ARP & RRP**, พร้อมคุณสมบัติ *All-or-none, Stereotypical, Nondecremental, Unidirectional, Frequency coding*
2. **อัตนัยข้อ 2 — Dental Pain Impulse (อาจารย์เน้นเฉลยในห้อง!):**
   - อ้างอิงคู่มือเขียนครบคะแนนเต็มใน **Ch 02 Section 4.4**: ระบุ **Glutamate (AMPA, NMDA)** + **Substance P (NK1)** ที่ **Medullary dorsal horn** (subnucleus caudalis) พร้อมกลไกปรับสัญญาณทั้ง 5 ข้อ (Primary afferent, Interneurons [Gly/GABA/MENK], Descending [LC→NE, NRM→5-HT], PGs/NO, Glial cytokines TNF-$\alpha$/IL-1$\beta$)
3. **อัตนัยข้อ 3 — Reflex Pathway (เลือก 1 จาก 3 สถานการณ์):**
   - อ้างอิงไดอะแกรมใน **Ch 03 Section 3.4**: วาดและบรรยายครบทั้ง 5 ส่วนของ Reflex Arc (*Receptor → Afferent → Integrating Center/Interneuron → Efferent α-MN → Effector*) พร้อม **Reciprocal innervation** (+ Crossing midline หากเป็น Crossed extensor!)
