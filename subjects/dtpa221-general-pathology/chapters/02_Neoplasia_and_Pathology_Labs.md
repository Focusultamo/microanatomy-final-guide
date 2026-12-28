# บทที่ 02: Neoplasia & Pathology Labs (+ Lab 2 & Quiz Lab Neoplasia)

> **ผู้สอน:** Theerachai Kosanwat, DDS (Department of Oral and Maxillofacial Pathology)
> **แหล่งอ้างอิง:** `03_Neoplasia` (รวมตารางพยากรณ์โรคหน้า 80), `Lab2_Neoplasia`, **`Quiz_Lab_Neoplasia` (`Quiz: Lab Neoplasia` — 10 คะแนน)**, และ `Ans_57_Patho` (Q9–Q16, Lab 4–6)

---

## 1. พันธุศาสตร์ของมะเร็งและ Carcinogenesis (จากเซลล์ปกติสู่เนื้องอก)

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (Core Terminology & Genetic Basis)

ในภาวะปกติ เซลล์แบ่งตัวตามสัญญาณควบคุม (`growth factors`) และหยุดซ่อมแซมเมื่อ DNA เสียหาย — **Neoplasia** คือสภาวะที่ระบบเบรกและคันเร่งทางพันธุกรรมพังลงจนเซลล์เติบโตอย่างไร้การควบคุม:
- **Neoplasia (กระบวนการ):** `Neo` (ใหม่) + `Plasia` (การเจริญ) — การเจริญเติบโตของเซลล์ที่**ผิดปกติและควบคุมไม่ได้** นำไปสู่การเกิดเนื้องอก
- **Neoplasm / Tumor (ตัวก้อน):** มวลเนื้อเยื่อหรือก้อนบวมที่ผิดปกติ แบ่งเป็น:
  - **Benign:** เนื้องอกไม่รุนแรง (non-aggressive)
  - **Malignant (Cancer):** เนื้องอกร้ายแรง รุกรานและแพร่กระจายสู่อวัยวะอื่นได้
- **Oncology:** `o(n)glos` (bulk/mass) + `logos` (study)

> [!IMPORTANT]
> **`Neoplasia` คือความผิดปกติทางพันธุกรรม (`Genetic disorder`) ที่เกิดจาก `DNA mutation`** สะสมหลายขั้นตอน (multi-step carcinogenesis) — ทั้งแบบ **Inherited (germline)** และ **Acquired (somatic)**!

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (ดูภาพจริงควบคู่)

![แผนภาพ Tumor progression และ Carcinogenesis จาก Tumor initiating cell สู่ Benign และ Malignant tumor จาก 03_Neoplasia หน้า 27](../images/ch02_carcinogenesis_progression.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ฝั่งซ้าย — `Tumor initiating cell` สีน้ำเงิน):** เซลล์เดียว (`one clone`) เกิดการกลายพันธุ์ตั้งต้นในยีนควบคุมการเจริญ (เช่น `TP53`, `RB`, หรือ `oncogenes`)
- **จุดที่ 2 (ตรงกลาง — `Benign tumor`):** เซลล์แบ่งตัวเพิ่มจำนวนเป็นก้อน (**clonal expansion**) และสะสม mutation เพิ่มเกิดเป็นหลาย subclones (สีเขียว/ม่วง/ฟ้า) แต่**ยังไม่ทะลุ basement membrane**
- **จุดที่ 3 (ฝั่งขวา — `Malignant tumor`):** ผ่านกระบวนการ **`Tumor progression`** → เซลล์ทะลุ basement membrane รุกรานเนื้อเยื่อข้างเคียง (**local invasion**) และไชเข้าหลอดเลือด/ท่อน้ำเหลืองเพื่อแพร่กระจาย (**metastasis**)

```mermaid
flowchart LR
    A["Normal Cell"] --> B["Gene Mutation: Oncogenes, TSGs, Apoptotic genes"]
    B --> C["Tumor Initiating Cell (One clone)"]
    C --> D["Clonal Expansion (Additional mutations)"]
    D --> E["Benign Tumor (Mass lacking invasion)"]
    E --> F["Tumor Progression and Carcinogenesis"]
    F --> G["Malignant Tumor: Local invasion and Metastasis"]
```

#### กลุ่มยีนหลัก 3 กลุ่มที่ควบคุมการเกิดเนื้องอก (ออกสอบ Q9!)

