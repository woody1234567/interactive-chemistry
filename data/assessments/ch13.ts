import type { ChapterAssessmentData } from './types'

export const CH13_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch13',
  eyebrow: '總結與評量 · Chapter 13',
  title: '溶液性質字卡、隨堂測驗與代表性習題',
  flashcards: [
    {
      id: 'solvation-hydration',
      termZh: '溶劑合與水合作用',
      termEn: 'Solvation & Hydration',
      definition: '溶劑分子包圍溶質粒子並產生吸引交互作用的過程稱為溶劑合；當溶劑是水時，特稱為水合作用。',
      example: '食鹽溶於水時，水分子以帶部分負電的氧端朝向 Na⁺、帶部分正電的氫端朝向 Cl⁻。'
    },
    {
      id: 'supersaturated',
      termZh: '過飽和溶液',
      termEn: 'Supersaturated Solution',
      definition: '在特定溫度下溶解了超過平衡溶解度之溶質的亞穩定溶液；投入微小晶種或刮擦器壁會立刻引發過量溶質結晶析出。',
      example: '將高溫溶解的醋酸鈉濃溶液緩慢冷卻至室溫，即為點擊式重複暖暖包的原理。'
    },
    {
      id: 'henrys-law',
      termZh: '亨利定律',
      termEn: "Henry's Law (Sg = kPg)",
      definition: '定溫下，氣體在液體溶劑中的溶解度與該氣體在液面上方的分壓成正比。',
      example: '打開高壓封裝的汽水瓶蓋，CO₂ 分壓驟降，氣體溶解度下跌而冒出大量氣泡。'
    },
    {
      id: 'molality-molarity',
      termZh: '重量莫耳濃度 vs. 體積莫耳濃度',
      termEn: 'Molality (m) vs. Molarity (M)',
      definition: '體積莫耳濃度 M = mol 溶質 / L 溶液，會隨液體熱脹冷縮而改變；重量莫耳濃度 m = mol 溶質 / kg 溶劑，完全不受溫度影響。',
      example: '計算沸點上升（ΔTb = iKbm）與凝固點下降（ΔTf = −iKfm）時必須使用重量莫耳濃度 m。'
    },
    {
      id: 'colligative-properties',
      termZh: '依數性質',
      termEn: 'Colligative Properties',
      definition: '只取決於溶液中「溶質粒子總濃度」，而與溶質種類無關的四種物理性質：蒸氣壓下降、沸點上升、凝固點下降與滲透壓。',
      example: '0.5 m NaCl（提供 1.0 m 離子）與 1.0 m 葡萄糖在理想情況下具有相同的凝固點下降量。'
    },
    {
      id: 'raoults-law',
      termZh: '拉午耳定律',
      termEn: "Raoult's Law",
      definition: '理想溶液中，揮發性溶劑的蒸氣壓等於該溶劑莫耳分率乘以純溶劑蒸氣壓（P_soln = X_solvent · P°_solvent）。',
      example: '加入非揮發性溶質會降低 X_solvent，進而使溶液蒸氣壓低於純溶劑。'
    },
    {
      id: 'vant-hoff',
      termZh: '凡特荷夫因子與離子對',
      termEn: "van't Hoff Factor (i) & Ion Pair",
      definition: 'i 代表電解質在溶液中實際解離出的獨立粒子數比值；因異性離子間靜電吸引會短暫結合成「離子對」，實測 i 常略小於理想值，且隨稀釋趨近理想值。',
      example: '0.100 m NaCl 的實測 i 為 1.87（理想 2）；二價離子 MgSO₄ 靜電更強，0.100 m 時實測 i 僅 1.21。'
    },
    {
      id: 'osmosis-tonicity',
      termZh: '滲透壓與等張／低張／高張',
      termEn: 'Osmotic Pressure (Π = iMRT) & Tonicity',
      definition: '溶劑經半透膜由低溶質濃度側淨流向高溶質濃度側的現象稱為滲透；阻止滲透所需壓力為滲透壓 Π。',
      example: '紅血球置於低張液會吸水溶血（hemolysis），置於高張液會脫水皺縮（crenation），醫療點滴須維持等張（0.9% NaCl）。'
    },
    {
      id: 'colloid-tyndall',
      termZh: '膠體與廷得耳效應',
      termEn: 'Colloid & Tyndall Effect',
      definition: '分散粒子直徑介於 5–1000 nm 的系統稱為膠體，既不會因重力沉澱，又大到能散射可見光形成明顯光徑（廷得耳效應）。',
      example: '牛奶（乳濁液）、霧（氣膠）與金奈米粒子水分散液皆屬於膠體；純氣體混合物永遠是真溶液而非膠體。'
    },
    {
      id: 'emulsifying-agent',
      termZh: '乳化劑與布朗運動',
      termEn: 'Emulsifying Agent & Brownian Motion',
      definition: '同時具有親水頭與疏水尾的兩親性分子（如肥皂、膽汁）能穩定油水乳濁液；膠體粒子受溶劑分子不斷隨機撞擊而產生的不規則運動稱為布朗運動。',
      example: '粒子半徑越大，布朗運動一小時內的平均自由程越短（1 nm 為 1.23 mm；1000 nm 僅 0.039 mm）。'
    }
  ],
  quizQuestions: [
    {
      id: 'q1',
      question: '將硝酸銨（NH₄NO₃）溶於水時，ΔH_soln = +26.4 kJ/mol（溶液明顯變冷），但硝酸銨仍能大量自發溶解。最主要的原因為何？',
      options: [
        { id: 'a', text: '溶解過程的 ΔH_mix 必定為正值' },
        { id: 'b', text: '離子分散到水中使系統亂度（熵 ΔS）大幅增加，足以克服適度的吸熱' },
        { id: 'c', text: '硝酸銨與水發生了不可逆的化學反應' },
        { id: 'd', text: '水分子與硝酸銨之間完全沒有分子間作用力' }
      ],
      correctId: 'b',
      explanation: '自發性取決於焓變（ΔH）與熵變（ΔS）的平衡。雖然硝酸銨溶解吸熱（ΔH > 0），但晶體拆解分散帶來的熵增（ΔS > 0）足以推動溶解自發進行。'
    },
    {
      id: 'q2',
      question: '下列哪一組條件最有利於提高「氧氣（O₂）」在水中的溶解度？',
      options: [
        { id: 'a', text: '高溫、低壓' },
        { id: 'b', text: '高溫、高壓' },
        { id: 'c', text: '低溫、高壓' },
        { id: 'd', text: '低溫、低壓' }
      ],
      correctId: 'c',
      explanation: '依據亨利定律（Sg = kPg），氣體分壓越高溶解度越大；而升高溫度會增加氣體分子逃逸動能使溶解度下降，因此「低溫、高壓」最利於氣體溶解。'
    },
    {
      id: 'q3',
      question: '比較直鏈醇類甲醇（CH₃OH）、丁醇（C₄H₉OH）與己醇（C₆H₁₃OH）在 20 °C 水中的溶解度，下列敘述何者正確？',
      options: [
        { id: 'a', text: '碳鏈越長，在水中溶解度越高，因為分子總質量越大' },
        { id: 'b', text: '碳鏈越長，非極性疏水部分佔比越大，在水中溶解度越低、但在己烷中越易溶' },
        { id: 'c', text: '三者皆含有 −OH 基團，因此在水中皆完全互溶' },
        { id: 'd', text: '三者皆不溶於非極性己烷' }
      ],
      correctId: 'b',
      explanation: '隨碳原子數增加，非極性碳鏈逐漸主導分子性質，削弱 −OH 氫鍵的相對影響，使水中溶解度由 ∞（甲醇）驟降至 0.0058 mol/100 g（己醇），在己烷中則反升至完全互溶。'
    },
    {
      id: 'q4',
      question: '將一瓶裝滿 1.00 M 水溶液的密閉容量瓶從 25 °C 加熱至 55 °C（無蒸發漏失），溶液的體積莫耳濃度（M）與重量莫耳濃度（m）會有何變化？',
      options: [
        { id: 'a', text: 'M 與 m 皆不變' },
        { id: 'b', text: 'M 略微下降，m 維持不變' },
        { id: 'c', text: 'M 維持不變，m 略微下降' },
        { id: 'd', text: 'M 與 m 皆上升' }
      ],
      correctId: 'b',
      explanation: '升溫使溶液體積熱膨脹（V 變大），故 M = n / V 下降；而 m = n / (溶劑質量 kg) 僅與質量有關，質量不隨溫度改變，故 m 嚴格不變。'
    },
    {
      id: 'q5',
      question: '假設完全解離，下列哪一種水溶液具有「最低」的凝固點？',
      options: [
        { id: 'a', text: '0.050 m CaCl₂（i = 3）' },
        { id: 'b', text: '0.15 m NaCl（i = 2）' },
        { id: 'c', text: '0.10 m HCl（i = 2）' },
        { id: 'd', text: '0.20 m 蔗糖 C₁₂H₂₂O₁₁（i = 1）' }
      ],
      correctId: 'b',
      explanation: '凝固點下降量 |ΔTf| = i·Kf·m，直接比較有效粒子濃度 i × m：0.050×3 = 0.15 m；0.15×2 = 0.30 m（最大，故凝固點最低）；0.10×2 = 0.20 m；0.20×1 = 0.20 m。'
    },
    {
      id: 'q6',
      question: '某海水淡化廠利用「逆滲透（Reverse Osmosis）」從海水中取得純水，其正確操作原理為何？',
      options: [
        { id: 'a', text: '不需施壓，純水會自動從海水側流向淡水側' },
        { id: 'b', text: '在海水側施加「大於海水滲透壓 Π」的外壓，迫使水分子穿越半透膜流向淡水側' },
        { id: 'c', text: '半透膜只允許鹽類離子通過、阻擋水分子' },
        { id: 'd', text: '將海水降溫至低於凝固點使水分流向淡水側' }
      ],
      correctId: 'b',
      explanation: '自然滲透是水從淡水流向海水；若在海水側施加超過滲透壓 Π 的機械壓力，即可逆轉水分子淨流向，將純水擠過半透膜。'
    },
    {
      id: 'q7',
      question: '在 25 °C 下，0.100 m 的 MgSO₄ 水溶液實測凡特荷夫因子僅為 1.21（遠低於理想值 2.00），而同濃度的 NaCl 為 1.87。最合理的原因為何？',
      options: [
        { id: 'a', text: 'MgSO₄ 是非電解質，在水中完全不解離' },
        { id: 'b', text: 'Mg²⁺ 與 SO₄²⁻ 皆帶二價電荷，靜電吸引力遠強於 Na⁺/Cl⁻，更容易形成離子對（Ion Pair）' },
        { id: 'c', text: 'MgSO₄ 的莫耳質量比 NaCl 大' },
        { id: 'd', text: 'MgSO₄ 溶液的密度較低' }
      ],
      correctId: 'b',
      explanation: '庫侖靜電引力與電荷乘積成正比。二價離子（+2/−2）間的靜電吸引遠大於一價離子（+1/−1），導致更多離子短暫結對，獨立粒子數明顯低於理想值。'
    },
    {
      id: 'q8',
      question: '若想快速分辨兩杯外觀同樣呈深紅色的液體——一杯是真溶液、另一杯是金奈米粒子膠體——最直接有效的實驗方法是什麼？',
      options: [
        { id: 'a', text: '測量兩杯液體的溫度' },
        { id: 'b', text: '用細光束（如雷射筆）側面照射，觀察液體內部是否出現明顯散射光徑（廷得耳效應）' },
        { id: 'c', text: '把兩杯液體靜置 10 分鐘看哪一杯會立刻完全沉澱' },
        { id: 'd', text: '測量兩杯液體的體積大小' }
      ],
      correctId: 'b',
      explanation: '膠體粒子（5–1000 nm）穩定不沉澱，但尺寸足以散射可見光產生廷得耳效應；真溶液粒子小於 5 nm，不會產生可見光徑。'
    }
  ],
  problems: [
    {
      id: 'p1',
      label: '習題 1 · 亨利定律與碳酸飲料',
      question: '某汽水在 25 °C 下封裝時，液面上方 CO₂ 的分壓為 0.41 MPa（410 kPa）。已知 25 °C 時 CO₂ 在水中的亨利定律常數 k = 3.4 × 10⁻⁴ M/kPa，計算此汽水中溶解的 CO₂ 莫耳濃度。',
      solution: [
        '寫出亨利定律公式：Sg = k × Pg。',
        '將壓力統一換算為 kPa：Pg = 0.41 MPa = 410 kPa。',
        '代入計算：S(CO₂) = (3.4 × 10⁻⁴ M/kPa) × (410 kPa) = 0.1394 M ≈ 0.14 M。',
        '開瓶後液面上方 CO₂ 分壓驟降至大氣中的極低值（約 0.04 kPa），平衡溶解度大幅下降，過量 CO₂ 便以氣泡形式逸出。'
      ]
    },
    {
      id: 'p2',
      label: '習題 2 · 密度與濃度單位互換',
      question: '市售濃氨水（NH₃，莫耳質量 17.03 g/mol）含有 28.0%（重量百分率）的 NH₃，且溶液密度為 0.90 g/mL。計算此濃氨水的體積莫耳濃度（M）與重量莫耳濃度（m）。',
      solution: [
        '假設取 100.0 g 溶液，則含 28.0 g NH₃ 與 72.0 g（0.0720 kg）水。',
        '計算 NH₃ 莫耳數：n = 28.0 g ÷ 17.03 g/mol = 1.644 mol。',
        '計算重量莫耳濃度：m = 1.644 mol ÷ 0.0720 kg 水 = 22.8 m。',
        '利用密度求 100.0 g 溶液體積：V = 100.0 g ÷ 0.90 g/mL = 111.1 mL = 0.1111 L。',
        '計算體積莫耳濃度：M = 1.644 mol ÷ 0.1111 L = 14.8 M（取兩位有效數字約為 15 M）。'
      ]
    },
    {
      id: 'p3',
      label: '習題 3 · 汽車防凍液的沸點與凝固點',
      question: '汽車防凍液由 25.0%（重量百分率）非揮發性非電解質乙二醇（C₂H₆O₂，莫耳質量 62.1 g/mol）與水混合而成。已知水的正常沸點 100.0 °C（Kb = 0.51 °C/m）、正常凝固點 0.0 °C（Kf = 1.86 °C/m），計算此防凍液的沸點與凝固點。',
      solution: [
        '假設取 1000 g 溶液，則含 250 g 乙二醇與 750 g（0.750 kg）水。',
        '計算乙二醇莫耳數：n = 250 g ÷ 62.1 g/mol = 4.026 mol。',
        '計算重量莫耳濃度：m = 4.026 mol ÷ 0.750 kg = 5.37 m。',
        '非電解質 i = 1，沸點上升量 ΔTb = (1)(0.51 °C/m)(5.37 m) = 2.7 °C → 沸點 Tb = 100.0 + 2.7 = 102.7 °C。',
        '凝固點下降量 ΔTf = −(1)(1.86 °C/m)(5.37 m) = −10.0 °C → 凝固點 Tf = 0.0 − 10.0 = −10.0 °C。'
      ]
    },
    {
      id: 'p4',
      label: '習題 4 · 以滲透壓測定蛋白質莫耳質量',
      question: '將 3.50 mg 的某種非電解質蛋白質溶於純水並定量至 5.00 mL。在 25 °C（298 K）下測得該溶液的滲透壓為 205 Pa（0.205 kPa）。已知 R = 8.314 L·kPa/(mol·K)，計算此蛋白質的莫耳質量。',
      solution: [
        '由滲透壓公式 Π = iMRT（i = 1），反解莫耳濃度 M = Π / (RT)。',
        'M = 0.205 kPa ÷ [8.314 L·kPa/(mol·K) × 298 K] = 8.27 × 10⁻⁵ mol/L。',
        '計算 5.00 mL（5.00 × 10⁻³ L）溶液中的蛋白質莫耳數：n = (8.27 × 10⁻⁵ mol/L) × (5.00 × 10⁻³ L) = 4.14 × 10⁻⁷ mol。',
        '莫耳質量 = 質量 ÷ 莫耳數 = (3.50 × 10⁻³ g) ÷ (4.14 × 10⁻⁷ mol) = 8.45 × 10³ g/mol（約 8,450 g/mol）。'
      ]
    },
    {
      id: 'p5',
      label: '習題 5 · 綜合題：氯化鈣的凡特荷夫因子與溶解熱',
      question: '將 0.441 g 氯化鈣（CaCl₂，莫耳質量 111.0 g/mol）溶於水配成 0.100 L 溶液，在 27 °C（300 K）下實測滲透壓為 259.4 kPa（R = 8.314 L·kPa/(mol·K)）。(a) 計算完全解離時的理論滲透壓；(b) 求實測凡特荷夫因子 i；(c) 若 CaCl₂ 溶解焓 ΔH_soln = −81.3 kJ/mol，溶液密度 1.00 g/mL、比熱 4.18 J/(g·K) 且無熱量散失，溶解後終溫為 27.0 °C，原本水的初溫是多少？',
      solution: [
        '(a) 莫耳數 n = 0.441 g ÷ 111.0 g/mol = 3.97 × 10⁻³ mol，故 M = 0.0397 mol/L。完全解離 CaCl₂ → Ca²⁺ + 2 Cl⁻ 得理想 i = 3，理論 Π = (3)(0.0397)(8.314)(300) = 297 kPa。',
        '(b) 若為非電解質（i = 1），Π_calc = (0.0397)(8.314)(300) = 99.0 kPa。實測凡特荷夫因子 i = Π_measured / Π_calc = 259.4 / 99.0 = 2.62（因靜電離子對效應小於理想值 3）。',
        '(c) 溶解放熱 q_rxn = (3.97 × 10⁻³ mol)(−81.3 kJ/mol) = −0.323 kJ，溶液吸熱 q_soln = +323 J。溶液質量 100 g，溫升 ΔT = 323 J ÷ (4.18 J/g·K × 100 g) = 0.773 °C。',
        '因此溶解前水的初溫為 27.0 °C − 0.773 °C = 26.2 °C。'
      ]
    }
  ]
}
