import type { ChapterAssessmentData } from './types'

export const CH12_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch12',
  eyebrow: '自我評量 · 核心字卡、隨堂測驗與進階習題',
  title: '固體與現代材料總複習',
  flashcards: [
    {
      id: 'fc-crystalline-amorphous',
      termZh: '結晶固體 vs. 非晶質固體',
      termEn: 'Crystalline vs. Amorphous Solids',
      definition: '結晶固體的微粒具長程週期性規則排列，具平整晶面與明確熔點；非晶質固體缺乏長程秩序，受熱時在一段溫度區間內逐漸軟化。',
      example: '結晶：石英（SiO₂，2.65 g/cm³）、食鹽、鑽石；非晶質：玻璃（SiO₂，2.2 g/cm³）、黑曜石、橡膠。'
    },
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
    },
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
    },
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
    },
    {
      id: 'fc-ionic-radius-ratio',
      termZh: '離子半徑比與配位數定律',
      termEn: 'Ionic Radius Ratio & Stoichiometry Law',
      definition: '1:1 離子晶體隨 r₊/r₋ 縮小，配位數依序由 8（CsCl）降至 6（NaCl）再降至 4（ZnS）；計量比滿足 (陽離子數/陰離子數) = (陰離子 CN / 陽離子 CN)。',
      example: 'MgF₂（金紅石結構）中 Mg²⁺ 配位數為 6，因此 F⁻ 的配位數必為 6 × (1/2) = 3。'
    },
    {
      id: 'fc-covalent-network',
      termZh: '共價網狀固體',
      termEn: 'Covalent-Network Solids',
      definition: '原子以強共價鍵延伸串聯成連續的巨型網絡，因此熔點極高、質地堅硬且難溶於水。',
      example: '鑽石（sp³ 三維網，絕緣、3550 °C）、石墨（sp² 層狀，層內離域 π 導電）、石英（SiO₂）、立方氮化硼（BN）。'
    },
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
      example: '在九個九純矽中僅摻入 1 ppm 的磷，即可使導電度提升一百萬倍；n 型與 p 型接合即構成二極體與 LED。'
    },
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
    },
    {
      id: 'fc-quantum-dot-nanocarbon',
      termZh: '量子點與低維度奈米碳',
      termEn: 'Quantum Dots & Low-Dimensional Nanocarbons',
      definition: '粒徑 1–10 nm 的半導體奈米晶粒稱為量子點，粒徑越小能隙越大（發光藍移）；sp² 碳則可形成 0D 巴克球（C₆₀）、1D 奈米碳管與 2D 石墨烯。',
      example: 'CdSe 量子點從 7 nm（紅光，2.0 eV）縮小到 2 nm（藍光，2.7 eV）可調出整道彩虹；石墨烯為零能隙半金屬。'
    }
  ],
  quizQuestions: [
    {
      id: 'q1',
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
      id: 'q2',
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
      id: 'q3',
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
      id: 'q4',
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
      id: 'q5',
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
      id: 'q6',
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
      id: 'q7',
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
      id: 'q8',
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
      id: 'q9',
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
      id: 'q10',
      question: '大塊硫化鋅（ZnS）晶體在紫外光照射下會發出波長 340 nm 的紫外螢光。如果將 ZnS 做成奈米量子點，有可能讓它改發「可見光（400–700 nm）」嗎？',
      options: [
        { id: 'a', text: '可以，因為粒徑縮小會使能隙變小、波長變長' },
        { id: 'b', text: '不可能，因為粒徑縮小會使能隙變大，發射波長只會比 340 nm 更短（更偏向深紫外）' },
        { id: 'c', text: '可以，只要在真空中照射紅外光即可' },
        { id: 'd', text: '不可能，因為奈米尺度下半導體不再發光' }
      ],
      correctId: 'b',
      explanation: '量子侷限效應使粒徑越小的量子點能隙越大、發射光子能量越高、波長越短（藍移）。340 nm 已比可見光短，縮小粒徑只會移向更短波長，無法移入可見光區。'
    }
  ],
  problems: [
    {
      id: 'prob-1',
      label: '題目 1 · 面心立方金屬鋁的晶胞邊長與密度推算',
      question: '鋁金屬（Al，莫耳質量 26.98 g/mol）採面心立方（FCC）結構結晶，原子半徑 r = 143 pm。(a) 每個晶胞含幾顆鋁原子？配位數為何？(b) 估算晶胞邊長 a（pm）。(c) 計算鋁的理論密度（g/cm³）。',
      solution: [
        '(a) 面心立方（FCC）有 8 個頂點與 6 個面心：Z = 8 × (1/8) + 6 × (1/2) = 4 顆鋁原子；其與立方最密堆積等價，配位數 CN = 12。',
        '(b) FCC 原子沿面對角線相切，面對角線長度 = 4r = √2 a，因此 a = 2√2 r = 2 × 1.4142 × 143 pm ≈ 404.5 pm（4.045 × 10⁻⁸ cm）。',
        '(c) 晶胞體積 V = a³ = (4.045 × 10⁻⁸ cm)³ = 6.618 × 10⁻²³ cm³；晶胞質量 m = (4 × 26.98 g/mol) / (6.022 × 10²³ mol⁻¹) = 1.792 × 10⁻²² g。',
        '理論密度 ρ = m / V = (1.792 × 10⁻²² g) / (6.618 × 10⁻²³ cm³) ≈ 2.71 g/cm³（與實驗值 2.70 g/cm³ 幾乎完全吻合！）。'
      ]
    },
    {
      id: 'prob-2',
      label: '題目 2 · 離子晶體氯化銫（CsCl）的邊長與密度',
      question: '氯化銫（CsCl，莫耳質量 168.36 g/mol）採簡單立方晶格（每個晶胞含 1 個 Cs⁺ 與 1 個 Cl⁻），且離子沿「體對角線」相切。已知離子半徑 r(Cs⁺) = 181 pm、r(Cl⁻) = 167 pm，估算 CsCl 的晶胞邊長 a 與理論密度（g/cm³）。',
      solution: [
        '1. 體對角線長度為 √3 a，且沿體對角線依序經過半徑 r(Cl⁻) + 直徑 2r(Cs⁺) + 半徑 r(Cl⁻) = 2(r₊ + r₋)。',
        '2. 代入離子半徑：√3 a = 2 × (181 + 167) pm = 696 pm → a = 696 / √3 ≈ 401.8 pm（4.018 × 10⁻⁸ cm）。',
        '3. 晶胞體積 V = (4.018 × 10⁻⁸ cm)³ = 6.489 × 10⁻²³ cm³；晶胞質量 m = 168.36 / (6.022 × 10²³) = 2.796 × 10⁻²² g。',
        '4. 理論密度 ρ = m / V = (2.796 × 10⁻²² g) / (6.489 × 10⁻²³ cm³) ≈ 4.31 g/cm³。'
      ]
    },
    {
      id: 'prob-3',
      label: '題目 3 · 橘光 LED 半導體固溶體組成設計',
      question: '早期橘光 LED 使用磷化鎵與砷化鎵的固溶體 GaPₓAs₁₋ₓ，發出波長 λ = 590 nm 的橘光。已知 GaP 能隙為 2.26 eV、GaAs 能隙為 1.43 eV，假設能隙隨組成 x 呈線性變化，估算該 LED 所需的組成比例 x。',
      solution: [
        '1. 先由發光波長求所需能隙：Eg = hc / λ = (6.626 × 10⁻³⁴ J·s × 2.998 × 10⁸ m/s) / (590 × 10⁻⁹ m) = 3.367 × 10⁻¹⁹ J。',
        '2. 換算為電子伏特（1 eV = 1.602 × 10⁻¹⁹ J）：Eg = 3.367 / 1.602 ≈ 2.10 eV（或直接用速算式 1239.8 / 590 ≈ 2.10 eV）。',
        '3. 設線性關係 Eg(x) = 2.26x + 1.43(1 − x) = 1.43 + 0.83x = 2.10 eV。',
        '4. 解得 x = (2.10 − 1.43) / 0.83 ≈ 0.81，故組成約為 GaP₀.₈₁As₀.₁₉。'
      ]
    },
    {
      id: 'prob-4',
      label: '題目 4 · 導電高分子聚乙炔的整合分析',
      question: '導電高分子聚乙炔 —[CH=CH]ₙ— 可由乙炔氣體（C₂H₂，26.0 g/mol）聚合製得。(a) 說明乙炔與聚乙炔中碳原子的混成軌域與幾何形狀；(b) 計算 298 K、101.3 kPa 下 5.00 L 乙炔完全聚合（100% 產率）可得多少克聚乙炔？(c) 已知平均鍵能 C≡C = 839、C=C = 614、C–C = 348 kJ/mol，判斷聚合為吸熱或放熱？(d) 若該樣本最長吸收波長為 650 nm，其能隙為多少 eV？',
      solution: [
        '(a) 乙炔中每個碳接 1 個單鍵與 1 個參鍵（2 個電子域），為 sp 混成、直線形（180°）；聚乙炔中每個碳具 3 個電子域，為 sp² 混成、平面三角形（120°）。',
        '(b) 由理想氣體方程式 n = PV / (RT) = (101.3 kPa × 5.00 × 10⁻³ m³) / (8.314 × 298) = 0.204 mol。加成聚合無副產物，依質量守恆可得 0.204 mol × 26.0 g/mol = 5.32 g 聚乙炔。',
        '(c) 每聚合 1 莫耳單體，斷開 1 個 C≡C 鍵並生成 1 個 C=C 與 1 個 C–C 鍵：ΔH = 839 − (614 + 348) = −123 kJ/mol，為放熱反應。',
        '(d) 最長吸收波長對應最低激發能量即能隙：Eg = 1239.8 eV·nm / 650 nm ≈ 1.91 eV。'
      ]
    },
    {
      id: 'prob-5',
      label: '題目 5 · 奈米金球原子數與 X 射線繞射計算',
      question: '(a) 黃金採 FCC 晶格，晶胞邊長 a = 408 pm。一顆直徑 20.0 nm 的奈米金球大約含有多少顆金原子？(b) 若以波長 154 pm 的 X 射線照射矽晶體，在一級繞射（n = 1）測得繞射角 θ = 14.22°，晶面間距 d 為何？若換成晶胞較大的鍺（Ge）晶體，繞射角會變大還是變小？',
      solution: [
        '(a) 球半徑 r = 10.0 nm = 10,000 pm，球體積 V球 = (4/3)πr³ = 4.189 × 10¹² pm³；單一晶胞體積 V晶胞 = (408 pm)³ = 6.792 × 10⁷ pm³。晶胞數 = V球 / V晶胞 ≈ 6.167 × 10⁴ 個，乘以 FCC 每晶胞 4 顆原子，共約 2.47 × 10⁵ 顆金原子。',
        '(b) 依布拉格定律 d = nλ / (2 sin θ) = 154 pm / (2 × sin 14.22°) = 154 / (2 × 0.2456) ≈ 313.5 pm。',
        '鍺的原子半徑與晶面間距 d 皆大於矽；固定波長下 sin θ = λ / (2d)，d 越大則繞射角 θ 越小。'
      ]
    },
    {
      id: 'prob-6',
      label: '題目 6 · 實驗設計：如何證明高分子真的是共價長鏈而非小分子團塊？',
      question: '1920 年代初期，不少化學家懷疑塑膠並非共價鍵串聯的巨分子，而只是靠弱分子間作用力黏在一起的小分子團塊。請設計一組實驗，證明高分子（如聚苯乙烯或聚乙烯）確實是由強共價鍵組成的真正巨分子。',
      solution: [
        '1. 稀釋溶液依數性質測試（滲透壓或凝固點下降）：將高分子溶於良溶劑並高度稀釋。若它只是靠弱作用力聚集的小分子團塊，稀釋後會解離成大量小分子而產生極高的滲透壓；實際測得滲透壓極小，證明即使在極稀溶液中它仍維持高達 10⁴–10⁶ u 的完整單一巨分子。',
        '2. 溫度與黏度測試：在加熱或加入良溶劑後，溶液依然維持高黏度（長鏈相互纏繞），且不會像小分子團塊一樣迅速瓦解成低黏度小分子溶液。',
        '3. 化學反應驗證（如氫化反應）：對天然橡膠的雙鍵進行催化氫化後，高分子依然保持極高分子量與高黏度，證明骨架是由穩固的 C–C 共價鍵相連，而非脆弱的分子間作用力。'
      ]
    }
  ]
}
