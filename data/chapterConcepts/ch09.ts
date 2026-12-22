import type { ChapterConceptMap } from './types'

export const CH09_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 9,
  chapterKey: 'ch09',
  partLabel: 'Part II · Atomic Structure & Bonding · Chapter 9',
  titleZh: '分子幾何與鍵結理論',
  subtitleEn: 'Molecular Geometry and Bonding Theories',
  introStory:
    '從氣球互相推開的直覺、水與二氧化碳截然不同的溶解力，到液態氧為何會被磁鐵吸住、胡蘿蔔為何呈現橘紅色，分子的 3D 立體形狀與電子軌域排列決定了物質的真實性格。本章結合 VSEPR 幾何模型、價鍵與混成軌域，以及分子軌域理論，帶你從平面路易斯結構走進真正的立體化學世界。',
  groups: [
    {
      id: 'vsepr-polarity',
      labelZh: '一、VSEPR 幾何與分子極性',
      labelEn: 'VSEPR Geometry & Polarity',
      descriptionZh: '運用電子域排斥模型預測 2–6 個電子域與多中心有機分子的立體形狀，並以 3D 向量合成判斷分子整體極性。',
      color: 'teal'
    },
    {
      id: 'valence-bond-hybrid',
      labelZh: '二、價鍵理論與混成軌域',
      labelEn: 'Valence Bond & Hybrid Orbitals',
      descriptionZh: '從軌域重疊位能曲線理解共價鍵的形成，掌握 sp / sp² / sp³ 混成與其適用邊界，並區分 σ 鍵、π 鍵與離域 π 系統。',
      color: 'amber'
    },
    {
      id: 'molecular-orbital',
      labelZh: '三、分子軌域理論',
      labelEn: 'Molecular Orbital Theory',
      descriptionZh: '以電子波的建設性與破壞性干涉建構分子軌域能階圖，計算鍵級、解釋 O₂ 順磁性，並連結 HOMO–LUMO 能隙與物質色彩。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-vsepr-basic',
      badge: '9-1',
      groupId: 'vsepr-polarity',
      titleZh: '立體形狀與 VSEPR 基礎',
      titleEn: '3D Shape & Basic VSEPR Model',
      summaryZh: '以電子域排斥原理預測 2–4 電子域的電子域幾何與分子幾何，並理解孤對電子與多重鍵對鍵角的壓縮效應。',
      estimatedMinutes: 6,
      learnSectionId: 'ch09-c1-learn',
      practiceSectionId: 'ch09-c1-practice',
      flashcards: [
        {
          id: 'fc-vsepr',
          termZh: '價層電子對排斥模型',
          termEn: 'VSEPR Model',
          definition: '中心原子周圍的電子域（單鍵、多重鍵、孤對電子各算 1 個）皆帶負電而互相排斥，會自動排列成彼此距離最遠的立體幾何。',
          example: '氨（NH₃）有 4 個電子域（3 鍵結 + 1 孤對），電子域幾何為四面體，分子幾何為三角錐形。'
        },
        {
          id: 'fc-electron-vs-molecular',
          termZh: '電子域幾何 vs 分子幾何',
          termEn: 'Electron-Domain vs Molecular Geometry',
          definition: '電子域幾何包含所有鍵結與孤對電子的空間排布；分子幾何則只描述實際原子的空間位置，不包含孤對電子。',
          example: '水（H₂O）的電子域幾何是四面體，但分子幾何是彎曲形（鍵角 104.5°）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在 VSEPR 模型中，中心原子周圍的 1 根雙鍵或 1 根三鍵分別算作幾個電子域（Electron Domain）？',
          options: [
            { id: 'a', text: '雙鍵算 2 個、三鍵算 3 個' },
            { id: 'b', text: '雙鍵與三鍵皆各算 1 個電子域' },
            { id: 'c', text: '雙鍵算 1 個、三鍵算 2 個' },
            { id: 'd', text: '多重鍵不計入電子域，只有單鍵與孤對電子才計入' }
          ],
          correctId: 'b',
          explanation: '在 VSEPR 模型中，每個指向特定鄰近原子的鍵結區域（不論單鍵、雙鍵或三鍵）或每對孤對電子，都視為 1 個獨立電子域。'
        },
        {
          id: 'c1-q2',
          question: '比較甲烷（CH₄）、氨（NH₃）與水（H₂O）的鍵角大小順序，下列何者正確？',
          options: [
            { id: 'a', text: 'H₂O > NH₃ > CH₄' },
            { id: 'b', text: 'NH₃ > CH₄ > H₂O' },
            { id: 'c', text: 'CH₄（109.5°）> NH₃（107°）> H₂O（104.5°）' },
            { id: 'd', text: '三者同為四面體電子域幾何，故鍵角皆為 109.5°' }
          ],
          correctId: 'c',
          explanation: '三者皆有 4 個電子域，但孤對電子只受單一原子核吸引而較膨脹，排斥力順序為「孤對–孤對 > 孤對–鍵結 > 鍵結–鍵結」，孤對數從 0 → 1 → 2 使鍵角依序壓縮。'
        },
        {
          id: 'c1-q3',
          question: '光氣（Cl₂C=O）的中心碳原子接有 2 根 C–Cl 單鍵與 1 根 C=O 雙鍵（無孤對電子）。下列關於其分子幾何與鍵角的預測何者最合理？',
          options: [
            { id: 'a', text: '平面三角形；Cl–C–Cl 小於 120°、Cl–C=O 大於 120°' },
            { id: 'b', text: '平面三角形；三個夾角皆精確等於 120°' },
            { id: 'c', text: '三角錐形；Cl–C–Cl 約 107°' },
            { id: 'd', text: '彎曲形；Cl–C–Cl 約 104.5°' }
          ],
          correctId: 'a',
          explanation: '碳原子周圍有 3 個鍵結電子域且無孤對電子，故電子域與分子幾何皆為平面三角形；但 C=O 雙鍵電子密度高於單鍵、斥力較強，因此將 Cl–C–Cl 壓縮至 111.4°、Cl–C=O 撐大至 124.3°。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 2–4 電子域幾何與孤對／雙鍵鍵角微調',
          question: '請判斷 BeCl₂（氣態）、SO₂、NH₃ 與 H₂O 的總電子域數、電子域幾何、分子幾何與鍵角特徵；並說明為何 Cl₂C=O 的 Cl–C–Cl 鍵角會明顯小於 120°（111.4°）。',
          solution: [
            '1. BeCl₂（氣態）：中心 Be 接 2 個 Cl、0 對孤對 → 2 個電子域。電子域幾何與分子幾何皆為直線形，夾角 180°。',
            '2. SO₂：中心 S 有 2 個鍵結域（共振雙鍵／單鍵）+ 1 對孤對 → 3 個電子域。電子域幾何為平面三角形，分子幾何為彎曲形，孤對排斥使鍵角略小於 120°（實測約 119°）。',
            '3. NH₃ 與 H₂O：兩者皆為 4 個電子域（電子域幾何均為四面體形）。NH₃ 含 1 對孤對，分子幾何為三角錐形，鍵角壓縮至約 107°；H₂O 含 2 對孤對，分子幾何為彎曲形，鍵角進一步壓縮至 104.5°。',
            '4. Cl₂C=O（光氣）：中心 C 有 3 個鍵結域（2 單鍵 + 1 雙鍵），無孤對，呈平面三角形。因 C=O 雙鍵的電子密度比 C–Cl 單鍵更高、佔據空間較大，對兩側 C–Cl 鍵產生較強排斥，使 Cl–C–Cl 壓縮為 111.4°，兩側 Cl–C=O 則撐大為 124.3°（111.4° + 2 × 124.3° = 360.0°）。'
          ]
        }
      ]
    },
    {
      slug: 'c2-expanded-vsepr',
      badge: '9-2',
      groupId: 'vsepr-polarity',
      titleZh: '超價分子與多中心大分子',
      titleEn: 'Hypervalent VSEPR & Multi-Center Molecules',
      summaryZh: '掌握 5–6 個電子域的雙三角錐與八面體衍生形狀、孤對優先位置，並逐一分析多中心有機分子的局部幾何。',
      estimatedMinutes: 7,
      learnSectionId: 'ch09-c2-learn',
      practiceSectionId: 'ch09-c2-practice',
      flashcards: [
        {
          id: 'fc-axial-equatorial',
          termZh: '雙三角錐的軸向位 vs 赤道位',
          termEn: 'Axial vs Equatorial Positions',
          definition: '在 5 電子域（雙三角錐）中，軸向位有 3 個 90° 近距離鄰居，而赤道位只有 2 個 90° 鄰居（另 2 個為 120°）。空間較寬敞的赤道位是孤對電子的首選位置。',
          example: 'SF₄（1 孤對）→ 蹺蹺板形；ClF₃（2 孤對）→ T 字形；XeF₂（3 孤對）→ 直線形。'
        },
        {
          id: 'fc-hypervalent-geometries',
          termZh: '八面體衍生分子幾何（6 電子域）',
          termEn: 'Octahedral-Derived Geometries',
          definition: '6 個電子域的 6 個頂點完全等價；第 1 對孤對可放任一頂點形成四角錐形，第 2 對孤對必位於其正對面（180°）形成平面四邊形。',
          example: 'SF₆ 為八面體形；IF₅ 為四角錐形（底角略小於 90°）；XeF₄ 為平面四邊形（90°）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '四氟化硫（SF₄）中心硫原子周圍有 4 根單鍵與 1 對孤對電子。根據 VSEPR 模型，孤對電子會佔據哪個位置？分子幾何為何？',
          options: [
            { id: 'a', text: '軸向位（Axial）；四角錐形' },
            { id: 'b', text: '赤道位（Equatorial）；蹺蹺板形（Seesaw）' },
            { id: 'c', text: '軸向位（Axial）；平面四邊形' },
            { id: 'd', text: '赤道位（Equatorial）；四面體形' }
          ],
          correctId: 'b',
          explanation: '5 個電子域採雙三角錐排列。赤道位只有 2 個 90° 鄰居（軸向位有 3 個），排斥力較小，因此孤對電子必占赤道位，剩餘 4 個氟原子形成蹺蹺板形（Seesaw）。'
        },
        {
          id: 'c2-q2',
          question: '四氟化氙（XeF₄）中心氙原子接有 4 個氟原子並帶有 2 對孤對電子。這 2 對孤對電子會如何排布？分子幾何為何？',
          options: [
            { id: 'a', text: '彼此夾角 90°；蹺蹺板形' },
            { id: 'b', text: '彼此夾角 180°（位於正對兩頂點）；平面四邊形（Square planar）' },
            { id: 'c', text: '位於赤道位；T 字形' },
            { id: 'd', text: '彼此夾角 109.5°；四面體形' }
          ],
          correctId: 'b',
          explanation: 'XeF₄ 有 6 個電子域（八面體電子域幾何）。為最小化最強的「孤對–孤對」排斥力，2 對孤對電子必置於彼此相隔 180° 的正對兩頂點，使剩餘 4 個 F 原子呈 90° 平面四邊形。'
        },
        {
          id: 'c2-q3',
          question: '在醋酸分子（CH₃–C(=O)–O–H）中，依序檢視「甲基碳（–CH₃）」、「羧基碳（–C(=O)–）」與「羥基氧（–O–H）」三個內部原子的分子幾何，何者正確？',
          options: [
            { id: 'a', text: '平面三角形、四面體形、直線形' },
            { id: 'b', text: '四面體形、平面三角形、彎曲形' },
            { id: 'c', text: '四面體形、直線形、三角錐形' },
            { id: 'd', text: '三角錐形、平面三角形、彎曲形' }
          ],
          correctId: 'b',
          explanation: '甲基碳有 4 個單鍵（四面體形，~109.5°）；羧基碳有 2 單鍵 + 1 雙鍵共 3 個電子域（平面三角形，~120°）；羥基氧有 2 單鍵 + 2 對孤對（彎曲形，< 109.5°）。'
        }
      ],
      problems: [
        {
          id: 'prob-1',
          label: '習題 1 · VSEPR 幾何與鍵角微調（O₃、SnCl₃⁻、IF₅）',
          question: '請預測臭氧（O₃）、三氯亞錫離子（SnCl₃⁻）與五氟化碘（IF₅）的電子域幾何、分子幾何與鍵角特徵。',
          solution: [
            '1. 臭氧（O₃）：中心氧原子接 2 個氧原子（1 單鍵 + 1 雙鍵共振）並有 1 對孤對電子 → 共 3 個電子域（平面三角形）。扣除孤對電子後分子幾何為「彎曲形」，因孤對電子排斥，鍵角略小於 120°（約 117°）。',
            '2. SnCl₃⁻：價電子總數 = 4 + 3×7 + 1 = 26。中心 Sn 接 3 個 Cl 並有 1 對孤對電子 → 共 4 個電子域（四面體）。分子幾何為「三角錐形」，鍵角略小於 109.5°。',
            '3. IF₅：價電子總數 = 7 + 5×7 = 42。中心 I 接 5 個 F 並有 1 對孤對電子 → 共 6 個電子域（八面體）。分子幾何為「四角錐形」，底部 4 個 F 被孤對電子往上推擠，實測頂端與底面夾角約 82°（小於 90°）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-molecular-polarity',
      badge: '9-3',
      groupId: 'vsepr-polarity',
      titleZh: '分子形狀與分子極性',
      titleEn: 'Molecular Shape & Polarity',
      summaryZh: '結合鍵偶極與 3D 立體對稱性進行向量合成，區分「含有極性鍵」與「分子整體具極性（μ > 0）」。',
      estimatedMinutes: 6,
      learnSectionId: 'ch09-c3-learn',
      practiceSectionId: 'ch09-c3-practice',
      flashcards: [
        {
          id: 'fc-dipole-moment',
          termZh: '分子偶極矩',
          termEn: 'Molecular Dipole Moment (μ)',
          definition: '多原子分子所有個別「鍵偶極」的 3D 向量總和。高度對稱的分子即使含有極性鍵，向量仍會完全抵銷而成非極性分子。',
          example: 'CO₂（直線形）合偶極矩為 0 D（非極性）；H₂O（彎曲形）合偶極矩為 1.85 D（極性）。'
        },
        {
          id: 'fc-symmetry-cancel',
          termZh: '判斷分子極性的雙重條件',
          termEn: 'Two-Step Polarity Check',
          definition: '分子呈極性須同時滿足：(1) 分子中存在電負度差異形成的極性共價鍵；(2) 立體幾何或外圍原子不對稱，使各鍵偶極向量無法完全抵銷。',
          example: 'CCl₄（全相同 Cl，正四面體）為非極性；但將一個 Cl 換成 H 得到 CH₃Cl，對稱性破壞而變為極性（μ = 1.87 D）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '下列哪一組分子雖然都含有極性共價鍵，但整個分子卻都是「非極性分子（μ = 0）」？',
          options: [
            { id: 'a', text: 'CO₂、BF₃、XeF₄、SF₆' },
            { id: 'b', text: 'CO₂、SO₂、NH₃、CCl₄' },
            { id: 'c', text: 'H₂O、CH₃Cl、SF₄、IF₅' },
            { id: 'd', text: 'BF₃、NH₃、CH₂F₂、CCl₄' }
          ],
          correctId: 'a',
          explanation: 'CO₂（直線）、BF₃（平面三角）、XeF₄（平面四邊）與 SF₆（八面體）的外圍原子完全相同且高度對稱，所有鍵偶極向量總和皆精確抵銷為零。'
        },
        {
          id: 'c3-q2',
          question: '已知 CCl₄（四氯化碳）為非極性分子，而 CH₃Cl（氯甲烷）為明顯極性分子（μ = 1.87 D）。造成兩者極性差異的最主要原因是什麼？',
          options: [
            { id: 'a', text: 'CH₃Cl 的電子域幾何變成了平面四邊形' },
            { id: 'b', text: 'CH₃Cl 中心碳原子多出了一對孤對電子' },
            { id: 'c', text: '兩者皆為四面體形，但 CH₃Cl 外圍原子不完全相同，導致鍵偶極向量無法互相抵銷' },
            { id: 'd', text: 'C–Cl 鍵在 CCl₄ 中是非極性鍵，在 CH₃Cl 中才變成極性鍵' }
          ],
          correctId: 'c',
          explanation: 'CCl₄ 與 CH₃Cl 同為四面體幾何且皆含極性 C–Cl 鍵；但 CH₃Cl 周圍為 3 個 H 與 1 個 Cl，取代基不對稱使得 C–Cl 偶極向量無法被抵銷。'
        },
        {
          id: 'c3-q3',
          question: '假設某假想的 AX₂ 彎曲分子，兩根等大的 A–X 鍵偶極大小皆為 μ_bond = 1.60 D，若將 X–A–X 鍵角從 180° 彎折至 119°，分子淨偶極矩 μ_net 的變化為何？（提示：μ_net = 2 μ_bond cos(θ/2)）',
          options: [
            { id: 'a', text: '維持在 0 D 不變' },
            { id: 'b', text: '從 0 D 增加至約 1.62 D，分子由非極性變為極性' },
            { id: 'c', text: '從 3.20 D 降至約 1.62 D' },
            { id: 'd', text: '從 0 D 變為 3.20 D' }
          ],
          correctId: 'b',
          explanation: 'θ = 180° 時 cos(90°) = 0，μ_net = 0 D（完全抵銷）；θ = 119° 時 cos(59.5°) ≈ 0.5075，故 μ_net = 2 × 1.60 × 0.5075 ≈ 1.62 D，分子變成極性。'
        }
      ],
      problems: [
        {
          id: 'prob-2',
          label: '習題 2 · 計算 O–H 單鍵偶極矩（向量合成）',
          question: '已知水分子（H₂O）的 H–O–H 鍵角為 104.5°，實驗測得整個水分子的淨偶極矩 μ_net = 1.85 D。假設淨偶極矩完全來自兩根等大的 O–H 鍵偶極向量合成，請計算單一根 O–H 鍵的鍵偶極大小（D）。',
          solution: [
            '1. 兩支等大（μ_bond）且夾角 θ = 104.5° 的向量，垂直對稱軸的分量互相抵銷，沿角平分線的分量疊加：μ_net = 2 × μ_bond × cos(θ / 2)。',
            '2. 代入 θ / 2 = 104.5° / 2 = 52.25°，cos(52.25°) ≈ 0.6122。',
            '3. 解出 μ_bond = 1.85 / (2 × 0.6122) ≈ 1.51 D，方向由帶部分正電的 H 指向電負度較大的 O。'
          ]
        }
      ]
    },
    {
      slug: 'c4-orbital-overlap',
      badge: '9-4',
      groupId: 'valence-bond-hybrid',
      titleZh: '價鍵理論與軌域重疊',
      titleEn: 'Valence-Bond Theory & Orbital Overlap',
      summaryZh: '透過原子軌域重疊與核間位能曲線（Morse 曲線），連結平衡鍵長、鍵能與吸引／排斥力的動態平衡。',
      estimatedMinutes: 5,
      learnSectionId: 'ch09-c4-learn',
      practiceSectionId: 'ch09-c4-practice',
      flashcards: [
        {
          id: 'fc-vb-overlap',
          termZh: '價鍵理論與軌域重疊',
          termEn: 'Valence-Bond Theory & Overlap',
          definition: '當兩個原子各自的半滿價軌域在空間中重疊時，自旋相反的電子會集中在兩核之間，同時被雙核吸引而降低系統位能，形成共價鍵。',
          example: 'H₂ 由兩個 1s 軌域重疊；Cl₂ 由兩個 3p 軌域端對端重疊；HCl 由 H 的 1s 與 Cl 的 3p 重疊形成。'
        },
        {
          id: 'fc-morse-bond-energy',
          termZh: '平衡鍵長與鍵能（位能曲線谷底）',
          termEn: 'Equilibrium Bond Length & Bond Energy',
          definition: '核間位能曲線的最低點對應「吸引與排斥達成平衡」的距離（平衡鍵長 rₑ），該處位能深度（Dₑ）即為打斷該共價鍵所需的鍵能。',
          example: 'H₂ 的平衡鍵長為 74 pm，鍵能為 436 kJ/mol；Cl₂ 的鍵長為 199 pm，鍵能為 242 kJ/mol。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '根據價鍵理論，兩個原子相互靠近形成穩定共價鍵的過程中，下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩顆原子核距離越近，系統位能越低且永不上升' },
            { id: 'b', text: '軌域重疊使電子雲集中於兩核之間，當吸引與排斥平衡時位能達到最低點' },
            { id: 'c', text: '必須是兩個完全相同的原子軌域（如 1s–1s）才能重疊成鍵，1s–3p 無法成鍵' },
            { id: 'd', text: '進入重疊區的兩顆電子必須具有相同的自旋方向' }
          ],
          correctId: 'b',
          explanation: '自旋相反的兩顆電子集中於核間同時吸引兩核而降低位能；若繼續過度靠近，兩核正電排斥會使位能急劇飆高。異種軌域（如 HCl 的 1s–3p）也能有效重疊成鍵。'
        },
        {
          id: 'c4-q2',
          question: '在 H₂ 的核間位能曲線上，當核間距 r 由平衡鍵長 74 pm 被強行壓縮至 35 pm 時，系統位能為何會由 −436 kJ/mol 急升至正值（> 0）？',
          options: [
            { id: 'a', text: '原子軌域完全分離不再重疊' },
            { id: 'b', text: '兩個帶正電的原子核之間產生強烈的靜電排斥力' },
            { id: 'c', text: '電子被拋射離開分子形成離子鍵' },
            { id: 'd', text: '氫原子瞬間轉化為氦原子' }
          ],
          correctId: 'b',
          explanation: '當核間距遠小於平衡鍵長時，兩核間的庫侖正電排斥力急劇增大並遠超電子–核吸引力，使系統位能陡升至正值。'
        },
        {
          id: 'c4-q3',
          question: '比較 H₂（1s–1s 重疊，rₑ = 74 pm，Dₑ = 436 kJ/mol）與 Cl₂（3p–3p 重疊，rₑ = 199 pm，Dₑ = 242 kJ/mol），下列推論何者最合理？',
          options: [
            { id: 'a', text: '鍵長越長，通常代表軌域重疊越強、鍵能越高' },
            { id: 'b', text: 'Cl₂ 的 3p 軌域較大且電子雲較分散、核距較長，因此鍵能小於緊密的 H₂ 1s–1s 鍵' },
            { id: 'c', text: 'Cl₂ 的鍵能較小是因為 Cl 原子的核電荷小於 H 原子' },
            { id: 'd', text: '位能曲線谷底越深代表該共價鍵越容易斷裂' }
          ],
          correctId: 'b',
          explanation: '位能曲線谷底越深代表需要更多能量才能拆散兩原子（鍵更強）。H₂ 體積小、1s 軌域重疊緊密故鍵短且強；Cl₂ 較大且 3p 軌域較彌散，鍵長較長、鍵能較低。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '應用題 · 核間位能曲線定量判讀（Morse 模型）',
          question: 'H₂ 的共價鍵位能可用 Morse 模型近似：V(r) = Dₑ[1 − e^(−a(r − rₑ))]² − Dₑ，其中 Dₑ = 436 kJ/mol、rₑ = 74 pm、a = 0.0194 pm⁻¹。(1) 請計算 r = 74 pm、r = 120 pm 與 r = 35 pm 三處的位能並判讀各區間的主導作用力；(2) 若要將 H₂ 解離為兩個獨立 H 原子，至少需提供多少能量（kJ/mol）？',
          solution: [
            '1. 在 r = 74 pm（平衡鍵長）：r − rₑ = 0 → e⁰ = 1 → V(74) = 436(0 − 1) = −436.0 kJ/mol。此為位能谷底，吸引與排斥達成平衡。',
            '2. 在 r = 120 pm（逐步靠近區）：a(r − rₑ) = 0.0194 × 46 = 0.8924 → e^(−0.8924) ≈ 0.4097 → (1 − 0.4097)² ≈ 0.3485 → V(120) = 436 × (0.3485 − 1) ≈ −284.1 kJ/mol。此時位能仍為負值，隨距離縮短軌域重疊增強、吸引力主導。',
            '3. 在 r = 35 pm（強排斥區）：a(r − rₑ) = 0.0194 × (−39) = −0.7566 → e^(0.7566) ≈ 2.131 → (1 − 2.131)² ≈ 1.279 → V(35) = 436 × (1.279 − 1) ≈ +121.7 kJ/mol。位能高於 0，代表核–核正電排斥力主導，系統極不穩定。',
            '4. 解離至 r → ∞ 時 V(∞) = 0 kJ/mol，因此從谷底解離 1 mol H₂ 至少需要 0 − (−436) = 436 kJ/mol 的能量。'
          ]
        }
      ]
    },
    {
      slug: 'c5-hybrid-orbitals',
      badge: '9-5',
      groupId: 'valence-bond-hybrid',
      titleZh: '混成軌域與模型邊界',
      titleEn: 'Hybrid Orbitals & Model Limitations',
      summaryZh: '理解 sp、sp²、sp³ 混成如何守恆軌域數並符合 VSEPR 幾何，同時釐清為何現代化學不再以 3d 混成解釋超價分子。',
      estimatedMinutes: 6,
      learnSectionId: 'ch09-c5-learn',
      practiceSectionId: 'ch09-c5-practice',
      flashcards: [
        {
          id: 'fc-hybridization',
          termZh: '混成軌域',
          termEn: 'Hybrid Orbitals (sp, sp², sp³)',
          definition: '同一原子上的價層 s 與 p 原子軌域進行數學混合，產生個數相等、形狀與能量等價的新軌域，以符合實際鍵角。',
          example: '甲烷（CH₄）的碳原子將 1 個 2s 與 3 個 2p 混成 4 個指向四面體頂點的 sp³ 軌域（109.5°）。'
        },
        {
          id: 'fc-hybrid-conservation',
          termZh: '軌域個數守恆與模型邊界',
          termEn: 'Orbital Conservation & d-Orbital Myth',
          definition: '混入 k 個原子軌域必產生 k 個混成軌域，並保留未參與混成的 p 軌域用於形成 π 鍵。但第三週期超價分子（如 SF₆、PCl₅）的 3d 能階過高，不應使用 sp³d / sp³d² 混成解釋。',
          example: '1s + 2p → 3 個 sp²（保留 1 個未混成 p）；SF₆ 幾何用 VSEPR 預測，鍵結本質則需多中心 MO 理論描述。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '關於混成軌域，下列敘述何者正確？',
          options: [
            { id: 'a', text: '孤對電子不能放入混成軌域，只能待在純 p 軌域中。' },
            { id: 'b', text: '六氟化硫（SF₆）的 6 根鍵是用硫的 sp³d² 混成軌域形成的，3d 軌域貢獻最大。' },
            { id: 'c', text: '中心原子有 3 個電子域（例如 O₃ 或 H₂CO 的碳）時採 sp² 混成，並保留 1 個未混成 p 軌域。' },
            { id: 'd', text: 'sp 混成軌域由 1 個 s 與 2 個 p 混成，夾角為 120°。' }
          ],
          correctId: 'c',
          explanation: '3 個電子域對應平面三角形與 sp² 混成（1s + 2p → 3 sp²，剩 1 個垂直未混成 p 軌域可形成 π 鍵）。孤對電子可占混成軌域（如 H₂O、NH₃）；現代計算亦證實 SF₆ 不應使用 3d 混成。'
        },
        {
          id: 'c5-q2',
          question: '關於 sp 混成軌域的組成、數量與空間夾角，下列敘述何者完全正確？',
          options: [
            { id: 'a', text: '1 個 s + 1 個 p → 2 個 sp 混成軌域（180°），保留 2 個互相垂直的未混成 p 軌域' },
            { id: 'b', text: '1 個 s + 1 個 p → 1 個 sp 混成軌域（180°），保留 3 個未混成 p 軌域' },
            { id: 'c', text: '1 個 s + 2 個 p → 3 個 sp 混成軌域（120°），保留 1 個未混成 p 軌域' },
            { id: 'd', text: '1 個 s + 3 個 p → 4 個 sp 混成軌域（109.5°），無未混成 p 軌域' }
          ],
          correctId: 'a',
          explanation: '混成前後軌域數守恆：1 個 s 與 1 個 p 混成 2 個等價 sp 軌域，彼此夾角 180°（直線形）；其餘 2 個未混成 p 軌域互相垂直，可用於形成 2 根 π 鍵（如 C₂H₂、CO₂）。'
        },
        {
          id: 'c5-q3',
          question: '為什麼現代量子化學強調不應再用「sp³d² 混成」來解釋 SF₆ 的鍵結？',
          options: [
            { id: 'a', text: '因為硫原子在週期表中完全沒有 3d 軌域' },
            { id: 'b', text: '因為硫的 3d 軌域能階過高，幾乎不參與成鍵' },
            { id: 'c', text: '因為 SF₆ 實際上不是八面體，而是平面六邊形' },
            { id: 'd', text: '因為氟原子會排斥所有 d 軌域中的電子' }
          ],
          correctId: 'b',
          explanation: '第三週期元素（如 P、S）雖然有空 3d 軌域，但計算證實其能量遠高於 3s 與 3p，對成鍵幾乎沒有貢獻；SF₆ 幾何仍可用 VSEPR 準確預測，而電子結構需由多中心分子軌域理論描述。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '應用題 · 混成軌域指派與科學模型邊界辨析（CH₃COOH 與 PCl₅）',
          question: '請判斷乙烯醇（H₂C=CHOH）中三個內部原子（兩個碳原子 C₁、C₂ 與氧原子 O）的混成軌域類型、保留的未混成 p 軌域數與理想鍵角；並說明為什麼對於 PCl₅ 的五個鍵不建議指派 sp³d 混成。',
          solution: [
            '1. 末端雙鍵碳（=CH₂，C₂）：接 2 個 H 與 1 根 C=C 雙鍵 → 共 3 個電子域 → 採 sp² 混成（夾角約 120°），保留 1 個垂直未混成 2p 軌域用於形成 C=C 的 π 鍵。',
            '2. 中間雙鍵碳（–CH=，C₁）：接 1 個 H、1 個 O 與 1 根 C=C 雙鍵 → 共 3 個電子域 → 採 sp² 混成（夾角約 120°），保留 1 個垂直未混成 2p 軌域與 C₂ 的 2p 側向重疊。',
            '3. 羥基氧（–OH，O）：接 1 個 C、1 個 H 並帶 2 對孤對電子 → 共 4 個電子域 → 採 sp³ 混成（無未混成 p 軌域），其中 2 個 sp³ 容納孤對電子，H–O–C 鍵角因孤對排斥略小於 109.5°。',
            '4. PCl₅ 模型邊界：P 的 3d 軌域能量遠高於 3s 與 3p，量化計算顯示 3d 對成鍵幾乎無貢獻。因此 PCl₅ 的雙三角錐幾何可由 VSEPR 準確預測，但不應簡化歸因於 sp³d 混成，而應視為需以多中心分子軌域理論處理的系統。'
          ]
        }
      ]
    },
    {
      slug: 'c6-multiple-bonds',
      badge: '9-6',
      groupId: 'valence-bond-hybrid',
      titleZh: '多重鍵與離域 π 系統',
      titleEn: 'Multiple Bonds & Delocalized π Systems',
      summaryZh: '區分 σ 鍵與 π 鍵的重疊方式與旋轉剛性，並透過價電子帳本理解苯、臭氧與碳酸根的離域 π 穩定性。',
      estimatedMinutes: 7,
      learnSectionId: 'ch09-c6-learn',
      practiceSectionId: 'ch09-c6-practice',
      flashcards: [
        {
          id: 'fc-sigma-pi',
          termZh: 'σ 鍵與 π 鍵',
          termEn: 'Sigma (σ) and Pi (π) Bonds',
          definition: 'σ 鍵由軌域沿核間軸端對端重疊而成，電子雲集中於兩核連線；π 鍵由未混成 p 軌域側向重疊而成，電子雲位於軸線上下方且限制旋轉。',
          example: '乙烯（C₂H₄）的 C=C 雙鍵含 1 根 σ 鍵與 1 根 π 鍵；乙炔（C₂H₂）的三鍵含 1 根 σ 鍵與 2 根 π 鍵。'
        },
        {
          id: 'fc-delocalized-pi',
          termZh: '離域 π 鍵',
          termEn: 'Delocalized π Bonding',
          definition: '在具多個等價共振結構的平面分子中，π 電子分散於三個以上原子的垂直 p 軌域中，使鍵長均一化並提升分子穩定度。',
          example: '苯（C₆H₆）擁有 6 顆離域 π 電子，6 根 C–C 鍵長皆為 140 pm。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '甲醛（H₂C=O）與乙炔（H–C≡C–H）分子中，分別含有多少根 σ 鍵與 π 鍵？',
          options: [
            { id: 'a', text: '甲醛：2 σ, 2 π；乙炔：2 σ, 3 π' },
            { id: 'b', text: '甲醛：3 σ, 1 π；乙炔：3 σ, 2 π' },
            { id: 'c', text: '甲醛：4 σ, 0 π；乙炔：3 σ, 2 π' },
            { id: 'd', text: '甲醛：3 σ, 1 π；乙炔：2 σ, 2 π' }
          ],
          correctId: 'b',
          explanation: '每根單鍵算 1 σ、雙鍵算 1 σ + 1 π、三鍵算 1 σ + 2 π。甲醛有 2 單鍵 + 1 雙鍵 = 3 σ, 1 π；乙炔有 2 單鍵 + 1 三鍵 = 3 σ, 2 π。'
        },
        {
          id: 'c6-q2',
          question: '為何乙烷（C₂H₆）分子兩端的甲基能自由旋轉，但乙烯（C₂H₄）的六個原子卻被鎖定在同一平面而無法自由扭轉？',
          options: [
            { id: 'a', text: '乙烷的碳原子採 sp 混成，鍵長較短' },
            { id: 'b', text: '乙烯的 C=C 雙鍵含有一根側向重疊的 π 鍵，旋轉會破壞 p 軌域平行重疊而需額外斷鍵能量' },
            { id: 'c', text: '乙烯中的氫原子之間形成了強烈的離子鍵' },
            { id: 'd', text: '乙烷含有離域 π 電子雲，像潤滑劑一樣幫助旋轉' }
          ],
          correctId: 'b',
          explanation: 'σ 鍵電子雲呈軸對稱，繞核間軸旋轉不改變重疊程度；π 鍵需兩個未混成 p 軌域保持平行才能側向重疊，強制扭轉會打斷 π 鍵。'
        },
        {
          id: 'c6-q3',
          question: '實驗測得苯（C₆H₆）的 6 根 C–C 鍵長完全相同，皆為 140 pm（介於 C–C 單鍵 154 pm 與 C=C 雙鍵 134 pm 之間）。下列解釋何者最正確？',
          options: [
            { id: 'a', text: '苯環實際上是 3 根單鍵與 3 根雙鍵每秒快速互換位置' },
            { id: 'b', text: '苯的 6 個 sp² 碳各提供 1 個垂直 2p 軌域，形成 6 顆 π 電子均勻分散於整個環上的離域 π 系統' },
            { id: 'c', text: '苯環的碳原子全部採 sp³ 混成，因此無任何 π 鍵' },
            { id: 'd', text: '苯中的 6 根 C–C 鍵其實都是三鍵' }
          ],
          correctId: 'b',
          explanation: '共振並不是單雙鍵來回跳動，而是單一真實結構：6 顆 π 電子離域在六個共平面碳的垂直 2p 軌域中，使每根 C–C 鍵性質完全等價且特別穩定。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '應用題 · σ / π 鍵盤點與離域 π 價電子帳本（C₆H₆ 與 CO₃²⁻）',
          question: '請分別分析苯（C₆H₆）與碳酸根離子（CO₃²⁻）的總價電子數、σ 鍵數（及電子數）、平面內孤對電子數、垂直離域 π 系統電子數，並說明此結構如何解釋兩者的實測鍵長特性。',
          solution: [
            '1. 苯（C₆H₆）：總價電子 = 6×4 + 6×1 = 30 顆。6 根 C–C + 6 根 C–H 共 12 根 σ 鍵（24 顆電子），平面內孤對電子 = 0 顆，剩餘 6 顆電子占據 6 個碳原子的垂直 2p 軌域形成環狀離域 π 系統。因此 6 根 C–C 鍵完全等長（140 pm，介於單鍵 154 pm 與雙鍵 134 pm 之間）。',
            '2. 碳酸根離子（CO₃²⁻）：總價電子 = 4 + 3×6 + 2 = 24 顆。3 根 C–O 共 3 根 σ 鍵（6 顆電子），三個氧原子各保留 2 對位於分子平面內的 sp² 孤對電子（3×4 = 12 顆電子），剩餘 6 顆電子分布在 1 個 C 與 3 個 O 共 4 個垂直 2p 軌域組成的離域 π 系統中。',
            '3. CO₃²⁻ 鍵長解釋：3 個等價共振結構代表該 1 根雙鍵（2 顆 π 成鍵電子）均勻分散於 3 個 C–O 鍵上，另 4 顆垂直 p 電子為非鍵電子，故 3 根 C–O 鍵完全等長，平均鍵級為 1 + 1/3 = 4/3 ≈ 1.33，呈對稱平面三角形（120°）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-mo-basics',
      badge: '9-7',
      groupId: 'molecular-orbital',
      titleZh: '分子軌域基礎與相位',
      titleEn: 'MO Theory Basics & Wave Phase',
      summaryZh: '從波函數相位組合認識成鍵與反鍵軌域及節面，並使用 1s 分子軌域能階圖計算 H₂⁺、H₂、He₂⁺、He₂ 的鍵級。',
      estimatedMinutes: 6,
      learnSectionId: 'ch09-c7-learn',
      practiceSectionId: 'ch09-c7-practice',
      flashcards: [
        {
          id: 'fc-bond-order',
          termZh: '鍵級',
          termEn: 'Bond Order',
          definition: '分子軌域理論中衡量共價鍵強度的指標：鍵級 = ½（成鍵電子數 − 反鍵電子數）。鍵級越大，鍵越短、鍵能越高；鍵級為 0 表示無法成鍵。',
          example: 'N₂ 鍵級為 3（極穩定）；O₂⁺ 鍵級為 2.5；He₂ 與 Be₂ 鍵級為 0。'
        },
        {
          id: 'fc-mo-phase-node',
          termZh: '成鍵 MO vs 反鍵 MO 與節面',
          termEn: 'Bonding vs Antibonding MO & Nodal Plane',
          definition: '同相位原子軌域相加（建設性干涉）使核間電子雲密度增加、能量降低，稱為成鍵 MO（如 σ₁ₛ）；反相位相減（破壞性干涉）在核間產生電子密度為零的節面、能量升高，稱為反鍵 MO（如 σ*₁ₛ）。',
          example: '2 個 1s 原子軌域組合必同時產生 2 個分子軌域：1 個 σ₁ₛ 與 1 個 σ*₁ₛ。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '將兩個氫原子的 1s 原子軌域以「反相位（破壞性干涉）」組合時，會形成何種分子軌域？其能量與核間電子密度有何特徵？',
          options: [
            { id: 'a', text: 'σ₁ₛ 成鍵軌域；能量降低、核間電子雲集中' },
            { id: 'b', text: 'σ*₁ₛ 反鍵軌域；能量升高、兩核之間出現電子密度為 0 的節面' },
            { id: 'c', text: 'π₂ₚ 成鍵軌域；電子雲位於核間軸上下方' },
            { id: 'd', text: '兩個完全獨立的 1s 軌域，能量不變' }
          ],
          correctId: 'b',
          explanation: '反相位波函數相減會抵銷兩核之間的振幅，產生 ψ² = 0 的節面（Nodal Plane），電子被推向兩核外側而無法有效屏蔽核間排斥，能量因而升高成為反鍵軌域 σ*₁ₛ。'
        },
        {
          id: 'c7-q2',
          question: '根據 1s 分子軌域能階圖計算 H₂⁺、H₂、He₂⁺、He₂ 四種物種的鍵級（Bond Order），下列何者正確？',
          options: [
            { id: 'a', text: 'H₂⁺ = 0.5、H₂ = 1、He₂⁺ = 0.5、He₂ = 0' },
            { id: 'b', text: 'H₂⁺ = 1、H₂ = 2、He₂⁺ = 1、He₂ = 0' },
            { id: 'c', text: 'H₂⁺ = 0.5、H₂ = 1、He₂⁺ = 1.5、He₂ = 2' },
            { id: 'd', text: 'H₂⁺ = 0、H₂ = 1、He₂⁺ = 0.5、He₂ = 1' }
          ],
          correctId: 'a',
          explanation: '鍵級 = ½(成鍵 e⁻ − 反鍵 e⁻)：H₂⁺ 為 ½(1−0)=0.5；H₂ 為 ½(2−0)=1；He₂⁺ 為 ½(2−1)=0.5；He₂ 為 ½(2−2)=0（無法成鍵）。'
        },
        {
          id: 'c7-q3',
          question: 'He₂ 分子在常溫下無法穩定存在，但氦分子陽離子（He₂⁺）卻能在氣相實驗中被偵測到。下列解釋何者正確？',
          options: [
            { id: 'a', text: 'He₂⁺ 移走了 1 顆 σ*₁ₛ 反鍵電子，鍵級由 0 升至 0.5 > 0' },
            { id: 'b', text: 'He₂⁺ 多加了 1 顆成鍵電子，鍵級升至 1.5' },
            { id: 'c', text: 'He₂ 的兩顆核電荷太大，必須失去質子才能成鍵' },
            { id: 'd', text: 'He₂⁺ 中沒有任何反鍵電子，因此比 H₂ 更穩定' }
          ],
          correctId: 'a',
          explanation: 'He₂ 的電子組態為 (σ₁ₛ)²(σ*₁ₛ)²，鍵級為 0；移走 1 顆高能量反鍵電子形成 He₂⁺ 後組態為 (σ₁ₛ)²(σ*₁ₛ)¹，鍵級為 ½(2−1) = 0.5，因而具有弱鍵結而可被觀測。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '應用題 · 1s 分子軌域組態、鍵級與磁性比較',
          question: '請寫出 H₂⁺、H₂、He₂⁺ 與 He₂ 四種雙原子物種的 1s 分子軌域電子組態，並分別計算鍵級、判斷磁性（順磁／逆磁）與是否能穩定成鍵。最後請比較 H₂ 與 He₂⁺ 的鍵強弱，說明為何兩者同樣比兩個獨立原子穩定卻強度不同。',
          solution: [
            '1. H₂⁺（1 e⁻）：(σ₁ₛ)¹；鍵級 = ½(1−0) = 0.5；含 1 顆未成對電子（順磁性）；預期可存在（弱鍵）。',
            '2. H₂（2 e⁻）：(σ₁ₛ)²；鍵級 = ½(2−0) = 1.0；無未成對電子（逆磁性）；形成穩定共價單鍵。',
            '3. He₂⁺（3 e⁻）：(σ₁ₛ)²(σ*₁ₛ)¹；鍵級 = ½(2−1) = 0.5；含 1 顆未成對電子（順磁性）；鍵級大於 0，可在氣相測得。',
            '4. He₂（4 e⁻）：(σ₁ₛ)²(σ*₁ₛ)²；鍵級 = ½(2−2) = 0；無未成對電子（逆磁性）；成鍵與反鍵抵銷且反鍵略不利，無法形成穩定分子。',
            '5. 比較：H₂ 鍵級（1.0）大於 He₂⁺ 鍵級（0.5），且 H₂ 完全沒有反鍵電子，因此 H₂ 鍵能遠高於 He₂⁺、鍵長也遠短於 He₂⁺。'
          ]
        }
      ]
    },
    {
      slug: 'c8-period2-mo',
      badge: '9-8',
      groupId: 'molecular-orbital',
      titleZh: '第二週期 MO 與 HOMO–LUMO',
      titleEn: 'Period 2 MOs & HOMO–LUMO Gap',
      summaryZh: '建構 B₂ 至 Ne₂ 的雙原子分子軌域能階圖，解釋 s–p 混成反轉與 O₂ 順磁性，並將 HOMO–LUMO 能隙連結到分子色彩。',
      estimatedMinutes: 7,
      learnSectionId: 'ch09-c8-learn',
      practiceSectionId: 'ch09-c8-practice',
      flashcards: [
        {
          id: 'fc-paramagnetism',
          termZh: '順磁性與逆磁性',
          termEn: 'Paramagnetism vs Diamagnetism',
          definition: '含有一顆以上未成對電子的物質會被磁場吸引，稱為順磁性；所有電子皆成對的物質會被磁場微弱排斥，稱為逆磁性。',
          example: 'O₂ 與 B₂ 皆有 2 顆未成對電子（順磁性）；N₂ 與 F₂ 所有電子皆成對（逆磁性）。'
        },
        {
          id: 'fc-homo-lumo',
          termZh: 'HOMO–LUMO 能隙',
          termEn: 'HOMO–LUMO Energy Gap',
          definition: '最高占據分子軌域（HOMO）與最低未占分子軌域（LUMO）之間的能量差，決定分子吸收光子的最低能量與外觀顏色。',
          example: 'β-胡蘿蔔素具長共軛 π 系統，能隙落於可見藍紫光區（~450 nm），因此呈現橘紅色。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '為什麼液態氧（O₂）會被強磁鐵吸引，而液態氮（N₂）不會？',
          options: [
            { id: 'a', text: 'O₂ 鍵級為 3，比 N₂ 更強。' },
            { id: 'b', text: 'O₂ 的最高占據分子軌域 π*₂ₚ 上有 2 顆未成對電子（順磁性），而 N₂ 所有電子皆成對（逆磁性）。' },
            { id: 'c', text: 'O₂ 是極性分子，而 N₂ 是非極性分子。' },
            { id: 'd', text: 'O₂ 沒有任何反鍵電子，因此能與磁場共振。' }
          ],
          correctId: 'b',
          explanation: 'O₂ 有 12 顆價電子，最後 2 顆依洪德定則分占兩個簡併的 π*₂ₚ 反鍵軌域，造成 2 顆未成對電子而顯現順磁性；N₂ 有 10 顆價電子且全部成對，故為逆磁性。'
        },
        {
          id: 'c8-q2',
          question: '比較 O₂、O₂⁺ 與 O₂⁻ 三種物種的鍵長，由「最短到最長」排列為何？',
          options: [
            { id: 'a', text: 'O₂⁻ < O₂ < O₂⁺' },
            { id: 'b', text: 'O₂ < O₂⁺ < O₂⁻' },
            { id: 'c', text: 'O₂⁺ < O₂ < O₂⁻' },
            { id: 'd', text: '三者鍵長相同' }
          ],
          correctId: 'c',
          explanation: '從 O₂ 的 π*₂ₚ 反鍵軌域移走 1 顆電子形成 O₂⁺，鍵級由 2 升至 2.5（鍵最短、最強）；多加 1 顆電子到 π*₂ₚ 形成 O₂⁻，鍵級降至 1.5（鍵最長、最弱）。'
        },
        {
          id: 'c8-q3',
          question: '隨著有機分子中的共軛離域 π 雙鍵數目增加（如 1,3-丁二烯 → 1,3,5-己三烯 → β-胡蘿蔔素），其 HOMO–LUMO 能隙與吸收波長 λ 如何變化？',
          options: [
            { id: 'a', text: '能隙變大，吸收波長往紫外區藍移' },
            { id: 'b', text: '能隙變小，吸收波長往可見光長波長紅移' },
            { id: 'c', text: '能隙與吸收波長皆維持固定不變' },
            { id: 'd', text: '能隙變小，但吸收波長縮短' }
          ],
          correctId: 'b',
          explanation: '由 E = N_A h c / λ 可知能隙與吸收波長成反比。共軛 π 系統越長，離域範圍越廣，HOMO–LUMO 能隙越小，吸收峰從紫外區（217 nm → 258 nm）紅移進入可見光（450 nm 藍紫光），故物質呈現互補橘色。'
        }
      ],
      problems: [
        {
          id: 'prob-3',
          label: '習題 3 · 異核分子軌域與鍵級（NO、NO⁺、NO⁻）',
          question: '一氧化氮（NO）有 11 顆價電子，容易失去 1 顆電子形成 NO⁺，也可得 1 顆電子形成 NO⁻。請用第二週期 MO 能階圖（σ₂ₚ < π₂ₚ）比較三者的鍵級、N–O 鍵強度排序與磁性。',
          solution: [
            '1. NO（11 價電子）：(σ₂ₛ)²(σ*₂ₛ)²(σ₂ₚ)²(π₂ₚ)⁴(π*₂ₚ)¹ → 成鍵 8、反鍵 3 → 鍵級 = ½(8 − 3) = 2.5，含 1 顆未成對電子（順磁性）。因最高能量電子在反鍵軌域 π*₂ₚ，故極易失去它形成更穩定的 NO⁺。',
            '2. NO⁺（10 價電子，與 N₂ 等電子）：移走 π*₂ₚ 電子 → 成鍵 8、反鍵 2 → 鍵級 = 3.0，無未成對電子（逆磁性）。',
            '3. NO⁻（12 價電子，與 O₂ 等電子）：再加 1 顆電子進另一條 π*₂ₚ → 成鍵 8、反鍵 4 → 鍵級 = 2.0，具 2 顆未成對電子（順磁性）。',
            '4. 鍵強度排序（隨鍵級遞增）：NO⁻（2.0）< NO（2.5）< NO⁺（3.0）。'
          ]
        },
        {
          id: 'prob-4',
          label: '習題 4 · 實驗設計：驗證離域 π 鏈長度與 HOMO–LUMO 能隙的關係',
          question: '已知 1,3-丁二烯（2 雙鍵）、1,3,5-己三烯（3 雙鍵）皆無色，而 β-胡蘿蔔素（11 共軛雙鍵）呈橘紅色。你會如何設計實驗來量測三者的 HOMO–LUMO 能隙，並排除「只是分子變長」而非「共軛離域」所造成的影響？',
          solution: [
            '1. 量測方法：使用紫外–可見光吸收光譜儀（UV-Vis Spectrophotometer）分別測定各樣品溶液的最長吸收峰波長 λ_max（對應最低躍遷能量）。',
            '2. 能量換算與作圖：利用 E = N_A h c / λ_max 將吸收波長換算成莫耳躍遷能（kJ/mol），以「共軛雙鍵數（或離域 π 電子數）」為橫軸、「HOMO–LUMO 躍遷能 E」為縱軸作圖，檢驗是否隨共軛長度增加而單調遞減。',
            '3. 控制組設計：選用「分子碳鏈長度相近、甚至雙鍵數相同，但雙鍵彼此被飽和 sp³ 碳隔開（非共軛）」的分子（例如將 β-胡蘿蔔素完全氫化或改為孤立雙鍵多烯）測 UV-Vis 光譜。若非共軛分子只在短波長 UV 區吸收且呈現無色，即可證實是「離域 π 系統」而非單純分子長度決定了可見光吸收。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch09-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '【跨概念：VSEPR + 極性】比較三氟化硼（BF₃）與三氟化氯（ClF₃）的分子幾何與極性，下列何者正確？',
      options: [
        { id: 'a', text: '兩者皆為平面三角形，且皆為非極性分子' },
        { id: 'b', text: 'BF₃ 為平面三角形（非極性）；ClF₃ 因有 2 對赤道位孤對而呈 T 字形（極性）' },
        { id: 'c', text: 'BF₃ 為三角錐形（極性）；ClF₃ 為平面三角形（非極性）' },
        { id: 'd', text: '兩者皆為 T 字形，且皆為極性分子' }
      ],
      correctId: 'b',
      explanation: 'BF₃（3 鍵結 + 0 孤對）為對稱平面三角形，3 支 B–F 鍵偶極抵銷為非極性；ClF₃（3 鍵結 + 2 孤對）有 5 個電子域，2 對孤對占赤道位形成不對稱 T 字形，故為極性分子。'
    },
    {
      id: 'rev-q2',
      question: '【跨概念：超價 VSEPR + 極性】二氟化氙（XeF₂）含有極強的 Xe–F 極性鍵，整個 XeF₂ 分子的分子幾何與極性為何？',
      options: [
        { id: 'a', text: '彎曲形；極性分子' },
        { id: 'b', text: '直線形（3 對孤對占滿赤道位）；非極性分子（μ = 0）' },
        { id: 'c', text: 'T 字形；極性分子' },
        { id: 'd', text: '四角錐形；極性分子' }
      ],
      correctId: 'b',
      explanation: 'XeF₂ 周圍有 5 個電子域（2 鍵結 + 3 孤對）。3 對孤對電子占滿 3 個赤道位，使 2 個 F 位於正上與正下方呈 180° 直線形，兩支 Xe–F 鍵偶極精確抵銷而為非極性。'
    },
    {
      id: 'rev-q3',
      question: '【跨概念：VSEPR + 混成】在二氧化碳（O=C=O）與二氧化硫（SO₂）兩個分子中，中心原子的幾何形狀與混成軌域分別為何？',
      options: [
        { id: 'a', text: 'CO₂：直線形、sp；SO₂：彎曲形、sp²' },
        { id: 'b', text: 'CO₂：彎曲形、sp²；SO₂：直線形、sp' },
        { id: 'c', text: '兩者皆為直線形、sp' },
        { id: 'd', text: '兩者皆為彎曲形、sp³' }
      ],
      correctId: 'a',
      explanation: 'CO₂ 的碳有 2 個電子域且無孤對（直線形，sp）；SO₂ 的硫有 2 個鍵結域與 1 對孤對共 3 個電子域（彎曲形，sp²）。'
    },
    {
      id: 'rev-q4',
      question: '【跨概念：混成 + 多重鍵】在 HCN（H–C≡N）分子中，碳原子的混成軌域以及整個分子的 σ 鍵、π 鍵數分別為何？',
      options: [
        { id: 'a', text: 'sp² 混成；2 σ, 1 π' },
        { id: 'b', text: 'sp 混成；2 σ, 2 π' },
        { id: 'c', text: 'sp 混成；1 σ, 3 π' },
        { id: 'd', text: 'sp³ 混成；3 σ, 1 π' }
      ],
      correctId: 'b',
      explanation: 'HCN 為直線形，碳有 2 個電子域採 sp 混成（保留 2 個互相垂直的未混成 p 軌域）。1 根單鍵（1 σ）+ 1 根三鍵（1 σ + 2 π）共含 2 σ 與 2 π。'
    },
    {
      id: 'rev-q5',
      question: '【跨概念：軌域重疊 + 多重鍵】依序比較乙烷（C₂H₆）、乙烯（C₂H₄）與乙炔（C₂H₂）中的碳–碳鍵長，下列何者正確？',
      options: [
        { id: 'a', text: '乙烷（154 pm）< 乙烯（134 pm）< 乙炔（120 pm）' },
        { id: 'b', text: '乙炔（120 pm）< 乙烯（134 pm）< 乙烷（154 pm）' },
        { id: 'c', text: '乙烯（134 pm）< 乙炔（120 pm）< 乙烷（154 pm）' },
        { id: 'd', text: '三者碳–碳鍵長完全相同' }
      ],
      correctId: 'b',
      explanation: '從單鍵（1 σ）→ 雙鍵（1 σ + 1 π）→ 三鍵（1 σ + 2 π），核間共用電子密度增加，牽引力增強，使鍵長依序縮短、鍵能依序升高。'
    },
    {
      id: 'rev-q6',
      question: '【跨概念：離域 π + VSEPR】比較臭氧（O₃）與硝酸根離子（NO₃⁻）的結構特徵，下列敘述何者正確？',
      options: [
        { id: 'a', text: 'O₃ 呈直線形、NO₃⁻ 呈三角錐形，兩者皆無離域 π 鍵' },
        { id: 'b', text: '兩者皆具平面共軛 p 軌域離域 π 系統，同類化學鍵的鍵長均完全相等' },
        { id: 'c', text: 'O₃ 有 2 個等價共振式所以鍵長不等；NO₃⁻ 有 3 個所以鍵長相等' },
        { id: 'd', text: 'O₃ 的鍵級為 1，NO₃⁻ 的鍵級為 2' }
      ],
      correctId: 'b',
      explanation: 'O₃（彎曲形，4 顆離域 π 電子）的兩根 O–O 鍵等長（約 128 pm，鍵級 1.5）；NO₃⁻（平面三角形，6 顆離域 π 電子）的三根 N–O 鍵等長（鍵級 4/3 ≈ 1.33）。'
    },
    {
      id: 'rev-q7',
      question: '【跨概念：MO 理論 + 磁性】下列第二週期同核雙原子分子中，哪一組「全部都是順磁性（含有未成對電子）」？',
      options: [
        { id: 'a', text: 'Li₂、C₂、N₂' },
        { id: 'b', text: 'B₂、O₂' },
        { id: 'c', text: 'O₂、F₂' },
        { id: 'd', text: 'B₂、N₂' }
      ],
      correctId: 'b',
      explanation: 'B₂（6 價電子，強 s–p 混成：π₂ₚ < σ₂ₚ）最後 2 顆電子分占兩個簡併 π₂ₚ 軌域（順磁性）；O₂（12 價電子，弱混成）最後 2 顆分占兩個簡併 π*₂ₚ 軌域（順磁性）。Li₂、C₂、N₂、F₂ 皆為逆磁性。'
    },
    {
      id: 'rev-q8',
      question: '【跨概念：MO 鍵級 + 鍵強】依序比較氣態雙原子分子 Li₂、B₂、C₂ 與 N₂ 的鍵級與鍵能趨勢，何者正確？',
      options: [
        { id: 'a', text: 'Li₂（BO 1）= B₂（BO 1）< C₂（BO 2）< N₂（BO 3）' },
        { id: 'b', text: 'N₂（BO 3）< C₂（BO 2）< B₂（BO 1）< Li₂（BO 1）' },
        { id: 'c', text: 'B₂（BO 0）< Li₂（BO 1）< C₂（BO 2）< N₂（BO 3）' },
        { id: 'd', text: 'Li₂（BO 1）< B₂（BO 2）< C₂（BO 3）< N₂（BO 4）' }
      ],
      correctId: 'a',
      explanation: '四者皆適用 s–p 混成能階序：Li₂（2 e⁻）BO=1（105 kJ/mol）；B₂（6 e⁻）BO=1（290 kJ/mol）；C₂（8 e⁻）BO=2（620 kJ/mol）；N₂（10 e⁻）BO=3（941 kJ/mol）。'
    },
    {
      id: 'rev-q9',
      question: '【跨概念：MO 理論 + 量子光子計算】β-胡蘿蔔素因長共軛 π 系統而在 λ = 450 nm（藍紫光區）有強吸收峰。請估算其 HOMO–LUMO 莫耳躍遷能約為多少 kJ/mol？（h = 6.626×10⁻³⁴ J·s，c = 2.998×10⁸ m/s，N_A = 6.022×10²³ mol⁻¹）',
      options: [
        { id: 'a', text: '約 120 kJ/mol' },
        { id: 'b', text: '約 266 kJ/mol' },
        { id: 'c', text: '約 551 kJ/mol' },
        { id: 'd', text: '約 704 kJ/mol' }
      ],
      correctId: 'b',
      explanation: 'E = N_A h c / λ = (6.022×10²³ × 6.626×10⁻³⁴ × 2.998×10⁸) / (450×10⁻⁹) ≈ 2.658×10⁵ J/mol ≈ 266 kJ/mol。相比之下 217 nm（丁二烯）約 551 kJ/mol、170 nm（N₂）約 704 kJ/mol。'
    },
    {
      id: 'rev-q10',
      question: '【跨概念：鍵結模型選擇】針對下列四種化學現象，哪一項「最適合／最需要」使用分子軌域（MO）理論來解釋，而非僅靠路易斯結構或基本混成軌域？',
      options: [
        { id: 'a', text: '判斷 CH₄ 為正四面體形且鍵角 109.5°' },
        { id: 'b', text: '數出 H₂C=O 共有 3 根 σ 鍵與 1 根 π 鍵' },
        { id: 'c', text: '解釋液態氧（O₂）的順磁性與 NO 的 2.5 分數鍵級' },
        { id: 'd', text: '判斷 CO₂ 為非極性分子而 H₂O 為極性分子' }
      ],
      correctId: 'c',
      explanation: 'VSEPR 與混成軌域足以說明 CH₄ 幾何與 CO₂/H₂O 極性，價鍵理論也能計數 H₂C=O 的 σ/π 鍵；但唯有 MO 理論能直接解釋 O₂ 的未成對 π*₂ₚ 電子（順磁性）及 NO、O₂⁺ 等物種的分數鍵級。'
    }
  ]
}
