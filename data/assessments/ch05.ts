import type { ChapterAssessmentData } from './types'

export const CH05_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch05',
  eyebrow: '總複習與評量 · Chapter 5',
  title: '熱化學：關鍵字卡、隨堂測驗與應用習題',
  flashcards: [
    {
      id: 'ch05-fc-1',
      termZh: '靜電位能',
      termEn: 'Electrostatic Potential Energy (E_el)',
      definition: '帶電粒子之間因靜電吸引或排斥產生的位能，公式為 E_el = κQ₁Q₂ / d。異性電荷相吸時為負值，越靠近能量越低。',
      example: '拉開 Na⁺ 與 Cl⁻ 離子（斷鍵）必須輸入能量使位能上升；離子靠近成鍵則釋放能量。'
    },
    {
      id: 'ch05-fc-2',
      termZh: '熱力學第一定律',
      termEn: 'First Law of Thermodynamics',
      definition: '能量既不能憑空產生，也不能憑空消滅，只能在不同形式間轉換。對系統而言：ΔE = q + w。',
      example: '系統放出 1150 J 的熱（q = −1150 J）且外界對系統做 480 J 功（w = +480 J），淨內能變化 ΔE = −670 J。'
    },
    {
      id: 'ch05-fc-3',
      termZh: '狀態函數',
      termEn: 'State Function',
      definition: '數值只取決於系統目前狀態（溫度、壓力、組成等），而與抵達該狀態的途徑無關的熱力學性質。',
      example: '內能 E、焓 H 與體積 V 都是狀態函數；但熱量 q 與功 w 屬於路徑函數，會隨放電或反應方式而改變。'
    },
    {
      id: 'ch05-fc-4',
      termZh: '焓與焓變',
      termEn: 'Enthalpy (H) & Enthalpy Change (ΔH)',
      definition: '定義為 H = E + PV。在定壓且僅有壓力–體積功（w = −PΔV）的條件下，焓變直接等於系統吸收或釋放的熱量：ΔH = q_P。',
      example: '敞口燒杯中的酸鹼中和反應放熱（ΔH < 0）；冰塊融化吸熱（ΔH > 0）。'
    },
    {
      id: 'ch05-fc-5',
      termZh: '比熱與熱容量',
      termEn: 'Specific Heat (c) & Heat Capacity (C)',
      definition: '使 1 克物質升溫 1 K（或 1 °C）所需的熱量稱為比熱 c；使整個物體升溫 1 K 所需的熱量稱為熱容量 C。公式：q = c · m · ΔT。',
      example: '液態水的比熱高達 4.18 J/(g·K)，遠高於鐵（0.45）與鋁（0.90），使海洋溫度不易劇烈波動。'
    },
    {
      id: 'ch05-fc-6',
      termZh: '量熱法（咖啡杯／彈卡計）',
      termEn: 'Calorimetry (Coffee-Cup & Bomb)',
      definition: '透過量測已知熱容量環境的溫度變化來推算反應熱。咖啡杯熱量計在定壓下測 ΔH；彈卡計在定容下測 ΔE。',
      example: '溶液升溫代表水吸收了熱量（q_soln > 0），因此化學反應本身為放熱（q_rxn = −q_soln < 0）。'
    },
    {
      id: 'ch05-fc-7',
      termZh: '黑斯定律',
      termEn: "Hess's Law",
      definition: '若一個化學反應能拆解為一連串步驟，則總反應的 ΔH 等於各步驟 ΔH 的總和，與中間路徑無關。',
      example: '結合 C → CO₂（−393.5 kJ）與反轉後的 CO → CO₂（+283.0 kJ），即可算出 C → CO 的 ΔH = −110.5 kJ。'
    },
    {
      id: 'ch05-fc-8',
      termZh: '標準生成焓',
      termEn: 'Standard Enthalpy of Formation (ΔH°_f)',
      definition: '在標準態（100 kPa、298 K）下，由最穩定元素生成 1 mol 化合物時的焓變。最穩定元素的 ΔH°_f 定義為 0。',
      example: 'C(石墨)、O₂(g)、H₂(g) 的 ΔH°_f 皆為 0；但 C(鑽石) 的 ΔH°_f 為 +1.88 kJ/mol。'
    },
    {
      id: 'ch05-fc-9',
      termZh: '鍵能估算反應焓',
      termEn: 'Bond Enthalpy Estimation',
      definition: '斷開 1 mol 氣態共價鍵所需的平均能量（恆為正值）。可用於估算氣相反應焓：ΔH_rxn ≈ ΣD(斷鍵) − ΣD(成鍵)。',
      example: '若新生成的產物化學鍵比斷裂的反應物化學鍵更強，則反應放熱（ΔH < 0）。'
    },
    {
      id: 'ch05-fc-10',
      termZh: '食物與燃料熱值',
      termEn: 'Fuel Value (kJ/g)',
      definition: '每完全燃燒 1 克物質所釋放的能量（習慣記為正值）。碳、氫比例越高且氧比例越低，熱值通常越高。',
      example: '脂肪熱值約 38 kJ/g，高於碳水化合物與蛋白質（17 kJ/g）；純氫氣熱值高達 142 kJ/g。'
    }
  ],
  quizQuestions: [
    {
      id: 'ch05-q1',
      question: '某密閉氣缸中的氣體發生反應，使周圍水浴溫度上升，且活塞向下壓縮。若以氣缸內的氣體為系統，則 q、w 與 ΔE 的正負號何者正確？',
      options: [
        { id: 'a', text: 'q < 0, w < 0, ΔE < 0' },
        { id: 'b', text: 'q < 0, w > 0, ΔE 的正負無法單憑上述資訊確定' },
        { id: 'c', text: 'q > 0, w > 0, ΔE > 0' },
        { id: 'd', text: 'q > 0, w < 0, ΔE < 0' }
      ],
      correctId: 'b',
      explanation: '水浴升溫表示系統放出熱量（q < 0）；活塞向下壓縮表示外界對系統做功（w > 0）。由於不知道 |q| 與 |w| 誰較大，因此 ΔE = q + w 的正負無法直接確定。'
    },
    {
      id: 'ch05-q2',
      question: '在定壓且僅有體積功的條件下，下列哪一個敘述正確？',
      options: [
        { id: 'a', text: '放熱反應的 ΔH 為正值，且系統吸收熱量' },
        { id: 'b', text: '氣體膨脹（ΔV > 0）時，系統對外界做功，w = −PΔV < 0' },
        { id: 'c', text: '定容條件下測得的熱量 q_V 恆等於 ΔH' },
        { id: 'd', text: '熱量 q 與功 w 都是狀態函數，與反應路徑無關' }
      ],
      correctId: 'b',
      explanation: '氣體膨脹時 ΔV > 0，故 w = −PΔV 為負值（系統對外界做功）。定壓熱等於 ΔH，定容熱等於 ΔE；q 與 w 皆為路徑函數。'
    },
    {
      id: 'ch05-q3',
      question: '已知 2 H₂(g) + O₂(g) → 2 H₂O(g) 的 ΔH = −484 kJ。則 1 mol 水蒸氣分解為氫氣與氧氣（H₂O(g) → H₂(g) + ½ O₂(g)）的 ΔH 為何？',
      options: [
        { id: 'a', text: '+242 kJ' },
        { id: 'b', text: '+484 kJ' },
        { id: 'c', text: '−242 kJ' },
        { id: 'd', text: '+968 kJ' }
      ],
      correctId: 'a',
      explanation: '反轉反應使 ΔH 變號為 +484 kJ，再將係數除以 2（成為 1 mol H₂O），故 ΔH = +242 kJ。'
    },
    {
      id: 'ch05-q4',
      question: '關於咖啡杯熱量計與彈卡計，下列何者正確？',
      options: [
        { id: 'a', text: '將固體溶於水後若水溫下降，代表該溶解過程為放熱反應' },
        { id: 'b', text: '咖啡杯熱量計在定容下操作，直接測得 ΔE' },
        { id: 'c', text: '彈卡計在定容下操作，計算公式為 q_rxn = −C_cal × ΔT，直接對應 ΔE' },
        { id: 'd', text: '水的比熱比鐵小，因此相同熱量下水升溫較快' }
      ],
      correctId: 'c',
      explanation: '彈卡計為剛性密閉鋼筒（ΔV = 0），故測得之 q_rxn 直接等於 ΔE。水溫下降代表反應吸熱；水的比熱（4.18）遠大於鐵（0.45）。'
    },
    {
      id: 'ch05-q5',
      question: '已知 CO(g) + ½ O₂(g) → CO₂(g)（ΔH = −283 kJ）與 NO(g) → ½ N₂(g) + ½ O₂(g)（ΔH = −90.3 kJ），利用黑斯定律求 CO(g) + NO(g) → CO₂(g) + ½ N₂(g) 的 ΔH：',
      options: [
        { id: 'a', text: '+373 kJ' },
        { id: 'b', text: '−193 kJ' },
        { id: 'c', text: '−373 kJ' },
        { id: 'd', text: '+193 kJ' }
      ],
      correctId: 'c',
      explanation: '將兩條方程式直接相加，兩側的 ½ O₂(g) 剛好抵銷，因此 ΔH = (−283) + (−90.3) = −373.3 kJ ≈ −373 kJ。'
    },
    {
      id: 'ch05-q6',
      question: '使用「平均鍵能」估算反應焓 ΔH_rxn 時，下列公式與注意事項何者正確？',
      options: [
        { id: 'a', text: 'ΔH_rxn ≈ ΣD(成鍵) − ΣD(斷鍵)，適用於固態與液態反應' },
        { id: 'b', text: 'ΔH_rxn ≈ ΣD(斷鍵) − ΣD(成鍵)，最適用於所有反應物與產物皆為氣態的反應' },
        { id: 'c', text: '鍵能必定為負值，因為斷鍵會釋放能量' },
        { id: 'd', text: '平均鍵能算出的結果永遠比標準生成焓精確' }
      ],
      correctId: 'b',
      explanation: '斷鍵吸熱（+）、成鍵放熱（−），因此 ΔH_rxn ≈ ΣD(斷鍵) − ΣD(成鍵)。因鍵能定義於氣態分子，不計入液固相的分子間作用力，故最適用於氣相反應。'
    }
  ],
  problems: [
    {
      id: 'ch05-p1',
      label: '壓力–體積功與內能變化',
      question: '密閉氣缸中的氣體在 100.0 kPa 定壓下吸收 0.49 kJ 的熱量，並膨脹使體積增加 2.14 L。計算此過程的體積功 w、焓變 ΔH 與內能變化 ΔE（單位皆為 J）。（提示：1 L·kPa = 1 J）',
      solution: [
        '1. 計算體積功：w = −PΔV = −(100.0 kPa)(+2.14 L) = −214 L·kPa = −214 J（氣體膨脹對外界做功，為負值）。',
        '2. 統一熱量單位：系統吸熱 q_P = +0.49 kJ = +490 J。',
        '3. 定壓條件下焓變：ΔH = q_P = +490 J。',
        '4. 由熱力學第一定律求內能變化：ΔE = q + w = +490 J + (−214 J) = +276 J。'
      ]
    },
    {
      id: 'ch05-p2',
      label: '咖啡杯量熱計實測溶解焓',
      question: '將 8.50 g 固態硝酸銨（NH₄NO₃，莫耳質量 80.04 g/mol）溶於咖啡杯熱量計中的 120.0 g 水裡，測得溶液溫度由 24.0 °C 降至 18.9 °C。假設溶液比熱為 4.18 J/(g·°C) 且熱量計吸熱可忽略，計算此溶解反應的 ΔH（kJ/mol NH₄NO₃）。',
      solution: [
        '1. 溶液總質量 m = 120.0 g + 8.50 g = 128.5 g；溫差 ΔT = 18.9 − 24.0 = −5.1 °C。',
        '2. 溶液失去的熱量：q_soln = c·m·ΔT = (4.18 J/g·°C)(128.5 g)(−5.1 °C) = −2739 J ≈ −2.74 kJ。',
        '3. 溶解過程吸收的熱量：q_rxn = −q_soln = +2.74 kJ（吸熱反應）。',
        '4. 計算 NH₄NO₃ 莫耳數：n = 8.50 g ÷ 80.04 g/mol = 0.1062 mol。',
        '5. 莫耳溶解焓：ΔH = +2.74 kJ ÷ 0.1062 mol ≈ +25.8 kJ/mol（這正是市售瞬間冰敷袋的原理）。'
      ]
    },
    {
      id: 'ch05-p3',
      label: '利用標準生成焓反推未知化合物 ΔH°_f',
      question: '1 mol 液態硝化甘油（C₃H₅N₃O₉）完全分解為 N₂(g)、CO₂(g)、H₂O(l) 與 O₂(g) 時，反應焓為 −1541.4 kJ/mol：4 C₃H₅N₃O₉(l) → 6 N₂(g) + 12 CO₂(g) + 10 H₂O(l) + O₂(g)。已知 ΔH°_f[CO₂(g)] = −393.5 kJ/mol、ΔH°_f[H₂O(l)] = −285.8 kJ/mol，求硝化甘油的標準生成焓 ΔH°_f。',
      solution: [
        '1. 平衡方程式含 4 mol 硝化甘油，故總反應焓 ΔH°_rxn = 4 × (−1541.4 kJ) = −6165.6 kJ。',
        '2. N₂(g) 與 O₂(g) 為最穩定標準態元素，ΔH°_f = 0。',
        '3. 套用公式 ΔH°_rxn = ΣnΔH°_f(產物) − ΣmΔH°_f(反應物)：',
        '   −6165.6 = [12(−393.5) + 10(−285.8)] − 4 ΔH°_f[C₃H₅N₃O₉(l)]',
        '   −6165.6 = (−4722.0 − 2858.0) − 4 ΔH°_f = −7580.0 − 4 ΔH°_f',
        '4. 解出 4 ΔH°_f = −7580.0 + 6165.6 = −1414.4 kJ，故 ΔH°_f[C₃H₅N₃O₉(l)] = −353.6 kJ/mol。'
      ]
    },
    {
      id: 'ch05-p4',
      label: '食物營養標示與熱值分析',
      question: '一份漢堡含有 28 g 脂肪、46 g 碳水化合物與 25 g 蛋白質。已知平均熱值為脂肪 38 kJ/g、碳水化合物 17 kJ/g、蛋白質 17 kJ/g（1 大卡 Cal = 4.184 kJ）。求此漢堡的總熱值（kJ 與 Cal），以及脂肪熱量所占的百分比。',
      solution: [
        '1. 脂肪熱值：28 g × 38 kJ/g = 1064 kJ。',
        '2. 碳水化合物熱值：46 g × 17 kJ/g = 782 kJ。',
        '3. 蛋白質熱值：25 g × 17 kJ/g = 425 kJ。',
        '4. 總熱值：1064 + 782 + 425 = 2271 kJ；換算大卡：2271 ÷ 4.184 ≈ 543 Cal（kcal）。',
        '5. 脂肪熱量占比：(1064 ÷ 2271) × 100% ≈ 46.9%（雖然脂肪質量不到 30%，卻貢獻近半數熱量）。'
      ]
    }
  ]
}
