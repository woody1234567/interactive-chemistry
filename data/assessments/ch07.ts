import type { ChapterAssessmentData } from './types'

export const CH07_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch07',
  eyebrow: '總結評量 · 第七章',
  title: '核心字卡、隨堂測驗與精選習題',
  flashcards: [
    {
      id: 'fc-zeff',
      termZh: '有效核電荷',
      termEn: 'Effective Nuclear Charge (Z_eff)',
      definition: '多電子原子中，外層電子扣除內層與其他電子排斥遮蔽後，實際感受到的淨原子核吸引力（Z_eff = Z − S）。',
      example: '同週期由左到右核心電子數不變、質子數增加，故 Z_eff 穩定遞增。'
    },
    {
      id: 'fc-bonding-radius',
      termZh: '鍵結原子半徑（共價半徑）',
      termEn: 'Bonding Atomic Radius',
      definition: '分子中兩相鄰成鍵原子的原子核距離的一半，通常小於非鍵結碰撞時的凡得瓦半徑。',
      example: 'I₂ 分子的核間距為 266 pm，因此碘的鍵結原子半徑為 133 pm。'
    },
    {
      id: 'fc-isoelectronic',
      termZh: '等電子系列',
      termEn: 'Isoelectronic Series',
      definition: '擁完全相同電子數目的一組離子或原子；在此系列中，核電荷（質子數）越大，半徑越小。',
      example: '10 電子系列半徑由大到小為：O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺。'
    },
    {
      id: 'fc-ionization-energy',
      termZh: '游離能',
      termEn: 'Ionization Energy (I₁, I₂, …)',
      definition: '從孤立氣態原子或離子的基態中移除一顆電子所需的最小能量，恆為吸熱（正值）。移除內層核心電子時會出現劇烈躍升。',
      example: 'Na 的 I₁ = 496 kJ/mol，但移除核心電子的 I₂ 暴增至 4562 kJ/mol。'
    },
    {
      id: 'fc-electron-affinity',
      termZh: '電子親和力',
      termEn: 'Electron Affinity (EA)',
      definition: '氣態原子獲得一顆電子形成陰離子時的能量變化。負值代表放熱且陰離子穩定；正值代表吸熱且陰離子不穩定。',
      example: 'Cl 的 EA = −349 kJ/mol（高度穩定）；鈍氣 Ar 的 EA > 0（不形成 Ar⁻）。'
    },
    {
      id: 'fc-metallic-character',
      termZh: '金屬性',
      termEn: 'Metallic Character',
      definition: '元素表現金屬物理與化學性質（低游離能、易失電子成陽離子、氧化物呈鹼性）的傾向；在週期表上左下最強、右上最弱。',
      example: '第 14 族由上到下從非金屬 C → 類金屬 Si/Ge → 金屬 Sn/Pb，金屬性顯著增強。'
    },
    {
      id: 'fc-allotropes',
      termZh: '同素異形體',
      termEn: 'Allotropes',
      definition: '由同一種元素組成、但原子排列或分子結構不同的多種單質形式，具有截然不同的物理與化學性質。',
      example: '氧氣（O₂）與臭氧（O₃）；鑽石與石墨；黃色八員環硫（S₈）。'
    },
    {
      id: 'fc-superoxide',
      termZh: '過氧化物與超氧化物',
      termEn: 'Peroxide (O₂²⁻) & Superoxide (O₂⁻)',
      definition: '較重的鹼金屬與氧氣反應時生成的特殊氧陰離子化合物；超氧化鉀（KO₂）能吸收 CO₂ 並釋放 O₂。',
      example: 'Na 與 O₂ 生成 Na₂O₂（過氧化物）；K、Rb、Cs 與 O₂ 生成 KO₂ 等超氧化物。'
    }
  ],
  quizQuestions: [
    {
      id: 'q1-zeff',
      question: '同週期由左到右移動（例如從 Li 到 F），原子半徑逐漸縮小的最主要原因為何？',
      options: [
        { id: 'a', text: '主量子數 n 逐漸增加，電子雲被壓縮' },
        { id: 'b', text: '核心電子數維持不變而質子數增加，有效核電荷 Z_eff 遞增將價電子拉近原子核' },
        { id: 'c', text: '價電子之間彼此吸引，使原子體積收縮' },
        { id: 'd', text: '中子數減少導致原子核縮小' }
      ],
      correctId: 'b',
      explanation: '同週期由左到右，核心電子數（主要遮蔽層）不變，但原子核質子數 Z 逐一增加，同層價電子彼此遮蔽效果弱，因此 Z_eff 明顯上升，把價電子拉得更靠近原子核。'
    },
    {
      id: 'q2-isoelectronic',
      question: '下列 18 電子等電子系列離子，何者依照「離子半徑由大到小」排列正確？',
      options: [
        { id: 'a', text: 'Ca²⁺ > K⁺ > Cl⁻ > S²⁻' },
        { id: 'b', text: 'K⁺ > Ca²⁺ > S²⁻ > Cl⁻' },
        { id: 'c', text: 'S²⁻ > Cl⁻ > K⁺ > Ca²⁺' },
        { id: 'd', text: 'Cl⁻ > S²⁻ > Ca²⁺ > K⁺' }
      ],
      correctId: 'c',
      explanation: '四者皆有 18 顆電子，質子數依序為 S(16) < Cl(17) < K(19) < Ca(20)。質子數越少對電子雲吸引力越弱，半徑越大，故 S²⁻ (170 pm) > Cl⁻ (167 pm) > K⁺ (152 pm) > Ca²⁺ (114 pm)。'
    },
    {
      id: 'q3-ie-anomaly',
      question: '為什麼氧原子（O，I₁ = 1314 kJ/mol）的第一游離能反而略低於同週期左邊的氮原子（N，I₁ = 1402 kJ/mol）？',
      options: [
        { id: 'a', text: '氧的原子半徑比氮大' },
        { id: 'b', text: '氧的有效核電荷比氮小' },
        { id: 'c', text: '氧的 2p⁴ 電子組態必須在同一 2p 軌域內配對，增加電子間排斥力' },
        { id: 'd', text: '氧的第 8 顆電子進入了 3s 軌域' }
      ],
      correctId: 'c',
      explanation: '氮為半滿的 2p³，三顆 2p 電子各占一個軌域；氧的 2p⁴ 必須讓兩顆電子共用同一個 2p 軌域，成對電子排斥力使移除其中一顆電子稍微容易些。'
    },
    {
      id: 'q4-ion-config',
      question: '鐵原子（Fe，Z = 26）基態電子組態為 [Ar] 4s² 3d⁶，請問 Fe³⁺ 離子的電子組態為何？',
      options: [
        { id: 'a', text: '[Ar] 4s² 3d³' },
        { id: 'b', text: '[Ar] 4s¹ 3d⁴' },
        { id: 'c', text: '[Ar] 3d⁵' },
        { id: 'd', text: '[Ar] 3d⁶' }
      ],
      correctId: 'c',
      explanation: '形成陽離子時，電子必定先從主量子數 n 最大的軌域移除！因此 Fe 先失去兩顆 4s 電子成為 Fe²⁺ ([Ar] 3d⁶)，再失去一顆 3d 電子成為 Fe³⁺ ([Ar] 3d⁵)。'
    },
    {
      id: 'q5-ea-group15',
      question: '為什麼氮（N）的電子親和力大於零（EA > 0），而碳（C，−122 kJ/mol）與氧（O，−141 kJ/mol）卻是明顯負值？',
      options: [
        { id: 'a', text: '氮是氣體，氣體無法獲得電子' },
        { id: 'b', text: '氮原為半滿 2p³，加入電子必須配對承受較大電子排斥；而碳得電子反而形成半滿 2p³' },
        { id: 'c', text: '氮沒有 2p 軌域可容納電子' },
        { id: 'd', text: '氮屬於鈍氣家族' }
      ],
      correctId: 'b',
      explanation: '第 14 族（如 C、Si）獲得一顆電子可達成半滿 np³ 穩定組態，故放熱明顯；第 15 族（如 N）原已半滿，強行塞入電子需克服配對排斥力，導致 EA > 0。'
    },
    {
      id: 'q6-oxide',
      question: '將固態氧化鎳（NiO，不溶於水）與乾冰（CO₂）分別進行酸鹼測試，下列敘述何者正確？',
      options: [
        { id: 'a', text: 'NiO 不溶於水，因此也不會與強酸反應' },
        { id: 'b', text: 'NiO 屬於鹼性金屬氧化物，能溶於稀硝酸生成 Ni(NO₃)₂ 與水；CO₂ 溶於水則形成酸性碳酸溶液' },
        { id: 'c', text: 'CO₂ 是非金屬氧化物，溶於水會使溴瑞香草酚藍指示劑變藍' },
        { id: 'd', text: '兩者皆只會與強鹼 NaOH 反應' }
      ],
      correctId: 'b',
      explanation: '金屬氧化物（即使不溶於水如 NiO）仍具鹼性，能與酸反應生成鹽和水；非金屬氧化物（如 CO₂）呈酸性，溶於水形成 H₂CO₃ 使指示劑轉黃。'
    }
  ],
  problems: [
    {
      id: 'prob-slater-f-cl',
      label: '史萊特規則計算 · 有效核電荷比較',
      question: '已知氟（F，Z = 9，1s² 2s² 2p⁵）與氯（Cl，Z = 17，1s² 2s² 2p⁶ 3s² 3p⁵）同屬第 17 族鹵素。請分別以「簡易核心遮蔽法（S = 核心電子數）」與「史萊特規則（同層 0.35、n−1 層 0.85、更內層 1.00）」估算兩者最外層價電子的有效核電荷 Z_eff，並說明為何史萊特規則更能解釋同族由上到下 Z_eff 微幅上升。',
      solution: [
        '1. 簡易核心遮蔽法：F 有 2 顆核心電子，Z_eff = 9 − 2 = 7.0+；Cl 有 10 顆核心電子，Z_eff = 17 − 10 = 7.0+（兩者估算結果完全相同）。',
        '2. 史萊特規則估算 F（7 顆 n = 2 價電子，2 顆 n = 1 核心電子）：遮蔽常數 S = (6 × 0.35) + (2 × 0.85) = 2.10 + 1.70 = 3.80，故 Z_eff = 9 − 3.80 = 5.20+。',
        '3. 史萊特規則估算 Cl（7 顆 n = 3 價電子，8 顆 n = 2 次外層，2 顆 n = 1 更內層）：S = (6 × 0.35) + (8 × 0.85) + (2 × 1.00) = 2.10 + 6.80 + 2.00 = 10.90，故 Z_eff = 17 − 10.90 = 6.10+。',
        '4. 結論：史萊特規則考量了次外層（n−1）電子無法達到 100% 完美遮蔽（係數為 0.85），因此成功捕捉到同族由上到下 Z_eff 微幅上升（5.20+ → 6.10+）的真實物理現象，與進階量子計算值（F 5.10+、Cl 6.12+）高度吻合。'
      ]
    },
    {
      id: 'prob-kh-energy',
      label: '游離能與電子親和力 · 氫化鉀（KH）的離子本質',
      question: '鉀金屬與氫氣反應生成固態氫化鉀（KH）。已知氣態第一游離能 I₁(K) = 419 kJ/mol、I₁(H) = 1312 kJ/mol；電子親和力 EA(K) = −48 kJ/mol、EA(H) = −73 kJ/mol。請計算以下兩個氣態電子轉移過程的能量變化，並說明為何 KH 中含有 K⁺ 與 H⁻ 而非 K⁻ 與 H⁺：\n(a) K(g) + H(g) → K⁺(g) + H⁻(g)\n(b) K(g) + H(g) → K⁻(g) + H⁺(g)',
      solution: [
        '1. 反應 (a) 生成 K⁺ 與 H⁻：需吸收 K 的第一游離能，並加上 H 的電子親和力：ΔE(a) = I₁(K) + EA(H) = 419 + (−73) = +346 kJ/mol。',
        '2. 反應 (b) 生成 K⁻ 與 H⁺：需吸收 H 的第一游離能，並加上 K 的電子親和力：ΔE(b) = I₁(H) + EA(K) = 1312 + (−48) = +1264 kJ/mol。',
        '3. 比較兩者：雖然氣態中兩者皆需吸熱（後續形成固態晶格時會釋放龐大晶格能補償），但生成 K⁺ + H⁻ 所需的能量遠低於 K⁻ + H⁺（相差超過 900 kJ/mol）！這正是氫遇上低游離能鹼金屬時會搶走電子形成氫負離子（H⁻）的根本熱力學原因。'
      ]
    },
    {
      id: 'prob-ko2-mask',
      label: '綜合應用與實驗設計 · 消防員呼吸器中的超氧化鉀（KO₂）',
      question: '消防員與密閉空間救難呼吸器常使用超氧化鉀（KO₂）作為自給式供氧來源，因為每 2 mol KO₂(s) 可與 1 mol 呼出的 CO₂(g) 反應生成 K₂CO₃(s) 與 O₂(g)。\n(a) 請寫出平衡化學方程式並指出氧元素的氧化數變化。\n(b) 若要完全吸收 18.0 g CO₂（莫耳質量 44.01 g/mol），需要多少克 KO₂（71.10 g/mol）？可產生多少克 O₂（32.00 g/mol）？\n(c) 如何設計簡單實驗檢驗呼吸器中呼出的水氣 H₂O(g) 是否也會與 KO₂ 反應產氧？',
      solution: [
        '1. 平衡方程式：4 KO₂(s) + 2 CO₂(g) → 2 K₂CO₃(s) + 3 O₂(g)。',
        '2. 氧化數分析：KO₂ 中的超氧離子 O₂⁻ 每個氧原子平均氧化數為 −½；反應後部分氧被還原為 K₂CO₃ 中的 −2，另一部分被氧化為 O₂ 中的 0（自身氧化還原反應）。',
        '3. 化學計量計算：n(CO₂) = 18.0 g / 44.01 g/mol = 0.4090 mol。所需 KO₂ 莫耳數 = 0.4090 × (4 / 2) = 0.8180 mol → 質量 = 0.8180 × 71.10 = 58.2 g KO₂。',
        '4. 產氧量計算：n(O₂) = 0.4090 × (3 / 2) = 0.6135 mol → 質量 = 0.6135 × 32.00 = 19.6 g O₂。',
        '5. 實驗設計：在兩個獨立密閉反應瓶中放入等量 KO₂，第一瓶僅通入經過乾燥劑除水的純 CO₂(g)，第二瓶僅通入不含 CO₂ 的潮濕氮氣（含 H₂O(g)），以氧氣感測器或排水集氣法搭配餘燼火柴檢驗產氧速率，並以酸鹼試紙檢測第二瓶殘留固體是否生成強鹼 KOH（4 KO₂ + 2 H₂O → 4 KOH + 3 O₂）。'
      ]
    }
  ]
}
