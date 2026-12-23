import type { ChapterConceptMap } from './types'

export const CH22_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 22,
  chapterKey: 'ch22',
  partLabel: 'Part V · Nuclear, Descriptive & Biological · Chapter 22',
  titleZh: '非金屬化學',
  subtitleEn: 'Chemistry of the Nonmetals',
  introStory:
    '從我們呼吸的氧氣與氮氣、構成生命的碳與磷、淨水消毒的氯，到智慧手機晶片裡超高純度的矽與隔熱玻璃中的硼，日常生活幾乎被非金屬與類金屬元素包圍。本章將帶你由右向左橫跨週期表，用鍵能、氧化態、酸鹼性與幾何結構串起各族非金屬的脾氣與應用。',
  groups: [
    {
      id: 'g1-trends-h-halogens',
      labelZh: '週期趨勢、氫與第 17–18 族',
      labelEn: 'Periodic Trends, Hydrogen & Groups 17–18',
      descriptionZh: '理解第二週期 π 鍵優勢、氫同位素與氫化物，以及鈍氣與鹵素的氧化力與幾何規律。',
      color: 'teal'
    },
    {
      id: 'g2-group16-15',
      labelZh: '氧族與氮族元素（第 15–16 族）',
      labelEn: 'Oxygen, Sulfur, Nitrogen & Phosphorus',
      descriptionZh: '比較氧與臭氧、氧化物酸鹼趨勢、硫酸製程、氮的九種氧化態與磷的含氧酸縮合。',
      color: 'amber'
    },
    {
      id: 'g3-group14-13',
      labelZh: '碳族元素與硼（第 13–14 族）',
      labelEn: 'Carbon, Silicon & Boron',
      descriptionZh: '從無機碳與碳化物出發，探索矽酸鹽共用頂點幾何結構、玻璃矽膠與缺電子硼烷化學。',
      color: 'emerald'
    }
  ],
  concepts: [
    // =========================================================================
    // 22-1
    // =========================================================================
    {
      slug: 'c1-periodic-trends-reactions',
      badge: '22-1',
      groupId: 'g1-trends-h-halogens',
      titleZh: '非金屬週期趨勢與 π 鍵差異',
      titleEn: 'Periodic Trends & π-Bonding Differences',
      summaryZh: '解釋第二週期非金屬與較重同族元素在配位數與 π 鍵強度上的核心差異，並預測燃燒與質子轉移產物。',
      estimatedMinutes: 7,
      learnSectionId: 'ch22-c1-learn',
      practiceSectionId: 'ch22-c1-practice',
      flashcards: [
        {
          id: 'ch22-fc-1',
          termZh: '價殼層擴張',
          termEn: 'Valence-Shell Expansion',
          definition: '第三週期及以下元素因原子體積較大且具有可參與成鍵的 d 軌域空間，能容納超過八隅體（超過 4 個鍵結鄰居）的電子；第二週期非金屬則受限於八隅體與原子尺寸。',
          example: '氮最多形成 NCl₃，而同族的磷可形成 PCl₅；矽可形成 SiF₆²⁻，碳則不行。'
        },
        {
          id: 'ch22-fc-2',
          termZh: '第二週期 π 鍵優勢',
          termEn: 'Period 2 π-Bonding',
          definition: '第二週期小原子（C、N、O）的核間距短，p 軌域側向重疊非常緊密，容易形成穩定的雙鍵與參鍵；第三週期以下原子半徑大，π 鍵顯著較弱，傾向形成單鍵網狀或環狀結構。',
          example: 'CO₂ 是含 C=O 雙鍵的氣體分子，而 SiO₂ 則是全由 Si–O 單鍵構成的石英固體。'
        },
        {
          id: 'ch22-fc-3',
          termZh: '強鹼性負離子的水解',
          termEn: 'Proton-Transfer Hydrolysis',
          definition: '若某布忍斯特酸極弱（如 H₂、NH₃、CH₄），其共軛鹼（H⁻、N³⁻、CH₃⁻）便是極強鹼，遇水會立即奪取 H⁺ 釋出 OH⁻ 與對應氫化物。',
          example: 'Mg₃N₂(s) + 6 H₂O(l) → 2 NH₃(g) + 3 Mg(OH)₂(s)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '為什麼 CO₂ 在室溫下是氣體分子，而同族的 SiO₂ 卻是堅硬的高熔點固體？',
          options: [
            { id: 'a', text: '矽的電負度比碳高，因此 SiO₂ 為純離子晶體' },
            { id: 'b', text: '碳能與氧形成強 π 鍵（C=O 雙鍵），而矽的 3p 軌域重疊弱，偏好形成三維 Si–O 單鍵網狀結構' },
            { id: 'c', text: 'SiO₂ 分子量比較大，所以色散力足以使其變成網狀共價晶體' },
            { id: 'd', text: '碳原子可以擴張價殼層，矽則受限於八隅體規則' }
          ],
          correctId: 'b',
          explanation: '碳原子半徑小，2p 軌域側向重疊形成強 C=O π 鍵，使 CO₂ 成為獨立分子；矽的 π 鍵極弱，因此每個 Si 以 4 個 Si–O 單鍵連結鄰近原子，構成三維網狀固體石英。'
        },
        {
          id: 'c1-q2',
          question: '在 Li、K、N、P、Ne 五種元素中，哪一個最容易形成超過 4 個共價鍵的分子？',
          options: [
            { id: 'a', text: 'N' },
            { id: 'b', text: 'Ne' },
            { id: 'c', text: 'P' },
            { id: 'd', text: 'K' }
          ],
          correctId: 'c',
          explanation: '非金屬較易形成分子化合物；N 與 Ne 位於第二週期無法擴張價殼層，且 Ne 無常見共價化合物。P 位於第三週期，可擴張價殼層形成如 PCl₅、PF₆⁻ 等超過 4 鍵的物種。'
        },
        {
          id: 'c1-q3',
          question: '預測碳化鈣（CaC₂）或磷化鎂（Mg₃P₂）與水反應時，下列敘述何者正確？',
          options: [
            { id: 'a', text: 'Mg₃P₂ 與水反應產生 PH₃(g) 與 Mg(OH)₂(s)' },
            { id: 'b', text: 'Mg₃P₂ 與水反應產生 H₃PO₄ 與 H₂(g)' },
            { id: 'c', text: 'P³⁻ 離子在水溶液中是極弱的鹼，不會與水作用' },
            { id: 'd', text: 'N³⁻ 遇水會立即被氧化生成 N₂(g)' }
          ],
          correctId: 'a',
          explanation: 'PH₃ 是極弱的質子給予體，因此 P³⁻ 為極強共軛鹼，遇水會依序奪取質子生成 PH₃(g) 與低溶解度的 Mg(OH)₂(s) 沉澱。'
        }
      ],
      problems: [
        {
          id: 'ch22-p1',
          label: '計算與預測 · 甲肼（CH₃NHNH₂）燃燒與氮化物水解',
          question:
            '（a）甲肼（CH₃NHNH₂）在充足氧氣中燃燒時，假設碳、氫、氮分別轉化為熱力學最穩定的 CO₂、H₂O 與 N₂，請寫出平衡化學方程式。（b）請比較 C–C（348 kJ/mol）與 C=C（614 kJ/mol）之差，以及 Si–Si（226 kJ/mol）與 Si=Si（326 kJ/mol）之差，說明為何矽沒有類似石墨與富勒烯的同素異形體。',
          solution: [
            '（a）燃燒平衡：左側 2 個 C、6 個 H、2 個 N，右側需要 2 CO₂、3 H₂O、1 N₂，對應 3.5 O₂？檢查原式 CH₃NHNH₂ 有 1 個 C、6 個 H、2 個 N！因此 1 CH₃NHNH₂ → 1 CO₂ + 3 H₂O + 1 N₂，右側共 2 + 3 = 5 個 O 原子，乘以 2 得整數係數：2 CH₃NHNH₂(g) + 5 O₂(g) → 2 CO₂(g) + 6 H₂O(g) + 2 N₂(g)。',
            '檢查原子守恆：C（2=2）、H（12=12）、N（4=4）、O（10=4+6），完全平衡。',
            '（b）C=C 較 C–C 強約 266 kJ/mol（強 π 鍵），而 Si=Si 僅比 Si–Si 強約 100 kJ/mol（弱 π 鍵）。',
            '石墨、石墨烯、碳奈米管與富勒烯皆仰賴碳原子間穩定的 π 鍵系統；因 Si 的 3p 軌域重疊鬆散、π 鍵太弱，矽在常溫僅穩定存在類似鑽石的全單鍵網狀結構。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-2
    // =========================================================================
    {
      slug: 'c2-hydrogen-hydrides',
      badge: '22-2',
      groupId: 'g1-trends-h-halogens',
      titleZh: '氫同位素、氫經濟與三類氫化物',
      titleEn: 'Hydrogen Isotopes, Fuel Economy & Hydrides',
      summaryZh: '認識氕／氘／氚與重水性質、比較 H₂ 與天然氣的能量密度，並分類離子、金屬間隙與分子氫化物。',
      estimatedMinutes: 8,
      learnSectionId: 'ch22-c2-learn',
      practiceSectionId: 'ch22-c2-practice',
      flashcards: [
        {
          id: 'ch22-fc-4',
          termZh: '動力學同位素效應',
          termEn: 'Kinetic-Isotope Effect',
          definition: '氘（²H, D）質量約為氕（¹H）的兩倍，使含氘化學鍵的斷鍵速率明顯較慢；電解普通水時 H₂O 比 D₂O 先分解，故剩餘液體中重水濃度會逐步上升。',
          example: 'D₂O 在 25 °C 的密度為 1.104 g/mL，高於 H₂O 的 0.997 g/mL，重水冰塊會沉入一般水中。'
        },
        {
          id: 'ch22-fc-5',
          termZh: '三類二元氫化物',
          termEn: 'Ionic, Metallic & Molecular Hydrides',
          definition: '離子型氫化物（如 CaH₂）含強鹼性 H⁻ 遇水生 H₂；金屬型（間隙型，如 TiH₁.₈）常為非整數計量且保有金屬導電性；分子型（如 CH₄、HF）由非金屬與類金屬形成，熱力學穩定度隨族向下遞減。',
          example: 'CaH₂(s) + 2 H₂O(l) → Ca(OH)₂(aq) + 2 H₂(g)，常用於充氣救生艇與氣象氣球。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '比較氫氣（H₂）與甲烷（CH₄）作為燃料時，在標準溫壓（STP）下下列何者正確？',
          options: [
            { id: 'a', text: 'H₂ 的單位質量能量密度與單位體積能量密度皆高於 CH₄' },
            { id: 'b', text: 'H₂ 的單位質量能量密度較高（約 142 kJ/g），但單位體積能量密度遠低於 CH₄' },
            { id: 'c', text: 'H₂ 的單位體積能量密度較高，非常適合低壓長距離管線輸送' },
            { id: 'd', text: '兩者每莫耳燃燒熱相同，因此能量密度無差異' }
          ],
          correctId: 'b',
          explanation: 'H₂ 莫耳質量極輕（2.016 g/mol），因此每克燃燒釋放約 141.8 kJ，是甲烷（55.5 kJ/g）的 2.5 倍以上；但每莫耳氣體在 STP 皆佔 22.4 L，而 CH₄ 每莫耳放熱 890 kJ 遠大於 H₂ 的 286 kJ，故 H₂ 的體積能量密度僅約 CH₄ 的三分之一。'
        },
        {
          id: 'c2-q2',
          question: '將氫原子在 LiAlH₄ 與 HF 中的氧化數分別標出，正確組合為何？',
          options: [
            { id: 'a', text: 'LiAlH₄ 中為 +1；HF 中為 −1' },
            { id: 'b', text: 'LiAlH₄ 中為 0；HF 中為 +1' },
            { id: 'c', text: 'LiAlH₄ 中為 −1；HF 中為 +1' },
            { id: 'd', text: '兩者皆為 +1' }
          ],
          correctId: 'c',
          explanation: '氫與電負度低於它的金屬（Li、Al）結合時呈負一價（H⁻，氫負離子）；與電負度極高的氟結合時則為正一價（+1）。'
        },
        {
          id: 'c2-q3',
          question: '在下列分子氫化物中，依標準生成自由能 ΔG°f 判斷，哪一個熱力學穩定度最低（最不穩定）？',
          options: [
            { id: 'a', text: 'HF(g)（ΔG°f = −271 kJ/mol）' },
            { id: 'b', text: 'H₂O(l)（ΔG°f = −237 kJ/mol）' },
            { id: 'c', text: 'HCl(g)（ΔG°f = −95.3 kJ/mol）' },
            { id: 'd', text: 'SbH₃(g)（ΔG°f = +187 kJ/mol）' }
          ],
          correctId: 'd',
          explanation: 'ΔG°f 越負代表化合物相對於元素越穩定；第 14–17 族分子氫化物隨週期向下 ΔG°f 越趨向正值，其中 SbH₃ 為 +187 kJ/mol，是最不穩定的一個。'
        }
      ],
      problems: [
        {
          id: 'ch22-p2',
          label: '定量計算 · FeTi 金屬間隙氫化物的儲氫容量',
          question:
            '已知 Fe 的莫耳質量為 55.845 g/mol、Ti 為 47.867 g/mol、H₂ 為 2.016 g/mol，STP 下氣體莫耳體積為 22.414 L/mol，且 H₂ 燃燒生成 H₂O(l) 的 ΔH° = −285.8 kJ/mol。若將 100.0 kg 的 FeTi 合金完全轉化為 FeTiH₂：（a）可儲存多少克 H₂？（b）這些 H₂ 在 STP 下佔多少公升？（c）完全燃燒可釋放多少 MJ 能量？',
          solution: [
            '步驟 1：FeTi 莫耳質量 = 55.845 + 47.867 = 103.712 g/mol。',
            '步驟 2：n(FeTi) = 100,000 g / 103.712 g/mol = 964.21 mol。由 FeTi + H₂ → FeTiH₂ 知 n(H₂) = 964.21 mol。',
            '（a）m(H₂) = 964.21 mol × 2.016 g/mol = 1,944 g（約 1.94 kg，佔合金總重僅約 1.9%）。',
            '（b）V(STP) = 964.21 mol × 22.414 L/mol = 2.16 × 10⁴ L（21.6 m³）。',
            '（c）Q = 964.21 mol × 285.8 kJ/mol = 2.76 × 10⁵ kJ = 275.6 MJ。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-3
    // =========================================================================
    {
      slug: 'c3-noble-gases-xenon',
      badge: '22-3',
      groupId: 'g1-trends-h-halogens',
      titleZh: '鈍氣與氙化合物的分子幾何',
      titleEn: 'Noble Gases & Xenon Compounds',
      summaryZh: '了解為何較重的鈍氣（特別是氙）能與高電負度元素化合，並以 VSEPR 預測氙氟化物與氧化物幾何形狀。',
      estimatedMinutes: 7,
      learnSectionId: 'ch22-c3-learn',
      practiceSectionId: 'ch22-c3-practice',
      flashcards: [
        {
          id: 'ch22-fc-6',
          termZh: '氙能形成化合物的原因',
          termEn: 'Reactivity of Heavy Noble Gases',
          definition: '相較於 He、Ne、Ar，氙（Xe）的原子半徑較大、第一游離能較低，且能擴張價殼層容納超過 8 個電子，因此在遇到電負度極強的氟或氧時能形成穩定共價鍵。',
          example: 'XeF₂（+2）、XeF₄（+4）、XeF₆（+6）與 XeO₃（+6）皆為已知化合物。'
        },
        {
          id: 'ch22-fc-7',
          termZh: '孤對電子決定幾何形狀',
          termEn: 'Lone-Pair Repulsion in Xenon Species',
          definition: '孤對電子所佔空間比鍵結電子對更大，會優先避開彼此排列在排斥力最小的位置。',
          example: 'XeF₄ 有 6 個電子域（4 鍵 + 2 孤對），兩對孤對彼此相對（180°），形成平面正方形分子。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '使用 VSEPR 模型預測 XeF₃⁺ 陽離子的「電子域幾何」與「分子幾何」，何者正確？',
          options: [
            { id: 'a', text: '三角平面形、三角平面形' },
            { id: 'b', text: '四面體形、三角錐形' },
            { id: 'c', text: '三角雙錐形、T 字形' },
            { id: 'd', text: '八面體形、平面正方形' }
          ],
          correctId: 'c',
          explanation: 'XeF₃⁺ 的價電子數 = 8 + 3×7 − 1 = 28。扣除 3 條 Xe–F 單鍵與 F 的八隅體（24 電子），Xe 上剩 2 對孤對。共 5 個電子域（三角雙錐形），2 對孤對佔據赤道位置，故分子幾何為 T 字形。'
        },
        {
          id: 'c3-q2',
          question: '預測 XeO₃ 分子的幾何形狀與其中 Xe 的氧化數為何？',
          options: [
            { id: 'a', text: '三角平面形、+6' },
            { id: 'b', text: '三角錐形、+6' },
            { id: 'c', text: 'T 字形、+4' },
            { id: 'd', text: '正四面體形、+8' }
          ],
          correctId: 'b',
          explanation: 'XeO₃ 中三個 O 各為 −2，因此 Xe 為 +6。Xe 除了連結三個 O 外尚有一對孤對電子，共 4 個電子域，分子呈三角錐形。'
        },
        {
          id: 'c3-q3',
          question: '為什麼目前已知的穩定鈍氣化合物以氙（Xe）為主，而幾乎沒有氖（Ne）或氦（He）的共價化合物？',
          options: [
            { id: 'a', text: 'He 與 Ne 的電負度比氟還高' },
            { id: 'b', text: 'Xe 的游離能較低且原子大，能透過價殼層擴張與 F 或 O 共用電子' },
            { id: 'c', text: 'He 與 Ne 在室溫下皆為固體，不易接觸反應物' },
            { id: 'd', text: 'Xe 本身具有強放射性，會自發吸引氟離子' }
          ],
          correctId: 'b',
          explanation: '隨著同族向下，第一游離能下降、原子變大且可擴張價殼層。Xe 較容易被極強氧化劑（如 F₂）拉動電子密度形成化學鍵。'
        }
      ],
      problems: [
        {
          id: 'ch22-p3',
          label: '熱化學計算 · 估算 XeF₂、XeF₄、XeF₆ 的平均 Xe–F 鍵焓',
          question:
            '已知 25 °C 下氣態標準生成焓 ΔH°f：F(g) = +79.0 kJ/mol、Xe(g) = 0、XeF₂(g) = −109 kJ/mol、XeF₄(g) = −218 kJ/mol、XeF₆(g) = −298 kJ/mol。請計算三者平均每條 Xe–F 鍵的鍵焓，並說明隨氟原子數增加的變化趨勢。',
          solution: [
            '定義解離反應：XeFₙ(g) → Xe(g) + n F(g)，則平均 Xe–F 鍵焓 = [n × ΔH°f(F, g) − ΔH°f(XeFₙ, g)] / n。',
            'XeF₂：[2(79.0) − (−109)] / 2 = 267 / 2 = 133.5 kJ/mol（約 134 kJ/mol）。',
            'XeF₄：[4(79.0) − (−218)] / 4 = 534 / 4 = 133.5 kJ/mol（約 134 kJ/mol）。',
            'XeF₆：[6(79.0) − (−298)] / 6 = 772 / 6 = 128.7 kJ/mol（約 129 kJ/mol）。',
            '趨勢意義：三者平均 Xe–F 鍵焓皆相當接近但偏弱（約 130 kJ/mol），XeF₆ 略低是因為 6 個氟原子擠在 Xe 周圍產生較強的立體與電子排斥。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-4
    // =========================================================================
    {
      slug: 'c4-halogens-oxyacids',
      badge: '22-4',
      groupId: 'g1-trends-h-halogens',
      titleZh: '鹵素氧化力趨勢、鹵間化合物與含氧酸',
      titleEn: 'Halogens, Interhalogens & Oxyacids',
      summaryZh: '比較 F₂ 到 I₂ 的物性與氧化力、操作雙層試管置換模擬，並分析鹵素含氧酸強度與過氯酸鹽推進劑。',
      estimatedMinutes: 8,
      learnSectionId: 'ch22-c4-learn',
      practiceSectionId: 'ch22-c4-practice',
      flashcards: [
        {
          id: 'ch22-fc-8',
          termZh: '鹵素置換規律',
          termEn: 'Halogen Displacement Trend',
          definition: '鹵素的標準還原電位（E°）由上而下遞減（F₂ +2.87 > Cl₂ +1.36 > Br₂ +1.07 > I₂ +0.54 V），故週期表上方的鹵素能氧化下方的鹵離子。',
          example: 'Cl₂ 可氧化 Br⁻ 與 I⁻，分別在 CCl₄ 層呈現棕褐色（Br₂）與紫紅色（I₂）；但 Cl₂ 無法氧化 F⁻。'
        },
        {
          id: 'ch22-fc-9',
          termZh: '鹵素含氧酸酸性規則',
          termEn: 'Halogen Oxyacid Strength',
          definition: '同一鹵素的含氧酸，隨中心鹵素氧化態升高（氧原子數增加），電子被拉向氧端，O–H 鍵更易斷裂釋出 H⁺，酸性隨之增強（HClO < HClO₂ < HClO₃ < HClO₄）。',
          example: '固定相同氧化態時，電負度越高酸性越強：HClO > HBrO > HIO。'
        },
        {
          id: 'ch22-fc-10',
          termZh: '鹵間化合物',
          termEn: 'Interhalogens',
          definition: '由兩種不同鹵素原子結合而成的共價分子，皆為強氧化劑。較高配位的鹵間化合物幾乎都由大尺寸中心原子（Cl、Br、I）配位小尺寸外圍原子（F）構成。',
          example: '碘夠大可形成 IF₇ 與 ICl₅，而較小的溴則無法形成 BrCl₃。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '下列哪一種物質能夠自發地把水溶液中的 Cl⁻ 氧化成 Cl₂？',
          options: [
            { id: 'a', text: 'F₂' },
            { id: 'b', text: 'F⁻' },
            { id: 'c', text: 'Br₂ 與 I₂ 皆可' },
            { id: 'd', text: 'Br⁻ 與 I⁻ 皆可' }
          ],
          correctId: 'a',
          explanation: '唯有還原電位比 Cl₂（+1.36 V）更高的鹵素單質能氧化 Cl⁻，亦即只有 F₂（+2.87 V）。注意在水中 F₂ 同時也會劇烈氧化水產生 HF 與 O₂。'
        },
        {
          id: 'c4-q2',
          question: '為什麼氫氟酸（HF）不能保存在玻璃瓶中？',
          options: [
            { id: 'a', text: 'HF 是最強的氫鹵酸，會完全腐蝕玻璃中的鈉離子' },
            { id: 'b', text: 'HF 會與玻璃主成分二氧化矽（SiO₂）反應生成可溶的 H₂SiF₆ 與水' },
            { id: 'c', text: 'HF 會與玻璃內的空氣發生爆炸反應' },
            { id: 'd', text: 'F⁻ 會把玻璃中的 Si⁴⁺ 還原成矽金屬' }
          ],
          correctId: 'b',
          explanation: '化學方程式為 SiO₂(s) + 6 HF(aq) → H₂SiF₆(aq) + 2 H₂O(l)，因此 HF 必須存放於塑膠瓶（如聚乙烯或鐵氟龍）中。'
        },
        {
          id: 'c4-q3',
          question: '在漂白水製備反應 Cl₂(aq) + 2 OH⁻(aq) ⇌ Cl⁻(aq) + ClO⁻(aq) + H₂O(l) 中，氯在三個物種裡的氧化態依序為何？',
          options: [
            { id: 'a', text: '0、−1、−1' },
            { id: 'b', text: '0、−1、+1' },
            { id: 'c', text: '0、+1、+1' },
            { id: 'd', text: '−1、0、+1' }
          ],
          correctId: 'b',
          explanation: 'Cl₂ 為元素態（0），Cl⁻ 為 −1，次氯酸根 ClO⁻ 中 O 為 −2 且總電價為 −1，故 Cl 為 +1。這是典型的自身氧化還原（歧化）反應。'
        }
      ],
      problems: [
        {
          id: 'ch22-p4',
          label: '火箭化學計量 · 固態助推火箭 NH₄ClO₄ 熱分解產氣體積',
          question:
            '過氯酸銨（NH₄ClO₄，莫耳質量 117.485 g/mol）受熱分解產生 N₂(g)、O₂(g)、HCl(g) 與 H₂O(g)。（a）請寫出平衡方程式。（b）若 1 磅（453.6 g）NH₄ClO₄ 完全分解，在 STP 下（22.414 L/mol）共產生多少公升氣體？',
          solution: [
            '（a）平衡方程式：4 NH₄ClO₄(s) → 2 N₂(g) + 4 HCl(g) + 6 H₂O(g) + 5 O₂(g)（每 1 mol NH₄ClO₄ 生成 17/4 = 4.25 mol 氣體）。',
            '（b）n(NH₄ClO₄) = 453.6 g / 117.485 g/mol = 3.861 mol。',
            '總氣體莫耳數 = 3.861 × 4.25 = 16.41 mol。',
            'V(STP) = 16.41 mol × 22.414 L/mol = 367.8 L（大量氣體加上與鋁粉的劇烈放熱反應，提供巨大推進力）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-5
    // =========================================================================
    {
      slug: 'c5-oxygen-oxides',
      badge: '22-5',
      groupId: 'g2-group16-15',
      titleZh: '氧、臭氧、氧化物與過氧化物',
      titleEn: 'Oxygen, Ozone, Oxides & Peroxides',
      summaryZh: '比較 O₂ 與 O₃ 同素異形體、探索中心氧化態如何決定氧化物酸鹼性，並解析 H₂O₂ 歧化與 KO₂ 呼吸面罩。',
      estimatedMinutes: 7,
      learnSectionId: 'ch22-c5-learn',
      practiceSectionId: 'ch22-c5-practice',
      flashcards: [
        {
          id: 'ch22-fc-11',
          termZh: '酸酐與鹼酐',
          termEn: 'Acidic & Basic Anhydrides',
          definition: '多數非金屬氧化物溶於水會形成含氧酸，稱為酸性氧化物（酸酐，如 SO₂ → H₂SO₃、N₂O₅ → HNO₃）；多數可溶金屬氧化物含 O²⁻，溶於水形成 OH⁻，稱為鹼性氧化物（鹼酐，如 BaO → Ba(OH)₂）。',
          example: '低氧化態非金屬氧化物如 CO、NO、N₂O 不與水反應，屬中性氧化物。'
        },
        {
          id: 'ch22-fc-12',
          termZh: '過氧化物與超氧化物',
          termEn: 'Peroxides & Superoxides',
          definition: '過氧化物含 O–O 鍵且氧氧化態為 −1（如 H₂O₂、Na₂O₂）；超氧化物含 O₂⁻ 離子且氧平均氧化態為 −1/2（如 KO₂）。',
          example: '2 H₂O₂(l) → 2 H₂O(l) + O₂(g) 為典型歧化反應（−1 同時變為 −2 與 0）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '觀察鉻的氧化物系列 CrO、Cr₂O₃ 與 CrO₃，隨著鉻的氧化態從 +2 升至 +6，其酸鹼性質變化為何？',
          options: [
            { id: 'a', text: '酸性 → 兩性 → 鹼性' },
            { id: 'b', text: '鹼性 → 兩性 → 酸性' },
            { id: 'c', text: '三者皆為強鹼性氧化物' },
            { id: 'd', text: '兩性 → 中性 → 鹼性' }
          ],
          correctId: 'b',
          explanation: '當金屬形成多種氧化物時，隨金屬氧化態升高，鍵結的共價性增強、離子性下降，因此鹼性減弱、酸性增強：CrO（+2，鹼性）、Cr₂O₃（+3，兩性）、CrO₃（+6，酸性）。'
        },
        {
          id: 'c5-q2',
          question: '五氧化二氮（N₂O₅）溶於水會產生哪一種酸？',
          options: [
            { id: 'a', text: 'HNO' },
            { id: 'b', text: 'HNO₂' },
            { id: 'c', text: 'HNO₃' },
            { id: 'd', text: 'NH₄OH' }
          ],
          correctId: 'c',
          explanation: '酸酐加水反應不改變中心原子氧化態。N₂O₅ 中 N 為 +5，因此溶於水生成 N 亦為 +5 的硝酸 HNO₃（N₂O₅ + H₂O → 2 HNO₃）。'
        },
        {
          id: 'c5-q3',
          question: '救難人員的自給式呼吸面罩採用超氧化鉀（KO₂），它遇見呼氣中的水氣會產生什麼雙重效益？',
          options: [
            { id: 'a', text: '生成 O₂ 供給呼吸，同時生成的 OH⁻ 可吸收呼出的 CO₂ 轉成 CO₃²⁻' },
            { id: 'b', text: '生成 H₂O₂ 消毒空氣，同時放出 N₂' },
            { id: 'c', text: '將 CO₂ 直接還原為鑽石與 O₂' },
            { id: 'd', text: '產生 O₃ 作為主要呼吸氣體' }
          ],
          correctId: 'a',
          explanation: '4 KO₂(s) + 2 H₂O(l) → 4 K⁺(aq) + 4 OH⁻(aq) + 3 O₂(g)，接著 2 OH⁻(aq) + CO₂(g) → H₂O(l) + CO₃²⁻(aq)，一舉完成造氧與除碳。'
        }
      ],
      problems: [
        {
          id: 'ch22-p5',
          label: '呼吸化學計量 · KO₂ 呼吸裝置的產氧與吸碳能力',
          question:
            '若呼吸罐內含有 284.4 g 的 KO₂（莫耳質量 71.096 g/mol）與足量呼氣水氣反應，依據 4 KO₂ + 2 H₂O → 4 K⁺ + 4 OH⁻ + 3 O₂ 與 2 OH⁻ + CO₂ → H₂O + CO₃²⁻：（a）理論上可產生多少公升 O₂（STP）？（b）產生的 OH⁻ 可吸收多少公升 CO₂（STP）？',
          solution: [
            '步驟 1：n(KO₂) = 284.4 g / 71.096 g/mol = 4.000 mol KO₂。',
            '（a）生成 O₂ 莫耳數 = 4.000 × (3/4) = 3.000 mol；V(O₂) = 3.000 × 22.414 = 67.24 L。',
            '（b）生成 OH⁻ 為 4.000 mol，可吸收 CO₂ 莫耳數 = 4.000 / 2 = 2.000 mol；V(CO₂) = 2.000 × 22.414 = 44.83 L。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-6
    // =========================================================================
    {
      slug: 'c6-sulfur-compounds',
      badge: '22-6',
      groupId: 'g2-group16-15',
      titleZh: '硫的同素異形體、硫酸與硫化合物',
      titleEn: 'Sulfur, Sulfuric Acid & Thio Compounds',
      summaryZh: '認識斜方硫 S₈ 與硒光電性、模擬接觸法製酸放熱與除硫計算，並解析硫代硫酸根與雙硫鍵燙髮化學。',
      estimatedMinutes: 8,
      learnSectionId: 'ch22-c6-learn',
      practiceSectionId: 'ch22-c6-practice',
      flashcards: [
        {
          id: 'ch22-fc-13',
          termZh: '接觸法製硫酸',
          termEn: 'Contact Process for H₂SO₄',
          definition: '硫燃燒成 SO₂，在 V₂O₅ 或 Pt 催化下氧化為 SO₃；因 SO₃ 直接溶水過於劇烈且易形成酸霧，實務上先溶入濃硫酸生成焦硫酸 H₂S₂O₇，再加水稀釋得 98% H₂SO₄。',
          example: '硫酸為全球產量最大的工業化學品，兼具強酸、強脫水劑（可碳化蔗糖）與中度氧化劑性質。'
        },
        {
          id: 'ch22-fc-14',
          termZh: '硫代硫酸根（S₂O₃²⁻）',
          termEn: 'Thiosulfate Ion',
          definition: '「硫代（thio-）」表示以硫原子取代一個氧原子。在 S₂O₃²⁻ 結構中，中心硫與外圍硫的氧化態並不相同，分別為 +6 與 −2（平均為 +2）。',
          example: 'S₂O₃²⁻ 常用於移除漂白織物上多餘的 Cl₂。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '在硫代硫酸根離子（S₂O₃²⁻）中，若已知外圍取代氧原子的硫氧化態為 −2，則中心硫原子的氧化態為何？',
          options: [
            { id: 'a', text: '−2' },
            { id: 'b', text: '0' },
            { id: 'c', text: '+4' },
            { id: 'd', text: '+6' }
          ],
          correctId: 'd',
          explanation: 'S₂O₃²⁻ 結構等同於 SO₄²⁻ 其中一個 O²⁻ 被 S²⁻ 取代，因此三個 O（−6）與一個外圍 S（−2）合計 −8，為使總電價為 −2，中心硫原子氧化態必為 +6。'
        },
        {
          id: 'c6-q2',
          question: '影印機利用硒（Se）薄膜進行成像，主要仰賴硒的哪一項物理特性？',
          options: [
            { id: 'a', text: '室溫下具超導性' },
            { id: 'b', text: '光電導性：受光照射處導電度大增，電荷迅速導走' },
            { id: 'c', text: '強烈磁性可直接吸附碳粉' },
            { id: 'd', text: '與紙張發生高放熱燃燒反應' }
          ],
          correctId: 'b',
          explanation: '硒鼓先均勻帶靜電，經光照影像後，亮區硒膜導電而使電荷流失，暗區維持帶電並吸附黑色碳粉，最後轉印到紙上加熱定影。'
        },
        {
          id: 'c6-q3',
          question: '美髮燙髮或離子燙技術能改變頭髮捲度，其核心化學反應是什麼？',
          options: [
            { id: 'a', text: '先以還原劑打斷蛋白質鏈間的雙硫鍵（S–S），定型後再以氧化劑重新形成新的雙硫鍵' },
            { id: 'b', text: '使用濃硫酸將頭髮完全脫水碳化' },
            { id: 'c', text: '利用氯氣置換頭髮中的氧原子' },
            { id: 'd', text: '以硫磺直接熔化角蛋白分子' }
          ],
          correctId: 'a',
          explanation: '含硫的硫醇基（–SH）氧化後可形成雙硫鍵（S–S）固定蛋白質三維形狀；還原劑可切斷雙硫鍵使髮絲重塑，再經氧化劑鎖定新形狀。'
        }
      ],
      problems: [
        {
          id: 'ch22-p6',
          label: '環保與工業計算 · 燃煤電廠煙道氣除硫（CaCO₃ 吸收法）',
          question:
            '某電廠燃燒 1000 kg 含硫 8.0%（質量比）的煤，硫全數轉化為 SO₂(g)。若以固態 CaCO₃ 依 CaCO₃(s) + SO₂(g) → CaSO₃(s) + CO₂(g) 進行 100% 除硫（原子量 S = 32.06，CaCO₃ = 100.086 g/mol，STP 莫耳體積 22.414 L/mol）：（a）需要多少 kg 的 CaCO₃？（b）同時會產生多少 m³ 的 CO₂（STP）？',
          solution: [
            '步驟 1：硫質量 = 1000 kg × 0.080 = 80.0 kg = 80,000 g。',
            '步驟 2：n(S) = n(SO₂) = 80,000 / 32.06 = 2,495.3 mol。',
            '（a）需 CaCO₃ 質量 = 2,495.3 mol × 100.086 g/mol = 249,745 g ≈ 249.7 kg。',
            '（b）產生 CO₂ 體積 = 2,495.3 mol × 22.414 L/mol = 55,930 L ≈ 55.9 m³（STP）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-7
    // =========================================================================
    {
      slug: 'c7-nitrogen-redox',
      badge: '22-7',
      groupId: 'g2-group16-15',
      titleZh: '氮的九種氧化態與固氮流程',
      titleEn: 'Nitrogen Oxidation States & Fixation',
      summaryZh: '漫遊氮從 −3 到 +5 的完整氧化態譜系、模擬 2 NO₂ ⇌ N₂O₄ 溫度平衡，並認識哈伯法、奧士瓦法與 NO 生理功能。',
      estimatedMinutes: 8,
      learnSectionId: 'ch22-c7-learn',
      practiceSectionId: 'ch22-c7-practice',
      flashcards: [
        {
          id: 'ch22-fc-15',
          termZh: '哈伯法與奧士瓦法',
          termEn: 'Haber & Ostwald Processes',
          definition: '哈伯法將極惰性的 N₂（N≡N 鍵能 941 kJ/mol）與 H₂ 轉化為 NH₃；奧士瓦法則透過 Pt 催化氧化 NH₃ 成 NO，再氧化為 NO₂ 並溶水製成硝酸（HNO₃）。',
          example: '全球約 75% 的氨用於製造農業所需的固態或液態氮肥。'
        },
        {
          id: 'ch22-fc-16',
          termZh: '一氧化氮（NO）的雙重身分',
          termEn: 'NO as Pollutant & Signaling Molecule',
          definition: '在高溫引擎中 N₂ 與 O₂ 結合產生的 NO 是光化學煙霧前驅物；但在人體血管平滑肌中，微量的 NO 是能放鬆血管、改善血流的重要訊息分子（這也是硝化甘油能緩解心絞痛的原因）。',
          example: 'NO 遇空氣會立即被氧化為紅棕色的 NO₂(g)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '以下哪一個反應屬於氮元素的「歧化反應（disproportionation）」？',
          options: [
            { id: 'a', text: '2 NO₂(g) + H₂O(l) → HNO₃(aq) + HNO₂(aq)' },
            { id: 'b', text: '2 NH₃(aq) + OCl⁻(aq) → N₂H₄(aq) + Cl⁻(aq) + H₂O(l)' },
            { id: 'c', text: '2 NO₂(g) ⇌ N₂O₄(g)' },
            { id: 'd', text: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)' }
          ],
          correctId: 'a',
          explanation: '在選項 (a) 中，NO₂ 裡的氮（+4）同時被氧化成 HNO₃（+5）並被還原成 HNO₂（+3），符合同一元素兼作氧化與還原的歧化定義。'
        },
        {
          id: 'c7-q2',
          question: '為什麼居家清潔時絕對不可以將「氨水」與「含次氯酸鈉（NaClO）漂白水」混合？',
          options: [
            { id: 'a', text: '兩者混合會劇烈吸熱結冰' },
            { id: 'b', text: '會反應產生有毒的氯胺（NH₂Cl）等氣體，可能嚴重傷害呼吸道' },
            { id: 'c', text: '會迅速產生大量硝酸銨爆炸' },
            { id: 'd', text: '會中和成無作用的食鹽水' }
          ],
          correctId: 'b',
          explanation: 'NH₃ 與 OCl⁻ 反應生成聯氨（N₂H₄）的途中會形成有毒且揮發性的中間體氯胺（NH₂Cl），容易從溶液中逸出造成中毒。'
        },
        {
          id: 'c7-q3',
          question: '對於放熱平衡 2 NO₂(g)（紅棕）⇌ N₂O₄(g)（無色），ΔH° = −58 kJ，將密封玻璃管浸入熱水時會觀察到什麼？',
          options: [
            { id: 'a', text: '顏色變淺，平衡向右移動生成 N₂O₄' },
            { id: 'b', text: '顏色變深，平衡向左移動生成更多 NO₂' },
            { id: 'c', text: '顏色完全不變，因為氣體總壓不變' },
            { id: 'd', text: '迅速分解成純 N₂ 與 O₂' }
          ],
          correctId: 'b',
          explanation: '依勒沙特列原理，升高溫度會使放熱反應平衡向吸熱方向（左方）移動，因此紅棕色 NO₂ 比例上升、顏色明顯加深。'
        }
      ],
      problems: [
        {
          id: 'ch22-p7',
          label: '氧化還原平衡 · 聯氨（N₂H₄）鍋爐除氧反應',
          question:
            '發電廠常在蒸氣鍋爐水中加入聯氨（N₂H₄）以移除溶氧防止金屬管路腐蝕，產物為無害的 N₂ 與 H₂O。（a）寫出平衡化學方程式。（b）若一個 3.0 × 10⁴ L 的儲水池溶氧濃度為 9.1 ppm（mg O₂/L），理論上需要多少克 N₂H₄ 才能耗盡所有溶氧？（N₂H₄ 莫耳質量 32.045 g/mol，O₂ = 31.998 g/mol）',
          solution: [
            '（a）平衡方程式：N₂H₄(aq) + O₂(g) → N₂(g) + 2 H₂O(l)（1:1 莫耳比）。',
            '（b）總溶氧質量 = 9.1 mg/L × 3.0 × 10⁴ L = 2.73 × 10⁵ mg = 273 g O₂。',
            'n(O₂) = 273 g / 31.998 g/mol = 8.532 mol。',
            '所需 N₂H₄ 質量 = 8.532 mol × 32.045 g/mol ≈ 273 g（約 2.7 × 10² g）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-8
    // =========================================================================
    {
      slug: 'c8-phosphorus-condensation',
      badge: '22-8',
      groupId: 'g2-group16-15',
      titleZh: '磷的同素異形體、含氧酸縮合與生物能',
      titleEn: 'Phosphorus, Oxyacids & Bioenergetics',
      summaryZh: '剖析白磷 60° 環張力、區分三質子 H₃PO₄ 與雙質子 H₃PO₃、操作磷酸脫水縮合與理解 ATP/As(V) 應用。',
      estimatedMinutes: 8,
      learnSectionId: 'ch22-c8-learn',
      practiceSectionId: 'ch22-c8-practice',
      flashcards: [
        {
          id: 'ch22-fc-17',
          termZh: '白磷與紅磷',
          termEn: 'White vs. Red Phosphorus',
          definition: '白磷由 P₄ 四面體構成，鍵角僅 60° 存在巨大環張力，遇空氣會自燃且劇毒；加熱至約 400 °C 隔絕空氣轉為聚合狀紅磷後，穩定度大增且毒性遠低。',
          example: '白磷必須儲存在水中隔離氧氣。'
        },
        {
          id: 'ch22-fc-18',
          termZh: '含氧酸脫水縮合',
          termEn: 'Condensation of Oxyacids',
          definition: '磷酸（H₃PO₄）受熱會脫去水分子，讓兩個 –OH 鍵結成 P–O–P 橋鍵形成多聚磷酸（如焦磷酸 H₄P₂O₇、三聚磷酸 H₅P₃O₁₀）。',
          example: '三聚磷酸鈉（Na₅P₃O₁₀）能螯合水中 Ca²⁺/Mg²⁺ 達到軟水效果。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '亞磷酸（H₃PO₃）雖然分子內含有三個氫原子，但實際上卻是「雙質子酸」，原因是什麼？',
          options: [
            { id: 'a', text: '只有接在氧原子上的 2 個 O–H 鍵具足夠極性能游離出 H⁺，另一個直接接在磷上的 P–H 鍵極性極弱不呈酸性' },
            { id: 'b', text: '亞磷酸的磷原子為 +5 價，會鎖住第三個質子' },
            { id: 'c', text: '第三個氫原子屬於自由基無法解離' },
            { id: 'd', text: 'H₃PO₃ 在水中完全不溶解' }
          ],
          correctId: 'a',
          explanation: '在 H₃PO₃ 中，中心 P 同時鍵結一個 =O、兩個 –OH 與一個 –H。P–H 鍵幾乎無極性（P 與 H 電負度皆約 2.1），因此僅兩個 –OH 的氫具酸性。'
        },
        {
          id: 'c8-q2',
          question: '三氟化磷（PF₃）與水反應時會產生哪一種磷的含氧酸？',
          options: [
            { id: 'a', text: 'H₃PO₃（亞磷酸）' },
            { id: 'b', text: 'H₃PO₄（正磷酸）' },
            { id: 'c', text: 'H₄P₂O₇（焦磷酸）' },
            { id: 'd', text: 'HPO₃（偏磷酸）' }
          ],
          correctId: 'a',
          explanation: '鹵化磷水解時中心磷的氧化態維持不變。PF₃ 中 P 為 +3，故水解生成 P 同為 +3 的 H₃PO₃ 與 3 HF。'
        },
        {
          id: 'c8-q3',
          question: '飲用水除砷技術中，為何通常需要先進行「預氧化」步驟再加入 Fe³⁺ 沉澱過濾？',
          options: [
            { id: 'a', text: '為了把無氧地下水中常見的 As(III) 氧化成較易形成不溶性 FeAsO₄ 沉澱的 As(V)' },
            { id: 'b', text: '為了將砷還原為氣體揮發到空氣中' },
            { id: 'c', text: '為了把鐵離子氧化為金屬鐵棒' },
            { id: 'd', text: '為了讓水溫上升至 100 °C 沸騰' }
          ],
          correctId: 'a',
          explanation: '厭氧地下水多含 As(III)（亞砷酸類），較難直接去除；先氧化為 As(V)（砷酸根 AsO₄³⁻）後，加入 Fe³⁺ 可有效生成 FeAsO₄ 沉澱並過濾移除。'
        }
      ],
      problems: [
        {
          id: 'ch22-p8',
          label: '縮合方程式 · 四聚磷酸（H₆P₄O₁₃）的脫水縮合推導',
          question:
            '已知正磷酸（H₃PO₄）加熱可逐步縮合生成焦磷酸（H₄P₂O₇）、三聚磷酸（H₅P₃O₁₀）等直鏈多聚酸。請寫出由 H₃PO₄ 生成四聚磷酸 H₆P₄O₁₃ 的平衡方程式，並計算每生成 1 mol H₆P₄O₁₃ 會脫去幾莫耳水與形成幾條 P–O–P 橋鍵。',
          solution: [
            '觀察通式：n H₃PO₄ → Hₙ₊₂PₙO₃ₙ₊₁ + (n−1) H₂O。',
            '代入 n = 4：4 H₃PO₄ → H₆P₄O₁₃ + 3 H₂O。',
            '原子守恆檢查：H（12 = 6 + 6）、P（4 = 4）、O（16 = 13 + 3），完全平衡。',
            '每脫去 1 個水分子便形成 1 條 P–O–P 橋鍵，因此共脫去 3 mol H₂O 並形成 3 條 P–O–P 橋鍵串聯 4 個磷四面體。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-9
    // =========================================================================
    {
      slug: 'c9-carbon-inorganic',
      badge: '22-9',
      groupId: 'g3-group14-13',
      titleZh: '碳的同素異形體、碳酸鹽與碳化物',
      titleEn: 'Carbon Allotropes, Carbonates & Carbides',
      summaryZh: '比較石墨 sp² 各向異性與鑽石 sp³ 網狀結構、理解 CO 毒性與碳酸鹽硬水循環，並分類離子、間隙與共價碳化物。',
      estimatedMinutes: 7,
      learnSectionId: 'ch22-c9-learn',
      practiceSectionId: 'ch22-c9-practice',
      flashcards: [
        {
          id: 'ch22-fc-19',
          termZh: 'CO 的高毒性機制',
          termEn: 'CO Toxicity & Lewis Basicity',
          definition: 'CO 與 N₂ 為等電子體且皆有極強參鍵，但碳的核電荷較低、孤對電子束縛較鬆，因此 CO 是更強的路易斯鹼，能緊密配位到血紅素鐵離子上阻礙 O₂ 運輸。',
          example: 'N₂ 佔空氣 78% 卻無毒，正是因為它幾乎無法與血紅素結合。'
        },
        {
          id: 'ch22-fc-20',
          termZh: '三大類碳化物',
          termEn: 'Ionic, Interstitial & Covalent Carbides',
          definition: '離子型（如 CaC₂）含 [:C≡C:]²⁻ 遇水產生乙炔；間隙型（如 WC）將碳原子塞進過渡金屬晶格空隙中大幅增加硬度；共價型（如 SiC）具類似鑽石的三維共價網狀結構。',
          example: 'CaC₂(s) + 2 H₂O(l) → Ca(OH)₂(aq) + C₂H₂(g)（焊槍乙炔來源）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '小蘇打（NaHCO₃）溶解在純水中時，溶液的酸鹼性為何？',
          options: [
            { id: 'a', text: '酸性' },
            { id: 'b', text: '中性' },
            { id: 'c', text: '鹼性' },
            { id: 'd', text: '視水量多寡而定' }
          ],
          correctId: 'c',
          explanation: 'HCO₃⁻ 為兩性離子，但其 Kb（2.3 × 10⁻⁸）大於 Ka（5.6 × 10⁻¹¹），水解產鹼傾向強於解離產酸，因此 NaHCO₃ 水溶液呈弱鹼性。'
        },
        {
          id: 'c9-q2',
          question: '碳化鈣（CaC₂）與水反應時，會產生下列哪一種含碳化合物？',
          options: [
            { id: 'a', text: 'CO' },
            { id: 'b', text: 'CO₂' },
            { id: 'c', text: 'CH₄' },
            { id: 'd', text: 'C₂H₂（乙炔）' }
          ],
          correctId: 'd',
          explanation: 'CaC₂ 中的乙炔根離子 C₂²⁻ 是極強鹼，遇水奪取兩個質子生成乙炔氣體（H–C≡C–H）與氫氧化鈣。'
        },
        {
          id: 'c9-q3',
          question: '為什麼石墨沿著平面方向極為堅韌又能導電，垂直於平面方向卻極易剝離（各向異性）？',
          options: [
            { id: 'a', text: '平面內為強 sp² 共價鍵與離域 π 電子；層與層之間僅靠微弱的色散力維持' },
            { id: 'b', text: '平面內為氫鍵；層與層之間為離子鍵' },
            { id: 'c', text: '石墨全由 sp³ 碳原子組成，但鍵角被拉歪' },
            { id: 'd', text: '層間夾雜了大量水分子' }
          ],
          correctId: 'a',
          explanation: '石墨層內的六角網狀共價鍵極強且 π 電子可自由移動導電，但層間僅有弱凡得瓦力，故能做潤滑劑與鉛筆芯。'
        }
      ],
      problems: [
        {
          id: 'ch22-p9',
          label: '地質與生活反應 · 石灰岩溶蝕、鐘乳石與硬水形成',
          question:
            '（a）為什麼不溶於純水的石灰岩（CaCO₃），卻能被含二氧化碳的天然雨水緩慢溶解形成石灰岩洞穴？（b）請寫出該反應的平衡方程式，並說明為何這也是地下水出現硬水（含 Ca²⁺）的主要原因。',
          solution: [
            '（a）大氣 CO₂ 溶入雨水會生成弱酸性的碳酸：CO₂(aq) + H₂O(l) ⇌ H₂CO₃(aq)。',
            '（b）碳酸提供的酸性環境將難溶的碳酸鈣轉化為可溶的碳酸氫鈣：CaCO₃(s) + H₂O(l) + CO₂(g) → Ca²⁺(aq) + 2 HCO₃⁻(aq)。',
            '隨地下水長期滲流溶蝕，深層石灰岩逐漸形成洞穴；同時溶解出的 Ca²⁺ 離子即讓水質變硬。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-10
    // =========================================================================
    {
      slug: 'c10-silicon-silicates',
      badge: '22-10',
      groupId: 'g3-group14-13',
      titleZh: '矽提純、矽酸鹽幾何與玻璃矽膠',
      titleEn: 'Silicon, Silicates, Glass & Silicones',
      summaryZh: '理解半導體矽的化學提純與區域熔融、操作 SiO₄ 四面體共用頂點聚合模型，並認識玻璃配方與矽膠防水原理。',
      estimatedMinutes: 8,
      learnSectionId: 'ch22-c10-learn',
      practiceSectionId: 'ch22-c10-practice',
      flashcards: [
        {
          id: 'ch22-fc-21',
          termZh: '矽的化學與物理提純',
          termEn: 'Zone Refining of Silicon',
          definition: '先將粗矽與 Cl₂ 反應成低沸點液體 SiCl₄ 進行分餾，再以 H₂ 還原得高純度矽；最後藉「區域熔融」讓窄幅熔區緩慢掃過矽棒，把雜質集中在熔融帶推向棒尾。',
          example: '半導體晶片級矽的純度需達 99.999999999%（雜質低於 1 ppb）。'
        },
        {
          id: 'ch22-fc-22',
          termZh: '硼矽酸鹽玻璃',
          termEn: 'Borosilicate Glass',
          definition: '在 SiO₂ 網狀結構中加入 B₂O₃ 所製成的耐熱玻璃，熱膨脹係數極低、熔點較高，能承受劇烈溫差而不破裂。',
          example: '常見實驗室燒杯、試管與耐熱咖啡壺皆屬於此類玻璃。'
        }
      ],
      quizQuestions: [
        {
          id: 'c10-q1',
          question: '偏矽酸鈉的化學式為 Na₂SiO₃，其矽酸根陰離子（SiO₃²⁻）預期呈現哪一種結構？',
          options: [
            { id: 'a', text: '孤立四面體單元' },
            { id: 'b', text: '無限單鏈結構（每個四面體共用 2 個氧原子）' },
            { id: 'c', text: '無限層狀片結構' },
            { id: 'd', text: '三維網狀結構' }
          ],
          correctId: 'b',
          explanation: '當每個 SiO₄ 四面體共用 2 個頂點氧時，平均每顆 Si 分得 2 個非共用氧 + 2 × (1/2) 個共用氧 = 3 個氧，組成式即為 SiO₃²⁻ 單鏈。'
        },
        {
          id: 'c10-q2',
          question: '礦物綠柱石（Beryl）由六個 SiO₄ 四面體相接成環狀，每個四面體與相鄰兩個共用頂點氧（即組成類似單鏈 Si₆O₁₈¹²⁻）。若分析顯示 Be:Si = 1:2 且 Al:Si = 1:3，則實驗式為何？',
          options: [
            { id: 'a', text: 'Be₂Al₃Si₆O₁₉' },
            { id: 'b', text: 'Be₃Al₂(SiO₄)₆' },
            { id: 'c', text: 'Be₃Al₂Si₆O₁₈' },
            { id: 'd', text: 'BeAl₂Si₆O₁₅' }
          ],
          correctId: 'c',
          explanation: '6 個 Si 對應 3 個 Be²⁺（1:2）與 2 個 Al³⁺（1:3）。陽離子總電荷 = 3(+2) + 2(+3) = +12，恰好平衡 Si₆O₁₈¹²⁻（6×4 − 18×2 = −12），故實驗式為 Be₃Al₂Si₆O₁₈。'
        },
        {
          id: 'c10-q3',
          question: '為什麼矽氧聚合物「矽膠（Silicones）」塗佈在織物表面能產生優良的防水效果？',
          options: [
            { id: 'a', text: '主鏈中的氧原子能與織物表面形成氫鍵固定，使疏水性的有機基團（如 –CH₃）朝外形成防水屏障' },
            { id: 'b', text: '矽膠會把織物溶解再重結晶成玻璃' },
            { id: 'c', text: '矽原子會與水分子發生爆炸性還原反應' },
            { id: 'd', text: '矽膠能把水分子轉化為氧氣逸出' }
          ],
          correctId: 'a',
          explanation: '矽膠兼具極性 Si–O–Si 主鏈（親織物）與非極性有機側基（疏水），定向排列後即在表面形成耐久的防水保護膜。'
        }
      ],
      problems: [
        {
          id: 'ch22-p10',
          label: '礦物化學式推算 · 片狀矽酸鹽溫石棉（Chrysotile）與 Si₄O₁₁ 電荷判定',
          question:
            '（a）片狀矽酸鹽的基本單元為 Si₂O₅²⁻。溫石棉含有 Mg²⁺ 與 OH⁻ 平衡電荷，且元素分析顯示 Mg:Si 莫耳比為 1.5:1，請推導其實驗式。（b）若某矽酸根離子的組成式為 Si₄O₁₁，假設 Si 為 +4、O 為 −2，請算出它的淨電荷。',
          solution: [
            '（a）每個 Si₂O₅²⁻ 含 2 個 Si；依 Mg:Si = 1.5:1，需配 3 個 Mg²⁺，形成暫態單位 [Mg₃(Si₂O₅)]⁴⁺。',
            '為達電中性，需再加入 4 個 OH⁻（−4），因此實驗式為 Mg₃(Si₂O₅)(OH)₄。',
            '（b）Si₄O₁₁ 的淨電荷 = 4 × (+4) + 11 × (−2) = 16 − 22 = −6，即 Si₄O₁₁⁶⁻（對應角閃石雙鏈矽酸鹽結構）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 22-11
    // =========================================================================
    {
      slug: 'c11-boron-boranes',
      badge: '22-11',
      groupId: 'g3-group14-13',
      titleZh: '缺電子硼烷、硼酸縮合與硼砂',
      titleEn: 'Boron, Boranes & Boric Acid',
      summaryZh: '認識缺電子的 BH₃ 與含「三中心二電子」橋鍵的乙硼烷 B₂H₆、硼酸脫水成硼砂，並演練五種鹵化物鑑定推理。',
      estimatedMinutes: 8,
      learnSectionId: 'ch22-c11-learn',
      practiceSectionId: 'ch22-c11-practice',
      flashcards: [
        {
          id: 'ch22-fc-23',
          termZh: '乙硼烷的橋接氫',
          termEn: 'Bridging Hydrogens in Diborane (B₂H₆)',
          definition: 'B₂H₆ 只有 12 個價電子（比乙烷 C₂H₆ 少 2 個），兩個硼原子之間沒有傳統單鍵，而是靠兩顆氫原子同時橋接兩顆硼，各自以「三中心二電子鍵」緩和缺電子狀態。',
          example: '乙硼烷在空氣中會自發劇烈燃燒生成 B₂O₃ 與水蒸氣。'
        },
        {
          id: 'ch22-fc-24',
          termZh: '硼酸與硼砂',
          termEn: 'Boric Acid & Borax',
          definition: '硼酸（H₃BO₃ 或 B(OH)₃）是極弱的酸（Ka = 5.8 × 10⁻¹⁰），稀溶液可用作溫和洗眼液；加熱脫水縮合成四硼酸 H₂B₄O₇，其水合鈉鹽 Na₂B₄O₇·10H₂O 即日常使用的硼砂。',
          example: '4 H₃BO₃(s) → H₂B₄O₇(s) + 5 H₂O(g)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c11-q1',
          question: '在常用還原劑硼氫化鈉（NaBH₄）中，已知氫為氫負離子（−1），則硼（B）的氧化態為何？',
          options: [
            { id: 'a', text: '−1' },
            { id: 'b', text: '+1' },
            { id: 'c', text: '+3' },
            { id: 'd', text: '+5' }
          ],
          correctId: 'c',
          explanation: 'Na 為 +1，四個 H⁻ 共 −4，為保持整體電中性，B 氧化態必為 +3（+1 + 3 − 4 = 0）。'
        },
        {
          id: 'c11-q2',
          question: '下列關於乙硼烷（B₂H₆）結構與乙烷（C₂H₆）比較的敘述，何者正確？',
          options: [
            { id: 'a', text: '兩者價電子數相同，皆為 14 個' },
            { id: 'b', text: 'B₂H₆ 共有 12 個價電子，具有 2 顆跨接在兩硼之間的橋接氫原子' },
            { id: 'c', text: 'B₂H₆ 中 B–B 之間為強雙鍵' },
            { id: 'd', text: 'B₂H₆ 非常穩定，在室溫空氣中不會燃燒' }
          ],
          correctId: 'b',
          explanation: '每個硼提供 3 個價電子、6 個氫提供 6 個，共 12 個價電子；兩組 B–H–B 橋鍵讓兩個硼各自獲得額外電子密度，但仍遠比乙烷具反應性。'
        },
        {
          id: 'c11-q3',
          question: '在無色氣體 NF₃、PF₃、PF₅、無色液體 PCl₃ 與白色固體 PCl₅ 五樣未知物中，哪一個最不可能透過水解反應與水作用或擴張價殼層接納 F⁻？',
          options: [
            { id: 'a', text: 'PF₅' },
            { id: 'b', text: 'PCl₃' },
            { id: 'c', text: 'NF₃' },
            { id: 'd', text: 'PCl₅' }
          ],
          correctId: 'c',
          explanation: 'N 位於第二週期，原子小且無可用空間擴張八隅體，無法像 P 一樣接受 F⁻ 形成六配位離子（如 PF₆⁻），因此 NF₃ 幾乎不發生水解。'
        }
      ],
      problems: [
        {
          id: 'ch22-p11',
          label: '實驗設計 · 鑑定五種氮／磷鹵化物（NF₃、PF₃、PCl₃、PF₅、PCl₅）',
          question:
            '實驗桌上放有五個沒有標籤的樣品（室溫下為三瓶無色氣體、一瓶無色液體、一瓶白色固體），已知分別是 NF₃、PF₃、PCl₃、PF₅ 與 PCl₅。在沒有手冊可查的情況下，請設計一套實驗流程區分出全部五種物質。',
          solution: [
            '步驟 1（外觀分類）：室溫下白色固體必為 PCl₅（固相以離子對形式存在，分子間作用力最強）；無色液體必為 PCl₃（較 PF₃ 分子量大、分散力強）。其餘三瓶無色氣體為 NF₃、PF₃ 與 PF₅。',
            '步驟 2（與水反應與 pH 測試）：將三瓶氣體分別通入水中。幾乎不反應且水保持中性者為 NF₃（氮無法擴張八隅體）；另外兩者皆會水解生成酸。',
            '步驟 3（區分 PF₃ 與 PF₅）：PF₃ 水解生成亞磷酸 H₃PO₃（雙質子弱酸）與 3 HF；PF₅ 水解劇烈且產生磷酸 H₃PO₄（較多酸量）與 5 HF。若進一步以 AgNO₃/氧化劑檢測，PF₃ 具 +3 價 P 有還原性（可還原溫和氧化劑），而 PF₅ 的 +5 價 P 已達最高氧化態無法再被氧化；或檢驗其可否與 KF 反應吸收成 PF₆⁻ 與比較蒸氣密度（PF₅ 126 g/mol > PF₃ 88 g/mol）。'
          ]
        }
      ]
    }
  ],

  // ===========================================================================
  // Comprehensive Review Quiz (exactly 10 cross-concept MCQs)
  // ===========================================================================
  reviewSectionId: 'ch22-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '【跨概念：週期趨勢】下列關於第二週期與第三週期非金屬的敘述，何者正確？',
      options: [
        { id: 'a', text: '氮與磷皆可穩定形成五氟化物（NF₅、PF₅）' },
        { id: 'b', text: '常溫下氧的穩定態為含雙鍵的 O₂，硫則為單鍵組成的 S₈ 環' },
        { id: 'c', text: 'Si=Si 雙鍵的 π 鍵貢獻比 C=C 強很多' },
        { id: 'd', text: 'Cl₂ 比 I₂ 更容易被氧化' }
      ],
      correctId: 'b',
      explanation: '氧屬第二週期能形成強 π 鍵而以 O₂ 雙原子分子存在；硫屬第三週期 π 鍵較弱，偏好形成全單鍵的 S₈ 皇冠環。'
    },
    {
      id: 'rev-q2',
      question: '【跨概念：氫化學】比較下列三種氫化物：MgH₂、HI、LaNi₄.₇Al₀.₃H₆，依序分類何者正確？',
      options: [
        { id: 'a', text: '離子型、分子型、金屬型（間隙型）' },
        { id: 'b', text: '分子型、離子型、金屬型' },
        { id: 'c', text: '金屬型、離子型、分子型' },
        { id: 'd', text: '離子型、金屬型、分子型' }
      ],
      correctId: 'a',
      explanation: 'MgH₂ 由活潑金屬形成含 H⁻ 的離子型氫化物；HI 由非金屬形成分子型；LaNi₄.₇Al₀.₃H₆ 則是過渡金屬合金吸收氫原子形成的金屬型氫化物。'
    },
    {
      id: 'rev-q3',
      question: '【跨概念：鈍氣與幾何】利用 VSEPR 判斷，下列哪一組物種皆屬於「平面正方形」分子幾何？',
      options: [
        { id: 'a', text: 'XeF₄ 與 BrF₄⁻' },
        { id: 'b', text: 'XeO₃ 與 PF₃' },
        { id: 'c', text: 'SiF₄ 與 XeO₄' },
        { id: 'd', text: 'XeF₂ 與 CO₂' }
      ],
      correctId: 'a',
      explanation: 'XeF₄ 與 BrF₄⁻ 價電子總數皆為 36（4 鍵 + 2 孤對，6 電子域八面體），兩對孤對相對，分子幾何同為平面正方形。'
    },
    {
      id: 'rev-q4',
      question: '【跨概念：鹵素氧化力】將 Br₂ 水分別加入 NaCl(aq) 與 NaI(aq) 試管中並加入 CCl₄ 層，會觀察到什麼？',
      options: [
        { id: 'a', text: '兩管 CCl₄ 層皆變紫紅色' },
        { id: 'b', text: 'NaCl 管無反應（維持 Br₂ 棕色）；NaI 管產生 I₂ 使 CCl₄ 層呈紫紅色' },
        { id: 'c', text: 'NaCl 管冒出黃綠色 Cl₂；NaI 管無反應' },
        { id: 'd', text: '兩管皆完全無變化' }
      ],
      correctId: 'b',
      explanation: '標準還原電位 Cl₂ (+1.36 V) > Br₂ (+1.07 V) > I₂ (+0.54 V)，故 Br₂ 只能氧化 I⁻ 而不與 Cl⁻ 反應。'
    },
    {
      id: 'rev-q5',
      question: '【跨概念：氧化物酸鹼性】下列四種氧化物配對中，哪一項「前者酸性明顯強於後者」？',
      options: [
        { id: 'a', text: 'VO 強於 V₂O₅' },
        { id: 'b', text: 'PbO 強於 PbO₂' },
        { id: 'c', text: 'CrO₃ 強於 CrO' },
        { id: 'd', text: 'BaO 強於 SO₃' }
      ],
      correctId: 'c',
      explanation: '同元素氧化態越高、非金屬性或共價性越強，氧化物酸性越強：CrO₃（+6，酸性）> CrO（+2，鹼性）。'
    },
    {
      id: 'rev-q6',
      question: '【跨概念：硫與環境】酸雨與碳酸飲料微酸的成因，與下列哪一組酸酐反應最相關？',
      options: [
        { id: 'a', text: 'SO₂/SO₃ 加水形成 H₂SO₃/H₂SO₄；CO₂ 加水形成 H₂CO₃' },
        { id: 'b', text: 'CO 加水形成 H₂CO₃；NO 加水形成 HNO₃' },
        { id: 'c', text: 'BaO 與 CaO 加水形成強酸' },
        { id: 'd', text: 'S₈ 直接溶水形成濃硫酸' }
      ],
      correctId: 'a',
      explanation: 'SO₂、SO₃ 與 CO₂ 皆為典型酸性氧化物（酸酐），CO 與 NO 則為不與水反應的中性氧化物。'
    },
    {
      id: 'rev-q7',
      question: '【跨概念：氮化學】下列關於氮化合物的配對，哪一組的氧化態全部標示正確？',
      options: [
        { id: 'a', text: 'NH₃ (−3)、N₂H₄ (−2)、NO (+2)、HNO₃ (+5)' },
        { id: 'b', text: 'NH₃ (+3)、N₂O (−1)、NO₂ (+2)、HNO₂ (+5)' },
        { id: 'c', text: 'N₂ (0)、NO (+1)、N₂O (+2)、NO₃⁻ (+6)' },
        { id: 'd', text: 'NH₄⁺ (−1)、NH₂OH (+1)、NO₂ (+4)、HNO₃ (+3)' }
      ],
      correctId: 'a',
      explanation: 'NH₃（−3）、N₂H₄（−2）、NO（+2）、HNO₃（+5）完全正確，展現氮橫跨 −3 到 +5 的多樣化學態。'
    },
    {
      id: 'rev-q8',
      question: '【跨概念：磷與氮比較】為何磷在室溫下存在四面體 P₄ 固體而不像氮一樣以雙原子 P₂ 氣體存在？',
      options: [
        { id: 'a', text: '因為 P≡P 參鍵鍵能（490 kJ/mol）遠弱於 N≡N（941 kJ/mol），而 P–P 單鍵卻比 N–N 強' },
        { id: 'b', text: '因為磷原子沒有價電子可形成 π 鍵' },
        { id: 'c', text: '因為白磷是離子化合物' },
        { id: 'd', text: '因為氮的電負度比磷低' }
      ],
      correctId: 'a',
      explanation: '對第三週期的磷而言，形成多條 P–P 單鍵比形成弱 π 鍵所組成的 P≡P 參鍵更符合熱力學穩定。'
    },
    {
      id: 'rev-q9',
      question: '【跨概念：矽酸鹽結構】長石（如正長石 Orthoclase）是將石英（SiO₂）中四分之一的 Si⁴⁺ 以 Al³⁺ 取代，再由 K⁺ 補償電中性所形成，其化學式為何？',
      options: [
        { id: 'a', text: 'KAlSiO₄' },
        { id: 'b', text: 'KAlSi₃O₈' },
        { id: 'c', text: 'K₂AlSi₃O₈' },
        { id: 'd', text: 'KAl₂Si₂O₈' }
      ],
      correctId: 'b',
      explanation: '取 4 個 SiO₂ 單位得 Si₄O₈；將 1/4（1 個）Si⁴⁺ 換成 Al³⁺ 得 [AlSi₃O₈]⁻（差 1 個正電），補 1 個 K⁺ 得 KAlSi₃O₈。'
    },
    {
      id: 'rev-q10',
      question: '【跨概念：綜合反應判斷】下列哪一個反應組合會釋放出可用於焊接高溫火焰的可燃氣體？',
      options: [
        { id: 'a', text: 'CaCO₃(s) 加強酸 → CO₂(g)' },
        { id: 'b', text: 'CaC₂(s) 加水 → C₂H₂(g)（乙炔）' },
        { id: 'c', text: 'SO₃(g) 溶入濃 H₂SO₄ → H₂S₂O₇' },
        { id: 'd', text: '4 H₃BO₃(s) 加熱 → H₂B₄O₇(s) + 5 H₂O(g)' }
      ],
      correctId: 'b',
      explanation: '碳化鈣（CaC₂）加水釋放乙炔（C₂H₂），乙炔與純氧燃燒的火焰溫度可超過 3000 °C，廣泛應用於氧乙炔氣焊。'
    }
  ]
}