| กลุ่มยีน | การทำงานปกติ | ผลเมื่อกลายพันธุ์ | ตัวอย่างยีนในสไลด์ (`03_Neoplasia`) |
| :--- | :--- | :--- | :--- |
| **Proto-oncogenes → Oncogenes** | ควบคุมการเจริญปกติ (สร้าง **growth factors**, **growth factor receptors**, ตัวคุม cell cycle) | **Gain of function / activation** → สร้าง **`oncoproteins`** กระตุ้นเซลล์โตไม่หยุดโดยไม่ง้อสัญญาณคุม | **`RAS`** (กระตุ้น overexpression ของ growth factor `TGF`), **`HER2`** (breast CA, overexpression ของ GF receptor `EGFR`), **`CDKs` & Cyclin** (ควบคุม cell cycle) |
| **Tumor Suppressor Genes (Anti-oncogenes)** | เบรกการแบ่งตัว (**`G₁ arrest → ซ่อม DNA`**, กระตุ้น **apoptosis**) | **Loss of function** → เบรกพัง เกิดมะเร็ง | **`TP53` (`p53`)** (ยับยั้งการแบ่งตัวและคุม apoptosis — *กลายพันธุ์บ่อยสุดในมะเร็งมนุษย์*), **`RB`** (Retinoblastoma gene) |
| **Apoptotic genes** | ควบคุมการฆ่าตัวตายของเซลล์ที่ผิดปกติ | หลีกเลี่ยง apoptosis → เซลล์กลายพันธุ์อยู่รอด | ทำงานร่วมกับ Oncogenes & TSGs (*เชื่อมโยง `Bad/Bak` vs `Bcl-2/Bcl-x` ในบท 01*) |

#### การกลายพันธุ์แบบถ่ายทอด vs เกิดขึ้นภายหลัง

| คุณสมบัติ | Inherited (Hereditary / Germline) Mutation | Acquired (Somatic) Mutation |
| :--- | :--- | :--- |
| **ที่มา** | ถ่ายทอดจากพ่อ/แม่ | สัมผัส **carcinogen** หรือความผิดพลาดขณะจำลอง DNA |
| **เซลล์ที่พบ** | **แทบทุกเซลล์ในร่างกาย** ตลอดชีวิต | **เฉพาะเซลล์บางกลุ่ม** ที่เกิดการกลายพันธุ์ |
| **ถ่ายทอดสู่รุ่นลูก** | **ได้** (เช่น Hereditary cancer syndromes) | **ไม่ได้** |

#### สารก่อมะเร็ง (Carcinogens — 3 ประเภทใหญ่ & กับดัก Q11!)

| ประเภท | ตัวอย่างสำคัญในสไลด์ `03_Neoplasia` & ข้อสอบ |
| :--- | :--- |
| **Chemical carcinogens** | บุหรี่ (cigarettes), บุหรี่ไฟฟ้า (e-cigarettes), **การเคี้ยวหมาก/พลู (`betel-quid & areca-nut chewing`)** |
| **Physical carcinogens** | รังสี (**medical X-ray**, **sunlight/UV radiation**) |
| **Biological carcinogens** *(Viral & microbial oncogenesis)* | **`HPV` (type 16, 18)** → Cervical cancer · **`EBV` (`HHV-4`)** → Nasopharyngeal carcinoma, Burkitt lymphoma · **`HBV`** → Hepatocellular carcinoma · **`HCV`** → Hepatocellular carcinoma · **`HHV-8`** → Kaposi sarcoma (KS) |

#### ผลของเนื้องอกต่อร่างกาย (Local vs Systemic Adverse Effects)

| ผลกระทบเฉพาะที่ (Local Adverse Effects) | ผลกระทบทั่วร่างกาย (Systemic Effects) |
| :--- | :--- |
| Mass effect, กดเบียดเนื้อเยื่อปกติจนสูญเสียหน้าที่; ปวดจากการกดเส้นประสาท; ทำลายเนื้อเยื่อหรือทะลุอวัยวะกลวง (perforation); อุดตันอวัยวะกลวง (obstruction); ระคายเคืองและอักเสบ; **เลือดออก** จากการกัดเซาะหลอดเลือด; **Necrosis** | ผลทางฮอร์โมน (Hormonal effect); เบื่ออาหาร, อ่อนเพลีย (fatigue/weakness); **น้ำหนักลด** (weight loss); **ไข้และเหงื่อออกกลางคืน** (fever & night sweat); **ภาวะโลหิตจาง** (anemia); **Metastasis** |

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (Molecular & `Ans_57_Patho` Q9–Q11)

