import type { ChapterConceptMap } from './types'

export const CH12_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 12,
  chapterKey: 'ch12',
  partLabel: 'Part III · States of Matter & Solutions · Chapter 12',
  titleZh: '固體與現代材料',
  subtitleEn: 'Solids and Modern Materials',
  introStory:
    '從智慧型手機裡的銅導線、矽晶片與強化玻璃，到醫療記憶金屬支架、耐高溫陶瓷、彈性輪胎橡膠與能調出彩虹色彩的量子點顯示器，固體材料撐起了現代科技的每一吋基礎。本章將帶你從鍵結分類與結晶幾何出發，推算金屬與離子晶體的密度、理解合金與半導體能隙工程，最後探索高分子聚合交聯與奈米低維度碳材料的前沿世界。',
  groups: [
    {
      id: 'crystal-metallic',
      labelZh: '一、結晶結構與金屬鍵',
      labelEn: 'Crystal Structures & Metallic Bonding',
      descriptionZh: '分辨四大固體與結晶／非晶質差異，掌握晶格、晶胞、基元與布拉格繞射，並連結金屬最密堆積、合金設計與能帶理論。',
      color: 'teal'
    },
    {
      id: 'ionic-covalent-semi',
      labelZh: '二、離子、共價固體與半導體',
      labelEn: 'Ionic, Covalent Solids & Semiconductors',
      descriptionZh: '透過離子半徑比與計量比定律解析離子晶體，對比分子固體與共價網狀固體的極端物性，並深入半導體能隙、摻雜與 LED 發光機制。',
      color: 'amber'
    },
    {
      id: 'polymers-nano',
      labelZh: '三、高分子與奈米材料',
      labelEn: 'Polymers & Nanomaterials',
      descriptionZh: '比較加成與縮合聚合、結晶度與硫化交聯對塑膠／彈性體性質的調控，最後探索量子點侷限效應、沸石多孔材與低維度奈米碳家族。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-solid-classification',
      badge: '12-1',
      groupId: 'crystal-metallic',
      titleZh: '固體分類與結晶構造',
      titleEn: 'Classification of Solids & Crystalline Order',
      summaryZh: '比較金屬、離子、共價網狀與分子四大固體的鍵結、熔點、導電性與力學特徵，並區分結晶與非晶質固體。',
      estimatedMinutes: 6,
      learnSectionId: 'ch12-c1-learn',
      practiceSectionId: 'ch12-c1-practice',
      flashcards: [
        {
          id: 'fc-crystalline-amorphous',
          termZh: '結晶固體 vs. 非晶質固體',
          termEn: 'Crystalline vs. Amorphous Solids',
          definition: '結晶固體的微粒具長程週期性規則排列，具平整晶面與明確熔點；非晶質固體缺乏長程秩序，受熱時在一段溫度區間內逐漸軟化。',
          example: '結晶：石英（SiO₂，2.65 g/cm³）、食鹽、鑽石；非晶質：玻璃（SiO₂，2.2 g/cm³）、黑曜石、橡膠。'
        },
        {
          id: 'c1-fc-2',
          termZh: '四大固體鍵結與導電性速判',
          termEn: 'Four Classes of Solids & Conductivity',
          definition: '金屬固體（電子海）在固、液態皆導電且具延展性；離子固體固態絕緣但熔融或水溶液導電且質脆；共價網狀固體熔點極高、極硬且多不導電（石墨例外）；分子固體熔點低、質軟且不導電。',
          example: 'Cu（金屬）、NaCl（離子）、SiO₂ 石英與鑽石（共價網狀）、H₂O 冰與 CO₂ 乾冰（分子）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '某白色結晶固體的熔點為 1500 °C，質地脆裂、可溶於水，固態不導電但熔融態與水溶液皆可良好導電。該固體最可能屬於哪一類？',
          options: [
            { id: 'a', text: '金屬固體（Metallic solid）' },
            { id: 'b', text: '離子固體（Ionic solid）' },
            { id: 'c', text: '共價網狀固體（Covalent-network solid）' },
            { id: 'd', text: '分子固體（Molecular solid）' }
          ],
          correctId: 'b',
          explanation: '高熔點、質脆、固態不導電（離子被鎖在晶格）而熔融態或水溶液可導電（離子自由移動），是離子固體的典型特徵。'
        },
        {
          id: 'c1-q2',
          question: '非晶質二氧化矽玻璃的密度約為 2.2 g/cm³，而結晶石英（SiO₂）的密度為 2.65 g/cm³。下列哪一項最能解釋這個密度差異？',
          options: [
            { id: 'a', text: '石英屬於金屬固體，玻璃屬於分子固體' },
            { id: 'b', text: '非晶質二氧化矽中的原子在三維空間的堆積效率不如結晶石英緊密' },
            { id: 'c', text: '石英的矽原子質量比玻璃重' },
            { id: 'd', text: '玻璃內部沒有共價鍵' }
          ],
          correctId: 'b',
          explanation: '兩者化學組成皆為 SiO₂ 共價網狀固體，但非晶質玻璃缺乏長程週期秩序，原子堆積較鬆散，因此密度較低。'
        },
        {
          id: 'c1-q3',
          question: '實驗室測得某未知樣本呈灰銀色不透明、熔點約 700 °C、不溶於水、受力可彎折不易碎裂，且固態與熔融態皆能良好導電。該樣本最可能屬於下列哪一類？',
          options: [
            { id: 'a', text: '分子固體（Molecular solid）' },
            { id: 'b', text: '離子固體（Ionic solid）' },
            { id: 'c', text: '共價網狀固體（Covalent-network solid）' },
            { id: 'd', text: '金屬固體（Metallic solid）' }
          ],
          correctId: 'd',
          explanation: '固態即能良好導電、不溶於水且具延展性，表示內部具有離域移動的「電子海」，為金屬固體的標準特徵（如鎂、鋁等金屬）。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 未知固體鑑別與實驗驗證流程設計',
          question: '現有三瓶未貼標籤的固體樣本 X、Y、Z，外觀皆為無色或白色固體。已知它們分別是蔗糖（C₁₂H₂₂O₁₁）、食鹽（NaCl）與石英（SiO₂）。請設計一套只需加熱測試、導電性量測與溶解度測試的簡易鑑別流程，並說明各樣本的預期結果與所屬固體類別。',
          solution: [
            '1. 溶解度測試：各取少量加入純水攪拌。不溶於水者為石英（SiO₂，共價網狀固體，無離子亦無極性氫鍵端點供水分子溶合）；可溶於水者為食鹽（NaCl）與蔗糖（C₁₂H₂₂O₁₁）。',
            '2. 水溶液導電性測試：將兩個水溶液樣本接入導電度計。能良好導電者為食鹽（NaCl，離子固體，溶水後解離出可自由移動的 Na⁺ 與 Cl⁻）；幾乎不導電者為蔗糖（C₁₂H₂₂O₁₁，分子固體，溶水後仍為電中性分子）。',
            '3. 加熱熔點與力學補充驗證：石英熔點約 1710 °C 且極堅硬（強共價鍵網）；食鹽熔點約 801 °C、質脆且熔融態可導電；蔗糖熔點約 184 °C（高於 200 °C 即分解焦糖化），分子間僅靠氫鍵與分散力結合。'
          ]
        }
      ]
    },
    {
      slug: 'c2-crystal-lattice',
      badge: '12-2',
      groupId: 'crystal-metallic',
      titleZh: '晶格、晶胞與 X 射線繞射',
      titleEn: 'Crystal Lattice, Unit Cell & X-Ray Diffraction',
      summaryZh: '認識二維五種晶格、三維七大晶系與「晶格＋基元」概念，並運用布拉格定律 nλ = 2d sin θ 反推晶面間距。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c2-learn',
      practiceSectionId: 'ch12-c2-practice',
      flashcards: [
        {
          id: 'fc-unit-cell-lattice',
          termZh: '晶胞、晶格與基元',
          termEn: 'Unit Cell, Crystal Lattice & Motif',
          definition: '晶格是抽象的空間點陣骨架；晶胞是由晶格向量圍出的最小重複單位；基元則是關聯到每個晶格點的單一原子或原子團。',
          example: '石墨烯由「六方二維晶格」搭配「雙碳原子基元」重複拼貼而成，且原子不一定落在晶格點上。'
        },
        {
          id: 'fc-bragg',
          termZh: 'X 射線繞射與布拉格定律',
          termEn: 'X-Ray Diffraction & Bragg’s Law',
          definition: 'X 射線波長（約 0.2–2 nm）與晶體原子層間距相近，滿足 nλ = 2d sin θ 時會發生建設性干涉，藉此反推晶體結構與原子間距。',
          example: '以波長 154 pm 的銅靶 X 射線照射矽晶體，測得一級繞射角 14.22°，可算出晶面間距 d = 313.5 pm。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '為什麼科學家必須使用 X 射線（而非可見光）來解析晶體的原子排列結構？',
          options: [
            { id: 'a', text: '因為可見光無法穿透玻璃容器' },
            { id: 'b', text: '因為晶體原子層間距約 0.2–2 nm，與 X 射線波長相近，才能產生明顯繞射；可見光波長（400–700 nm）過長' },
            { id: 'c', text: '因為 X 射線不具波動性，只會被原子反射' },
            { id: 'd', text: '因為可見光的能量太高會瞬間氣化晶體' }
          ],
          correctId: 'b',
          explanation: '產生顯著繞射的條件是入射波波長與障礙物／晶面間距 d 相近（sin θ = nλ / 2d ≤ 1）。晶面間距多為 0.2–2 nm，遠小於可見光波長（400–700 nm），只有 X 射線適用。'
        },
        {
          id: 'c2-q2',
          question: '關於「晶格（Lattice）」、「基元（Motif）」與二維密鋪對稱性的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '正五邊形可以無空隙地密鋪整個二維平面，因此自然界存在五方晶格' },
            { id: 'b', text: '晶格點只是抽象座標，晶體中的原子不必剛好落在晶格點上（例如石墨烯）' },
            { id: 'c', text: '六方二維晶格的晶胞形狀必然是正六邊形而非平行四邊形' },
            { id: 'd', text: '相鄰晶胞內的原子彼此絕不會形成化學鍵' }
          ],
          correctId: 'b',
          explanation: '晶體結構 = 晶格 + 基元。晶格點是抽象重複座標，如石墨烯是以六方晶格（晶胞為夾角 120° 的平行四邊形）搭配「雙碳原子基元」拼貼並跨晶胞成鍵。正五邊形內角 108° 無法整除 360°，不能密鋪平面。'
        },
        {
          id: 'c2-q3',
          question: '固定使用相同波長的 X 射線照射兩種結構相似的晶體，若晶體 B 的晶面間距 d 大於晶體 A，則一級繞射（n = 1）的繞射角 θ 會如何變化？',
          options: [
            { id: 'a', text: '晶體 B 的繞射角 θ 較小' },
            { id: 'b', text: '晶體 B 的繞射角 θ 較大' },
            { id: 'c', text: '兩者繞射角 θ 完全相同' },
            { id: 'd', text: '無法發生任何繞射' }
          ],
          correctId: 'a',
          explanation: '依布拉格定律 nλ = 2d sin θ，固定 n 與 λ 時，sin θ = λ / (2d) 與 d 成反比，因此晶面間距 d 越大，繞射角 θ 越小。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '計算題 · 布拉格定律繞射角預測與晶面間距比較',
          question: '某實驗室使用鉬靶 X 射線（波長 λ = 71.1 pm）照射晶面間距 d = 203.0 pm 的金屬晶體。(a) 計算一級（n = 1）與二級（n = 2）建設性干涉的繞射角 θ（以度表示）；(b) 若換用另一種晶面間距為 280.0 pm 的晶體，一級繞射角會變大或變小？求其數值。',
          solution: [
            '(a) 依布拉格定律 nλ = 2d sin θ ⇒ sin θ = nλ / (2d)。',
            '一級繞射（n = 1）：sin θ₁ = 71.1 / (2 × 203.0) = 71.1 / 406.0 = 0.1751 ⇒ θ₁ = arcsin(0.1751) ≈ 10.09°。',
            '二級繞射（n = 2）：sin θ₂ = (2 × 71.1) / 406.0 = 142.2 / 406.0 = 0.3502 ⇒ θ₂ = arcsin(0.3502) ≈ 20.50°。',
            '(b) 晶面間距增加至 280.0 pm，sin θ = 71.1 / (2 × 280.0) = 71.1 / 560.0 = 0.1270 ⇒ θ ≈ 7.29°。由此驗證固定波長下，d 越大則繞射角 θ 越小。'
          ]
        }
      ]
    },
    {
      slug: 'c3-metallic-packing',
      badge: '12-3',
      groupId: 'crystal-metallic',
      titleZh: '金屬堆積與密度推算',
      titleEn: 'Metallic Packing & Density Calculation',
      summaryZh: '精通簡單立方（SC）、體心立方（BCC）、面心立方（FCC / ccp）與六方最密堆積（hcp）的晶胞計數、配位數與密度公式。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c3-learn',
      practiceSectionId: 'ch12-c3-practice',
      flashcards: [
        {
          id: 'fc-cubic-cells',
          termZh: '立方晶胞計數與堆積效率',
          termEn: 'Cubic Unit Cells & Packing Efficiency',
          definition: '頂點原子佔 1/8、稜邊佔 1/4、面心佔 1/2、內部佔 1。簡單立方（SC）含 1 原子（52.4%）、體心立方（BCC）含 2 原子（68.0%）、面心立方（FCC）含 4 原子（74.0%）。',
          example: '鐵（Fe）常溫為 BCC（配位數 8），銅（Cu）與鋁（Al）為 FCC（配位數 12）。'
        },
        {
          id: 'fc-close-packing',
          termZh: '六方最密堆積與立方最密堆積',
          termEn: 'Hexagonal (hcp) & Cubic Close Packing (ccp)',
          definition: '球體最緊密的兩種三維堆法：ABAB 層序為 hcp，ABCABC 層序為 ccp（與 FCC 晶胞等價）。兩者配位數皆為 12、堆積效率皆為 74.0%。',
          example: 'Mg、Zn 採 hcp 堆積；Ag、Au、Cu 採 ccp（FCC）堆積。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '元素金屬若採面心立方（FCC / ccp）結構結晶，每個晶胞內淨含幾顆原子？其配位數為何？',
          options: [
            { id: 'a', text: '1 顆原子，配位數 6' },
            { id: 'b', text: '2 顆原子，配位數 8' },
            { id: 'c', text: '4 顆原子，配位數 12' },
            { id: 'd', text: '6 顆原子，配位數 12' }
          ],
          correctId: 'c',
          explanation: 'FCC 晶胞有 8 個頂點（8 × 1/8 = 1）與 6 個面心（6 × 1/2 = 3），共 4 顆原子；其與立方最密堆積（ccp）等價，配位數為 12。'
        },
        {
          id: 'c3-q2',
          question: '關於六方最密堆積（hcp，層序 ABAB）與立方最密堆積（ccp，層序 ABCABC）的比較，下列何者正確？',
          options: [
            { id: 'a', text: 'hcp 的堆積效率（74.0%）顯著高於 ccp（68.0%）' },
            { id: 'b', text: '兩者的配位數皆為 12，且堆積效率皆為球體堆積上限 74.0%' },
            { id: 'c', text: 'hcp 與面心立方（FCC）完全等價' },
            { id: 'd', text: 'ccp 屬於簡單立方晶格，配位數為 6' }
          ],
          correctId: 'b',
          explanation: 'hcp 與 ccp 每一層內原子皆接觸 6 顆鄰居，加上下兩層各 3 顆，配位數同為 12，堆積效率皆達等徑球體最高上限 74.0%；其中與 FCC 等價的是 ccp。'
        },
        {
          id: 'c3-q3',
          question: '體心立方（BCC）金屬晶體中，相鄰原子沿著哪一條幾何線彼此直接相切？晶胞邊長 a 與原子半徑 r 的關係為何？',
          options: [
            { id: 'a', text: '沿稜邊相切；a = 2r' },
            { id: 'b', text: '沿面對角線相切；a = 2√2 r' },
            { id: 'c', text: '沿體對角線相切；a = 4r / √3' },
            { id: 'd', text: '沿面對角線相切；a = 4r / √3' }
          ],
          correctId: 'c',
          explanation: 'BCC 晶胞的體對角線依序通過頂點原子半徑 r、體心原子直徑 2r 與對角頂點半徑 r，故 √3 a = 4r，即 a = 4r / √3。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '計算題 · 面心立方金屬鋁的晶胞邊長與密度推算',
          question: '鋁金屬（Al，莫耳質量 26.98 g/mol）採面心立方（FCC）結構結晶，原子半徑 r = 143 pm。(a) 每個晶胞含幾顆鋁原子？配位數為何？(b) 估算晶胞邊長 a（pm）。(c) 計算鋁的理論密度（g/cm³）。',
          solution: [
            '(a) 面心立方（FCC）有 8 個頂點與 6 個面心：Z = 8 × (1/8) + 6 × (1/2) = 4 顆鋁原子；其與立方最密堆積等價，配位數 CN = 12。',
            '(b) FCC 原子沿面對角線相切，面對角線長度 = 4r = √2 a，因此 a = 2√2 r = 2 × 1.4142 × 143 pm ≈ 404.5 pm（4.045 × 10⁻⁸ cm）。',
            '(c) 晶胞體積 V = a³ = (4.045 × 10⁻⁸ cm)³ = 6.618 × 10⁻²³ cm³；晶胞質量 m = (4 × 26.98 g/mol) / (6.022 × 10²³ mol⁻¹) = 1.792 × 10⁻²² g。',
            '理論密度 ρ = m / V = (1.792 × 10⁻²² g) / (6.618 × 10⁻²³ cm³) ≈ 2.71 g/cm³（與實驗值 2.70 g/cm³ 幾乎完全吻合！）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-alloys-band-theory',
      badge: '12-4',
      groupId: 'crystal-metallic',
      titleZh: '合金設計與金屬能帶',
      titleEn: 'Alloys & Metallic Band Theory',
      summaryZh: '區分置換型、間隙型、非均質合金與金屬間化合物，並運用分子軌域能帶理論解釋金屬導電性與過渡金屬熔點高峰趨勢。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c4-learn',
      practiceSectionId: 'ch12-c4-practice',
      flashcards: [
        {
          id: 'fc-alloys',
          termZh: '置換型合金與間隙型合金',
          termEn: 'Substitutional & Interstitial Alloys',
          definition: '兩者皆為均質固溶體。置換型合金由半徑相近的金屬互相取代晶格位置；間隙型合金由半徑小得多的非金屬原子填入金屬原子間隙。',
          example: '置換型：18K 金（Au–Ag–Cu）、黃銅（Cu–Zn）；間隙型：碳鋼（Fe–C），碳原子與鐵形成額外鍵結使鋼變硬。'
        },
        {
          id: 'fc-intermetallic',
          termZh: '金屬間化合物',
          termEn: 'Intermetallic Compound',
          definition: '具固定化學計量比與有序晶格排列的金屬化合物，通常比固溶體合金更具高溫穩定性與高熔點，但也較脆。',
          example: 'Ni₃Al（噴射引擎渦輪）、Nb₃Sn（18 K 以下為 MRI 超導磁鐵）、SmCo₅（強力永久磁鐵）。'
        },
        {
          id: 'fc-band-structure',
          termZh: '電子能帶結構',
          termEn: 'Electronic Band Structure',
          definition: '晶體中極大量原子軌域重疊後，離散能階合併成連續的能帶。金屬因能帶未填滿或彼此重疊，電子極易躍遷至空能階而導電。',
          example: '過渡金屬熔點在第 6 族（Cr、Mo、W）達高峰，因為此時鍵結軌域填滿、反鍵結軌域尚未大量填入。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '關於 925 純銀（92.5% Ag + 7.5% Cu，兩者皆為 FCC 且原子半徑相近）與碳鋼（Fe 含少量小半徑 C），其合金分類依序為何？',
          options: [
            { id: 'a', text: '置換型合金；間隙型合金' },
            { id: 'b', text: '間隙型合金；置換型合金' },
            { id: 'c', text: '金屬間化合物；非均質合金' },
            { id: 'd', text: '非均質合金；金屬間化合物' }
          ],
          correctId: 'a',
          explanation: 'Ag 與 Cu 原子半徑相近且同晶系，形成置換型合金；C 原子半徑遠小於 Fe，填入鐵晶格空隙形成間隙型合金。'
        },
        {
          id: 'c4-q2',
          question: '比較第 6 週期過渡金屬錸（Re，第 7 族）與鉑（Pt，第 10 族），依分子軌域能帶理論，哪一個填入較多反鍵結軌域電子且熔點較低？',
          options: [
            { id: 'a', text: 'Pt 填入較多反鍵結軌域電子，因此熔點較低' },
            { id: 'b', text: 'Pt 填入較多反鍵結軌域電子，因此熔點較高' },
            { id: 'c', text: 'Re 填入較多反鍵結軌域電子，因此熔點較低' },
            { id: 'd', text: '兩者反鍵結電子數相同，熔點幾乎相等' }
          ],
          correctId: 'a',
          explanation: '過了過渡金屬中段（約第 6 族）後，增加的 d 電子陸續填入反鍵結軌域並削弱金屬鍵，因此較右側的 Pt 反鍵結電子更多、熔點低於 Re。'
        },
        {
          id: 'c4-q3',
          question: '用於噴射引擎渦輪的 Ni₃Al 與用於 MRI 超導磁鐵的 Nb₃Sn 皆具固定化學計量比與高度有序晶格排列，它們屬於下列哪一類材料？',
          options: [
            { id: 'a', text: '置換型固溶體合金' },
            { id: 'b', text: '間隙型固溶體合金' },
            { id: 'c', text: '金屬間化合物（Intermetallic compounds）' },
            { id: 'd', text: '非晶質金屬玻璃' }
          ],
          correctId: 'c',
          explanation: '金屬間化合物具有明確的化學式比例（如 Ni₃Al、Nb₃Sn）與有序晶格，性質比無序固溶體合金更耐高溫與穩定，但通常較脆。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '計算題 · Au–Ag 合金的 K 金換算與過渡金屬熔點趨勢',
          question: '(a) 某金銀置換型合金含有 25.0 mol% 的金（Au，196.97 g/mol）與 75.0 mol% 的銀（Ag，107.87 g/mol）。請計算此合金的金質量百分率（mass% Au）以及相當於幾 K 金（純金 = 24K）。(b) 為何鎢（W，第 6 族）熔點高達 3695 K，遠高於同週期的鉑（Pt，第 10 族，2041 K）與汞（Hg，第 12 族，234 K）？',
          solution: [
            '(a) 設總莫耳數為 100 mol：Au 質量 = 25.0 × 196.97 = 4924.25 g；Ag 質量 = 75.0 × 107.87 = 8090.25 g。',
            '總質量 = 4924.25 + 8090.25 = 13014.50 g ⇒ mass% Au = (4924.25 / 13014.50) × 100% ≈ 37.8%。',
            'K 金換算：K = (37.84 / 100) × 24 ≈ 9.1K（偏銀白色的低 K 金合金）。',
            '(b) 依分子軌域能帶理論，第 6 族（W）的價電子恰好接近填滿 d 能帶中的「鍵結軌域」而反鍵結軌域尚未大量填入，金屬鍵最強、熔點最高；往右側移至 Pt 與 Hg 時，增加的 d 電子不斷填入「反鍵結軌域」，大幅削弱金屬鍵，因此熔點驟降至 Hg 的 234 K。'
          ]
        }
      ]
    },
    {
      slug: 'c5-ionic-crystals',
      badge: '12-5',
      groupId: 'ionic-covalent-semi',
      titleZh: '離子晶體與半徑比',
      titleEn: 'Ionic Crystals & Radius Ratio',
      summaryZh: '理解離子晶體的脆裂機制、半徑比 r₊/r₋ 對 CsCl／NaCl／ZnS 結構的偏好，以及化學計量比配位數定律與密度估算。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c5-learn',
      practiceSectionId: 'ch12-c5-practice',
      flashcards: [
        {
          id: 'fc-ionic-radius-ratio',
          termZh: '離子半徑比與配位數定律',
          termEn: 'Ionic Radius Ratio & Stoichiometry Law',
          definition: '1:1 離子晶體隨 r₊/r₋ 縮小，配位數依序由 8（CsCl）降至 6（NaCl）再降至 4（ZnS）；計量比滿足 (陽離子數/陰離子數) = (陰離子 CN / 陽離子 CN)。',
          example: 'MgF₂（金紅石結構）中 Mg²⁺ 配位數為 6，因此 F⁻ 的配位數必為 6 × (1/2) = 3。'
        },
        {
          id: 'c5-fc-2',
          termZh: '離子晶體的脆裂機制與邊長公式',
          termEn: 'Ionic Brittleness & Cubic Edge Length',
          definition: '施加剪應力使離子層滑動半格時，正負交錯變成同性電荷正面相斥，晶體便沿平面劈裂。常見 1:1 邊長：CsCl 型 a = 2(r₊+r₋)/√3（Z=1），NaCl 型 a = 2(r₊+r₋)（Z=4）。',
          example: '食鹽（NaCl）一敲就沿平整晶面裂開，而金屬因電子海緩衝滑動故具延展性。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '在二氧化鈦（TiO₂）晶體中，每個氧離子（O²⁻）周圍有 3 個鈦離子（Ti⁴⁺）配位。請問每個鈦離子的配位數為何？',
          options: [
            { id: 'a', text: '2' },
            { id: 'b', text: '3' },
            { id: 'c', text: '4' },
            { id: 'd', text: '6' }
          ],
          correctId: 'd',
          explanation: '依計量比定律 (陽離子數/陰離子數) = (陰離子 CN / 陽離子 CN)，即 1/2 = 3 / CN(Ti⁴⁺)，解得 Ti⁴⁺ 配位數為 6。'
        },
        {
          id: 'c5-q2',
          question: '為何食鹽（NaCl）等離子晶體雖然堅硬且熔點高，但受到外力敲擊時卻不像銅或金那樣彎折延展，反而容易沿平面脆裂？',
          options: [
            { id: 'a', text: '因為離子晶體內部存在大量共價雙鍵' },
            { id: 'b', text: '因為離子層一旦錯位滑動，原本的正負相吸變成同性電荷正面相斥，導致晶面分離' },
            { id: 'c', text: '因為離子鍵比分散力更弱' },
            { id: 'd', text: '因為離子晶體不含任何自由空間' }
          ],
          correctId: 'b',
          explanation: '離子固體必須維持正負電荷交替排列。施加剪應力使層面滑動半個晶胞距離後，正對正、負對負產生強烈靜電排斥，瞬間沿晶面裂開。'
        },
        {
          id: 'c5-q3',
          question: '對於 1:1 離子化合物，當陽離子半徑相對陰離子半徑（r₊ / r₋）逐漸「縮小」時，為了避免陰離子彼此過度碰撞，晶體偏好結構與配位數（CN）的變化順序為何？',
          options: [
            { id: 'a', text: 'ZnS (CN 4) → NaCl (CN 6) → CsCl (CN 8)' },
            { id: 'b', text: 'CsCl (CN 8) → NaCl (CN 6) → ZnS (CN 4)' },
            { id: 'c', text: 'NaCl (CN 6) → CsCl (CN 8) → ZnS (CN 4)' },
            { id: 'd', text: '配位數固定為 6，不受離子半徑比影響' }
          ],
          correctId: 'b',
          explanation: 'r₊/r₋ ≥ 0.732 偏好 CsCl 立方體配位（CN 8）；0.414–0.732 偏好 NaCl 八面體配位（CN 6）；0.225–0.414 偏好 ZnS 四面體配位（CN 4）。陽離子相對越小，周圍能容納的陰離子越少。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '計算題 · 離子晶體氯化銫（CsCl）的邊長與密度',
          question: '氯化銫（CsCl，莫耳質量 168.36 g/mol）採簡單立方晶格（每個晶胞含 1 個 Cs⁺ 與 1 個 Cl⁻），且離子沿「體對角線」相切。已知離子半徑 r(Cs⁺) = 181 pm、r(Cl⁻) = 167 pm，估算 CsCl 的晶胞邊長 a 與理論密度（g/cm³）。',
          solution: [
            '1. 體對角線長度為 √3 a，且沿體對角線依序經過半徑 r(Cl⁻) + 直徑 2r(Cs⁺) + 半徑 r(Cl⁻) = 2(r₊ + r₋)。',
            '2. 代入離子半徑：√3 a = 2 × (181 + 167) pm = 696 pm → a = 696 / √3 ≈ 401.8 pm（4.018 × 10⁻⁸ cm）。',
            '3. 晶胞體積 V = (4.018 × 10⁻⁸ cm)³ = 6.489 × 10⁻²³ cm³；晶胞質量 m = 168.36 / (6.022 × 10²³) = 2.796 × 10⁻²² g。',
            '4. 理論密度 ρ = m / V = (2.796 × 10⁻²² g) / (6.489 × 10⁻²³ cm³) ≈ 4.31 g/cm³。'
          ]
        }
      ]
    },
    {
      slug: 'c6-covalent-solids',
      badge: '12-6',
      groupId: 'ionic-covalent-semi',
      titleZh: '分子與共價網狀固體',
      titleEn: 'Molecular & Covalent-Network Solids',
      summaryZh: '剖析分子對稱性與氫鍵如何影響分子固體熔沸點，並比較鑽石、石墨、立方氮化硼（BN）與石英的共價網絡構造。',
      estimatedMinutes: 6,
      learnSectionId: 'ch12-c6-learn',
      practiceSectionId: 'ch12-c6-practice',
      flashcards: [
        {
          id: 'fc-covalent-network',
          termZh: '共價網狀固體',
          termEn: 'Covalent-Network Solids',
          definition: '原子以強共價鍵延伸串聯成連續的巨型網絡，因此熔點極高、質地堅硬且難溶於水。',
          example: '鑽石（sp³ 三維網，絕緣、3550 °C）、石墨（sp² 層狀，層內離域 π 導電）、石英（SiO₂）、立方氮化硼（BN）。'
        },
        {
          id: 'c6-fc-2',
          termZh: '分子固體的對稱性與氫鍵效應',
          termEn: 'Symmetry & Hydrogen Bonding in Molecular Solids',
          definition: '分子固體熔化僅需破壞弱分子間作用力，故熔點普遍偏低。高對稱分子利於緊密堆積而大幅抬高熔點；多個 −OH 基團則透過氫鍵網顯著提升熔沸點。',
          example: '苯（5 °C）對稱性高於甲苯（−95 °C）；蔗糖具 8 個 −OH，熔點達 184 °C。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '甲苯（C₆H₅CH₃）的分子量比苯（C₆H₆）大，為何甲苯的沸點（111 °C）高於苯（80 °C），但熔點（−95 °C）卻遠低於苯（5 °C）？',
          options: [
            { id: 'a', text: '甲苯能形成氫鍵，苯不能' },
            { id: 'b', text: '甲苯的甲基降低分子對稱性使固態堆積效率變差（熔點降低），但液態分散力較強（沸點升高）' },
            { id: 'c', text: '苯是共價網狀固體，甲苯是分子固體' },
            { id: 'd', text: '甲苯的 C–C 共價鍵比苯弱' }
          ],
          correctId: 'b',
          explanation: '分子固體的熔點高度依賴晶體堆積效率，高對稱的苯容易緊密堆積；沸點則主要反映液態下的分子間作用力大小，較大的甲苯分散力更強。'
        },
        {
          id: 'c6-q2',
          question: '鑽石與石墨皆由 100% 純碳原子組成，卻展現極端相反的硬度與導電性。下列關於兩者微觀鍵結的敘述何者正確？',
          options: [
            { id: 'a', text: '鑽石的碳為 sp² 混成，石墨的碳為 sp³ 混成' },
            { id: 'b', text: '石墨層內碳原子採 sp² 混成並具離域 π 電子而能導電，層間僅靠弱分散力相吸（335 pm）故易滑動' },
            { id: 'c', text: '鑽石導電性極佳，因此用於電晶體電極' },
            { id: 'd', text: '石墨層間是以強共價鍵相連，因此比鑽石堅硬' }
          ],
          correctId: 'b',
          explanation: '鑽石為 sp³ 正四面體三維共價網（鍵角 109.5°），無自由電子故絕緣但極堅硬；石墨為 sp² 層狀六角蜂巢（層內 C–C 142 pm、離域 π 導電），層間相距 335 pm 靠弱分散力結合故質軟可作潤滑劑。'
        },
        {
          id: 'c6-q3',
          question: '為什麼立方氮化硼（Cubic BN）常被視為「人造鑽石級」的耐高溫切削材料，性質與鑽石極為相似？',
          options: [
            { id: 'a', text: '因為 BN 屬於典型的低熔點分子固體' },
            { id: 'b', text: '因為 B 與 N 與 C 具有相同平均價電子數（4 價），形成與鑽石等電子且同為 sp³ 三維共價網的結構' },
            { id: 'c', text: '因為 BN 內部含有自由移動的金屬電子海' },
            { id: 'd', text: '因為 BN 可溶於水且導電性高' }
          ],
          correctId: 'b',
          explanation: 'B（3 價電子）與 N（5 價電子）平均每個原子有 4 顆價電子，與碳（4 價電子）互為等電子體；立方 BN 採 sp³ 三維共價網絡，熔點高達約 2970 °C 且極硬抗高溫氧化。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '概念應用題 · 分子固體與共價網狀固體的熔沸點綜合解析',
          question: '比較下列四種物質的常壓熔點與沸點：苯（C₆H₆：m.p. 5 °C, b.p. 80 °C）、甲苯（C₆H₅CH₃：m.p. −95 °C, b.p. 111 °C）、苯酚（C₆H₅OH：m.p. 43 °C, b.p. 182 °C）、蔗糖（C₁₂H₂₂O₁₁：m.p. 184 °C，高於 200 °C 分解）及石英（SiO₂：m.p. 1710 °C）。(a) 解釋苯酚的熔沸點為何顯著高於苯與甲苯；(b) 為何蔗糖仍屬分子固體卻有高達 184 °C 的熔點？(c) 為何石英熔點比蔗糖高出超過 1500 °C？',
          solution: [
            '(a) 苯與甲苯均為非極性或極弱極性分子，主要靠分散力結合；苯酚接有 −OH 官能基，可形成強大的分子間氫鍵，因此熔點（43 °C）與沸點（182 °C）全面超越苯與甲苯。',
            '(b) 蔗糖分子體積龐大，分散力較強，且每個蔗糖分子具有多達 8 個 −OH 基團，在固態晶體中織成極密集的氫鍵網；雖然熔化仍不需打斷共價鍵，但需克服大量氫鍵，故熔點達 184 °C。',
            '(c) 石英（SiO₂）屬於三維共價網狀固體，熔化時必須打斷遍布整顆晶體的強 Si–O 共價鍵（非弱分子間作用力），因此熔點高達 1710 °C。'
          ]
        }
      ]
    },
    {
      slug: 'c7-semiconductor-led',
      badge: '12-7',
      groupId: 'ionic-covalent-semi',
      titleZh: '半導體、摻雜與 LED',
      titleEn: 'Semiconductors, Doping & LEDs',
      summaryZh: '理解價帶、導帶與能隙（Eg）的週期趨勢，分辨 n 型／p 型摻雜機制，並利用 Eg = hc/λ 計算 LED 發光顏色與太陽能吸收閾值。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c7-learn',
      practiceSectionId: 'ch12-c7-practice',
      flashcards: [
        {
          id: 'fc-band-gap',
          termZh: '價帶、導帶與能隙',
          termEn: 'Valence Band, Conduction Band & Band Gap (Eg)',
          definition: '半導體與絕緣體中，填滿電子的鍵結能帶稱為價帶，空的反鍵結能帶稱為導帶，兩者之間的能量差即為能隙 Eg（通常 > 3.5 eV 屬絕緣體）。',
          example: 'Si（1.11 eV）、Ge（0.67 eV）、GaAs（1.43 eV）、GaN（3.40 eV）皆為半導體；鑽石（5.5 eV）為絕緣體。'
        },
        {
          id: 'fc-doping',
          termZh: 'n 型與 p 型半導體摻雜',
          termEn: 'n-Type & p-Type Semiconductor Doping',
          definition: '在純半導體中摻入微量雜質原子：價電子較多者（如 Si 摻 P）在導帶提供額外電子（n 型）；價電子較少者（如 Si 摻 Al）在價帶產生正電洞（p 型）。',
          example: '在九個九（99.9999999%）純矽中僅摻入 1 ppm 的磷，即可使導電度提升一百萬倍；n 型與 p 型接合即構成二極體與 LED。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '若要在純矽（Si，第 14 族）中摻雜微量元素以製備「n 型半導體」，應選擇下列哪一種元素？',
          options: [
            { id: 'a', text: '鋁（Al，第 13 族）' },
            { id: 'b', text: '鎵（Ga，第 13 族）' },
            { id: 'c', text: '碳（C，第 14 族）' },
            { id: 'd', text: '砷（As，第 15 族）' }
          ],
          correctId: 'd',
          explanation: 'n 型半導體需要摻雜價電子數多於主體的元素。第 15 族的 As 有 5 顆價電子，比 Si 多 1 顆，會進入導帶成為自由移動電子。'
        },
        {
          id: 'c7-q2',
          question: '比較同族或同週期半導體的能隙（Eg）大小：鑽石（C）、矽（Si）、鍺（Ge）與硒化鋅（ZnSe，II–VI 族），下列敘述何者正確？',
          options: [
            { id: 'a', text: '鍵長越長、軌域重疊越弱，能隙越大，所以 Ge > Si > C' },
            { id: 'b', text: '週期越往上鍵長越短、軌域重疊越強，能隙越大（C 5.5 > Si 1.11 > Ge 0.67 eV）；且化合物電負度差越大能隙越大（ZnSe > GaAs）' },
            { id: 'c', text: '所有第 14 族元素的能隙完全相同' },
            { id: 'd', text: '化合物半導體的鍵極性越強，能隙反而越接近零' }
          ],
          correctId: 'b',
          explanation: '決定半導體能隙的兩大週期趨勢：(1) 鍵長越短、軌域重疊越強，能隙越大；(2) 兩元素在週期表水平距離越遠（電負度差越大、鍵極性越強），能隙越大（如 ZnSe 2.58 eV > GaAs 1.43 eV > Ge 0.67 eV）。'
        },
        {
          id: 'c7-q3',
          question: '已知矽（Si）能隙為 1.11 eV（對應閾值波長約 1117 nm），碲化鎘（CdTe）能隙為 1.50 eV（對應閾值波長約 827 nm）。在太陽能電池應用中，只有能量大於或等於能隙的光子才能被吸收，下列何者正確？',
          options: [
            { id: 'a', text: 'Si 只能吸收波長大於 1117 nm 的紅外光' },
            { id: 'b', text: 'CdTe 能吸收的太陽光波長範圍比 Si 更寬' },
            { id: 'c', text: 'Si 能吸收全可見光與部分近紅外光（λ ≤ 1117 nm），吸收光譜範圍較 CdTe 更寬' },
            { id: 'd', text: '兩者皆無法吸收可見光（400–700 nm）' }
          ],
          correctId: 'c',
          explanation: '光子能量 E = hc/λ 與波長成反比。要滿足 E ≥ Eg，波長必須「短於」閾值 λmax = 1239.8 / Eg。Si 的閾值為 1117 nm，比 CdTe 的 827 nm 更長，因此可吸收更多近紅外與全部可見光。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '計算題 · 橘光 LED 半導體固溶體組成設計',
          question: '早期橘光 LED 使用磷化鎵與砷化鎵的固溶體 GaPₓAs₁₋ₓ，發出波長 λ = 590 nm 的橘光。已知 GaP 能隙為 2.26 eV、GaAs 能隙為 1.43 eV，假設能隙隨組成 x 呈線性變化，估算該 LED 所需的組成比例 x。',
          solution: [
            '1. 先由發光波長求所需能隙：Eg = hc / λ = (6.626 × 10⁻³⁴ J·s × 2.998 × 10⁸ m/s) / (590 × 10⁻⁹ m) = 3.367 × 10⁻¹⁹ J。',
            '2. 換算為電子伏特（1 eV = 1.602 × 10⁻¹⁹ J）：Eg = 3.367 / 1.602 ≈ 2.10 eV（或直接用速算式 1239.8 / 590 ≈ 2.10 eV）。',
            '3. 設線性關係 Eg(x) = 2.26x + 1.43(1 − x) = 1.43 + 0.83x = 2.10 eV。',
            '4. 解得 x = (2.10 − 1.43) / 0.83 ≈ 0.81，故組成約為 GaP₀.₈₁As₀.₁₉。'
          ]
        }
      ]
    },
    {
      slug: 'c8-polymer-materials',
      badge: '12-8',
      groupId: 'polymers-nano',
      titleZh: '高分子、結晶度與交聯',
      titleEn: 'Polymers, Crystallinity & Cross-Linking',
      summaryZh: '對比加成與縮合聚合反應、熱塑與熱固性塑膠、支鏈與結晶度對聚乙烯性質的影響，以及橡膠硫化交聯與共軛導電高分子。',
      estimatedMinutes: 7,
      learnSectionId: 'ch12-c8-learn',
      practiceSectionId: 'ch12-c8-practice',
      flashcards: [
        {
          id: 'fc-polymerization',
          termZh: '加成聚合與縮合聚合',
          termEn: 'Addition & Condensation Polymerization',
          definition: '加成聚合透過打開單體的多重鍵（π 鍵）直接相接，無副產物；縮合聚合則在兩個官能基相接時脫去小分子（如 H₂O）。',
          example: '加成聚合：乙烯 → 聚乙烯（PE）；縮合聚合：己二胺 + 己二酸 → 耐綸 6,6 + H₂O。'
        },
        {
          id: 'fc-crystallinity-crosslink',
          termZh: '高分子結晶度與交聯（硫化）',
          termEn: 'Polymer Crystallinity & Cross-Linking',
          definition: '支鏈少的高分子易排列出有序結晶區（結晶度越高，密度、熔點與剛性越高）；在長鏈之間以化學鍵橋接稱為交聯，會使材料更硬、減少滑動。',
          example: 'HDPE 支鏈少、結晶度高於 LDPE；天然橡膠加硫加熱（硫化）形成約 5% 硫橋交聯，成為富彈性的輪胎橡膠。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '電木（Bakelite）是早期電器常用的熱固性絕緣塑膠，受熱後無法重新熔融塑形且質地堅硬，其最主要原因是什麼？',
          options: [
            { id: 'a', text: '它是由單一低分子量單體直接構成' },
            { id: 'b', text: '高分子長鏈之間具有廣泛的化學交聯（Cross-linking）' },
            { id: 'c', text: '它的碳骨架含有大量離域 π 電子' },
            { id: 'd', text: '它屬於金屬間化合物' }
          ],
          correctId: 'b',
          explanation: '熱固性塑膠（Thermosets）在成型過程中於高分子長鏈間形成大量不可逆的化學交聯鍵，使結構鎖死無法再受熱軟化重塑。'
        },
        {
          id: 'c8-q2',
          question: '下列常見塑膠與纖維中，哪一種是透過「縮合聚合（Condensation polymerization）」反應，在生成主鏈時同時脫去水分子（H₂O）製得？',
          options: [
            { id: 'a', text: '聚乙烯（PE，#2 HDPE / #4 LDPE）' },
            { id: 'b', text: '聚丙烯（PP，#5）' },
            { id: 'c', text: '聚氯乙烯（PVC，#3）' },
            { id: 'd', text: '聚對苯二甲酸乙二酯（PET，#1 寶特瓶）與耐綸 6,6' }
          ],
          correctId: 'd',
          explanation: 'PE、PP、PVC 皆是由烯類單體打開雙鍵（π 鍵）進行「加成聚合」，100% 原子進入主鏈無副產物。PET 與耐綸 6,6 主鏈含 O 或 N，由雙官能基單體進行「縮合聚合」並脫去 H₂O。'
        },
        {
          id: 'c8-q3',
          question: '保鮮膜（LDPE）與牛奶瓶（HDPE）同為乙烯聚合物，但 HDPE 的密度、熔點與剛性都明顯高於 LDPE，其根本結構原因為何？',
          options: [
            { id: 'a', text: 'HDPE 的主鏈幾乎沒有支鏈，長鏈能更緊密整齊排列，結晶度較高' },
            { id: 'b', text: 'LDPE 含有大量硫橋交聯鍵' },
            { id: 'c', text: 'HDPE 屬於共價網狀固體' },
            { id: 'd', text: 'LDPE 透過縮合聚合生成，主鏈較短' }
          ],
          correctId: 'a',
          explanation: '支鏈少的高密度聚乙烯（HDPE）分子鏈容易整齊堆積形成高結晶區，分子間分散力總和增強，使密度（約 0.96 g/cm³）、熔點（約 133 °C）與剛性皆高於支鏈較多的 LDPE。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '計算題 · 導電高分子聚乙炔的整合分析',
          question: '導電高分子聚乙炔 —[CH=CH]ₙ— 可由乙炔氣體（C₂H₂，26.0 g/mol）聚合製得。(a) 說明乙炔與聚乙炔中碳原子的混成軌域與幾何形狀；(b) 計算 298 K、101.3 kPa 下 5.00 L 乙炔完全聚合（100% 產率）可得多少克聚乙炔？(c) 已知平均鍵能 C≡C = 839、C=C = 614、C–C = 348 kJ/mol，判斷聚合為吸熱或放熱？(d) 若該樣本最長吸收波長為 650 nm，其能隙為多少 eV？',
          solution: [
            '(a) 乙炔中每個碳接 1 個單鍵與 1 個參鍵（2 個電子域），為 sp 混成、直線形（180°）；聚乙炔中每個碳具 3 個電子域，為 sp² 混成、平面三角形（120°）。',
            '(b) 由理想氣體方程式 n = PV / (RT) = (101.3 kPa × 5.00 × 10⁻³ m³) / (8.314 × 298) = 0.204 mol。加成聚合無副產物，依質量守恆可得 0.204 mol × 26.0 g/mol = 5.32 g 聚乙炔。',
            '(c) 每聚合 1 莫耳單體，斷開 1 個 C≡C 鍵並生成 1 個 C=C 與 1 個 C–C 鍵：ΔH = 839 − (614 + 348) = −123 kJ/mol，為放熱反應。',
            '(d) 最長吸收波長對應最低激發能量即能隙：Eg = 1239.8 eV·nm / 650 nm ≈ 1.91 eV。'
          ]
        },
        {
          id: 'c8-p2',
          label: '實驗設計題 · 如何證明高分子真的是共價長鏈而非小分子團塊？',
          question: '1920 年代初期，不少化學家懷疑塑膠並非共價鍵串聯的巨分子，而只是靠弱分子間作用力黏在一起的小分子團塊。請設計一組實驗，證明高分子（如聚苯乙烯或聚乙烯）確實是由強共價鍵組成的真正巨分子。',
          solution: [
            '1. 稀釋溶液依數性質測試（滲透壓或凝固點下降）：將高分子溶於良溶劑並高度稀釋。若它只是靠弱作用力聚集的小分子團塊，稀釋後會解離成大量小分子而產生極高的滲透壓；實際測得滲透壓極小，證明即使在極稀溶液中它仍維持高達 10⁴–10⁶ u 的完整單一巨分子。',
            '2. 溫度與黏度測試：在加熱或加入良溶劑後，溶液依然維持高黏度（長鏈相互纏繞），且不會像小分子團塊一樣迅速瓦解成低黏度小分子溶液。',
            '3. 化學反應驗證（如氫化反應）：對天然橡膠的雙鍵進行催化氫化後，高分子依然保持極高分子量與高黏度，證明骨架是由穩固的 C–C 共價鍵相連，而非脆弱的分子間作用力。'
          ]
        }
      ]
    },
    {
      slug: 'c9-nanomaterials',
      badge: '12-9',
      groupId: 'polymers-nano',
      titleZh: '奈米材料與低維度碳',
      titleEn: 'Nanomaterials & Low-Dimensional Carbon',
      summaryZh: '掌握量子點粒徑與能隙的量子侷限效應、奈米金屬與沸石微孔離子交換，並比較 0D C₆₀、1D 奈米碳管與 2D 石墨烯。',
      estimatedMinutes: 6,
      learnSectionId: 'ch12-c9-learn',
      practiceSectionId: 'ch12-c9-practice',
      flashcards: [
        {
          id: 'fc-quantum-dot-nanocarbon',
          termZh: '量子點與低維度奈米碳',
          termEn: 'Quantum Dots & Low-Dimensional Nanocarbons',
          definition: '粒徑 1–10 nm 的半導體奈米晶粒稱為量子點，粒徑越小能隙越大（發光藍移）；sp² 碳則可形成 0D 巴克球（C₆₀）、1D 奈米碳管與 2D 石墨烯。',
          example: 'CdSe 量子點從 7 nm（紅光，2.0 eV）縮小到 2 nm（藍光，2.7 eV）可調出整道彩虹；石墨烯為零能隙半金屬。'
        },
        {
          id: 'c9-fc-2',
          termZh: '奈米尺度效應與沸石（Zeolites）',
          termEn: 'Nanoscale Effects & Porous Zeolites',
          definition: '物質尺寸進入 1–100 nm 時，極高的比表面積會使金屬熔點下降並出現催化活性；沸石為微孔（< 2 nm）矽鋁酸鹽晶體，可作為分子篩與離子交換海綿。',
          example: '2–3 nm 的奈米金具高催化活性；鈉型沸石可軟化硬水（交換 Ca²⁺/Mg²⁺）及吸附放射性 Cs⁺。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '大塊硫化鋅（ZnS）晶體在紫外光照射下會發出波長 340 nm 的紫外螢光。如果將 ZnS 做成奈米量子點，有可能讓它改發「可見光（400–700 nm）」嗎？',
          options: [
            { id: 'a', text: '可以，因為粒徑縮小會使能隙變小、波長變長' },
            { id: 'b', text: '不可能，因為粒徑縮小會使能隙變大，發射波長只會比 340 nm 更短（更偏向深紫外）' },
            { id: 'c', text: '可以，只要在真空中照射紅外光即可' },
            { id: 'd', text: '不可能，因為奈米尺度下半導體不再發光' }
          ],
          correctId: 'b',
          explanation: '量子侷限效應使粒徑越小的量子點能隙越大、發射光子能量越高、波長越短（藍移）。340 nm 已比可見光短，縮小粒徑只會移向更短波長，無法移入可見光區。'
        },
        {
          id: 'c9-q2',
          question: '比較 sp² 碳組成的 0D 巴克球（C₆₀）、1D 奈米碳管（CNT）與 2D 石墨烯，下列敘述何者「正確」？',
          options: [
            { id: 'a', text: 'C₆₀ 像鑽石一樣是無限延伸的共價網狀固體，完全不溶於任何溶劑' },
            { id: 'b', text: '奈米碳管必須摻雜磷或鋁，才能變成半導體' },
            { id: 'c', text: 'C₆₀ 為具明確分子量（720 u）的獨立分子而可溶於有機溶劑；石墨烯則是零能隙半金屬，單層即能導電導熱' },
            { id: 'd', text: '石墨烯中的碳原子採 sp³ 正四面體混成' }
          ],
          correctId: 'c',
          explanation: 'C₆₀ 由 12 個五邊形與 20 個六邊形組成獨立分子（分子量 720 u），可溶於有機溶劑；奈米碳管不需摻雜，僅靠捲曲方向即可決定為金屬或半導體；石墨烯為單層 sp² 六角蜂巢網，屬零能隙半金屬。'
        },
        {
          id: 'c9-q3',
          question: '下列關於奈米金顆粒與微孔沸石（Zeolite，如 ZSM-5）特性的敘述，何者正確？',
          options: [
            { id: 'a', text: '黃金無論大小在室溫下皆絕對惰性且熔點不變' },
            { id: 'b', text: '粒徑縮小至 2–3 nm 時，奈米金因表面原子比例暴增而展現出高催化活性；沸石則具 < 2 nm 的微孔，可用於軟化硬水與吸附 Cs⁺' },
            { id: 'c', text: '沸石屬於孔徑大於 1 mm 的巨孔海綿，沒有離子交換能力' },
            { id: 'd', text: '奈米顆粒越小，表面積對體積比越小' }
          ],
          correctId: 'b',
          explanation: '奈米化會大幅增加表面積／體積比，小於 20 nm 的金顆粒熔點下降，2–3 nm 時轉為高活性催化劑；沸石屬於微孔材料（< 2 nm），具優異的離子交換能力，可用高濃度 Na⁺ 沖洗再生。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '計算題 · 奈米金球原子數與 X 射線繞射計算',
          question: '(a) 黃金採 FCC 晶格，晶胞邊長 a = 408 pm。一顆直徑 20.0 nm 的奈米金球大約含有多少顆金原子？(b) 若以波長 154 pm 的 X 射線照射矽晶體，在一級繞射（n = 1）測得繞射角 θ = 14.22°，晶面間距 d 為何？若換成晶胞較大的鍺（Ge）晶體，繞射角會變大還是變小？',
          solution: [
            '(a) 球半徑 r = 10.0 nm = 10,000 pm，球體積 V球 = (4/3)πr³ = 4.189 × 10¹² pm³；單一晶胞體積 V晶胞 = (408 pm)³ = 6.792 × 10⁷ pm³。晶胞數 = V球 / V晶胞 ≈ 6.167 × 10⁴ 個，乘以 FCC 每晶胞 4 顆原子，共約 2.47 × 10⁵ 顆金原子。',
            '(b) 依布拉格定律 d = nλ / (2 sin θ) = 154 pm / (2 × sin 14.22°) = 154 / (2 × 0.2456) ≈ 313.5 pm。',
            '鍺的原子半徑與晶面間距 d 皆大於矽；固定波長下 sin θ = λ / (2d)，d 越大則繞射角 θ 越小。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch12-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '【綜合 12-1 & 12-6】將石英（SiO₂ 結晶）、玻璃（SiO₂ 非晶質）、鑽石（C）與乾冰（CO₂）四種固體置於室溫，下列比較何者正確？',
      options: [
        { id: 'a', text: '乾冰熔點最高，因為 C=O 共價鍵極強' },
        { id: 'b', text: '石英與玻璃化學式相同，但石英具長程秩序故密度較高且熔點明確' },
        { id: 'c', text: '鑽石與石英在熔融態皆可良好導電' },
        { id: 'd', text: '玻璃屬於離子固體，因此敲擊會脆裂' }
      ],
      correctId: 'b',
      explanation: '乾冰為分子固體（熔點極低，常壓昇華）；鑽石與石英為共價網狀絕緣體；玻璃是非晶質 SiO₂，缺乏長程秩序故堆積較鬆散（2.2 vs 2.65 g/cm³）且加熱逐漸軟化。'
    },
    {
      id: 'rev-q2',
      question: '【綜合 12-2 & 12-3】使用銅靶 X 射線（λ = 154 pm）分別對矽（Si）與晶面間距較大的鍺（Ge）進行一級繞射（n = 1），已知 Si 的繞射角 θ = 14.22°。關於晶面間距 d 與 Ge 的繞射角，下列何者正確？',
      options: [
        { id: 'a', text: 'Si 的 d ≈ 313.5 pm；Ge 的繞射角小於 14.22°' },
        { id: 'b', text: 'Si 的 d ≈ 627 pm；Ge 的繞射角大於 14.22°' },
        { id: 'c', text: 'Si 的 d ≈ 156.8 pm；Ge 的繞射角等於 14.22°' },
        { id: 'd', text: 'Si 的 d ≈ 313.5 pm；Ge 的繞射角大於 14.22°' }
      ],
      correctId: 'a',
      explanation: '依布拉格定律 d = λ / (2 sin θ) = 154 / (2 × sin 14.22°) ≈ 313.5 pm。Ge 晶胞較大、d 較大，固定 λ 下 sin θ 與 d 成反比，故繞射角小於 14.22°。'
    },
    {
      id: 'rev-q3',
      question: '【綜合 12-3】已知銅（Cu）採面心立方（FCC / ccp）結構結晶，X 射線測得其晶胞邊長 a = 361 pm。銅的原子半徑 r 與晶胞堆積效率最接近何者？',
      options: [
        { id: 'a', text: 'r ≈ 181 pm；堆積效率 52.4%' },
        { id: 'b', text: 'r ≈ 156 pm；堆積效率 68.0%' },
        { id: 'c', text: 'r ≈ 128 pm；堆積效率 74.0%' },
        { id: 'd', text: 'r ≈ 104 pm；堆積效率 74.0%' }
      ],
      correctId: 'c',
      explanation: 'FCC 原子沿面對角線相切，4r = √2 a ⇒ r = 361 / (2√2) ≈ 127.6 pm ≈ 128 pm；堆積效率固定為 74.0%。'
    },
    {
      id: 'rev-q4',
      question: '【綜合 12-4】下列關於金屬合金分類與過渡金屬能帶性質的配對，何者「錯誤」？',
      options: [
        { id: 'a', text: '18K 黃金（75 mass% Au + Ag/Cu）：置換型合金' },
        { id: 'b', text: '碳鋼（Fe 含微量小半徑 C）：間隙型合金' },
        { id: 'c', text: 'Ni₃Al 渦輪葉片材料：金屬間化合物' },
        { id: 'd', text: '第 12 族的 Hg 熔點極低，是因為鍵結能帶電子數太少' }
      ],
      correctId: 'd',
      explanation: '第 12 族（Zn、Cd、Hg）的熔點低並非電子數太少，而是因為 d 軌域的「鍵結」與「反鍵結」能帶幾乎全滿，淨鍵結強度被反鍵結電子大幅抵消所致。'
    },
    {
      id: 'rev-q5',
      question: '【綜合 12-5】已知碘化銣（RbI）採 NaCl 型結構（Z = 4，r(Rb⁺) = 166 pm，r(I⁻) = 206 pm），而螢石（CaF₂）中每個 Ca²⁺ 的配位數為 8。請問 RbI 的晶胞邊長 a 與 CaF₂ 中 F⁻ 的配位數依序為何？',
      options: [
        { id: 'a', text: 'a = 372 pm；CN(F⁻) = 8' },
        { id: 'b', text: 'a = 744 pm；CN(F⁻) = 4' },
        { id: 'c', text: 'a = 744 pm；CN(F⁻) = 16' },
        { id: 'd', text: 'a = 429 pm；CN(F⁻) = 4' }
      ],
      correctId: 'b',
      explanation: 'NaCl 型離子沿晶胞稜邊相切，a = 2(r₊ + r₋) = 2 × (166 + 206) = 744 pm。CaF₂ 滿足 (1/2) = CN(F⁻) / 8 ⇒ CN(F⁻) = 4。'
    },
    {
      id: 'rev-q6',
      question: '【綜合 12-6】在下列物質中：(1) 石墨 (2) 鑽石 (3) 立方氮化硼 BN (4) 硫 S₈，哪些屬於熔點高於 2500 °C 的共價網狀固體？',
      options: [
        { id: 'a', text: '只有 (2)' },
        { id: 'b', text: '只有 (1) 與 (2)' },
        { id: 'c', text: '(1)、(2) 與 (3)' },
        { id: 'd', text: '全部四種皆是' }
      ],
      correctId: 'c',
      explanation: '石墨（~3600 °C）、鑽石（3550 °C）與立方 BN（~2970 °C）皆為共價網狀固體；S₈ 是由環狀八原子分子組成的分子固體（熔點僅約 115 °C）。'
    },
    {
      id: 'rev-q7',
      question: '【綜合 12-7】已知磷化鎵（GaP）能隙為 2.26 eV，砷化鎵（GaAs）能隙為 1.43 eV（速算 λ ≈ 1239.8 / Eg nm）。兩者各別對應的發光光譜區間為何？且在純矽中摻入微量硼（B，第 13 族）屬於何種半導體？',
      options: [
        { id: 'a', text: 'GaP 綠光（約 549 nm）、GaAs 紅外光（約 867 nm）；Si 摻 B 為 p 型半導體' },
        { id: 'b', text: 'GaP 紅外光、GaAs 紫藍光；Si 摻 B 為 n 型半導體' },
        { id: 'c', text: 'GaP 紫外光、GaAs 綠光；Si 摻 B 為 p 型半導體' },
        { id: 'd', text: '兩者皆發紅光；Si 摻 B 為本質半導體' }
      ],
      correctId: 'a',
      explanation: 'GaP：1239.8 / 2.26 ≈ 549 nm（綠光）；GaAs：1239.8 / 1.43 ≈ 867 nm（紅外光）。第 13 族的 B 比第 14 族的 Si 少 1 顆價電子，會在價帶形成正電洞，屬於 p 型半導體。'
    },
    {
      id: 'rev-q8',
      question: '【綜合 12-7 & 12-9】將能隙為 1.72 eV 的塊材 CdSe 半導體製成直徑 2.0 nm 的量子點後，能隙升至 2.70 eV。此過程對其發光顏色造成的改變為何？',
      options: [
        { id: 'a', text: '由深紅光（約 721 nm）轉變為藍光（約 459 nm），發生藍移' },
        { id: 'b', text: '由藍光轉變為紅外光，發生紅移' },
        { id: 'c', text: '能隙變大但波長保持不變' },
        { id: 'd', text: '會從半導體變成零能隙金屬' }
      ],
      correctId: 'a',
      explanation: '塊材 CdSe：1239.8 / 1.72 ≈ 721 nm（深紅光，近紅外邊緣）；2.0 nm 量子點：1239.8 / 2.70 ≈ 459 nm（藍光）。粒徑縮小因量子侷限效應導致能隙增大、波長變短（藍移）。'
    },
    {
      id: 'rev-q9',
      question: '【綜合 12-8】關於高分子結構與性質調控，下列敘述何者「正確」？',
      options: [
        { id: 'a', text: '將聚乙烯的結晶度由 55% 提高至 85%，其熔點、密度與剛性皆會上升' },
        { id: 'b', text: '天然橡膠硫化加入約 5% 硫橋交聯後，會變得像玻璃一樣完全無法拉伸' },
        { id: 'c', text: '所有共軛高分子（如聚乙炔）都是絕緣體' },
        { id: 'd', text: '熱固性塑膠可透過反覆加熱熔融來進行物理重塑回收' }
      ],
      correctId: 'a',
      explanation: '結晶度越高，長鏈堆積越緊密，聚乙烯的熔點（109→133 °C）、密度（0.92→0.96 g/cm³）與剛性皆顯著提高。5% 硫橋交聯恰好使橡膠具彈性；聚乙炔具交替單雙鍵能離域導電；熱固性塑膠因交聯鎖死不能再熔融重塑。'
    },
    {
      id: 'rev-q10',
      question: '【綜合 12-2 & 12-9】石墨烯是由單層 sp² 碳原子構成的二維六角蜂巢晶體。若以晶體學觀點描述石墨烯，其二維晶格與基元（Motif）為何？又它與 C₆₀ 富勒烯的維度分類依序為何？',
      options: [
        { id: 'a', text: '正方晶格 + 1 碳原子基元；1D 與 0D' },
        { id: 'b', text: '六方晶格 + 雙碳原子基元；2D 與 0D' },
        { id: 'c', text: '六方晶格 + 6 碳原子基元；3D 與 2D' },
        { id: 'd', text: '五方晶格 + 雙碳原子基元；2D 與 1D' }
      ],
      correctId: 'b',
      explanation: '石墨烯屬於二維（2D）材料，可由六方二維晶格（夾角 120° 的平行四邊形晶胞）搭配「2 顆碳原子基元」拼貼並跨晶胞共價成鍵而成；C₆₀ 則是零維（0D）獨立球形奈米分子。'
    }
  ]
}
