import type { ChapterConceptMap } from './types'

export const CH18_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 18,
  chapterKey: 'ch18',
  partLabel: 'Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 18',
  titleZh: '環境化學',
  subtitleEn: 'Chemistry of the Environment',
  introStory:
    '從高空阻擋致命紫外線的臭氧層、都會夏日陽光下的光化學煙霧、地球與大氣間微妙的紅外線能量平衡，到維持生命的水循環、海洋酸化、海水淡化工程，以及從源頭消除污染的綠色化學，環境化學將氣體定律、動力學、酸鹼與溶解平衡、熱化學等核心原理串聯成守護藍色星球的科學工具。',
  groups: [
    {
      id: 'atmosphere-ozone',
      labelZh: '一、大氣層、光化學與臭氧',
      labelEn: 'Atmosphere, Photochemistry & Ozone',
      descriptionZh: '認識大氣垂直分層與微量氣體 ppm 換算，理解光解與光游離的太陽輻射防護機制，並解析平流層臭氧循環與 CFC 催化破壞動力學。',
      color: 'teal'
    },
    {
      id: 'troposphere-climate',
      labelZh: '二、對流層污染與氣候變遷',
      labelEn: 'Tropospheric Pollution & Climate Change',
      descriptionZh: '探討酸雨成因、煙道脫硫與湖泊中和計算、光化學煙霧的 NOₓ 反應機構，以及地球輻射平衡、溫室氣體與燃料燃燒碳足跡。',
      color: 'amber'
    },
    {
      id: 'water-green-chem',
      labelZh: '三、水資源化學與綠色永續',
      labelEn: 'Water Chemistry & Green Sustainability',
      descriptionZh: '掌握全球水循環與海水離子組成、溶氧優養化與海洋酸化平衡、逆滲透淡化與自來水淨化流程，並實踐綠色化學十二原則與原子經濟性。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-atmosphere-layers',
      badge: '18-1',
      groupId: 'atmosphere-ozone',
      titleZh: '大氣分層與 ppm 換算',
      titleEn: 'Atmospheric Layers & ppm Conversions',
      summaryZh: '理解地球大氣依溫度變化的四大垂直分層、乾燥空氣主要與微量組成，並熟練氣體 ppm 與分壓、每公升分子數的換算。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c1-learn',
      practiceSectionId: 'ch18-c1-practice',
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
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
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
          id: 'c1-q2',
          question: '某高原城市的大氣總壓為 92.7 kPa，測得空氣中一氧化碳（CO）濃度為 4.3 ppm。則 CO 的分壓約為何？',
          options: [
            { id: 'a', text: '4.0 × 10⁻⁴ kPa' },
            { id: 'b', text: '4.0 × 10⁻² kPa' },
            { id: 'c', text: '4.6 × 10⁻⁴ kPa' },
            { id: 'd', text: '3.99 kPa' }
          ],
          correctId: 'a',
          explanation: '對氣體而言，X(CO) = ppm / 10⁶ = 4.3 × 10⁻⁶；分壓 P(CO) = X(CO) × Pₜ = (4.3 × 10⁻⁶) × 92.7 kPa ≈ 3.99 × 10⁻⁴ kPa ≈ 4.0 × 10⁻⁴ kPa。'
        },
        {
          id: 'c1-q3',
          question: '在地球大氣垂直溫度剖面中，平流層（約 10–50 km）的氣溫為何會隨高度上升而回升？',
          options: [
            { id: 'a', text: '平流層的 CO₂ 含量高於對流層，產生更強的溫室效應' },
            { id: 'b', text: '平流層接近地球表面，直接受地熱傳導加熱' },
            { id: 'c', text: '平流層中的臭氧吸收太陽紫外線並將能量轉化為熱量' },
            { id: 'd', text: '氣壓隨高度增加而升高，造成絕熱壓縮升溫' }
          ],
          correctId: 'c',
          explanation: '大氣中約 90% 的臭氧（O₃）位於平流層，它強烈吸收太陽紫外線並釋出熱能，使溫度從對流層頂約 215 K 上升至平流層頂約 275 K。'
        }
      ],
      problems: [
        {
          id: 'ch18-p-1',
          label: '習題 · 氣體分壓與 ppm 分子數計算',
          question: '某城市空氣中的臭氧（O₃）濃度為 0.085 ppm，當時大氣總壓為 100 kPa，氣溫為 25 °C。請計算：(a) 臭氧的分壓（kPa）；(b) 每 1.0 L 該空氣中含有多少個 O₃ 分子？（R = 8.314 L·kPa/(mol·K)，Nₐ = 6.022 × 10²³ mol⁻¹）',
          solution: [
            '步驟 (a)：氣體 ppm 等於莫耳分率乘以 10⁶，因此 X(O₃) = 0.085 / 10⁶ = 8.5 × 10⁻⁸。',
            '分壓 P(O₃) = X(O₃) × Pₜ = (8.5 × 10⁻⁸) × 100 kPa = 8.5 × 10⁻⁶ kPa。',
            '步驟 (b)：T = 25 + 273.15 = 298.15 K。由理想氣體方程式 n = PV / RT = (8.5 × 10⁻⁶ × 1.0) / (8.314 × 298.15) ≈ 3.43 × 10⁻⁹ mol。',
            '分子數 = n × Nₐ = (3.43 × 10⁻⁹) × (6.022 × 10²³) ≈ 2.1 × 10¹⁵ 個 O₃ 分子。'
          ]
        }
      ]
    },
    {
      slug: 'c2-photochemistry',
      badge: '18-2',
      groupId: 'atmosphere-ozone',
      titleZh: '光解與光游離防護罩',
      titleEn: 'Photodissociation & Photoionization Shield',
      summaryZh: '區分分子的光解與光游離，運用 E = hc/λ 換算斷鍵與游離所需的最大波長，並理解高空大氣如何過濾致命太陽短波輻射。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c2-learn',
      practiceSectionId: 'ch18-c2-practice',
      flashcards: [
        {
          id: 'ch18-fc-3',
          termZh: '光解與光游離',
          termEn: 'Photodissociation & Photoionization',
          definition: '光解是分子吸收光子後化學鍵斷裂成中性粒子；光游離則是光子將電子直接打出分子，產生正離子與自由電子。',
          example: 'O₂ 在 λ ≤ 242 nm 發生光解；N₂ 需 λ ≤ 80.1 nm 才會光游離。'
        },
        {
          id: 'c2-fc-2',
          termZh: '光子能量與光化學門檻波長',
          termEn: 'Photon Energy & Threshold Wavelength',
          definition: '發生光解或光游離的兩個必要條件為：(1) 光子能量 E = hc/λ 必須 ≥ 鍵能或游離能；(2) 該分子本身必須能吸收該波長的光子。',
          example: 'N₂ 雖承受極短波輻射，但三鍵極強（941 kJ/mol）且吸收機率極低，因此高空極少光解。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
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
          id: 'c2-q2',
          question: '已知 N₂ 鍵解離能為 941 kJ/mol（對應 λ ≤ 127 nm），但高空大氣中實際上極少觀察到 N₂ 光解生成氮原子。最主要的原因為何？',
          options: [
            { id: 'a', text: '大氣中幾乎沒有氮氣' },
            { id: 'b', text: '光解需要光子能量足夠且分子真的會吸收該波長的光，而 N₂ 極不易吸收此短波光子' },
            { id: 'c', text: '太陽完全不發出小於 127 nm 的輻射' },
            { id: 'd', text: 'N₂ 只會發生光游離，絕對不可能斷鍵' }
          ],
          correctId: 'b',
          explanation: '光解除了需滿足能量條件（hc/λ ≥ 鍵能）之外，還必須滿足吸收條件。N₂ 的三鍵極強且對該波段光子的吸收截面極小，因此實際光解比例極低。'
        },
        {
          id: 'c2-q3',
          question: '比較下列氣體發生反應的「最大門檻波長（λ_max）」：Br₂ 光解（193 kJ/mol）、NO₂ 光解（304 kJ/mol）、O₂ 光解（495 kJ/mol）、O₂ 光游離（1205 kJ/mol）。由長波長到短波長排列何者正確？',
          options: [
            { id: 'a', text: 'O₂ 光游離 > O₂ 光解 > NO₂ 光解 > Br₂ 光解' },
            { id: 'b', text: 'Br₂ 光解 > NO₂ 光解 > O₂ 光解 > O₂ 光游離' },
            { id: 'c', text: 'NO₂ 光解 > Br₂ 光解 > O₂ 光解 > O₂ 光游離' },
            { id: 'd', text: 'Br₂ 光解 > O₂ 光解 > NO₂ 光解 > O₂ 光游離' }
          ],
          correctId: 'b',
          explanation: '由 E = hc/λ 可知，所需能量越低，對應的最大門檻波長越長：Br₂（620 nm）> NO₂（393 nm）> O₂ 光解（242 nm）> O₂ 光游離（99.3 nm）。'
        }
      ],
      problems: [
        {
          id: 'ch18-p-2',
          label: '習題 · 鍵能與最大光解波長換算',
          question: 'Br₂ 分子的鍵解離能為 193 kJ/mol，O₂ 分子的鍵解離能為 495 kJ/mol。請分別計算能打斷 Br–Br 鍵與 O=O 鍵的最大光子波長（nm），並判斷其屬於哪一段光譜。（h = 6.626 × 10⁻³⁴ J·s，c = 2.998 × 10⁸ m/s，Nₐ = 6.022 × 10²³ mol⁻¹）',
          solution: [
            '先求單一分子斷鍵所需能量 E = (鍵能 × 10³ J/mol) / (6.022 × 10²³ mol⁻¹)，再利用 λ = hc / E。',
            '對於 Br₂：E = 193,000 / (6.022 × 10²³) = 3.205 × 10⁻¹⁹ J。',
            'λ(Br₂) = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (3.205 × 10⁻¹⁹) ≈ 6.20 × 10⁻⁷ m = 620 nm（可見光紅橘區）。',
            '對於 O₂：E = 495,000 / (6.022 × 10²³) = 8.220 × 10⁻¹⁹ J。',
            'λ(O₂) = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (8.220 × 10⁻¹⁹) ≈ 2.42 × 10⁻⁷ m = 242 nm（UV-C 區）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-ozone-depletion',
      badge: '18-3',
      groupId: 'atmosphere-ozone',
      titleZh: '臭氧層與 CFC 催化破壞',
      titleEn: 'Ozone Layer & CFC Catalytic Depletion',
      summaryZh: '分析平流層臭氧的垂直分布與 UV 吸收防護，計算氯自由基破壞臭氧的二級反應速率，並比較 CFCs、HFCs 與天然鹵素的環境影響。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c3-learn',
      practiceSectionId: 'ch18-c3-practice',
      flashcards: [
        {
          id: 'ch18-fc-4',
          termZh: '氟氯碳化物',
          termEn: 'Chlorofluorocarbons (CFCs)',
          definition: '如 CF₂Cl₂ 與 CFCl₃，在對流層極穩定且難溶於水，擴散至平流層後受紫外線斷裂 C–Cl 鍵釋出 Cl 原子，催化分解臭氧。',
          example: '《蒙特婁議定書》促成 CFCs 禁用，改以不含氯的 HFCs 替代，但 HFCs 仍是強效溫室氣體。'
        },
        {
          id: 'c3-fc-2',
          termZh: '氯自由基催化臭氧循環',
          termEn: 'Cl-Catalyzed Ozone Destruction Cycle',
          definition: 'Cl 與 O₃ 反應生成 ClO 與 O₂，ClO 再與光解／氧原子再生出自由 Cl，使單一氯原子能反覆催化大量臭氧轉化為氧氣。',
          example: '速率定律為 Rate = k[Cl][O₃]（298 K 時 k = 7.2 × 10⁹ M⁻¹ s⁻¹），淨反應為 2 O₃ → 3 O₂。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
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
          id: 'c3-q2',
          question: '為什麼火山噴發釋放的大量氯化氫（HCl）對平流層臭氧層的破壞遠小於人造的 CFCs？',
          options: [
            { id: 'a', text: 'HCl 分子較重，不可能離開海平面' },
            { id: 'b', text: 'HCl 極易溶於水，大多在對流層就被雨水沖刷移除，難以上升至平流層' },
            { id: 'c', text: 'HCl 遇到紫外線會直接生成臭氧' },
            { id: 'd', text: '火山噴發不會在空氣中釋放氯原子' }
          ],
          correctId: 'b',
          explanation: 'CFCs 不溶於水且對流層化學惰性極高，能長期擴散至平流層；反觀 HCl 易溶於雨水，很快透過濕沉降從對流層清除。'
        },
        {
          id: 'c3-q3',
          question: '已知 298 K 時反應 Cl + O₃ → ClO + O₂ 的速率常數 k = 7.2 × 10⁹ M⁻¹ s⁻¹。當 [Cl] = 1.0 × 10⁻¹¹ M、[O₃] = 5.0 × 10⁻⁹ M 時，臭氧破壞速率為何？',
          options: [
            { id: 'a', text: '3.6 × 10⁻¹¹ M/s' },
            { id: 'b', text: '3.6 × 10⁻¹⁰ M/s' },
            { id: 'c', text: '7.2 × 10⁻¹⁰ M/s' },
            { id: 'd', text: '1.4 × 10⁻⁹ M/s' }
          ],
          correctId: 'b',
          explanation: '由二級速率定律 Rate = k[Cl][O₃] = (7.2 × 10⁹)(1.0 × 10⁻¹¹)(5.0 × 10⁻⁹) = 36 × 10⁻¹¹ = 3.6 × 10⁻¹⁰ M/s。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '習題 · 氯自由基破壞臭氧速率與催化效率估算',
          question: '在 298 K 時，基元反應 Cl(g) + O₃(g) → ClO(g) + O₂(g) 的速率定律為 Rate = k[Cl][O₃]，其中 k = 7.2 × 10⁹ M⁻¹ s⁻¹。若平流層局部 [Cl] = 2.0 × 10⁻¹¹ M 且 [O₃] = 5.0 × 10⁻⁹ M，請計算：(a) 該瞬間臭氧的破壞速率（M/s）；(b) 單一 Cl 原子每秒催化破壞多少個 O₃ 分子？（假設再生步驟夠快且不限制總速率）',
          solution: [
            '步驟 (a)：將濃度代入二級速率定律：',
            'Rate = (7.2 × 10⁹ M⁻¹ s⁻¹) × (2.0 × 10⁻¹¹ M) × (5.0 × 10⁻⁹ M) = 72 × 10⁻¹¹ M/s = 7.2 × 10⁻¹⁰ M/s。',
            '步驟 (b)：單一 Cl 原子每秒與 O₃ 反應的次數等於 Rate / [Cl] = k[O₃]。',
            'k[O₃] = (7.2 × 10⁹ M⁻¹ s⁻¹) × (5.0 × 10⁻⁹ M) = 36 s⁻¹（約每秒催化破壞 36 個 O₃ 分子）。',
            '延伸意義：因此即便 Cl 濃度僅達 10⁻¹¹ M 量級，一分鐘內單一自由氯原子就能催化消耗超過 2,160 個臭氧分子，凸顯禁用 CFCs 的重要性。'
          ]
        }
      ]
    },
    {
      slug: 'c4-acid-rain-smog',
      badge: '18-4',
      groupId: 'troposphere-climate',
      titleZh: '酸雨、脫硫與光化學煙霧',
      titleEn: 'Acid Rain, Desulfurization & Photochemical Smog',
      summaryZh: '了解天然雨水與酸雨的 pH 差異、燃煤電廠石灰石煙道脫硫與湖泊撒石灰中和計算，並解析引擎 NOₓ 平衡與日照誘發光化學煙霧的機制。',
      estimatedMinutes: 8,
      learnSectionId: 'ch18-c4-learn',
      practiceSectionId: 'ch18-c4-practice',
      flashcards: [
        {
          id: 'ch18-fc-5',
          termZh: '光化學煙霧',
          termEn: 'Photochemical Smog',
          definition: '汽機車排放的 NOₓ 與未燃碳氫化合物在陽光照射下，透過 NO₂ 光解（λ ≤ 393 nm）生成毒性地面臭氧與刺激性污染物。',
          example: '晴朗無風的夏日都會區最容易出現橘褐色光化學煙霧。'
        },
        {
          id: 'c4-fc-2',
          termZh: '酸雨與煙道脫硫',
          termEn: 'Acid Rain & Limestone Scrubbing',
          definition: '天然雨水因溶入 CO₂ 呈微酸性（pH ≈ 5.6）；工業排放的 SO₂ 與 NOₓ 氧化成 H₂SO₄ 與 HNO₃ 使雨水 pH 降至約 4。電廠常以石灰石煅燒產生的 CaO 捕集 SO₂ 生成 CaSO₃。',
          example: 'CaCO₃(s) → CaO(s) + CO₂(g)；CaO(s) + SO₂(g) → CaSO₃(s)↓。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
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
          id: 'c4-q2',
          question: '即使完全沒有工業污染，潔淨大氣降下的天然雨水仍呈微酸性（pH 約 5.6），其主要原因為何？',
          options: [
            { id: 'a', text: '空氣中的 N₂ 溶解於水形成硝酸' },
            { id: 'b', text: '大氣中的 CO₂ 溶入雨水形成弱酸性的碳酸（H₂CO₃）' },
            { id: 'c', text: '氧氣在雨水中解離產生 H⁺ 離子' },
            { id: 'd', text: '平流層的臭氧大量溶解在雨水中' }
          ],
          correctId: 'b',
          explanation: '大氣中的二氧化碳溶於水後建立 CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ 平衡，使天然雨水 pH 約為 5.6。低於此值且受 SO₂/NOₓ 影響才稱為酸雨。'
        },
        {
          id: 'c4-q3',
          question: '燃煤電廠進行煙道脫硫（Limestone Scrubbing）時，下列哪個反應直接負責將 SO₂ 氣體固定為固體泥漿移除？',
          options: [
            { id: 'a', text: 'SO₂(g) + H₂O(l) → H₂SO₃(aq)' },
            { id: 'b', text: 'CaO(s) + SO₂(g) → CaSO₃(s)' },
            { id: 'c', text: 'CaO(s) + CO₂(g) → CaCO₃(s)' },
            { id: 'd', text: '2 SO₂(g) + O₂(g) → 2 SO₃(g)' }
          ],
          correctId: 'b',
          explanation: '石灰石（CaCO₃）先受熱分解為生石灰（CaO）與 CO₂，鹼性的 CaO 再與酸性的 SO₂ 反應生成難溶的亞硫酸鈣（CaSO₃）沉澱泥漿。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '習題 · 酸雨湖泊撒石灰（CaO）中和計算',
          question: '一座體積為 4.0 × 10⁹ L 的湖泊因長期承受酸雨而酸化至 pH = 5.0。若假設湖中酸性完全來自強酸解離，並欲透過撒入生石灰（CaO，莫耳質量 56.08 g/mol）將 pH 提升至 6.5，至少需要多少公斤（或公噸）的 CaO？（反應式：CaO + 2 H⁺ → Ca²⁺ + H₂O）',
          solution: [
            '步驟 1：計算中和前後的氫離子濃度與差值。',
            '[H⁺]ᵢ = 10⁻⁵·⁰ = 1.00 × 10⁻⁵ M；[H⁺]f = 10⁻⁶·⁵ ≈ 3.16 × 10⁻⁷ M。',
            'Δ[H⁺] = 1.00 × 10⁻⁵ − 3.16 × 10⁻⁷ = 9.68 × 10⁻⁶ M。',
            '步驟 2：計算需中和的 H⁺ 總莫耳數：n(H⁺) = (9.68 × 10⁻⁶ mol/L) × (4.0 × 10⁹ L) ≈ 3.87 × 10⁴ mol。',
            '步驟 3：依計量比 1 mol CaO 中和 2 mol H⁺，得 n(CaO) = 3.87 × 10⁴ / 2 ≈ 1.94 × 10⁴ mol。',
            '步驟 4：m(CaO) = 1.94 × 10⁴ mol × 56.08 g/mol ≈ 1.09 × 10⁶ g ≈ 1.09 × 10³ kg（約 1.09 公噸）。實際湖泊因含弱酸緩衝，所需用量會更高。'
          ]
        }
      ]
    },
    {
      slug: 'c5-greenhouse-climate',
      badge: '18-5',
      groupId: 'troposphere-climate',
      titleZh: '溫室效應與燃料碳足跡',
      titleEn: 'Greenhouse Effect & Fuel Carbon Footprint',
      summaryZh: '解讀地球熱輻射收支與逆輻射保溫原理、比較 CO₂／CH₄／HFCs 的全球暖化潛勢（GWP），並計算化石燃料燃燒的 CO₂ 排放量。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c5-learn',
      practiceSectionId: 'ch18-c5-practice',
      flashcards: [
        {
          id: 'ch18-fc-6',
          termZh: '溫室效應',
          termEn: 'Greenhouse Effect',
          definition: '水氣（H₂O）、二氧化碳（CO₂）、甲烷（CH₄）等氣體吸收地表放出的紅外線熱輻射，並將部分能量反射回地表，維持適宜溫度。',
          example: '乾燥沙漠夜晚缺乏水氣保溫，因此日夜溫差遠大於潮濕地區。'
        },
        {
          id: 'c5-fc-2',
          termZh: '全球暖化潛勢（GWP）',
          termEn: 'Global Warming Potential (GWP)',
          definition: '以 CO₂ 為基準（1×），衡量某溫室氣體在一定期間內相較於等量 CO₂ 的熱量捕捉能力。',
          example: 'CH₄ 約為 CO₂ 的 ~21×（每分子），而某些 HFC 副產物（如 HCF₃）每克更高達 >14,000×。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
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
          id: 'c5-q2',
          question: '乾燥沙漠地區的日夜溫差通常遠大於潮濕的沿海地區，從溫室效應的角度最合理的解釋為何？',
          options: [
            { id: 'a', text: '沙漠上空沒有氧氣與氮氣' },
            { id: 'b', text: '沙漠空氣極度乾燥，缺乏能吸收並再輻射紅外線的水氣（H₂O）幫地表保溫' },
            { id: 'c', text: '沙子只在白天吸收紫外線，夜晚會停止輻射' },
            { id: 'd', text: '潮濕地區的 CO₂ 濃度比沙漠高出十倍' }
          ],
          correctId: 'b',
          explanation: '水氣（H₂O）是大氣中貢獻最高的天然溫室氣體。沙漠夜晚缺乏水氣，地表紅外線熱輻射迅速散失至太空，導致氣溫驟降。'
        },
        {
          id: 'c5-q3',
          question: '長期大氣 CO₂ 濃度觀測曲線（如茂納羅亞觀測站資料）在逐年上升的總趨勢上，還呈現規律的年度鋸齒狀起伏，此鋸齒主要反映什麼現象？',
          options: [
            { id: 'a', text: '每年夏季汽車冷氣耗電造成的固定波動' },
            { id: 'b', text: '北半球陸地植被在生長季吸收 CO₂（光合作用）與枯黃期釋放 CO₂ 的季節性循環' },
            { id: 'c', text: '地球每年公轉時大氣總氣壓改變一半' },
            { id: 'd', text: '火山只在冬季固定噴發' }
          ],
          correctId: 'b',
          explanation: '北半球陸地面積與森林遠大於南半球。春夏植物行光合作用大量吸收 CO₂ 使濃度下降，秋冬分解呼吸占優勢使濃度回升，形成年度鋸齒波動。'
        }
      ],
      problems: [
        {
          id: 'ch18-p-3',
          label: '習題 · 汽油與丙烷燃燒 CO₂ 排放估算',
          question: '假設汽油近似為辛烷（C₈H₁₈，莫耳質量 114.23 g/mol，密度 0.70 g/mL）。燃燒 5.0 L 汽油完全轉化為 CO₂（莫耳質量 44.01 g/mol）與水，會產生多少公斤的 CO₂？',
          solution: [
            '平衡反應式：2 C₈H₁₈(l) + 25 O₂(g) → 16 CO₂(g) + 18 H₂O(g)（即每 1 mol C₈H₁₈ 產生 8 mol CO₂）。',
            '汽油質量 = 5,000 mL × 0.70 g/mL = 3,500 g = 3.5 kg。',
            '莫耳數 n(C₈H₁₈) = 3,500 g / 114.23 g/mol ≈ 30.64 mol。',
            'n(CO₂) = 30.64 × 8 = 245.1 mol，質量 = 245.1 × 44.01 g/mol ≈ 1.08 × 10⁴ g ≈ 11 kg CO₂。'
          ]
        }
      ]
    },
    {
      slug: 'c6-water-cycle-salinity',
      badge: '18-6',
      groupId: 'water-green-chem',
      titleZh: '水循環與海水鹽度',
      titleEn: 'Water Cycle & Seawater Salinity',
      summaryZh: '認識全球水資源分布與淡水定義、水循環中的吸放熱相變能量流、海洋溫度深度分層，以及海水主要離子的鹽度與電荷中性。',
      estimatedMinutes: 6,
      learnSectionId: 'ch18-c6-learn',
      practiceSectionId: 'ch18-c6-practice',
      flashcards: [
        {
          id: 'c6-fc-1',
          termZh: '全球水資源分布與淡水定義',
          termEn: 'Global Water Distribution & Freshwater',
          definition: '地球水量中約 97.2% 為海洋鹹水、2.1% 鎖於冰蓋與冰河，僅約 0.6% 位於湖泊、河川與地下水；溶解鹽低於 500 ppm（0.05%）者定義為淡水。',
          example: '太陽透過蒸發與昇華（吸熱）將海水送入大氣，經凝結與凝華（放熱）降雨回到陸地。'
        },
        {
          id: 'c6-fc-2',
          termZh: '海水鹽度與電中性',
          termEn: 'Seawater Salinity & Charge Balance',
          definition: '海水每公斤平均含溶解鹽約 35 g（鹽度 ≈ 35 g/kg = 3.5%），其中 Cl⁻（~0.55 M）與 Na⁺（~0.47 M）含量最高，全體陽離子與陰離子總電荷嚴格維持電中性。',
          example: '前六大離子為 Cl⁻、Na⁺、SO₄²⁻、Mg²⁺、Ca²⁺、K⁺；CO₂ 則主要以 HCO₃⁻/CO₃²⁻ 形式構成 pH 緩衝系統。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '關於地球上水資源的分布與「淡水（Freshwater）」的化學定義，下列何者正確？',
          options: [
            { id: 'a', text: '地球約 50% 的水量是可直接飲用的湖河淡水' },
            { id: 'b', text: '海水約占 97.2%、冰蓋與冰河約 2.1%，湖河與地下水僅約 0.6%；淡水定義為溶解鹽低於 500 ppm' },
            { id: 'c', text: '淡水中必須完全不含任何溶解離子（0 ppm）' },
            { id: 'd', text: '海水鹽度平均約為 0.35%' }
          ],
          correctId: 'b',
          explanation: '地球上超過 99% 的水以海水或冰雪形式存在，真正可供取用的湖河與地下水僅占約 0.6%。一般定義溶解鹽濃度 < 500 ppm（0.05%）為淡水。'
        },
        {
          id: 'c6-q2',
          question: '在水循環的四大相變過程中，哪一組過程會「吸收熱量（ΔH > 0）」，將太陽能由地表搬運進入大氣？',
          options: [
            { id: 'a', text: '凝結（g → l）與凝華（g → s）' },
            { id: 'b', text: '蒸發（l → g）與昇華（s → g）' },
            { id: 'c', text: '凝固（l → s）與凝結（g → l）' },
            { id: 'd', text: '蒸發（l → g）與凝華（g → s）' }
          ],
          correctId: 'b',
          explanation: '液態轉氣態（蒸發）與固態轉氣態（昇華）皆需克服分子間作用力（如氫鍵），屬於吸熱過程（ΔH > 0）；高空凝結與凝華則是放熱過程。'
        },
        {
          id: 'c6-q3',
          question: '在典型海水中（平均鹽度約 35 g/kg），含量最高的兩個離子依序為何？',
          options: [
            { id: 'a', text: 'Na⁺ 與 SO₄²⁻' },
            { id: 'b', text: 'Cl⁻ 與 Na⁺' },
            { id: 'c', text: 'Mg²⁺ 與 Cl⁻' },
            { id: 'd', text: 'Ca²⁺ 與 HCO₃⁻' }
          ],
          correctId: 'b',
          explanation: '海水每公斤約含 19.35 g Cl⁻（~0.55 M）與 10.76 g Na⁺（~0.47 M），兩者合計占海水總溶解鹽質量的八成以上。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '習題 · 日照驅動海水蒸發量與離子電荷平衡計算',
          question: '已知太陽到達海面的平均輻射強度為 168 W/m²（1 W = 1 J/s），水的莫耳汽化焓 ΔH_vap = 40.67 kJ/mol（莫耳質量 18.015 g/mol）。(a) 若 1.0 m² 海面接收該日照 12 小時且能量全部用於汽化海水，理論上最多可蒸發多少公斤的水？(b) 利用主要離子莫耳濃度（陽離子：Na⁺ 0.47 M、Mg²⁺ 0.054 M、Ca²⁺ 0.010 M、K⁺ 0.010 M；陰離子：Cl⁻ 0.55 M、SO₄²⁻ 0.028 M）驗證 1.0 L 海水的電荷平衡（以 mol 電荷/L 表示）。',
          solution: [
            '步驟 (a)：總吸收能量 E = 168 J/(s·m²) × 1.0 m² × (12 × 3600 s) = 7.258 × 10⁶ J = 7,258 kJ。',
            '蒸發水莫耳數 n = 7,258 kJ / 40.67 kJ/mol ≈ 178.5 mol。',
            '蒸發水質量 m = 178.5 mol × 18.015 g/mol ≈ 3,215 g ≈ 3.21 kg。',
            '步驟 (b)：陽離子總電荷 = 0.47(1) + 0.054(2) + 0.010(2) + 0.010(1) = 0.608 mol 電荷/L（約 +58.7 kC/L）。',
            '陰離子總電荷 = 0.55(1) + 0.028(2) = 0.606 mol 電荷/L（約 −58.5 kC/L）。',
            '兩者相差不到 0.4%，加上微量 HCO₃⁻/Br⁻ 等離子後，海水嚴格維持電中性。'
          ]
        }
      ]
    },
    {
      slug: 'c7-water-quality-ocean',
      badge: '18-7',
      groupId: 'water-green-chem',
      titleZh: '溶氧、優養化與海洋酸化',
      titleEn: 'Dissolved Oxygen, Eutrophication & Ocean Acidification',
      summaryZh: '理解水溫與有機負荷對溶氧（DO）的影響、好氧與厭氧分解產物差異、優養化與海洋酸化對 CaCO₃ 外殼的衝擊，以及地下水污染評估設計。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c7-learn',
      practiceSectionId: 'ch18-c7-practice',
      flashcards: [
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
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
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
          id: 'c7-q2',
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
          id: 'c7-q3',
          question: '當水體受到熱污染（水溫升高）或嚴重有機污染導致溶氧（DO）降至 2 ppm 以下時，水質會發生什麼變化？',
          options: [
            { id: 'a', text: '氧氣溶解度隨升溫提高，魚類更活躍' },
            { id: 'b', text: '好氧分解持續進行，僅產生無味的 NO₃⁻ 與 SO₄²⁻' },
            { id: 'c', text: '厭氧細菌接手分解，產生具惡臭的 CH₄、NH₃ 與 H₂S 等還原性物質' },
            { id: 'd', text: '水溫升高會讓水中所有營養鹽自動沉澱移除' }
          ],
          correctId: 'c',
          explanation: '氣體溶解度隨水溫上升而下降，疊加微生物耗氧後若進入厭氧狀態（DO < ~2 ppm），厭氧分解會生成甲烷、氨與硫化氫（臭雞蛋味）等惡臭產物。'
        }
      ],
      problems: [
        {
          id: 'ch18-p-5',
          label: '習題 · 實驗設計：水力壓裂是否污染住宅水井？',
          question: '某農村地區進行頁岩氣水力壓裂後，居民懷疑住家水井受到壓裂液（含 HCl、NaCl、硼酸鹽、甲醇、乙二醇與甲烷等）污染，但業者聲稱這些物質是自然存在的。你會如何設計實驗來釐清責任？',
          solution: [
            '建立對照組與基準線：不只檢測受影響水井，還必須採樣距離作業區遠處、相同地質層位且未受開採干擾的對照井，並調閱開採前的歷史水質資料。',
            '空間與時間追蹤：持續定期監測不同距離與不同深度的水井，觀察 NaCl、硼酸鹽、甲烷與有機添加劑（如乙二醇、甲醇）濃度是否隨開採活動與距離呈現相關變化。',
            '化學指紋比對：部分人造添加劑（如特定增稠劑、合成醇類）幾乎不自然存在，且甲烷的碳／氫同位素比值可協助區分深層頁岩氣與淺層生物成因甲烷。',
            '結論：單純測量某幾種離子的濃度「不足以」判定責任，必須結合基準線、空間對照與特徵標記物才能做出嚴謹推論。'
          ]
        }
      ]
    },
    {
      slug: 'c8-water-purification',
      badge: '18-8',
      groupId: 'water-green-chem',
      titleZh: '逆滲透淡化與淨水流程',
      titleEn: 'Reverse Osmosis & Municipal Water Treatment',
      summaryZh: '掌握逆滲透操作壓力公式 π = ΔMRT 並比較蒸餾能耗、熟練自來水五步驟淨化原理，並權衡氯氣與臭氧消毒副產物的風險。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c8-learn',
      practiceSectionId: 'ch18-c8-practice',
      flashcards: [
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
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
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
          id: 'c8-q2',
          question: '在 24 °C（297.15 K）下，欲用逆滲透（RO）將總離子濃度 1.12 M 的海水淡化至 0.02 M（R = 0.08206 L·atm/(mol·K)），外加泵壓至少須超過多少？',
          options: [
            { id: 'a', text: '約 5.9 atm' },
            { id: 'b', text: '約 14.2 atm' },
            { id: 'c', text: '約 26.8 atm' },
            { id: 'd', text: '約 45.0 atm' }
          ],
          correctId: 'c',
          explanation: '滲透壓差 π = ΔM·R·T = (1.12 − 0.02) × 0.08206 × 297.15 ≈ 26.8 atm。必須施加高於 26.8 atm 的壓力才能使水分子淨向淡水側滲出。'
        },
        {
          id: 'c8-q3',
          question: '某自來水廠考慮將消毒劑由氯氣（Cl₂）全面改為臭氧（O₃）以減少三鹵甲烷（THMs）。下列哪項風險評估最為正確？',
          options: [
            { id: 'a', text: '臭氧完全不會產生任何有害副產物' },
            { id: 'b', text: '改用臭氧雖可減少 THMs，但若原水含溴離子（Br⁻），可能將其氧化為具致癌風險的溴酸根（BrO₃⁻）' },
            { id: 'c', text: '臭氧的殺菌力遠弱於氯氣，無法消滅病原菌' },
            { id: 'd', text: '氯氣消毒的缺點是無法殺死造成霍亂與傷寒的細菌' }
          ],
          correctId: 'b',
          explanation: '任何化學消毒劑都有風險與效益的權衡。臭氧殺菌力強且降低 THMs，但成本較高且可能產生 BrO₃⁻ 副產物；而整體上適度消毒預防致命水媒疾病的效益遠大於副產物風險。'
        }
      ],
      problems: [
        {
          id: 'ch18-p-4',
          label: '習題 · 逆滲透淡化最低操作壓力',
          question: '欲利用逆滲透法將 15 °C、總鹽離子濃度 0.265 M 的半鹹水淡化至 0.015 M，至少需要施加多少大氣壓（atm）的操作壓力？（R = 0.08206 L·atm/(mol·K)）',
          solution: [
            '逆滲透必須克服兩側的滲透壓差：π = ΔM · R · T。',
            '濃度差 ΔM = 0.265 M − 0.015 M = 0.250 M；絕對溫度 T = 15 + 273.15 = 288.15 K。',
            'π = 0.250 × 0.08206 × 288.15 ≈ 5.91 atm。',
            '因此操作泵壓必須大於約 5.9 atm 才能使水分子淨向淡水側滲出。'
          ]
        }
      ]
    },
    {
      slug: 'c9-green-chemistry',
      badge: '18-9',
      groupId: 'water-green-chem',
      titleZh: '綠色化學與原子經濟性',
      titleEn: 'Green Chemistry & Atom Economy',
      summaryZh: '理解綠色化學 12 原則的核心分類，計算化學合成的原子經濟性，並透過苯乙烯製程、超臨界 scCO₂ 溶劑與點擊反應評估永續設計。',
      estimatedMinutes: 7,
      learnSectionId: 'ch18-c9-learn',
      practiceSectionId: 'ch18-c9-practice',
      flashcards: [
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
          id: 'c9-q1',
          question: '假設綠色對苯二酚製程中的副產物（苯酚與丙酮）均成功分離並回收作為起始原料，則反應中僅剩哪些原子沒有進入最終產物？',
          options: [
            { id: 'a', text: '所有原子全部用盡，無任何剩餘' },
            { id: 'b', text: '3 個 C 與 5 個 H' },
            { id: 'c', text: '1 個 O 與 2 個 H（即相當於水分子）' },
            { id: 'd', text: '1 個 Fe 與 2 個 Cl' }
          ],
          correctId: 'c',
          explanation: '使用 H₂O₂ 作為氧化劑時，其額外攜帶的氧原子與氫原子最終形成無害副產物 H₂O，大幅減少有害廢鹽產生。'
        },
        {
          id: 'c9-q2',
          question: '在綠色一步法苯乙烯合成反應 C₆H₅CH₃ + CH₃OH → C₆H₅CH=CH₂ + H₂ + H₂O 中，已知甲苯 92.14 g/mol、甲醇 32.04 g/mol、苯乙烯 104.15 g/mol。此反應的原子經濟性（以苯乙烯為目標產物）為何？',
          options: [
            { id: 'a', text: '100.0%' },
            { id: 'b', text: '98.1%' },
            { id: 'c', text: '83.9%' },
            { id: 'd', text: '64.5%' }
          ],
          correctId: 'c',
          explanation: '原子經濟性 = [104.15 / (92.14 + 32.04)] × 100% = (104.15 / 124.18) × 100% ≈ 83.9%。若連同副產物 H₂ 回收作燃料，整體資源利用率更高。'
        },
        {
          id: 'c9-q3',
          question: '在銥觸媒氫化反應中，以超臨界二氧化碳（scCO₂）取代傳統有機溶劑二氯甲烷（CH₂Cl₂），下列何者並非其優點？',
          options: [
            { id: 'a', text: '避免具揮發性與毒性的含氯溶劑外洩' },
            { id: 'b', text: '兼具氣體擴散性與液體溶解力，使反應速率大幅提升、縮短至約 1 小時達 99% 轉化' },
            { id: 'c', text: '大幅降低反應時間與相關能耗' },
            { id: 'd', text: '超臨界 CO₂ 可永久取代催化劑，完全不需任何觸媒' }
          ],
          correctId: 'd',
          explanation: 'scCO₂ 扮演的是「更安全的溶劑」，同時加速質量傳遞而提高反應速率，但仍需搭配銥觸媒來進行氫化反應。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '習題 · 苯乙烯兩種合成路線的原子經濟性與綠色評估',
          question: '工業合成苯乙烯（C₆H₅CH=CH₂，104.15 g/mol）有兩條路線：\n路線 A（傳統二步法）：C₆H₆ (78.11) + C₂H₄ (28.05) → C₆H₅CH=CH₂ (104.15) + H₂ (2.02)\n路線 B（新催化一步法）：C₆H₅CH₃ (92.14) + CH₃OH (32.04) → C₆H₅CH=CH₂ (104.15) + H₂ (2.02) + H₂O (18.02)\n請分別計算兩條路線對苯乙烯的原子經濟性（%），並說明為何僅看單一數值不足以判定哪條路線更符合綠色化學？',
          solution: [
            '步驟 1：計算路線 A 原子經濟性：反應物總莫耳質量 = 78.11 + 28.05 = 106.16 g/mol。',
            'AE(A) = (104.15 / 106.16) × 100% ≈ 98.1%。',
            '步驟 2：計算路線 B 原子經濟性：反應物總莫耳質量 = 92.14 + 32.04 = 124.18 g/mol。',
            'AE(B) = (104.15 / 124.18) × 100% ≈ 83.9%。',
            '步驟 3：綜合綠色化學 12 原則評估：雖然路線 A 表面上原子經濟性較高，但使用已知致癌物苯（C₆H₆）且需兩步高溫高能耗反應；路線 B 以低毒甲苯取代苯、使用可來自生質的甲醇（可再生原料）、將步驟減半並採催化降低能耗，副產物為無害的 H₂O 與可回收作燃料的 H₂，因此整體永續性更佳。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch18-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '地球大氣由地表向上依序分為對流層、平流層、中氣層與熱氣層。下列哪一組分層「氣溫隨高度升高而上升」？',
      options: [
        { id: 'a', text: '對流層與中氣層' },
        { id: 'b', text: '平流層與熱氣層' },
        { id: 'c', text: '對流層與熱氣層' },
        { id: 'd', text: '平流層與中氣層' }
      ],
      correctId: 'b',
      explanation: '平流層因臭氧吸收紫外線而隨高度升溫；熱氣層因 N₂、O₂、O 直接吸收極短波太陽輻射進行光解與光游離而急劇升溫。對流層與中氣層則是隨高度降溫。'
    },
    {
      id: 'rev-q2',
      question: '已知乾燥空氣中 CO₂ 濃度約為 400 ppm，在標準海平面大氣壓（101.3 kPa）下，CO₂ 的莫耳分率與分壓分別約為何？',
      options: [
        { id: 'a', text: '4.00 × 10⁻⁴、0.0405 kPa' },
        { id: 'b', text: '4.00 × 10⁻⁶、0.000405 kPa' },
        { id: 'c', text: '0.0400、4.05 kPa' },
        { id: 'd', text: '4.00 × 10⁻³、0.405 kPa' }
      ],
      correctId: 'a',
      explanation: 'X(CO₂) = 400 / 10⁶ = 4.00 × 10⁻⁴；分壓 P(CO₂) = 4.00 × 10⁻⁴ × 101.3 kPa ≈ 0.0405 kPa。'
    },
    {
      id: 'rev-q3',
      question: '為何光化學煙霧的關鍵啟動反應（NO₂ 光解，λ ≤ 393 nm）能在海平面的對流層發生，而 O₂ 光解（λ ≤ 242 nm）卻幾乎只發生在高空？',
      options: [
        { id: 'a', text: '因為對流層沒有任何氧氣' },
        { id: 'b', text: '平流層臭氧與高空大氣已濾除 290 nm 以下的紫外線，但 λ ≈ 290–393 nm 的陽光仍可抵達地表觸發 NO₂ 光解' },
        { id: 'c', text: 'O₂ 只有在高空低壓下才會具有雙鍵' },
        { id: 'd', text: 'NO₂ 的鍵能遠高於 O₂ 的雙鍵鍵能' }
      ],
      correctId: 'b',
      explanation: '242 nm 以下的 UV-C 在抵達對流層前已被高空 N₂/O₂/O 與平流層臭氧吸收殆盡；而 393 nm 靠近可見光邊緣（UV-A），能穿透大氣到達都會地表光解 NO₂。'
    },
    {
      id: 'rev-q4',
      question: '從《蒙特婁議定書》以 HFCs 取代 CFCs 的經驗中，我們學到什麼重要的環境化學權衡？',
      options: [
        { id: 'a', text: '不含氯的冷媒絕對不會影響地球氣候' },
        { id: 'b', text: 'HFCs 成功避免了平流層 Cl 催化破壞臭氧，但因強烈吸收紅外線而屬於強效溫室氣體，解決一項問題時須同時評估另一項衝擊' },
        { id: 'c', text: 'CFCs 是完全無害的天然海洋排放氣體' },
        { id: 'd', text: 'HFCs 在對流層會迅速分解為 CaCO₃ 沉澱' }
      ],
      correctId: 'b',
      explanation: 'HFCs 不含 C–Cl 鍵因此不破壞臭氧層，然而部分 HFCs 及其副產物（如 HCF₃）的全球暖化潛勢（GWP）極高，顯示環境決策必須兼顧多重指標。'
    },
    {
      id: 'rev-q5',
      question: '陸上大理石雕像（CaCO₃）受酸雨侵蝕與海洋珊瑚礁（CaCO₃）受海洋酸化威脅，兩者背後的共同化學核心為何？',
      options: [
        { id: 'a', text: '水中 Cl⁻ 濃度過高把 Ca²⁺ 沉澱出來' },
        { id: 'b', text: '環境酸性增加（[H⁺] 上升）會與 CO₃²⁻ 結合，促使 CaCO₃(s) 溶解平衡向右移動' },
        { id: 'c', text: '大氣臭氧直接氧化 CaCO₃ 生成氧氣' },
        { id: 'd', text: '兩者都是因為紫外線直接斷裂 Ca–O 鍵' }
      ],
      correctId: 'b',
      explanation: '無論是酸雨帶來的強酸（H₂SO₄/HNO₃）或海洋吸收 CO₂ 產生的碳酸（H₂CO₃），增加的 H⁺ 都會將鹼性的 CO₃²⁻ 轉化為 HCO₃⁻（或 H₂CO₃），依勒沙特列原理加速 CaCO₃ 溶解。'
    },
    {
      id: 'rev-q6',
      question: '已知 N₂ + O₂ ⇌ 2 NO 為吸熱反應（ΔH > 0），而 2 NO + O₂ ⇌ 2 NO₂ 為放熱反應（ΔH < 0）。當汽車汽缸內高溫燃燒後廢氣排出至冷空氣時，平衡常數的變化趨勢為何？',
      options: [
        { id: 'a', text: '高溫時不利 NO 生成；冷空氣中不利 NO₂ 生成' },
        { id: 'b', text: '高溫汽缸中 K(NO) 顯著增大而利於產生 NO；排出進入較冷空氣後 K(NO₂) 增大而利於氧化為 NO₂' },
        { id: 'c', text: '兩個反應的 K 值皆與溫度無關' },
        { id: 'd', text: '高溫時兩者都完全偏向反應物' }
      ],
      correctId: 'b',
      explanation: '依勒沙特列原理與凡特霍夫關係，吸熱反應升溫時 K 增大（2400 K 時 K_NO ≈ 0.05），放熱反應降溫時 K 增大（300 K 時 K_NO2 ≈ 10¹²），正好促成內燃機排氣逐步生成 NO₂。'
    },
    {
      id: 'rev-q7',
      question: '地球地表平均吸收太陽輻射僅 168 W/m²，卻能以 390 W/m² 向外發出紅外線輻射而未持續降溫至冰封，最直接的原因為何？',
      options: [
        { id: 'a', text: '地核核分裂提供超過 200 W/m² 的地表熱通量' },
        { id: 'b', text: '大氣中的溫室氣體吸收熱輻射後，將約 324 W/m² 的「逆輻射」反射回地表' },
        { id: 'c', text: '海水結冰時不斷釋放無限量的潛熱' },
        { id: 'd', text: '臭氧層把所有可見光反射回地表' }
      ],
      correctId: 'b',
      explanation: '地表熱收支包含太陽直接吸收（168 W/m²）與大氣逆輻射（324 W/m²），總計 492 W/m²，足以平衡地表紅外線輻射（390 W/m²）加上對流與蒸散（24 + 78 = 102 W/m²）。'
    },
    {
      id: 'rev-q8',
      question: '為何某湖泊同時發生「電廠溫排水排入」與「含氮磷農肥流入」時，魚類死亡的速度會特別快？',
      options: [
        { id: 'a', text: '水溫升高先降低 O₂ 飽和溶解度，而氮磷優養化又讓藻類大量死亡分解耗盡剩餘溶氧' },
        { id: 'b', text: '水溫升高使魚類對氧氣需求歸零' },
        { id: 'c', text: '氮與磷會立即與水中的 O₂ 爆炸燃燒' },
        { id: 'd', text: '溫排水會將淡水湖泊瞬間轉變成海水' }
      ],
      correctId: 'a',
      explanation: '升溫降低氧氣溶解度並加快生物耗氧速率，加上優養化引發的微生物分解大量消耗溶氧，雙重夾擊會迅速把溶氧壓低至魚類 5 ppm 門檻以下甚至進入厭氧狀態。'
    },
    {
      id: 'rev-q9',
      question: '將 1.0 L 的 25 °C 海水（總鹽度約 3.5%）蒸餾淡化需約 2,571 kJ 能量，而大型現代淡化廠普遍優先採用逆滲透（RO）技術。這項選擇最主要的原因為何？',
      options: [
        { id: 'a', text: '逆滲透不必消耗任何能量就能讓水逆向流過半透膜' },
        { id: 'b', text: '逆滲透只需施加超過滲透壓（約 27 atm）的機械泵壓，避開消耗大量汽化熱的相變過程，能顯著節省能源成本' },
        { id: 'c', text: '蒸餾法無法移除海水中的 NaCl' },
        { id: 'd', text: '逆滲透能讓淡水含鹽量高於 3.5%' }
      ],
      correctId: 'b',
      explanation: '水的莫耳汽化焓高達 40.67 kJ/mol，蒸餾耗能極高；逆滲透透過半透膜在常溫下分離鹽水，只需克服滲透壓差（π = ΔMRT），能源效率遠優於傳統蒸餾。'
    },
    {
      id: 'rev-q10',
      question: '下列哪一項化學製程改進「同時」體現了綠色化學的預防廢物、低毒合成、催化劑與本質安全精神？',
      options: [
        { id: 'a', text: '將化學反應溫度由 300 K 提高至 900 K 以省略觸媒' },
        { id: 'b', text: '改用 H₂O₂ 搭配可回收錫觸媒進行 Baeyer–Villiger 氧化，取代易爆且產生大量副產物的 mCPBA' },
        { id: 'c', text: '使用劇毒光氣（COCl₂）作為原料，事後再建造大型掩埋場處理 HCl 廢料' },
        { id: 'd', text: '刻意增加三個保護基衍生化步驟，並改以大量二氯甲烷當溶劑' }
      ],
      correctId: 'b',
      explanation: '以過氧化氫（H₂O₂）與可回收觸媒取代易爆試劑 mCPBA，僅產生無害副產物水（H₂O），同時減少廢物、降低爆炸風險、提升安全性並善用催化劑。'
    }
  ]
}