> [!WARNING]
> **กับดัก `Ans_57_Patho` Q9–Q11:**
> - **Q9:** จับคู่ **TSG = `P53, RB`** vs **Oncogenes = `HER2, CDKs`** (ห้ามสลับฝั่ง!)
> - **Q10:** ลำดับ Carcinogenesis คือ **`Gene mutation (RB/TP53 loss) → Initiation → Clonal expansion → Tumor progression`**
> - **Q11:** **`Hepatitis A virus (HAV)` ไม่ใช่ carcinogen!** ไวรัสตับที่ก่อมะเร็งตับคือ **`HBV` และ `HCV`** เท่านั้น!

---

## 2. การแยก Benign vs Malignant Tumor, การตั้งชื่อ และข้อยกเว้น

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (3 เกณฑ์ Robbins & Dysplasia vs Anaplasia)

ก้อนเนื้อในร่างกายไม่ได้อันตรายเท่ากันทั้งหมด — เพื่อประเมินความรุนแรงให้แม่นยำตามหลัก **`Robbins`** ให้ยึด **3 เกณฑ์หลัก**:
1. **Differentiation & Anaplasia** (คล้ายเนื้อเยื่อต้นกำเนิดแค่ไหน?)
2. **Local invasion** *(ตัวตัดสินสำคัญ)*
3. **Metastasis** *(ตัวตัดสินสำคัญที่สุด — benign ไม่มี metastasis!)*

- **แยกคำที่สับสนบ่อย (`Dysplasia` vs `Anaplasia`):**
  - **Dysplasia:** ความผิดปกติของการเจริญและ differentiation — **บางรายถดถอยกลับปกติได้ (`regress completely`)**
  - **Anaplasia ("backward formation"):** การสูญเสีย structural & functional differentiation — **Hallmark ของ Malignancy!** เห็น **hyperchromatic nuclei**, **high N:C ratio**, **pleomorphism**, **bizarre/giant cells**, **atypical mitoses (tripolar / multipolar)**

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (ดูภาพจริงควบคู่)

![แผนภาพ Clinical Classification เปรียบเทียบ Benign และ Malignant tumor ทั้ง capsule, cut surface, invasive growth, vessel และ lymphatic invasion จาก 03_Neoplasia หน้า 46](../images/ch02_benign_vs_malignant_diagram.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ฝั่งซ้าย — `BENIGN`):** ก้อนกลมขอบเขตเรียบมี **`Capsule`** ล้อมรอบ โตแบบดันเบียด (**`Expansile growth`**) และหน้าตัดสม่ำเสมอ (**`Homogeneous cut surface`**)
- **จุดที่ 2 (ฝั่งขวา — `MALIGNANT`):** ขอบเขตขรุขระแทรกซึมเนื้อเยื่อ (**`Invasive growth`**) หน้าตัดไม่สม่ำเสมอ (**`Nonhomogeneous cut surface`**) พบจุดตาย (**`Necrosis`**) และเลือดออก (**`Hemorrhage`**)
- **จุดที่ 3 (การแพร่กระจาย — ลูกศร `Metastasis` ตรงกลาง & ขวาบน/ล่าง):** เซลล์มะเร็งไชเข้าหลอดเลือด (**`Vessel invasion`**) และท่อน้ำเหลือง (**`Lymphatic invasion`**) แพร่สู่ต่อมน้ำเหลือง/อวัยวะอื่นได้

#### ตารางทองเปรียบเทียบ Benign vs Malignant Tumor (ออก Q12–Q14!)

