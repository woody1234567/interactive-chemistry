import type { ChapterAssessmentData } from './types'

export const CH18_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch18',
  eyebrow: '總結評量 · 環境化學核心掌握',
  title: '關鍵字卡、隨堂測驗與計算應用題',
  flashcards: [
    {
      id: 'ch18-fc-1',
      termZh: '對流層與平流層',
      termEn: 'Troposphere & Stratosphere',
      definition: '大氣層依溫度變化垂直分層。對流層（0–10 km）隨高度降溫並涵蓋所有天氣現象；平流層（10–50 km）因臭氧吸收紫外線而隨高度升溫。',
      example: '這兩層合計占大氣總質量 99.9%，其中約 90% 的臭氧位於平流層。'
    },
    {
      id: 'ch18-fc-2',
      termZh: '百萬分點（氣體）',
      termEn: 'Parts per Million (ppm)',
      definition: '對氣體混合物而言，1 ppm 代表每百萬體積（或莫耳）空氣中含有 1 體積（或莫耳）的微量氣體，數值等於莫耳分率乘以 10⁶。',
      example: 'CO₂ 莫耳分率 0.000400 即相當於 400 ppm。'
    },
    {
      id: 'ch18-fc-3',
      termZh: '光解與光游離',
      termEn: 'Photodissociation & Photoionization',
      definition: '光解是分子吸收光子後化學鍵斷裂成中性粒子；光游離則是光子將電子直接打出分子，產生正離子與自由電子。',
      example: 'O₂ 在 λ ≤ 242 nm 發生光解；N₂ 需 λ ≤ 80.1 nm 才會光游離。'
    },
    {
      id: 'ch18-fc-4',
      termZh: '氟氯碳化物',
      termEn: 'Chlorofluorocarbons (CFCs)',
      definition: '如 CF₂Cl₂ 與 CFCl₃，在對流層極穩定且難溶於水，擴散至平流層後受紫外線斷裂 C–Cl 鍵釋出 Cl 原子，催化分解臭氧。',
      example: '《蒙特婁議定書》促成 CFCs 禁用，改以不含氯的 HFCs 替代，但 HFCs 仍是強效溫室氣體。'
    },
    {
      id: 'ch18-fc-5',
      termZh: '光化學煙霧',
      termEn: 'Photochemical Smog',
      definition: '汽機車排放的 NOₓ 與未燃碳氫化合物在陽光照射下，透過 NO₂ 光解（λ ≤ 393 nm）生成毒性地面臭氧與刺激性污染物。',
      example: '晴朗無風的夏日都會區最容易出現橘褐色光化學煙霧。'
    },
    {
      id: 'ch18-fc-6',
      termZh: '溫室效應',
      termEn: 'Greenhouse Effect',
      definition: '水氣（H₂O）、二氧化碳（CO₂）、甲烷（CH₄）等氣體吸收地表放出的紅外線熱輻射，並將部分能量反射回地表，維持適宜溫度。',
      example: '乾燥沙漠夜晚缺乏水氣保溫，因此日夜溫差遠大於潮濕地區。'
    },
    {
      id: 'ch18-fc-7',
      termZh: '優養化',
      termEn: 'Eutrophication',
      definition: '過量氮、磷營養鹽進入水域引發藻類大量繁生，當藻類死亡腐敗時會耗盡水中溶氧，導致魚類與水生動物窒息死亡。',
      example: '農業化肥流失與含磷清潔劑廢水是優養化的主要來源。'
    },
    {
      id: 'ch18-fc-8',
      termZh: '海洋酸化',
      termEn: 'Ocean Acidification',
      definition: '海水吸收大氣過量 CO₂ 後形成碳酸使 pH 下降，消耗 CO₃²⁻ 轉為 HCO₃⁻，迫使 CaCO₃ 溶解平衡右移而威脅珊瑚與貝殼。',
      example: '表層海水正常 pH 約 8.0–8.3，若 CO₂ 持續升高可能降至 7.9 以下。'
    },
    {
      id: 'ch18-fc-9',
      termZh: '逆滲透',
      termEn: 'Reverse Osmosis (RO)',
      definition: '在半透膜的高鹽濃度端施加高於滲透壓（π = ΔMRT）的外壓，使水分子反向通過薄膜，達到海水淡化目的。',
      example: '相比蒸餾法需要大量汽化熱，逆滲透能顯著降低大型淡化廠的能源成本。'
    },
    {
      id: 'ch18-fc-10',
      termZh: '三鹵甲烷',
      termEn: 'Trihalomethanes (THMs)',
      definition: '如 CHCl₃、CHBr₃，是氯氣消毒自來水時生成的 HClO/HBrO 與水中天然有機物反應所產生的揮發性副產物。',
      example: '世界衛生組織對飲用水中總 THMs 建議上限為 80 μg/L（80 ppb）。'
    },
    {
      id: 'ch18-fc-11',
      termZh: '綠色化學',
      termEn: 'Green Chemistry',
      definition: '從反應設計源頭減少廢棄物、降低毒性與能耗，並善用催化劑、可再生原料與安全溶劑（如超臨界 CO₂）的永續化學理念。',
      example: '以過氧化氫取代易爆的 mCPBA 進行氧化，副產物只有水。'
    },
    {
      id: 'ch18-fc-12',
      termZh: '原子經濟性',
      termEn: 'Atom Economy',
      definition: '衡量反應物中有多少比例的原子真正進入目標產物而非成為廢棄物：目標產物莫耳質量 ÷ 反應物總莫耳質量 × 100%。',
      example: '銅(I) 催化的疊氮化物–炔類點擊反應幾乎達 100% 原子經濟性且無副產物。'
    }
  ],
  quizQuestions: [
    {
      id: 'ch18-q-1',
      question: '為什麼地球大氣層中氦氣（He）與氬氣（Ar）的莫耳比，在中氣層會比在對流層更高？',
      options: [
        { id: 'a', text: '氦氣在高空會由氧氣光解產生' },
        { id: 'b', text: '受重力場影響，較重的 Ar 傾向留在低空，較輕的 He 更容易存在於高空' },
        { id: 'c', text: '氬氣只存在於海平面以下' },
        { id: 'd', text: '對流層中的氦氣會被雨水完全溶解移除' }
      ],
      correctId: 'b',
      explanation: '在地球重力場作用下，較重的原子與分子傾向沉降於低層大氣，因此高空（如中氣層）較輕的氦氣相對比例會提高。'
    },
    {
      id: 'ch18-q-2',
      question: '下列哪一個化學方程式正確代表臭氧的「光游離（Photoionization）」？',
      options: [
        { id: 'a', text: 'O₃ + hν → O₂ + O' },
        { id: 'b', text: 'O₃ + e⁻ → O₃⁻ + hν' },
        { id: 'c', text: 'O₃ + hν → O₃⁺ + e⁻' },
        { id: 'd', text: 'O + O₂ + M → O₃ + M*' }
      ],
      correctId: 'c',
      explanation: '光游離的特徵是吸收光子後「打飛電子」形成帶正電的離子與自由電子，故為 O₃ + hν → O₃⁺ + e⁻。選項 (a) 是光解。'
    },
    {
      id: 'ch18-q-3',
      question: '為什麼氫氟碳化物（HFCs，如 HFC-134a）能取代 CFCs 成為對臭氧層更友善的冷媒？',
      options: [
        { id: 'a', text: 'HFCs 會吸收所有紅外線' },
        { id: 'b', text: 'HFCs 以 C–H 鍵取代 C–Cl 鍵，不含會催化破壞臭氧的氯原子' },
        { id: 'c', text: 'HFCs 在大氣中會轉化為氧氣' },
        { id: 'd', text: 'HFCs 能直接修補臭氧破洞' }
      ],
      correctId: 'b',
      explanation: 'HFCs 不含弱的 C–Cl 鍵，因此在平流層不會釋放出破壞臭氧的 Cl 自由基；不過仍需注意 HFCs 本身是強效溫室氣體。'
    },
    {
      id: 'ch18-q-4',
      question: '哪一個光化學反應是啟動對流層「光化學煙霧（Photochemical Smog）」的關鍵第一步？',
      options: [
        { id: 'a', text: 'N₂(g) + O₂(g) → 2 NO(g)' },
        { id: 'b', text: '2 NO(g) + O₂(g) → 2 NO₂(g)' },
        { id: 'c', text: 'NO₂(g) + hν → NO(g) + O(g)' },
        { id: 'd', text: 'SO₃(g) + H₂O(l) → H₂SO₄(aq)' }
      ],
      correctId: 'c',
      explanation: 'NO₂ 吸收 λ ≤ 393 nm 的陽光發生光解，產生高活性的氧原子 O，再與 O₂ 結合形成有害的地面臭氧 O₃。'
    },
    {
      id: 'ch18-q-5',
      question: '水氣（H₂O）與二氧化碳（CO₂）主要是透過吸收電磁波譜中的哪一區段來造成溫室效應？',
      options: [
        { id: 'a', text: '紫外線（UV）' },
        { id: 'b', text: '可見光（Visible）' },
        { id: 'c', text: '紅外線（Infrared, IR）' },
        { id: 'd', text: 'X 射線（X-ray）' }
      ],
      correctId: 'c',
      explanation: '地表放出的熱輻射主要位於紅外線波段（約 10,000–30,000 nm），H₂O 與 CO₂ 強烈吸收此波段並再輻射部分能量回地表。'
    },
    {
      id: 'ch18-q-6',
      question: '淡水湖泊發生「優養化（Eutrophication）」最主要是由下列哪兩種元素過量進入水體所引起？',
      options: [
        { id: 'a', text: 'S 與 P' },
        { id: 'b', text: 'N 與 P' },
        { id: 'c', text: 'C 與 S' },
        { id: 'd', text: 'Na 與 Cl' }
      ],
      correctId: 'b',
      explanation: '含氮（N）與磷（P）的肥料及清潔劑會刺激水生植物與藻類暴增，隨後大量死亡分解並耗盡水中溶氧。'
    },
    {
      id: 'ch18-q-7',
      question: '海洋吸收額外 CO₂ 導致表層海水 pH 下降時，對珊瑚與貝類的碳酸鈣外殼（CaCO₃）有何影響？',
      options: [
        { id: 'a', text: 'H⁺ 消耗 CO₃²⁻ 轉成 HCO₃⁻，促使 CaCO₃ 溶解平衡右移、外殼更易溶解' },
        { id: 'b', text: 'CO₃²⁻ 濃度增加，使外殼快速增厚' },
        { id: 'c', text: '海洋緩衝系統讓 pH 永遠不變，毫無影響' },
        { id: 'd', text: 'CaCO₃ 會直接氧化成 CO₂ 氣體' }
      ],
      correctId: 'a',
      explanation: 'CO₃²⁻ 是弱酸 HCO₃⁻ 的共軛鹼，易與額外的 H⁺ 結合形成 HCO₃⁻，降低 CO₃²⁻ 濃度並使 CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻ 平衡右移。'
    },
    {
      id: 'ch18-q-8',
      question: '在自來水廠的五步驟淨水流程中，加入硫酸鋁 Al₂(SO₄)₃ 與微鹼性水反應的主要目的是什麼？',
      options: [
        { id: 'a', text: '直接殺滅所有病毒與細菌' },
        { id: 'b', text: '形成膠狀 Al(OH)₃ 絮凝沉澱，吸附微小懸浮顆粒與多數細菌' },
        { id: 'c', text: '降低水中的含鹽量以取代逆滲透' },
        { id: 'd', text: '增加水中溶氧以消除魚腥味' }
      ],
      correctId: 'b',
      explanation: 'Al(OH)₃（Ksp = 1.3 × 10⁻³³）形成海綿狀膠體沉澱，緩慢下沉時可一併帶走極細小的懸浮雜質與大部分細菌。'
    },
    {
      id: 'ch18-q-9',
      question: '假設綠色對苯二酚製程中的副產物（苯酚與丙酮）均成功分離並回收作為起始原料，則反應中僅剩哪些原子沒有進入最終產物？',
      options: [
        { id: 'a', text: '所有原子全部用盡，無任何剩餘' },
        { id: 'b', text: '3 個 C 與 5 個 H' },
        { id: 'c', text: '1 個 O 與 2 個 H（即相當於水分子）' },
        { id: 'd', text: '1 個 Fe 與 2 個 Cl' }
      ],
      correctId: 'c',
      explanation: '使用 H₂O₂ 作為氧化劑時，其額外攜帶的氧原子與氫原子最終形成無害副產物 H₂O，大幅減少有害廢鹽產生。'
    }
  ],
  problems: [
    {
      id: 'ch18-p-1',
      label: '習題 1 · 氣體分壓與 ppm 分子數計算',
      question: '某城市空氣中的臭氧（O₃）濃度為 0.085 ppm，當時大氣總壓為 100 kPa，氣溫為 25 °C。請計算：(a) 臭氧的分壓（kPa）；(b) 每 1.0 L 該空氣中含有多少個 O₃ 分子？（R = 8.314 L·kPa/(mol·K)）',
      solution: [
        '步驟 (a)：氣體 ppm 等於莫耳分率乘以 10⁶，因此 X(O₃) = 0.085 / 10⁶ = 8.5 × 10⁻⁸。',
        '分壓 P(O₃) = X(O₃) × Pₜ = (8.5 × 10⁻⁸) × 100 kPa = 8.5 × 10⁻⁶ kPa。',
        '步驟 (b)：T = 25 + 273.15 = 298.15 K。由理想氣體方程式 n = PV / RT = (8.5 × 10⁻⁶ × 1.0) / (8.314 × 298.15) ≈ 3.43 × 10⁻⁹ mol。',
        '分子數 = n × Nₐ = (3.43 × 10⁻⁹) × (6.022 × 10²³) ≈ 2.1 × 10¹⁵ 個 O₃ 分子。'
      ]
    },
    {
      id: 'ch18-p-2',
      label: '習題 2 · 鍵能與最大光解波長換算',
      question: 'Br₂ 分子的鍵解離能為 193 kJ/mol，O₂ 分子的鍵解離能為 495 kJ/mol。請分別計算能打斷 Br–Br 鍵與 O=O 鍵的最大光子波長（nm），並判斷其屬於哪一段光譜。',
      solution: [
        '先求單一分子斷鍵所需能量 E = (鍵能 × 10³ J/mol) / (6.022 × 10²³ mol⁻¹)，再利用 λ = hc / E。',
        '對於 Br₂：E = 193,000 / 6.022 × 10²³ = 3.205 × 10⁻¹⁹ J。',
        'λ(Br₂) = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (3.205 × 10⁻¹⁹) ≈ 6.20 × 10⁻⁷ m = 620 nm（可見光紅橘區）。',
        '對於 O₂：E = 495,000 / 6.022 × 10²³ = 8.220 × 10⁻¹⁹ J，對應 λ(O₂) ≈ 242 nm（UV-C 區）。'
      ]
    },
    {
      id: 'ch18-p-3',
      label: '習題 3 · 汽油與丙烷燃燒 CO₂ 排放估算',
      question: '假設汽油近似為辛烷（C₈H₁₈，莫耳質量 114.23 g/mol，密度 0.70 g/mL）。燃燒 5.0 L 汽油完全轉化為 CO₂（莫耳質量 44.01 g/mol）與水，會產生多少公斤的 CO₂？',
      solution: [
        '平衡反應式：2 C₈H₁₈(l) + 25 O₂(g) → 16 CO₂(g) + 18 H₂O(g)（即每 1 mol C₈H₁₈ 產生 8 mol CO₂）。',
        '汽油質量 = 5,000 mL × 0.70 g/mL = 3,500 g = 3.5 kg。',
        '莫耳數 n(C₈H₁₈) = 3,500 g / 114.23 g/mol ≈ 30.64 mol。',
        'n(CO₂) = 30.64 × 8 = 245.1 mol，質量 = 245.1 × 44.01 g/mol ≈ 1.08 × 10⁴ g ≈ 11 kg CO₂。'
      ]
    },
    {
      id: 'ch18-p-4',
      label: '習題 4 · 逆滲透淡化最低操作壓力',
      question: '欲利用逆滲透法將 15 °C、總鹽離子濃度 0.265 M 的半鹹水淡化至 0.015 M，至少需要施加多少大氣壓（atm）的操作壓力？（R = 0.08206 L·atm/(mol·K)）',
      solution: [
        '逆滲透必須克服兩側的滲透壓差：π = ΔM · R · T。',
        '濃度差 ΔM = 0.265 M − 0.015 M = 0.250 M；絕對溫度 T = 15 + 273.15 = 288.15 K。',
        'π = 0.250 × 0.08206 × 288.15 ≈ 5.91 atm。',
        '因此操作泵壓必須大於約 5.9 atm 才能使水分子淨向淡水側滲出。'
      ]
    },
    {
      id: 'ch18-p-5',
      label: '習題 5 · 實驗設計：水力壓裂是否污染住宅水井？',
      question: '某農村地區進行頁岩氣水力壓裂後，居民懷疑住家水井受到壓裂液（含 HCl、NaCl、硼酸鹽、甲醇、乙二醇與甲烷等）污染，但業者聲稱這些物質是自然存在的。你會如何設計實驗來釐清責任？',
      solution: [
        '建立對照組與基準線：不只檢測受影響水井，還必須採樣距離作業區遠處、相同地質層位且未受開採干擾的對照井，並調閱開採前的歷史水質資料。',
        '空間與時間追蹤：持續定期監測不同距離與不同深度的水井，觀察 NaCl、硼酸鹽、甲烷與有機添加劑（如乙二醇、甲醇）濃度是否隨開採活動與距離呈現相關變化。',
        '化學指紋比對：部分人造添加劑（如特定增稠劑、合成醇類）幾乎不自然存在，且甲烷的碳／氫同位素比值可協助區分深層頁岩氣與淺層生物成因甲烷。',
        '結論：單純測量某幾種離子的濃度「不足以」判定責任，必須結合基準線、空間對照與特徵標記物才能做出嚴謹推論。'
      ]
    }
  ]
}
