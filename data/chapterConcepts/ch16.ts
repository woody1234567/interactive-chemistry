import type { ChapterConceptMap } from './types'

export const CH16_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 16,
  chapterKey: 'ch16',
  partLabel: 'Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 16',
  titleZh: '酸鹼平衡',
  subtitleEn: 'Acid–Base Equilibria',
  introStory:
    '從濃鹽酸與濃氨水瓶口相遇瞬間冒出的白色煙霧、人體動脈血精密維持在 pH 7.35–7.45 的平衡防線，到施加硫酸鋁讓繡球花轉為夢幻藍色的土壤化學，酸鹼反應貫穿生命與工業的核心。本單元將從質子轉移與 pH 對數尺度出發，依序掌握強弱酸鹼解離、多元酸物種分布、弱鹼共軛法則、鹽類水解、分子結構酸性趨勢，以及最廣義的路易斯電子對酸鹼理論。',
  groups: [
    {
      id: 'acid-base-basics-ph',
      labelZh: '酸鹼定義、pH 與強酸強鹼',
      labelEn: 'Definitions, pH Scale & Strong Acids/Bases',
      descriptionZh: '建立布忍斯特–羅瑞質子轉移與共軛酸鹼對概念，理解水的自解離與 pH／pOH 尺度、指示劑判讀，並掌握強酸強鹼完全解離與極稀修正。',
      color: 'teal'
    },
    {
      id: 'weak-equilibria-polyprotic',
      labelZh: '弱酸鹼平衡與多元酸',
      labelEn: 'Weak Acids, Polyprotic Systems & Weak Bases',
      descriptionZh: '熟練弱酸 Ka、ICE 表、5% 近似與二次方程式精確求解，分析多元酸逐步解離物種分布，並運用 Ka × Kb = Kw 串聯弱鹼與共軛酸。',
      color: 'amber'
    },
    {
      id: 'hydrolysis-structure-lewis',
      labelZh: '鹽類水解、結構與路易斯理論',
      labelEn: 'Salt Hydrolysis, Structure & Lewis Theory',
      descriptionZh: '預測鹽類陽離子與陰離子的水解酸鹼性與兩性行為，從鍵極性、鍵能與共振理解酸強度趨勢，並以路易斯電子對定義統整酸鹼反應。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-bronsted-lowry',
      badge: '16-1',
      groupId: 'acid-base-basics-ph',
      titleZh: '酸鹼定義與共軛酸鹼對',
      titleEn: 'Brønsted–Lowry Acids, Bases & Conjugate Pairs',
      summaryZh: '理解質子捐贈與接受的定義、水合氫離子 H₃O⁺、共軛酸鹼對強度互補與平整效應，並預測質子轉移平衡方向。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c1-learn',
      practiceSectionId: 'ch16-c1-practice',
      flashcards: [
        {
          id: 'fc-bronsted',
          termZh: '布忍斯特–羅瑞酸與鹼',
          termEn: 'Brønsted–Lowry Acid & Base',
          definition: '酸是質子（H⁺）捐贈者，鹼是質子（H⁺）接受者。此定義不限於水溶液，只要發生質子轉移（甚至在氣相中）即屬酸鹼反應。',
          example: 'HCl(g) 捐出 H⁺ 給 NH₃(g) 形成白色固體 NH₄Cl(s)。'
        },
        {
          id: 'fc-hydronium',
          termZh: '水合氫離子',
          termEn: 'Hydronium Ion (H₃O⁺)',
          definition: '裸露質子 H⁺ 在水中無法單獨存在，會立刻與水分子氧原子的孤對電子結合形成 H₃O⁺，並透過氫鍵進一步水合。',
          example: 'HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)。'
        },
        {
          id: 'fc-conjugate',
          termZh: '共軛酸鹼對',
          termEn: 'Conjugate Acid–Base Pair',
          definition: '分子式僅相差一個質子（H⁺）的一組酸與鹼。酸越強，其共軛鹼越弱；鹼越強，其共軛酸越弱。',
          example: 'CH₃COOH / CH₃COO⁻ 與 NH₄⁺ / NH₃ 皆為共軛酸鹼對。'
        },
        {
          id: 'fc-amphiprotic',
          termZh: '兩性物質',
          termEn: 'Amphiprotic Substance',
          definition: '既能捐出質子當酸、又能接受質子當鹼的分子或離子，端視其反應對象的相對酸鹼強弱而定。',
          example: 'H₂O、HCO₃⁻、HSO₃⁻ 與 H₂PO₄⁻ 都是常見的兩性物質。'
        },
        {
          id: 'fc-leveling',
          termZh: '平整效應',
          termEn: 'Leveling Effect',
          definition: '在水溶液中，H₃O⁺ 是能穩定存在的最強酸，OH⁻ 是最強鹼；任何更強的酸或鹼都會與水完全反應轉化為 H₃O⁺ 或 OH⁻。',
          example: 'HCl 與 HClO₄ 在水中皆完全解離成 H₃O⁺，無法單靠純水區分兩者強弱。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在平衡反應 HSO₄⁻(aq) + CO₃²⁻(aq) ⇌ SO₄²⁻(aq) + HCO₃⁻(aq) 中，已知 HSO₄⁻ 是比 HCO₃⁻ 更強的酸，則平衡偏向哪一側？',
          options: [
            { id: 'a', text: '偏向右側生成物（Kc > 1），質子由較強酸轉移給較強鹼' },
            { id: 'b', text: '偏向左側反應物（Kc < 1），因為 CO₃²⁻ 帶負電排斥質子' },
            { id: 'c', text: '完全居於正中央（Kc = 1）' },
            { id: 'd', text: '此反應沒有發生質子轉移' }
          ],
          correctId: 'a',
          explanation: '任何質子轉移平衡皆傾向由「較強酸 + 較強鹼」生成「較弱酸 + 較弱鹼」。因 HSO₄⁻ 酸性強於 HCO₃⁻（且 CO₃²⁻ 鹼性強於 SO₄²⁻），故平衡偏向右側（Kc > 1）。'
        },
        {
          id: 'c1-q2',
          question: '下列哪一組分子或離子「全部」都屬於兩性物質（amphiprotic），既能捐出 H⁺ 也能接受 H⁺？',
          options: [
            { id: 'a', text: 'HCl、NH₄⁺、CO₃²⁻' },
            { id: 'b', text: 'H₂O、HCO₃⁻、H₂PO₄⁻' },
            { id: 'c', text: 'NaOH、Cl⁻、SO₄²⁻' },
            { id: 'd', text: 'CH₄、H₃O⁺、O²⁻' }
          ],
          correctId: 'b',
          explanation: '兩性物質必須同時具有可捐出的質子（H）與能接受質子的孤對電子。H₂O（可變 OH⁻ 或 H₃O⁺）、HCO₃⁻（可變 CO₃²⁻ 或 H₂CO₃）與 H₂PO₄⁻（可變 HPO₄²⁻ 或 H₃PO₄）皆符合條件。'
        },
        {
          id: 'c1-q3',
          question: '將相同莫耳濃度的 HCl 與 HClO₄ 分別溶於純水中，兩者酸性表現完全相同。這是因為下列哪一項效應？',
          options: [
            { id: 'a', text: '兩者在氣相中的鍵能完全相同' },
            { id: 'b', text: '平整效應：比 H₃O⁺ 更強的酸在水中皆完全轉化為 H₃O⁺' },
            { id: 'c', text: 'Cl⁻ 與 ClO₄⁻ 在水中皆為強鹼' },
            { id: 'd', text: '水無法與任何強酸發生質子轉移' }
          ],
          correctId: 'b',
          explanation: '在純水溶劑中，H₃O⁺ 是能穩定存在的最大強度酸。HCl 與 HClO₄ 的酸性皆強於 H₃O⁺，因此溶於水後都會 100% 把質子轉移給水形成 H₃O⁺，此現象稱為平整效應（Leveling Effect）。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 共軛酸鹼對辨識與質子轉移平衡預測',
          question: '考慮水溶液平衡反應：H₂PO₄⁻(aq) + NH₃(aq) ⇌ HPO₄²⁻(aq) + NH₄⁺(aq)。已知 25 °C 下 Ka(H₂PO₄⁻) = 6.2 × 10⁻⁸、Ka(NH₄⁺) = 5.6 × 10⁻¹⁰。(a) 標出反應中的兩組共軛酸鹼對；(b) 預測此平衡偏向哪一側並估計 Kc 數量級；(c) 說明 H₂PO₄⁻ 在此反應中的角色，以及它遇上強酸時的角色變化。',
          solution: [
            '(a) 兩組共軛酸鹼對（相差一個 H⁺）為：H₂PO₄⁻（酸）／HPO₄²⁻（共軛鹼），以及 NH₄⁺（共軛酸）／NH₃（鹼）。',
            '(b) 比較反應兩側的酸強度：Ka(H₂PO₄⁻) = 6.2 × 10⁻⁸ 明顯大於 Ka(NH₄⁺) = 5.6 × 10⁻¹⁰，代表 H₂PO₄⁻ 是較強的酸（且 NH₃ 是比 HPO₄²⁻ 更強的鹼）。質子轉移會偏向生成較弱的酸與鹼，故平衡偏向右側。Kc = [HPO₄²⁻][NH₄⁺] / ([H₂PO₄⁻][NH₃]) = Ka(H₂PO₄⁻) / Ka(NH₄⁺) = (6.2 × 10⁻⁸) / (5.6 × 10⁻¹⁰) ≈ 1.1 × 10²（> 1）。',
            '(c) 在此反應中 H₂PO₄⁻ 捐出 H⁺ 扮演布忍斯特–羅瑞酸；但若遇上強酸（H₃O⁺），它會接受 H⁺ 轉化為 H₃PO₄ 而扮演鹼，因此 H₂PO₄⁻ 屬於兩性物質。'
          ]
        }
      ]
    },
    {
      slug: 'c2-water-ph',
      badge: '16-2',
      groupId: 'acid-base-basics-ph',
      titleZh: '水的自解離、pH 與指示劑',
      titleEn: 'Water Autoionization, pH Scale & Indicators',
      summaryZh: '了解 Kw 隨溫度的吸熱變化與中性的嚴格定義，熟練 pH、pOH、[H⁺] 與 [OH⁻] 互轉、有效數字規則，並能搭配多種指示劑判讀 pH 區間。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c2-learn',
      practiceSectionId: 'ch16-c2-practice',
      flashcards: [
        {
          id: 'fc-kw',
          termZh: '水的離子積常數',
          termEn: 'Ion-Product Constant for Water (Kw)',
          definition: '水自解離平衡 2 H₂O ⇌ H₃O⁺ + OH⁻ 的平衡常數 Kw = [H⁺][OH⁻]。在 25 °C 時等於 1.0 × 10⁻¹⁴，且隨溫度升高而增大。',
          example: '100 °C 純水 Kw = 5.6 × 10⁻¹³，中性 pH 降至 6.13，但 [H⁺] 仍等於 [OH⁻]。'
        },
        {
          id: 'fc-ph',
          termZh: 'pH 與 pOH 尺度',
          termEn: 'pH and pOH Scales',
          definition: '以負對數壓縮極小濃度的表示法：pH = −log[H⁺]、pOH = −log[OH⁻]，在 25 °C 下恆滿足 pH + pOH = 14.00。',
          example: 'pH 每降低 1 單位，代表 [H⁺] 增加 10 倍。'
        },
        {
          id: 'fc-indicator',
          termZh: '酸鹼指示劑',
          termEn: 'Acid–Base Indicator',
          definition: '酸性型與鹼性型呈現不同顏色的有色物質，通常在約 2 個 pH 單位的區間內完成變色。',
          example: '酚酞在 pH ≤ 8.2 無色、pH ≥ 10.0 呈桃紅；溴瑞香草酚藍在中性附近呈綠色。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '將純水加熱至 50 °C 時，其離子積常數升為 Kw = 5.48 × 10⁻¹⁴，測得純水 pH = 6.63。關於此 50 °C 純水的敘述何者正確？',
          options: [
            { id: 'a', text: '溶液已變成酸性，因為 pH < 7.00' },
            { id: 'b', text: '溶液依然是中性，因為 [H⁺] 仍等於 [OH⁻]' },
            { id: 'c', text: '溶液中 [H⁺] > [OH⁻]' },
            { id: 'd', text: '水的自解離必定為放熱反應' }
          ],
          correctId: 'b',
          explanation: '中性的嚴格定義是 [H⁺] = [OH⁻]，並非「pH 永遠等於 7.00」。溫度升高使吸熱的水自解離程度增加，[H⁺] 與 [OH⁻] 同步增大，故 50 °C 純水 pH = 6.63 仍為中性。'
        },
        {
          id: 'c2-q2',
          question: '在 25 °C 下，某未知水溶液的 pOH = 10.24，請問其 [H⁺] 約為多少？',
          options: [
            { id: 'a', text: '5.8 × 10⁻¹¹ M' },
            { id: 'b', text: '1.7 × 10⁻⁴ M' },
            { id: 'c', text: '3.8 × 10⁻⁴ M' },
            { id: 'd', text: '1.0 × 10⁻¹⁰ M' }
          ],
          correctId: 'b',
          explanation: 'pH = 14.00 − pOH = 14.00 − 10.24 = 3.76，故 [H⁺] = 10⁻³·⁷⁶ = 1.7 × 10⁻⁴ M。'
        },
        {
          id: 'c2-q3',
          question: '將三種指示劑分別滴入某無色待測液中，觀察到：溴瑞香草酚藍（變色區間 6.0–7.6，黃→藍）呈黃色；甲基紅（4.5–6.0，紅→黃）呈橘黃色（變色中）；甲基橙（3.1–4.4，紅→黃）呈黃色。此待測液的 pH 最可能落在哪個範圍？',
          options: [
            { id: 'a', text: 'pH < 3.1' },
            { id: 'b', text: 'pH 3.1–4.4' },
            { id: 'c', text: 'pH 4.5–6.0' },
            { id: 'd', text: 'pH > 7.6' }
          ],
          correctId: 'c',
          explanation: '甲基橙呈黃色表示 pH ≥ 4.4；溴瑞香草酚藍呈黃色表示 pH ≤ 6.0；甲基紅正處於紅到黃的變色過渡區間（橘黃色），進一步將範圍鎖定在 pH 4.5–6.0。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '應用題 · 37 °C 人體體溫下的 Kw、中性 pH 與血液酸鹼判斷',
          question: '在人體體溫 37 °C 時，水的離子積常數為 Kw = 2.4 × 10⁻¹⁴。(a) 求 37 °C 下純水的中性 pH 與 pKw；(b) 若健康人體動脈血在 37 °C 的 pH = 7.40，計算其 [H⁺]、[OH⁻] 與 pOH，並判斷其相較於純水呈酸性或鹼性。',
          solution: [
            '(a) 純水中 [H⁺] = [OH⁻] = √Kw = √(2.4 × 10⁻¹⁴) = 1.55 × 10⁻⁷ M。因此中性 pH = −log(1.55 × 10⁻⁷) = 6.81，而 pKw = −log(2.4 × 10⁻¹⁴) = 13.62（亦等於 2 × 6.81）。',
            '(b) 血液 pH = 7.40 時：[H⁺] = 10⁻⁷·⁴⁰ = 4.0 × 10⁻⁸ M；[OH⁻] = Kw / [H⁺] = (2.4 × 10⁻¹⁴) / (3.98 × 10⁻⁸) = 6.0 × 10⁻⁷ M。pOH = pKw − pH = 13.62 − 7.40 = 6.22。',
            '由於在 37 °C 時血液 [OH⁻]（6.0 × 10⁻⁷ M）約為 [H⁺]（4.0 × 10⁻⁸ M）的 15 倍（且 pH 7.40 > 中性點 6.81），因此動脈血呈微鹼性。'
          ]
        }
      ]
    },
    {
      slug: 'c3-strong-acid-base',
      badge: '16-3',
      groupId: 'acid-base-basics-ph',
      titleZh: '強酸與強鹼完全解離',
      titleEn: 'Strong Acids & Strong Bases',
      summaryZh: '熟悉七大強酸與常見強鹼的完全解離計量比，並辨識濃度低於 10⁻⁶ M 時必須計入純水自解離的極稀陷阱。',
      estimatedMinutes: 6,
      learnSectionId: 'ch16-c3-learn',
      practiceSectionId: 'ch16-c3-practice',
      flashcards: [
        {
          id: 'fc-strong',
          termZh: '強酸與強鹼',
          termEn: 'Strong Acids & Strong Bases',
          definition: '在水中幾乎 100% 完全解離的強電解質。七大強酸為 HCl、HBr、HI、HNO₃、HClO₃、HClO₄、H₂SO₄；強鹼多為第 1 族與重第 2 族氫氧化物。',
          example: '0.0011 M Ca(OH)₂ 完全解離產生 0.0022 M OH⁻，pH = 11.34。'
        },
        {
          id: 'c3-fc-2',
          termZh: '極稀強酸鹼的水自解離修正',
          termEn: 'Water Autoionization Correction',
          definition: '當強酸或強鹼的有效濃度低於約 10⁻⁶ M 時，純水自解離提供的 1.0 × 10⁻⁷ M 離子不可忽略，必須使用電荷守恆二次式精確計算 pH。',
          example: '1.2 × 10⁻⁸ M KOH 不可直接算成 pH = 6.08，計入水自解離後真實 pH 為 7.03（微鹼性）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '在 25 °C 下，0.0011 M 氫氧化鈣 Ca(OH)₂ 強鹼水溶液的 pH 最接近下列何者？',
          options: [
            { id: 'a', text: '2.66' },
            { id: 'b', text: '11.04' },
            { id: 'c', text: '11.34' },
            { id: 'd', text: '12.20' }
          ],
          correctId: 'c',
          explanation: '每莫耳 Ca(OH)₂ 完全解離釋放 2 莫耳 OH⁻，故 [OH⁻] = 2 × 0.0011 = 0.0022 M，pOH = −log(0.0022) = 2.66，pH = 14.00 − 2.66 = 11.34。'
        },
        {
          id: 'c3-q2',
          question: '將 0.020 mol 固體氧化鈉（Na₂O）完全溶於水配成 1.00 L 溶液（25 °C），下列敘述何者正確？',
          options: [
            { id: 'a', text: 'O²⁻ 為弱鹼，溶液 pH 約為 9.0' },
            { id: 'b', text: '每莫耳 Na₂O 與水反應產生 2 莫耳 OH⁻，故 [OH⁻] = 0.040 M，pH = 12.60' },
            { id: 'c', text: '每莫耳 Na₂O 產生 1 莫耳 OH⁻，故 [OH⁻] = 0.020 M，pH = 12.30' },
            { id: 'd', text: 'Na₂O 溶於水後呈中性，pH = 7.00' }
          ],
          correctId: 'b',
          explanation: '依反應 Na₂O(s) + H₂O(l) → 2 Na⁺(aq) + 2 OH⁻(aq)，每莫耳 Na₂O 釋放 2 莫耳 OH⁻，因此 [OH⁻] = 0.040 M，pOH = −log(0.040) = 1.40，pH = 14.00 − 1.40 = 12.60。'
        },
        {
          id: 'c3-q3',
          question: '在 25 °C 下配製 1.0 × 10⁻⁸ M 的極稀 HCl 水溶液，關於其真實 pH 值的判斷何者最正確？',
          options: [
            { id: 'a', text: 'pH = 8.00，因為 −log(1.0 × 10⁻⁸) = 8.00' },
            { id: 'b', text: 'pH 略小於 7.00（約 6.98），因必須計入純水自解離提供的 H⁺' },
            { id: 'c', text: 'pH = 7.00，因為 HCl 太稀時會失去酸性' },
            { id: 'd', text: 'pH = 6.00，因為 HCl 會促使水分解' }
          ],
          correctId: 'b',
          explanation: '將強酸稀釋到低於 10⁻⁶ M 時不可忽略純水自解離。解電荷守恆 [H⁺]² − (1.0 × 10⁻⁸)[H⁺] − 1.0 × 10⁻¹⁴ = 0，得 [H⁺] = 1.05 × 10⁻⁷ M，pH ≈ 6.98（微酸性）。'
        }
      ],
      problems: [
        {
          id: 'p5',
          label: '題目 5 · 極稀強鹼與胃酸中和綜合題',
          question: '(a) 為什麼 1.2 × 10⁻⁸ M KOH 溶液的真實 pH 不是 6.08？(b) 若成人胃液體積為 400 mL、pH = 2.00（視為 HCl），需多少克小蘇打（NaHCO₃，莫耳質量 84.01 g/mol）才能完全中和？',
          solution: [
            '(a) 若直接算 pOH = −log(1.2 × 10⁻⁸) = 7.92 會得出 pH = 6.08（竟把強鹼算成酸性！）。因濃度低於 10⁻⁶ M，必須計入純水自解離，解 [OH⁻]² − (1.2 × 10⁻⁸)[OH⁻] − 1.0 × 10⁻¹⁴ = 0 得 [OH⁻] = 1.06 × 10⁻⁷ M，真實 pH = 7.03（微鹼性）。',
            '(b) pH = 2.00 代表 [H⁺] = 1.0 × 10⁻² M；400 mL（0.400 L）胃液含 H⁺ 莫耳數 = 0.010 × 0.400 = 4.0 × 10⁻³ mol。',
            '中和反應為 H⁺ + HCO₃⁻ → H₂O + CO₂（1:1 莫耳比），故需 NaHCO₃ 質量 = 4.0 × 10⁻³ mol × 84.01 g/mol = 0.34 g。'
          ]
        }
      ]
    },
    {
      slug: 'c4-weak-acid-ka',
      badge: '16-4',
      groupId: 'weak-equilibria-polyprotic',
      titleZh: '弱酸 Ka、ICE 表與解離率',
      titleEn: 'Weak Acid Ka, ICE Tables & Percent Ionization',
      summaryZh: '建立弱酸平衡 ICE 表，判斷 5% 近似法的適用時機並改用一元二次方程式求解，理解稀釋反而提升解離百分率的反直覺現象。',
      estimatedMinutes: 9,
      learnSectionId: 'ch16-c4-learn',
      practiceSectionId: 'ch16-c4-practice',
      flashcards: [
        {
          id: 'fc-ka',
          termZh: '酸解離常數',
          termEn: 'Acid-Dissociation Constant (Ka)',
          definition: '弱酸解離平衡 HA ⇌ H⁺ + A⁻ 的平衡常數 Ka = [H⁺][A⁻]/[HA]。Ka 越大（pKa 越小），弱酸酸性越強。',
          example: '醋酸 Ka = 1.8 × 10⁻⁵（pKa = 4.74），氫氟酸 Ka = 6.8 × 10⁻⁴（較強）。'
        },
        {
          id: 'fc-pct-ion',
          termZh: '解離百分率',
          termEn: 'Percent Ionization',
          definition: '已解離酸濃度佔原始濃度的百分比：([H⁺]eq / [HA]0) × 100%。弱酸越稀釋，解離百分率反而越高。',
          example: '若 5% 近似法算出的解離率超過 5%，就應改用一元二次方程式精確求解。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '若將一杯 0.20 M 醋酸溶液加水稀釋為 0.020 M（溫度維持 25 °C），下列哪一項變化是正確的？',
          options: [
            { id: 'a', text: '[H⁺] 下降，但醋酸的解離百分率上升' },
            { id: 'b', text: '[H⁺] 下降，且醋酸的解離百分率也下降' },
            { id: 'c', text: '解離百分率固定不變，因為 Ka 只取決於溫度' },
            { id: 'd', text: 'Ka 數值隨稀釋而變大' }
          ],
          correctId: 'a',
          explanation: '稀釋後總酸濃度下降使 [H⁺] 降低（pH 上升），但依勒沙特列原理，稀釋會讓解離平衡向右移動，因此弱酸的「解離百分率」反而上升；而 Ka 只受溫度影響，維持不變。'
        },
        {
          id: 'c4-q2',
          question: '下列哪一種 25 °C 弱酸溶液可以使用「x ≪ [HA]₀」的 5% 近似法直接求解，而不需展開一元二次方程式？',
          options: [
            { id: 'a', text: '0.10 M HF（Ka = 6.8 × 10⁻⁴）' },
            { id: 'b', text: '0.10 M HClO₂（Ka = 1.0 × 10⁻²）' },
            { id: 'c', text: '0.10 M CH₃COOH（Ka = 1.8 × 10⁻⁵）' },
            { id: 'd', text: '0.0050 M HCOOH（Ka = 1.8 × 10⁻⁴）' }
          ],
          correctId: 'c',
          explanation: '用 x ≈ √(Ka·C) 檢驗 x/C：0.10 M CH₃COOH 的解離率 ≈ √(1.8 × 10⁻⁶) / 0.10 = 1.3%（≤ 5%，近似適用）。其餘選項分別為 HF 8.2%、HClO₂ 31.6%、0.0050 M HCOOH 19%，皆超過 5% 門檻。'
        },
        {
          id: 'c4-q3',
          question: '在相同溫度與相同初始濃度（0.10 M）下，已知四種弱酸的 pKa 值如下：甲酸 3.74、氫氟酸 3.17、醋酸 4.74、次氯酸 7.52。何者的水溶液 pH 最低？',
          options: [
            { id: 'a', text: '甲酸（HCOOH）' },
            { id: 'b', text: '氫氟酸（HF）' },
            { id: 'c', text: '醋酸（CH₃COOH）' },
            { id: 'd', text: '次氯酸（HOCl）' }
          ],
          correctId: 'b',
          explanation: 'pKa = −log(Ka)，因此 pKa 越小代表 Ka 越大、解離出的 [H⁺] 越高、溶液 pH 越低。氫氟酸 pKa = 3.17 最小，酸性最強，故 0.10 M 溶液 pH 最低。'
        }
      ],
      problems: [
        {
          id: 'p1',
          label: '題目 1 · 弱酸 Ka 與解離百分率',
          question: '實驗室配製了一杯 0.10 M 的甲酸（HCOOH）水溶液，在 25 °C 下以 pH 計測得其 pH = 2.38。請計算甲酸的酸解離常數 Ka 與解離百分率。',
          solution: [
            '第一步：由測得 pH 算出平衡時的 [H⁺] = 10⁻²·³⁸ = 4.2 × 10⁻³ M。',
            '第二步：依解離式 HCOOH ⇌ H⁺ + HCOO⁻，平衡時 [HCOO⁻] = [H⁺] = 4.2 × 10⁻³ M，而 [HCOOH] = 0.10 − 0.0042 = 0.0958 M（取兩位有效數字約為 0.10 M）。',
            '第三步：代入平衡常數式 Ka = (4.2 × 10⁻³)² / 0.0958 = 1.8 × 10⁻⁴。',
            '第四步：解離百分率 = (4.2 × 10⁻³ / 0.10) × 100% = 4.2%。'
          ]
        },
        {
          id: 'p2',
          label: '題目 2 · 5% 近似失效與二次方程式求解',
          question: '計算 0.10 M 氫氟酸（HF，Ka = 6.8 × 10⁻⁴）水溶液在 25 °C 下的精確 pH 與解離百分率。',
          solution: [
            '先嘗試 5% 近似法：x ≈ √(6.8 × 10⁻⁴ × 0.10) = 8.2 × 10⁻³ M，佔初始濃度 8.2%（超過 5% 門檻，近似法不適用！）。',
            '改寫為標準一元二次方程式：x² / (0.10 − x) = 6.8 × 10⁻⁴ → x² + (6.8 × 10⁻⁴)x − 6.8 × 10⁻⁵ = 0。',
            '套用求根公式取正根：x = [−6.8 × 10⁻⁴ + √((6.8 × 10⁻⁴)² + 4 × 6.8 × 10⁻⁵)] / 2 = 7.9 × 10⁻³ M。',
            '因此 pH = −log(7.9 × 10⁻³) = 2.10，精確解離百分率 = (7.9 × 10⁻³ / 0.10) × 100% = 7.9%。'
          ]
        },
        {
          id: 'p6',
          label: '題目 6 · 實驗設計：鑑定未知透明揮發性液體',
          question: '教授給你一瓶無色透明、可溶於水的純液體，提示它可能是某種強酸、弱酸、強鹼或弱鹼。請設計一套完整的實驗步驟來：(a) 判斷它是酸或鹼；(b) 區分它是強或弱；(c) 若為弱酸，如何測出其 Ka 值？',
          solution: [
            '(a) 酸鹼判定：取少量液體溶於純水，用校準過的 pH 計（或廣用試紙／石蕊試紙）測定 25 °C 下的 pH。若 pH < 7 為酸，pH > 7 為鹼。',
            '(b) 強弱判定：精密配製已知濃度（例如 0.100 M）的水溶液，測量其 pH。若為一元強酸，pH 應等於 −log(0.100) = 1.00（且導電度極高）；若實測 pH 顯著高於 1.00（如 2.5–3.5），則為部分解離的弱酸。',
            '(c) 測定 Ka：使用精準已知濃度的 NaOH 標準液滴定一定體積的該弱酸溶液至當量點，反推出精確初始莫耳濃度 C；接著量測該初始溶液的 pH 得出 [H⁺] = 10⁻ᵖᴴ，最後代入 Ka = [H⁺]² / (C − [H⁺]) 即可求得 Ka。'
          ]
        }
      ]
    },
    {
      slug: 'c5-polyprotic-speciation',
      badge: '16-5',
      groupId: 'weak-equilibria-polyprotic',
      titleZh: '多元酸與 pH 物種分布',
      titleEn: 'Polyprotic Acids & pH Speciation',
      summaryZh: '理解多元酸 Ka1 > Ka2 > Ka3 的靜電原因，掌握第一步主導 pH 與 [A²⁻] ≈ Ka2 的簡化條件，並能解讀 pH 物種分布曲線。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c5-learn',
      practiceSectionId: 'ch16-c5-practice',
      flashcards: [
        {
          id: 'fc-polyprotic',
          termZh: '多元酸',
          termEn: 'Polyprotic Acid',
          definition: '每個分子含有兩個以上可解離質子的酸，其連續解離常數恆滿足 Ka1 > Ka2 > Ka3。當 Ka1 / Ka2 ≥ 10³ 時，溶液 pH 主要由 Ka1 決定。',
          example: '磷酸（H₃PO₄）、碳酸（H₂CO₃）與檸檬酸皆為常見多元酸。'
        },
        {
          id: 'c5-fc-2',
          termZh: 'pH = pKa 等濃交會點',
          termEn: 'Equal-Concentration Point (pH = pKa)',
          definition: '當溶液 pH 剛好等於某一步驟的 pKa 時，該組共軛酸與共軛鹼的物種分率完全相等（α = 50% : 50%），呈現在分布曲線上的交叉點。',
          example: '對 H₂CO₃（pKa1 = 6.37、pKa2 = 10.25）而言，pH = 6.37 時 [H₂CO₃] = [HCO₃⁻]；在血液 pH 7.40 時以 HCO₃⁻ 為主。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '對於磷酸（H₃PO₄，pKa1 = 2.12、pKa2 = 7.21、pKa3 = 12.67）的水溶液，當溶液 pH 剛好調整至 7.21 時，哪兩種物種的濃度必然相等？',
          options: [
            { id: 'a', text: '[H₃PO₄] = [H₂PO₄⁻]' },
            { id: 'b', text: '[H₂PO₄⁻] = [HPO₄²⁻]' },
            { id: 'c', text: '[HPO₄²⁻] = [PO₄³⁻]' },
            { id: 'd', text: '[H₃PO₄] = [PO₄³⁻]' }
          ],
          correctId: 'b',
          explanation: '由 Ka2 = [H⁺][HPO₄²⁻]/[H₂PO₄⁻] 取負對數可得 pH = pKa2 + log([HPO₄²⁻]/[H₂PO₄⁻])。當 pH = pKa2 = 7.21 時，兩者比值必為 1，即 [H₂PO₄⁻] = [HPO₄²⁻]。'
        },
        {
          id: 'c5-q2',
          question: '為什麼多元酸的連續酸解離常數總是滿足 Ka1 > Ka2 > Ka3？',
          options: [
            { id: 'a', text: '因為第二個質子必須與水分子形成共價鍵' },
            { id: 'b', text: '因為從帶負電的陰離子移除 H⁺ 比從中性分子移除需要克服更強的靜電吸引力' },
            { id: 'c', text: '因為第一步反應會消耗掉溶液中的所有水分子' },
            { id: 'd', text: '因為第二步反應必定是放熱反應' }
          ],
          correctId: 'b',
          explanation: '中性分子（如 H₂CO₃）釋放第一個 H⁺ 形成負一價離子（HCO₃⁻）；接著要從已帶負電的陰離子再拔走帶正電的 H⁺，靜電吸引阻力大增，因此 Ka2 遠小於 Ka1。'
        },
        {
          id: 'c5-q3',
          question: '已知碳酸 H₂CO₃ 的 pKa1 = 6.37、pKa2 = 10.25。在人體血液 pH = 7.40 的條件下，碳酸系統中最主要的優勢物種為何？',
          options: [
            { id: 'a', text: 'H₂CO₃' },
            { id: 'b', text: 'HCO₃⁻' },
            { id: 'c', text: 'CO₃²⁻' },
            { id: 'd', text: 'H₂CO₃ 與 CO₃²⁻ 濃度完全相等' }
          ],
          correctId: 'b',
          explanation: '血液 pH 7.40 介於 pKa1（6.37）與 pKa2（10.25）之間，且高出 pKa1 約 1 個單位，因此中間兩性離子 HCO₃⁻ 佔絕對主導地位（約佔 90% 以上）。'
        }
      ],
      problems: [
        {
          id: 'p3',
          label: '題目 3 · 多元酸（碳酸）溶液的 pH 與 [CO₃²⁻]',
          question: '在 25 °C 下，飽和溶入水中的二氧化碳形成約 0.0037 M 的碳酸（H₂CO₃；Ka1 = 4.3 × 10⁻⁷，Ka2 = 5.6 × 10⁻¹¹）。請計算此溶液的 pH 與碳酸根濃度 [CO₃²⁻]。',
          solution: [
            '比較兩步常數：Ka1 / Ka2 ≈ 7.7 × 10³（遠大於 10³），故 pH 幾乎完全由第一步解離 H₂CO₃ ⇌ H⁺ + HCO₃⁻ 決定。',
            '由 x² / 0.0037 = 4.3 × 10⁻⁷ 解得 x = [H⁺] = [HCO₃⁻] = 4.0 × 10⁻⁵ M（僅約 1.1%，近似成立）。',
            '計算 pH = −log(4.0 × 10⁻⁵) = 4.40。',
            '再寫出第二步平衡 Ka2 = [H⁺][CO₃²⁻] / [HCO₃⁻] = (4.0 × 10⁻⁵)y / (4.0 × 10⁻⁵) = 5.6 × 10⁻¹¹，直接得出 [CO₃²⁻] = y = 5.6 × 10⁻¹¹ M（數值上剛好等於 Ka2！）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-weak-base-kb',
      badge: '16-6',
      groupId: 'weak-equilibria-polyprotic',
      titleZh: '弱鹼 Kb 與 Ka × Kb = Kw',
      titleEn: 'Weak Bases, Kb & Conjugate Constant Relation',
      summaryZh: '認識中性胺類與弱酸共軛陰離子兩大類弱鹼，掌握弱鹼 ICE 表計算與共軛酸鹼對 Ka × Kb = Kw（pKa + pKb = 14.00）定量鐵律。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c6-learn',
      practiceSectionId: 'ch16-c6-practice',
      flashcards: [
        {
          id: 'fc-kb-rel',
          termZh: '弱鹼常數與共軛乘積',
          termEn: 'Kb & Ka × Kb = Kw',
          definition: '弱鹼與水反應 B + H₂O ⇌ BH⁺ + OH⁻ 的平衡常數為 Kb。任一組共軛酸鹼對必滿足 Ka × Kb = Kw（25 °C 下 pKa + pKb = 14.00）。',
          example: '已知 NH₃ 的 Kb = 1.8 × 10⁻⁵，即可推得 NH₄⁺ 的 Ka = 5.6 × 10⁻¹⁰。'
        },
        {
          id: 'c6-fc-2',
          termZh: '胺類弱鹼與胺鹽酸鹽',
          termEn: 'Amines & Amine Hydrochlorides',
          definition: '含氮有機胺類具孤對電子，可接受質子呈弱鹼性；與 HCl 反應形成不揮發、水溶性高的離子型胺鹽酸鹽。',
          example: '魚腥味的甲胺（CH₃NH₂）滴上檸檬汁轉為無味銨鹽；許多口服藥物也常製成鹽酸鹽提高穩定度與溶解度。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '已知氫氟酸（HF）在 25 °C 的 Ka = 6.8 × 10⁻⁴，則其共軛鹼氟離子（F⁻）的 Kb 為何？',
          options: [
            { id: 'a', text: '6.8 × 10⁻¹⁸' },
            { id: 'b', text: '1.5 × 10⁻¹¹' },
            { id: 'c', text: '1.5 × 10⁻⁴' },
            { id: 'd', text: '6.8 × 10¹⁰' }
          ],
          correctId: 'b',
          explanation: '共軛酸鹼對滿足 Ka × Kb = Kw = 1.0 × 10⁻¹⁴，故 Kb(F⁻) = (1.0 × 10⁻¹⁴) / (6.8 × 10⁻⁴) = 1.5 × 10⁻¹¹。'
        },
        {
          id: 'c6-q2',
          question: '在 25 °C 下，0.15 M 氨水（NH₃，Kb = 1.8 × 10⁻⁵）的 pH 最接近下列何者？',
          options: [
            { id: 'a', text: '2.79' },
            { id: 'b', text: '9.26' },
            { id: 'c', text: '11.21' },
            { id: 'd', text: '13.18' }
          ],
          correctId: 'c',
          explanation: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻，近似解 [OH⁻] ≈ √(1.8 × 10⁻⁵ × 0.15) = 1.64 × 10⁻³ M（約 1.1%，適用 5% 規則；精確解 1.63 × 10⁻³ M），故 pOH = −log(1.63 × 10⁻³) = 2.79，pH = 14.00 − 2.79 = 11.21。'
        },
        {
          id: 'c6-q3',
          question: '下列關於弱鹼與「Ka × Kb = Kw」關係式的敘述，何者正確？',
          options: [
            { id: 'a', text: 'Ka × Kb = Kw 適用於任意一種酸與任意一種鹼的組合' },
            { id: 'b', text: '將檸檬汁擠在魚肉上能去腥，是因為酸性物質把揮發性胺類質子化為不揮發的銨鹽' },
            { id: 'c', text: '弱鹼的 pKb 越小，代表其共軛酸的 pKa 越小' },
            { id: 'd', text: '胺類弱鹼轉化為鹽酸鹽後，水溶性會大幅下降' }
          ],
          correctId: 'b',
          explanation: 'Ka × Kb = Kw 只適用於同一組共軛酸鹼對，且 pKa + pKb = 14.00（25 °C），因此 pKb 越小則共軛酸 pKa 越大。魚腥味來自揮發性胺類弱鹼，遇酸質子化成為離子型銨鹽後不再揮發。'
        }
      ],
      problems: [
        {
          id: 'p4',
          label: '題目 4 · 由漂白水 pH 反推次氯酸鈉莫耳數',
          question: '將固體次氯酸鈉（NaClO）溶於水配成 2.00 L 溶液，測得 25 °C 下 pH = 10.50。已知 ClO⁻ 的 Kb = 3.3 × 10⁻⁷，請問加入多少莫耳的 NaClO？',
          solution: [
            '由 pH = 10.50 得 pOH = 14.00 − 10.50 = 3.50，故 [OH⁻] = 10⁻³·⁵⁰ = 3.2 × 10⁻⁴ M。',
            '依水解式 ClO⁻ + H₂O ⇌ HClO + OH⁻，設初始 [ClO⁻] = C，則平衡時 [HClO] = [OH⁻] = 3.2 × 10⁻⁴ M，[ClO⁻] = C − 3.2 × 10⁻⁴ M。',
            '代入 Kb = (3.2 × 10⁻⁴)² / (C − 3.2 × 10⁻⁴) = 3.3 × 10⁻⁷，解得 C = 0.31 M。',
            '2.00 L 溶液中含有的 NaClO 莫耳數 = 0.31 mol/L × 2.00 L = 0.62 mol。'
          ]
        }
      ]
    },
    {
      slug: 'c7-salt-hydrolysis',
      badge: '16-7',
      groupId: 'hydrolysis-structure-lewis',
      titleZh: '鹽類水解與酸鹼性預測',
      titleEn: 'Salt Hydrolysis & Acid–Base Prediction',
      summaryZh: '判斷旁觀離子、弱酸共軛鹼、弱鹼共軛酸與高價水合金屬離子的水解行為，並能處理雙水解與兩性陰離子鹽類。',
      estimatedMinutes: 8,
      learnSectionId: 'ch16-c7-learn',
      practiceSectionId: 'ch16-c7-practice',
      flashcards: [
        {
          id: 'fc-hydrolysis',
          termZh: '鹽類水解',
          termEn: 'Salt Hydrolysis',
          definition: '鹽類溶於水後，其陽離子或陰離子與水反應產生 H₃O⁺ 或 OH⁻ 而改變溶液 pH 的現象。高價小金屬離子（如 Fe³⁺、Al³⁺）因水合極化呈酸性。',
          example: '硫酸鋁使土壤酸化讓繡球花變藍；醋酸鈉水解使溶液呈鹼性。'
        },
        {
          id: 'c7-fc-2',
          termZh: '兩性陰離子與雙水解鹽判準',
          termEn: 'Amphiprotic & Dual-Hydrolysis Salts',
          definition: '兩性陰離子鹽或同時含酸性陽離子與鹼性陰離子的鹽類，需直接比較 Ka 與 Kb：Ka > Kb 偏酸性、Kb > Ka 偏鹼性、兩者相等則接近中性。',
          example: 'NaH₂PO₄ 偏酸、Na₂HPO₄ 偏鹼；NH₄CH₃COO 因 Ka(NH₄⁺) ≈ Kb(CH₃COO⁻) 幾乎呈中性。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '下列 0.10 M 鹽類水溶液中，何者在 25 °C 下呈現「鹼性」（pH > 7）？',
          options: [
            { id: 'a', text: 'Al(NO₃)₃' },
            { id: 'b', text: 'NH₄Cl' },
            { id: 'c', text: 'KBr' },
            { id: 'd', text: 'Na₂HPO₄（已知 HPO₄²⁻ 的 Ka = 4.2 × 10⁻¹³、Kb = 1.6 × 10⁻⁷）' }
          ],
          correctId: 'd',
          explanation: 'Al³⁺ 與 NH₄⁺ 水解呈酸性；KBr 兩離子皆不水解呈中性；Na₂HPO₄ 中的兩性陰離子 HPO₄²⁻ 因 Kb 遠大於 Ka，水解產生 OH⁻ 占優勢，故溶液呈鹼性。'
        },
        {
          id: 'c7-q2',
          question: '已知 25 °C 下 Ka(NH₄⁺) = 5.6 × 10⁻¹⁰、Kb(CH₃COO⁻) = 5.6 × 10⁻¹⁰。則 0.10 M 醋酸銨（NH₄CH₃COO）水溶液的酸鹼性為何？',
          options: [
            { id: 'a', text: '明顯酸性（pH < 4）' },
            { id: 'b', text: '明顯鹼性（pH > 10）' },
            { id: 'c', text: '幾乎呈中性（pH ≈ 7.0），因陽離子 Ka 與陰離子 Kb 相等' },
            { id: 'd', text: '無法判斷，因兩種離子都不會水解' }
          ],
          correctId: 'c',
          explanation: 'NH₄⁺ 會水解產生 H₃O⁺，CH₃COO⁻ 會水解產生 OH⁻，屬於雙水解鹽類。因兩者水解常數剛好相等（5.6 × 10⁻¹⁰），產生的酸鹼趨勢互相抵銷，溶液近似中性。'
        },
        {
          id: 'c7-q3',
          question: '為什麼 Fe(NO₃)₃ 水溶液的酸性比 Fe(NO₃)₂ 強上許多？',
          options: [
            { id: 'a', text: '因為 Fe(NO₃)₃ 含有較多硝酸根離子，NO₃⁻ 是強酸' },
            { id: 'b', text: '因為 Fe³⁺ 正電荷更高、半徑更小，對配位水分子 O–H 鍵的極化拉扯更強' },
            { id: 'c', text: '因為 Fe²⁺ 在水中會釋放 OH⁻ 成為強鹼' },
            { id: 'd', text: '因為 Fe³⁺ 不會與水形成水合錯合物' }
          ],
          correctId: 'b',
          explanation: 'NO₃⁻ 是強酸的共軛鹼，屬於旁觀離子不影響 pH。高價小金屬離子 Fe³⁺ 強烈吸引水分子氧原子的電子密度，顯著削弱 O–H 鍵使質子更易解離（Ka(Fe³⁺) = 6.3 × 10⁻³ 遠大於 Ka(Fe²⁺) = 3.2 × 10⁻¹⁰）。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '應用題 · 鹽類水解定量 pH 計算與雙水解判斷',
          question: '在 25 °C 下（Kw = 1.0 × 10⁻¹⁴），已知 Ka(CH₃COOH) = 1.8 × 10⁻⁵、Ka(HF) = 6.8 × 10⁻⁴、Ka(NH₄⁺) = 5.6 × 10⁻¹⁰。(a) 計算 0.10 M 醋酸鈉（NaCH₃COO）水溶液的 pH；(b) 預測 0.10 M 氟化銨（NH₄F）水溶液呈酸性、鹼性或中性，並寫出定量比較依據。',
          solution: [
            '(a) Na⁺ 為旁觀離子不水解；CH₃COO⁻ 為弱酸共軛鹼，Kb = Kw / Ka(CH₃COOH) = (1.0 × 10⁻¹⁴) / (1.8 × 10⁻⁵) = 5.6 × 10⁻¹⁰。',
            '依水解式 CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻，近似解 [OH⁻] ≈ √(Kb × C) = √(5.6 × 10⁻¹⁰ × 0.10) = 7.5 × 10⁻⁶ M（遠小於 0.10 M 的 5%，近似極精準）。',
            '計算 pOH = −log(7.5 × 10⁻⁶) = 5.13，故 pH = 14.00 − 5.13 = 8.87（弱鹼性）。',
            '(b) NH₄F 的兩種離子都會水解：先求 Kb(F⁻) = Kw / Ka(HF) = (1.0 × 10⁻¹⁴) / (6.8 × 10⁻⁴) = 1.5 × 10⁻¹¹。比較 Ka(NH₄⁺) = 5.6 × 10⁻¹⁰ 與 Kb(F⁻) = 1.5 × 10⁻¹¹，因 Ka(NH₄⁺) > Kb(F⁻)（約 37 倍），NH₄⁺ 釋放 H₃O⁺ 的能力占優勢，故 NH₄F 水溶液呈酸性（估計 pH ≈ 0.5 × (pKa(NH₄⁺) + pKa(HF)) = 0.5 × (9.25 + 3.17) = 6.21）。'
          ]
        }
      ]
    },
    {
      slug: 'c8-structure-acidity',
      badge: '16-8',
      groupId: 'hydrolysis-structure-lewis',
      titleZh: '分子結構與酸鹼強度',
      titleEn: 'Molecular Structure & Acid–Base Strength',
      summaryZh: '從 H–A 鍵極性、鍵能與共軛鹼共振穩定度三大原則出發，預測二元氫化物、含氧酸、取代羧酸與胺基酸兩性離子的行為。',
      estimatedMinutes: 7,
      learnSectionId: 'ch16-c8-learn',
      practiceSectionId: 'ch16-c8-practice',
      flashcards: [
        {
          id: 'c8-fc-1',
          termZh: '決定酸強度的三大結構因素',
          termEn: 'Structural Factors Controlling Acidity',
          definition: 'H–A 成為強酸取決於：① 鍵極性（H 帶部分正電）；② 鍵強度（鍵能越小越好斷）；③ 共軛鹼 A⁻ 透過共振或電負度分散負電荷的穩定度。',
          example: '同族由上到下以鍵能主導（HF ≪ HCl < HBr < HI）；同週期左到右以電負度主導（CH₄ < NH₃ < H₂O < HF）。'
        },
        {
          id: 'c8-fc-2',
          termZh: '含氧酸強度與羧酸共振',
          termEn: 'Oxyacid Trends & Carboxylate Resonance',
          definition: '含氧酸酸性隨中心原子電負度與端基氧數（氧化數）增加而增強；羧酸根 –COO⁻ 可透過共振將負電荷分散在兩個氧原子上，大幅穩定共軛鹼。',
          example: 'HOI < HOBr < HOCl < HClO₂ < HClO₃ < HClO₄；胺基酸在純水中則形成 ⁺H₃N–CH₂–COO⁻ 兩性離子（Zwitterion）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '下列含氧酸依酸性由弱到強排列，何者正確？',
          options: [
            { id: 'a', text: 'HOI < HOBr < HOCl < HClO₂ < HClO₃' },
            { id: 'b', text: 'HClO₃ < HClO₂ < HOCl < HOBr < HOI' },
            { id: 'c', text: 'HOCl < HOBr < HOI < HClO₂ < HClO₃' },
            { id: 'd', text: 'HClO₂ < HOCl < HOI < HOBr < HClO₃' }
          ],
          correctId: 'a',
          explanation: '含氧酸強度隨「中心原子電負度增加（I < Br < Cl）」與「端基氧原子數／氧化數增加（HOCl < HClO₂ < HClO₃）」而穩定遞增。'
        },
        {
          id: 'c8-q2',
          question: '雖然氟（F）的電負度是所有元素中最高的，但在氫鹵酸中 HF 卻是弱酸，而 HCl、HBr、HI 皆為強酸。最主要的原因為何？',
          options: [
            { id: 'a', text: '因為 F⁻ 在水中無法形成任何氫鍵' },
            { id: 'b', text: '因為 H–F 鍵能極高（567 kJ/mol），難以在水中斷裂釋放 H⁺' },
            { id: 'c', text: '因為 Cl、Br、I 的電負度其實都高於 F' },
            { id: 'd', text: '因為 HF 的鍵完全沒有極性' }
          ],
          correctId: 'b',
          explanation: '同族由上到下比較二元氫化物時，原子半徑驟增使鍵能大幅下降，成為主導因素。H–F 鍵能（567 kJ/mol）遠高於 H–Cl（431）、H–Br（366）與 H–I（299 kJ/mol），因此 HF 只部分解離而屬弱酸。'
        },
        {
          id: 'c8-q3',
          question: '將醋酸（CH₃COOH）甲基上的三個氫原子全數取代為氯原子形成三氯醋酸（CCl₃COOH），其酸性大幅增強的主要原因為何？',
          options: [
            { id: 'a', text: '氯原子會額外提供三個可解離的質子' },
            { id: 'b', text: '高電負度氯原子產生強力拉電子誘導效應，進一步穩定共軛鹼 CCl₃COO⁻' },
            { id: 'c', text: '氯原子阻止羧酸根發生共振' },
            { id: 'd', text: '三氯醋酸會完全失去極性成為烷類' }
          ],
          correctId: 'b',
          explanation: '除了羧酸根 –COO⁻ 本身的共振穩定效應外，三個高電負度的 Cl 原子會將電子密度拉離羧酸基，更進一步削弱 O–H 鍵並分散共軛鹼的負電荷，使酸性暴增超過一萬倍。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '應用題 · 從分子結構比較並解釋酸性強弱趨勢',
          question: '請分別判斷下列三組物質中何者酸性較強，並以分子結構原理簡要說明理由：(a) H₂S 與 H₂O；(b) H₂SO₄ 與 H₂SO₃；(c) 甘胺酸在 pH 1、pH 6 與 pH 13 水溶液中的主要帶電結構為何？',
          solution: [
            '(a) H₂S 酸性較強。S 與 O 同屬第 16 族，S 的原子半徑較大、H–S 鍵能明顯小於 H–O 鍵能，因此質子較易解離（同族由上到下以鍵能主導）。',
            '(b) H₂SO₄ 酸性較強。兩者中心原子皆為 S，但 H₂SO₄ 多出一個端基氧原子（硫氧化數 +6 > +4），更強力地拉走 O–H 鍵電子密度並能透過更多共振結構分散共軛鹼的負電荷。',
            '(c) 甘胺酸在不同 pH 下的結構：pH 1（強酸）兩基團皆質子化，為陽離子態 ⁺H₃N–CH₂–COOH；pH 6（純水接近等電點）分子內質子轉移形成兩性離子（Zwitterion）⁺H₃N–CH₂–COO⁻，總電中性但具類離子高熔點與高水溶性；pH 13（強鹼）兩端質子皆被奪走，為陰離子態 H₂N–CH₂–COO⁻。'
          ]
        }
      ]
    },
    {
      slug: 'c9-lewis-acid-base',
      badge: '16-9',
      groupId: 'hydrolysis-structure-lewis',
      titleZh: '路易斯酸鹼與電子對',
      titleEn: 'Lewis Acids & Bases',
      summaryZh: '從孤對電子給予與空軌域接受的視角定義路易斯酸鹼，統整阿瑞尼士、布忍斯特–羅瑞與路易斯三大理論的包含層級。',
      estimatedMinutes: 6,
      learnSectionId: 'ch16-c9-learn',
      practiceSectionId: 'ch16-c9-practice',
      flashcards: [
        {
          id: 'fc-lewis',
          termZh: '路易斯酸與鹼',
          termEn: 'Lewis Acid & Base',
          definition: '最廣義的酸鹼定義：路易斯酸是電子對接受者（具空軌域），路易斯鹼是電子對捐贈者（具孤對電子），可涵蓋無 H⁺ 參與的反應。',
          example: 'BF₃（路易斯酸）接受 NH₃（路易斯鹼）的孤對電子形成 H₃N–BF₃。'
        },
        {
          id: 'c9-fc-2',
          termZh: '三大酸鹼理論的包含層級',
          termEn: 'Hierarchy of Acid–Base Theories',
          definition: '涵蓋範圍由窄到廣依序為：阿瑞尼士（限水溶液 H⁺/OH⁻）⊂ 布忍斯特–羅瑞（質子 H⁺ 轉移）⊂ 路易斯（電子對給予／接受）。',
          example: '任何布忍斯特–羅瑞鹼必具孤對電子，因此必然也是路易斯鹼。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '在反應 Fe³⁺(aq) + 6 CN⁻(aq) → [Fe(CN)₆]³⁻(aq) 與 BF₃ + NH₃ → H₃NBF₃ 中，Fe³⁺ 與 BF₃ 共同扮演什麼角色？',
          options: [
            { id: 'a', text: '阿瑞尼士酸' },
            { id: 'b', text: '布忍斯特–羅瑞酸' },
            { id: 'c', text: '路易斯酸（電子對接受者）' },
            { id: 'd', text: '路易斯鹼（電子對捐贈者）' }
          ],
          correctId: 'c',
          explanation: '兩者皆不具可捐出的質子，但都擁有可接受孤對電子的空軌域，因此皆為「路易斯酸（Lewis Acids）」。'
        },
        {
          id: 'c9-q2',
          question: '二氧化碳溶於雨水形成碳酸的起始步驟為 CO₂ + H₂O → H₂CO₃。以路易斯酸鹼理論分析，兩者的角色為何？',
          options: [
            { id: 'a', text: 'CO₂ 是路易斯鹼，H₂O 是路易斯酸' },
            { id: 'b', text: 'CO₂ 是路易斯酸，H₂O 是路易斯鹼' },
            { id: 'c', text: '兩者皆為路易斯酸' },
            { id: 'd', text: '此反應不屬於路易斯酸鹼反應' }
          ],
          correctId: 'b',
          explanation: 'CO₂ 中 C=O 雙鍵電子偏向電負度高的氧，使碳帶部分正電可接受電子對，為路易斯酸；H₂O 的氧原子捐出孤對電子進攻碳，為路易斯鹼。'
        },
        {
          id: 'c9-q3',
          question: '關於阿瑞尼士、布忍斯特–羅瑞與路易斯三大酸鹼理論的關係，下列何者正確？',
          options: [
            { id: 'a', text: '阿瑞尼士定義最廣，涵蓋所有氣相與配位反應' },
            { id: 'b', text: '所有路易斯酸同時也是布忍斯特–羅瑞酸' },
            { id: 'c', text: '所有布忍斯特–羅瑞鹼同時也是路易斯鹼，因為接收 H⁺ 必需要有孤對電子' },
            { id: 'd', text: '三種理論完全彼此排斥、無法相容' }
          ],
          correctId: 'c',
          explanation: '理論涵蓋範圍由小到大為：阿瑞尼士 ⊂ 布忍斯特–羅瑞 ⊂ 路易斯。BF₃ 是路易斯酸但非布忍斯特–羅瑞酸；然而任何能接受 H⁺ 的鹼都必須具備孤對電子，因此必然也是路易斯鹼。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '應用題 · 路易斯酸鹼與高價金屬水合錯合物綜合分析',
          question: '鐵(III)離子溶於水會經歷兩步驟變化：① Fe³⁺(aq) + 6 H₂O(l) → [Fe(H₂O)₆]³⁺(aq)；② [Fe(H₂O)₆]³⁺(aq) + H₂O(l) ⇌ [Fe(H₂O)₅(OH)]²⁺(aq) + H₃O⁺(aq)。(a) 在步驟 ① 中誰是路易斯酸、誰是路易斯鹼？此步驟是否為布忍斯特–羅瑞酸鹼反應？(b) 在步驟 ② 中誰是布忍斯特–羅瑞酸、誰是共軛鹼？(c) 請比較這兩步驟如何共同解釋 FeCl₃ 水溶液呈明顯酸性。',
          solution: [
            '(a) 步驟 ① 中，Fe³⁺ 擁有空的 d 軌域接受電子對，為路易斯酸；H₂O 的氧原子提供孤對電子形成配位共價鍵，為路易斯鹼。由於沒有發生 H⁺ 轉移，步驟 ① 不是布忍斯特–羅瑞酸鹼反應。',
            '(b) 步驟 ② 中，[Fe(H₂O)₆]³⁺ 捐出質子 H⁺ 給游離水分子，因此是布忍斯特–羅瑞酸，其共軛鹼為 [Fe(H₂O)₅(OH)]²⁺（而接受 H⁺ 的 H₂O 為鹼，共軛酸為 H₃O⁺）。',
            '(c) 步驟 ① 的路易斯酸鹼配位作用讓帶 3+ 高正電荷的 Fe³⁺ 緊密抓住六個水分子，強力吸引氧原子的電子密度並極化削弱 O–H 鍵；接著步驟 ② 便容易將質子釋放給周圍水分子產生 H₃O⁺，使 FeCl₃ 水溶液呈明顯酸性。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch16-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '在 25 °C 下，將 0.050 M Ba(OH)₂（強鹼）水溶液完全解離後，下列敘述何者正確？',
      options: [
        { id: 'a', text: '[OH⁻] = 0.050 M，pH = 12.70' },
        { id: 'b', text: '[OH⁻] = 0.10 M，pH = 13.00' },
        { id: 'c', text: '[H⁺] = 0.10 M，pH = 1.00' },
        { id: 'd', text: '[OH⁻] = 0.10 M，pOH = 13.00' }
      ],
      correctId: 'b',
      explanation: '每莫耳 Ba(OH)₂ 完全解離產生 2 莫耳 OH⁻，故 [OH⁻] = 2 × 0.050 = 0.10 M，pOH = −log(0.10) = 1.00，pH = 14.00 − 1.00 = 13.00。'
    },
    {
      id: 'rev-q2',
      question: '某學生在 25 °C 下用 pH 計量得一杯 0.20 M 未知一元弱酸（HA）的 pH = 3.00，請問此弱酸的 Ka 最接近下列何者？',
      options: [
        { id: 'a', text: '5.0 × 10⁻⁶' },
        { id: 'b', text: '5.0 × 10⁻³' },
        { id: 'c', text: '2.0 × 10⁻⁴' },
        { id: 'd', text: '1.0 × 10⁻³' }
      ],
      correctId: 'a',
      explanation: 'pH = 3.00 表示 [H⁺] = [A⁻] = 1.0 × 10⁻³ M，平衡 [HA] = 0.20 − 0.0010 ≈ 0.20 M。代入 Ka = (1.0 × 10⁻³)² / 0.20 = 5.0 × 10⁻⁶。'
    },
    {
      id: 'rev-q3',
      question: '將 0.20 M 醋酸溶液（Ka = 1.8 × 10⁻⁵）加水稀釋 10 倍成為 0.020 M 時，其解離百分率大約會如何變化？',
      options: [
        { id: 'a', text: '由約 0.95% 升高至約 3.0%（增為約 √10 倍）' },
        { id: 'b', text: '由約 3.0% 降低至約 0.95%' },
        { id: 'c', text: '精準變為原本的 10 倍' },
        { id: 'd', text: '維持 0.95% 完全不變' }
      ],
      correctId: 'a',
      explanation: '近似解離百分率 ≈ √(Ka / C) × 100%，與 √C 成反比。稀釋 10 倍（C 變 1/10）會讓解離百分率增為約 √10 ≈ 3.16 倍（0.95% → 3.0%）。'
    },
    {
      id: 'rev-q4',
      question: '在 25 °C 下，已知碳酸的第一步 pKa1 = 6.37、第二步 pKa2 = 10.25。若將小蘇打（NaHCO₃）溶於純水，下列何者正確？',
      options: [
        { id: 'a', text: 'HCO₃⁻ 的 Kb = 10⁻⁷·⁶³ = 2.3 × 10⁻⁸ > Ka2 = 5.6 × 10⁻¹¹，溶液呈微鹼性' },
        { id: 'b', text: 'HCO₃⁻ 只會解離不會水解，溶液呈明顯酸性' },
        { id: 'c', text: 'HCO₃⁻ 的 Kb 與 Ka2 相同，溶液必為 pH = 7.00' },
        { id: 'd', text: 'Na⁺ 會強烈水解產生 OH⁻' }
      ],
      correctId: 'a',
      explanation: 'HCO₃⁻ 是 H₂CO₃ 的共軛鹼，故 Kb(HCO₃⁻) = Kw / Ka1 → pKb = 14.00 − 6.37 = 7.63，Kb = 2.3 × 10⁻⁸，遠大於其酸性常數 Ka2（5.6 × 10⁻¹¹），因此 NaHCO₃ 水溶液呈弱鹼性（pH ≈ 8.3）。'
    },
    {
      id: 'rev-q5',
      question: '在 100 °C 下（Kw = 5.6 × 10⁻¹³），某水溶液測得 pH = 6.50。此溶液在 100 °C 時屬於酸性、中性或鹼性？',
      options: [
        { id: 'a', text: '酸性，因為 pH < 7.00' },
        { id: 'b', text: '中性，因為 pH 接近 7' },
        { id: 'c', text: '鹼性，因為 100 °C 純水中性 pH 為 6.13，且 pH 6.50 > 6.13' },
        { id: 'd', text: '無法比較' }
      ],
      correctId: 'c',
      explanation: '100 °C 純水的 pKw = −log(5.6 × 10⁻¹³) = 12.25，中性點 pH = 6.13。由於 6.50 > 6.13，代表 [OH⁻] > [H⁺]，此溶液在 100 °C 下實為鹼性！'
    },
    {
      id: 'rev-q6',
      question: '某溶液滴入酚酞（8.2–10.0）呈無色、滴入溴瑞香草酚藍（6.0–7.6）呈黃色。下列哪一種 0.10 M 水溶液最符合這兩項觀察結果？',
      options: [
        { id: 'a', text: '0.10 M NH₃（弱鹼）' },
        { id: 'b', text: '0.10 M Na₂CO₃（鹼性鹽）' },
        { id: 'c', text: '0.10 M Al(NO₃)₃（高價金屬酸性鹽）' },
        { id: 'd', text: '0.10 M NaOH（強鹼）' }
      ],
      correctId: 'c',
      explanation: '酚酞無色表示 pH ≤ 8.2，溴瑞香草酚藍呈黃色表示 pH ≤ 6.0，故待測液為酸性溶液。四個選項中只有 Al(NO₃)₃ 因 [Al(H₂O)₆]³⁺ 水解而呈酸性（pH < 6.0）。'
    },
    {
      id: 'rev-q7',
      question: '已知弱鹼吡啶（C₅H₅N）的 Kb = 1.7 × 10⁻⁹，則 0.10 M 吡啶水溶液的 pH 最接近下列何者？',
      options: [
        { id: 'a', text: '4.88' },
        { id: 'b', text: '7.00' },
        { id: 'c', text: '9.12' },
        { id: 'd', text: '11.45' }
      ],
      correctId: 'c',
      explanation: '[OH⁻] ≈ √(Kb × C) = √(1.7 × 10⁻⁹ × 0.10) = 1.30 × 10⁻⁵ M，pOH = −log(1.30 × 10⁻⁵) = 4.88，故 pH = 14.00 − 4.88 = 9.12。'
    },
    {
      id: 'rev-q8',
      question: '比較 0.10 M 的 HCl、HF、HOCl 與 HClO₄ 四杯水溶液，若僅考量 25 °C 下它們的真實 pH，由低到高排列何者正確？',
      options: [
        { id: 'a', text: 'HCl = HClO₄ < HF < HOCl' },
        { id: 'b', text: 'HClO₄ < HCl < HF < HOCl' },
        { id: 'c', text: 'HOCl < HF < HCl = HClO₄' },
        { id: 'd', text: 'HF < HCl = HClO₄ < HOCl' }
      ],
      correctId: 'a',
      explanation: '受平整效應影響，強酸 HCl 與 HClO₄ 在水中皆完全解離成 0.10 M H₃O⁺（pH = 1.00）；弱酸 HF（Ka = 6.8 × 10⁻⁴）酸性強於 HOCl（Ka = 3.0 × 10⁻⁸），故 pH：HCl = HClO₄ < HF < HOCl。'
    },
    {
      id: 'rev-q9',
      question: '在多元酸 H₂SO₃（Ka1 = 1.7 × 10⁻²，Ka2 = 6.4 × 10⁻⁸）純水溶液中，下列關於平衡物種的敘述何者正確？',
      options: [
        { id: 'a', text: '因 Ka1 / Ka2 ≥ 10³，[SO₃²⁻] 數值上近似等於 Ka2（6.4 × 10⁻⁸ M）' },
        { id: 'b', text: '溶液 pH 主要由第二步解離 Ka2 決定' },
        { id: 'c', text: '當 pH = 1.77（pKa1）時，[H₂SO₃] = [SO₃²⁻]' },
        { id: 'd', text: '平衡時 [SO₃²⁻] 必定大於 [HSO₃⁻]' }
      ],
      correctId: 'a',
      explanation: 'Ka1 / Ka2 ≈ 2.7 × 10⁵ ≫ 10³，第一步解離幾乎提供所有 H⁺（[H⁺] ≈ [HSO₃⁻]）。代入第二步 Ka2 = [H⁺][SO₃²⁻]/[HSO₃⁻] 可得 [SO₃²⁻] ≈ Ka2 = 6.4 × 10⁻⁸ M。'
    },
    {
      id: 'rev-q10',
      question: '關於路易斯酸鹼反應與酸鹼結構趨勢的綜合敘述，下列何者「錯誤」？',
      options: [
        { id: 'a', text: 'H⁺ 接受 NH₃ 孤對電子形成 NH₄⁺，同時屬於布忍斯特–羅瑞與路易斯酸鹼反應' },
        { id: 'b', text: '同樣含有 –OH 基，NaOH 因 Na–O 為離子鍵而呈強鹼，HClO 因 Cl 電負度高而呈弱含氧酸' },
        { id: 'c', text: 'Fe³⁺ 離子先當作路易斯酸與水配位形成 [Fe(H₂O)₆]³⁺，隨後才能透過水解產生酸性' },
        { id: 'd', text: '含氧酸 HOI、HOBr、HOCl 中，因為 I 原子半徑最大所以 HOI 酸性最強' }
      ],
      correctId: 'd',
      explanation: '含氧酸（H–O–Y）的氫是接在 O 上而非直接接在鹵素 Y 上，因此由中心原子 Y 的電負度主導：Cl > Br > I，拉電子能力最強的 HOCl 酸性最強，HOI 最弱。'
    }
  ]
}