| หัวข้อ | Benign Tumor | Malignant Tumor |
| :--- | :--- | :--- |
| **Growth pattern** | **Slow and Expansive** (โตช้า ดันเบียดแบบก้อนรวมตัว) | **Fast and Infiltrative** (โตเร็ว แทรกซึมทำลาย) |
| **External surface (Gross)** | **Smooth** (เรียบ) | **Irregular** (ขรุขระ) |
| **Capsule (Gross)** | **Present** (มี fibrous capsule ล้อม) | **Not obvious** (ไม่ชัดเจน) |
| **Cross section (Gross)** | **Homogeneous** (เนื้อสม่ำเสมอ) | **Variable** (ไม่สม่ำเสมอ) |
| **Color (Gross)** | **Uniform** (สีเดียวกัน) | **Variable** (หลายสี) |
| **Local invasion (LM)** | **No** | **Yes** (แทรกซึมทำลายเนื้อเยื่อรอบข้าง) |
| **Differentiation & Anaplasia** | **คล้ายเนื้อเยื่อต้นกำเนิด** | **Anaplastic change** (ไม่คล้ายเนื้อเยื่อต้นกำเนิด) |
| **Nuclei (LM)** | ขนาดและรูปร่างปกติ | **Atypical, Pleomorphic, Hyperchromatic** (ไม่ใช่ hypochromatic!) |
| **Mitoses (LM)** | **Few** (น้อย/ไม่พบ) | **Numerous, often abnormal** (เช่น tripolar / multipolar) |
| **Metastasis** | **No** | **Yes** |

#### หลักการตั้งชื่อเนื้องอก (Nomenclature) และข้อยกเว้น 4 กลุ่ม

- **Benign:** ลงท้ายด้วย **`-oma`**
- **Malignant:** ต้นกำเนิดเยื่อบุ (**Epithelial**) → **`carcinoma`**; มีเซนไคม์ (**Mesenchymal**) → **`sarcoma`**
- **เซลล์ตัวอ่อน (`pluripotent embryonic-type`):** ลงท้ายด้วย **`-blastoma`** (*nephroblastoma, hepatoblastoma, retinoblastoma, osteoblastoma, chondroblastoma*)

| ชนิดเนื้อเยื่อ | Benign (`-oma`) | Malignant (`carcinoma` / `sarcoma`) |
| :--- | :--- | :--- |
| **Epithelial** | Squamous papilloma, Adenoma, Transitional cell papilloma | **Squamous cell carcinoma (SCC)**, Adenocarcinoma, Transitional cell carcinoma |
| **Connective tissue** | Fibroma, **Lipoma**, **Osteoma**, Chondroma | **Fibrosarcoma**, Liposarcoma, Osteosarcoma, Chondrosarcoma |
| **Muscle (Smooth / Striated)** | **Leiomyoma** / **Rhabdomyoma** | **Leiomyosarcoma** / Rhabdomyosarcoma |
| **Blood vessel** | Hemangioma | Angiosarcoma |
| **Blood cells & Lymphocytes** | *(ไม่มีตัวแทน benign ปกติ)* | **Leukemia**, **Lymphoma**, **Multiple myeloma**, **Hodgkin's disease** |

| กลุ่มข้อยกเว้น (ออก Q15–Q16 & Lab!) | ตัวอย่างโรค | ความจริงที่เป็นกับดัก |
| :--- | :--- | :--- |
| **1. ชื่อฟังดู Benign (`-oma`) แต่เป็น Malignant!** | **`Lymphoma`**, **`Plasmacytoma`** *(Lab 6!)*, **`Melanoma`** *(Lab 4!)*, **`Glioma`** | **Malignant ทั้งหมด!** |
| **2. Leukemia** | **Leukemias** | มะเร็งเซลล์เม็ดเลือดทั้งหมดในไขกระดูก (**ไม่มี `-sarcoma` / `-carcinoma`**) |
| **3. Mixed tumors** | **`Pleomorphic adenoma`** | **Benign** (เนื้องอกต่อมน้ำลายชนิดผสม — *อย่าหลงว่าเป็น malignant!*) |
| **4. Tumor eponyms** | **Hodgkin's lymphoma**, **Ewing's sarcoma**, **Wilms' tumor**, **Kaposi's sarcoma**, **Burkitt's lymphoma** | ตั้งตามชื่อบุคคล (**Malignant ทั้งหมด!**) |

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (Non-Neoplasm Terms & `Ans_57_Patho` Q12–Q16)

> [!TIP]
> **คำศัพท์ที่ไม่ใช่ Neoplasm (Additional Terminology — กับดัก `03_Neoplasia` หน้า 71 & 74!):**
> - **`Hamartoma`:** เนื้อเยื่อ**ปกติ**ที่เรียงตัวผิดระเบียบ ใน**ตำแหน่งปกติ** (disorganized normal tissue in normal location)
> - **`Choristoma`:** เนื้อเยื่อ**ปกติ** ไปอยู่ใน**ตำแหน่งผิดปกติ** (normal tissue in abnormal location)
> - **`Hematoma`:** ก้อนเลือดคั่ง

- **กับดัก Q12:** โจทย์สลับแถว **`Growth pattern`** (benign ดันเขียน invasive) และ **`Capsule`** (benign เขียน not obvious / malignant เขียนมี capsule)!
- **กับดัก Q13:** ช่อง `size of nucleus & cell` เขียนหลอกว่า **`hypochromatic`** — ที่ถูกต้องคือ **`hyperchromatic`** และ pleomorphic! (ดังนั้นข้อที่ถูกต้องคือ `disorder of cell growth` และ `mitosis`!)
- **กับดัก Q14:** ตัวแยก benign vs malignant ที่ดีที่สุดคือ **`Metastasis, local invasion`**!
- **กับดัก Q15–Q16:** เวลาโจทย์ให้นับว่าข้อใดมี malignant / benign เยอะที่สุด ต้องไล่ขีดเช็กทีละชื่อ โดยจับตา `pleomorphic adenoma` (= benign), `melanoma/lymphoma/plasmacytoma/glioma` (= malignant), และ `hamartoma/choristoma/hematoma` (= ไม่ใช่ neoplasm)!

---

## 3. OSCC Grading, Prognosis, ปฏิบัติการ Lab 2 & Quiz Lab Neoplasia

### ขั้นที่ 1: รู้จักพื้นฐานและภาพรวม (มะเร็งช่องปากที่พบบ่อยที่สุด & การรักษา)

- **มะเร็งที่พบบ่อยที่สุดในช่องปาก:** **Oral Squamous Cell Carcinoma (`OSCC`)**
- **Histological Grade (OSCC):** ประเมินจากระดับความคล้ายคลึงกับ squamous epithelium ปกติ (differentiation): **Well differentiated** / **Moderately differentiated** / **Poorly differentiated**
- **Prognosis:** วัดด้วย **`Five-year survival rate`** (อัตราการรอดชีวิตที่ 5 ปี) — **ยิ่ง differentiated ดี ยิ่งรอดสูง!**
- **Treatment of Neoplasms:** **Surgery** (Local / Wide excision), **Radiotherapy**, **Chemotherapy**, และ **Systemic anti-cancer therapies** (Hormone therapy, Immunotherapy, Targeted therapy)

| Histological Grade (ข้อมูลจากสไลด์ `03_Neoplasia` หน้า 80) | จำนวนผู้ป่วย `n (%)` | **5-Year Survival Rate (%)** |
| :--- | :---: | :---: |
| **Well-differentiated** | `19 (63.4%)` | **`94.7%`** |
| **Moderately-differentiated** | `7 (23.3%)` | **`57.1%`** |
| **Poorly-differentiated** | `4 (13.3%)` | **`25.0%`** |
| **Total** | `30 (100%)` | — |

> [!NOTE]
> **ขอบเขตเอกสาร:** สไลด์บรรยาย `03_Neoplasia` แสดงเฉพาะ **Histological Grade ของ OSCC** และ **ตาราง 5-year survival rate** ข้างต้น **ไม่ได้พิมพ์ตาราง Staging (`TNM`) แบบละเอียดไว้ใน PDF** หากอาจารย์พูดเสริมในคาบเรียนเรื่อง T (ขนาดก้อน), N (ต่อมน้ำเหลือง), M (การแพร่กระจาย) ให้ทบทวนจากเลคเชอร์เสริมควบคู่กัน

---

### ขั้นที่ 2: ไล่กลไกการเกิดโรคและลักษณะใต้กล้องทีละขั้น (ดูภาพจริง OSCC ควบคู่)

![ภาพคลินิกและจุลพยาธิ Squamous cell carcinoma (OSCC) ที่ลิ้น แสดง solid cell nests รุกรานเข้าชั้น connective tissue และ keratin pearl จาก 03_Neoplasia หน้า 69](../images/ch02_oscc_gross_and_keratin_pearl.webp)

**ชี้จุดสำคัญในภาพ (ดูภาพควบคู่ทีละขั้น):**
- **จุดที่ 1 (ภาพซ้ายบน — Gross):** ก้อนเนื้อร่วมกับแผลหลุม (**`mass and ulceration`**) สีไม่สม่ำเสมอ (แดงปนขาว) ที่ขอบข้างลิ้น
- **จุดที่ 2 (ภาพซ้ายล่าง — Low-power H&E):** เยื่อบุผิวผิดปกติแตกกิ่งเป็นก้อน/เกาะ (**`solid cell nests`**) ทะลุ basement membrane **รุกรานลึกลงในชั้น `connective tissue`**
- **จุดที่ 3 (ภาพขวาล่าง — High-power H&E):** เซลล์มะเร็งมี **`high N:C ratio`**, นิวเคลียส **`hyperchromatic` & `pleomorphic`**, พบ `intercellular bridges`, `mitotic figures`, และตรงกลางก้อนซ้อนเป็นวงชมพูเรียกว่า **`central keratinization` (`keratin pearl formation`)** ล้อมด้วยเซลล์อักเสบ (lymphocytes)

---

### ขั้นที่ 3: เชื่อมโยงแล็บ ควิซ และจุดหลอกข้อสอบ (`Lab 2`, **`Quiz_Lab_Neoplasia`**, `DTMU57` Lab 4–6)

#### ก) สรุปสไลด์ทั้งหมดใน `Lab 2: Neoplasia` และเคสข้อสอบจริง `DTMU57` (Lab 4–6)

| เคส / เนื้องอก | ประเภท | ลักษณะ Gross | ลักษณะจุลพยาธิสำคัญ (Histopathology) |
| :--- | :--- | :--- | :--- |
| **Lipoma** *(Lecture & Lab 2)* | **Benign** | ขอบเขตชัด (**well-circumscribed**), **สีเหลือง**, มี **capsule** | **Mature fat cells** หน้าตาและขนาดสม่ำเสมอ (**uniform**) |
| **Squamous papilloma** *(Lab 2 sheet p.3)* | **Benign** | ก้อนคล้ายดอกกะหล่ำ/หนามสีขาวชมพู (papillary/finger-like projections) | เยื่อบุ squamous หนาตัวเรียงบนแกน fibrovascular core — ไม่มี invasion/atypia |
| **Leiomyoma** *(Lab 2 sheet p.2)* | **Benign** | ก้อนขอบชัด หน้าตัดสม่ำเสมอ | มัดเซลล์กล้ามเนื้อเรียบเรียงตัวสม่ำเสมอ นิวเคลียสปกติ mitosis น้อย |
| **Leiomyosarcoma** *(Lab 2 sheet p.3)* | **Malignant** | ก้อนใหญ่ ขรุขระ ไม่สม่ำเสมอ | เซลล์กล้ามเนื้อเรียบผิดปกติ (atypical spindle cells), pleomorphism, mitotic figures |
| **Metastatic adenocarcinoma of gingiva** *(Lab 2 sheet p.2)* | **Malignant** | ก้อนที่เหงือก (แพร่กระจายมาจากอวัยวะอื่น) | ต่อม/ท่อมะเร็ง (glandular tumor cells) แทรกในเนื้อเยื่อเหงือก |
| **Fibrosarcoma** *(Lecture)* | **Malignant** | ก้อนขรุขระ (**irregular**), เหมือนเนื้อ (**fleshlike**), หลายสี (**multicolor**) | เซลล์เรียวยาว (**spindle cells**), บางเซลล์ใหญ่ นิวเคลียส **hyperchromatic**, พบ **mitotic figures** |
| **Squamous Cell Carcinoma (OSCC)** *(Lecture, Lab 2 & Quiz)* | **Malignant** | ก้อนเนื้อร่วมกับแผลหลุม (**mass & ulceration**), สีไม่สม่ำเสมอ | **Solid cell nests รุกราน CT**, **high N:C ratio**, **hyperchromatic nuclei**, **pleomorphism**, **intercellular bridges**, **mitotic figures**, **`keratin pearl formation`** (แพร่ผ่าน **lymphatic / blood stream**) |
| **Osteoma** *(Quiz Lab Neoplasia No.1!)* | **Benign** | ก้อนกระดูกขอบเขตชัด | **เซลล์ขนาดและรูปร่างปกติ (`normal size & shape`)**, **ไม่พบ invasion** |
| **Melanoma** *(`DTMU57` Lab 4!)* | **Malignant** *(ข้อยกเว้น `-oma`!)* | **สีดำ** | **High N:C ratio**, **pleomorphism** |
| **Rhabdomyoma** *(`DTMU57` Lab 5!)* | **Benign** | หน้าตัดเรียบ (**homogeneous**) | เนื้อเยื่อคล้ายปกติ (**cardiac rhabdomyoma** — ในข้อสอบเห็น **`intercalated disc`** ชัด!) |
| **Plasmacytoma** *(`DTMU57` Lab 6!)* | **Malignant** *(ข้อยกเว้น `-oma`!)* | ก้อนเนื้องอก | เซลล์ลักษณะเหมือน **plasma cell** ร่วมกับ **`atypical mitoses`** |

*(หมายเหตุจากบันทึก `Lab2_Neoplasia.txt`: มีการชี้โครงสร้างต้นกำเนิด เช่น **spindle-shaped fibroblast**, **nerve cell (Schwann cell)**, **smooth muscle cell**, และ **gland** เพื่อฝึกแยก benign vs malignant)*

#### ข) สรุปเฉลยควิซจริง **`Quiz_Lab_Neoplasia`** (ผศ.ทพ.ธีรชัย โกศัลวัฒน์ — รวม 10 คะแนน)

| ข้อในควิซ | ภาพลักษณะสไลด์ | `x.1` Benign หรือ Malignant + เหตุผล (3 คะแนน) | `x.2` ชื่อเนื้องอก (2 คะแนน) |
| :---: | :--- | :--- | :--- |
| **Specimen No. 1** | เนื้อกระดูกสีชมพูทึบสม่ำเสมอ (dense/trabecular bone) สลับช่องไขกระดูก/ไขมัน ขอบเรียบ | **`Benign`** — เพราะ **(1) `cell normal size & shape`**, **(2) `ไม่พบ invasion`** | **`Osteoma`** |
| **Specimen No. 2** | กลุ่มเซลล์เยื่อบุผิวรุกรานลึกลงชั้นล่าง เห็นวงสีชมพู **`keratin pearl`** ชัดเจน | **`Malignant`** — เพราะ **(1) พบ `pleomorphic nucleus and cell`**, **(2) พบ `mitotic activity`** | **`Squamous cell carcinoma`** (OSCC) |

#### ค) สรุปจุดหลอก `Ans_57_Patho` (Q9–Q16)

| ข้อ | ประเด็นที่ถาม | เฉลยหลัก | วิเคราะห์ตัวหลอก (Distractor Analysis) |
| :--- | :--- | :--- | :--- |
| **Q9** | จับคู่ `Tumor suppressor` vs `Oncogenes` | **TSG: `P53, RB` / Oncogenes: `HER2, CDKs`** | อย่าสลับ `P53/RB` ไปอยู่ช่อง oncogene และอย่าสลับ `HER2/CDKs` มาอยู่ช่อง TSG |
| **Q10** | ลำดับ **Carcinogenesis** | **Gene mutation (`RB`/`TP53`) → Initiation → Clonal expansion → Tumor progression** | เริ่มจากเซลล์เดียว (one clone) → benign → สะสม mutation → malignant (invasion & metastasis) |
| **Q11** | ข้อใดมีสารที่**ไม่ใช่ carcinogen** | **Hepatitis A (`HAV`)** | **`HBV` และ `HCV`** เป็น carcinogen; X-ray, sunlight, cigarettes, e-cigarettes, areca nut จัดอยู่ในกลุ่มเสี่ยง |
| **Q12** | หัวข้อใดในตาราง Benign vs Malignant **ไม่ถูกต้อง** | **`Capsule`, `Growth pattern`** | สลับ `Growth pattern` กับ `Capsule` ในโจทย์ |
| **Q13** | หัวข้อใดในตาราง LM **ถูกต้อง** | **`Disorder of cell growth`, `Mitosis`** | ช่อง `size of nucleus & cell` เขียนหลอก **`hypochromatic`** (ที่ถูกคือ **`hyperchromatic`**!) |
| **Q14** | ข้อใดแยก benign vs malignant **ได้ดีที่สุด** | **`Metastasis, local invasion`** | 2 ใน 3 fundamental features ของ Robbins |
| **Q15–Q16** | ข้อใดมี malignant / benign เยอะสุด | ต้องนับทีละตัว! | เช็ก **ข้อยกเว้น**: `pleomorphic adenoma` = benign; `melanoma/lymphoma/plasmacytoma/glioma/leukemia/Ewing/Kaposi/Burkitt/Hodgkin/Wilms` = malignant; `hamartoma/choristoma/hematoma` = ไม่ใช่ neoplasm |
