import type { ChapterConceptMap } from './types'

export const CH05_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 5,
  chapterKey: 'ch05',
  partLabel: 'Part I · Foundations & Stoichiometry · Chapter 5',
  titleZh: '熱化學',
  subtitleEn: 'Thermochemistry',
  introStory:
    '從冬夜烤肉爐散發的炭火熱浪、開香檳時被氣體推飛的軟木塞，到運動飲料營養標示上的大卡與電動車電池的充放電，化學反應總是伴隨著能量的吸收、釋放與轉換。本章帶你從離子與分子的靜電位能出發，掌握熱力學第一定律、焓變與量熱實驗，並運用黑斯定律、標準生成焓與平均鍵能精準計算與估算各種反應熱。',
  groups: [
    {
      id: 'energy-first-law',
      labelZh: '一、能量與熱力學第一定律',
      labelEn: 'Energy & the First Law',
      descriptionZh: '理解化學能的靜電位能來源，掌握系統與環境、內能守恆（ΔE = q + w）、狀態函數以及定壓焓變與體積功的關係。',
      color: 'teal'
    },
    {
      id: 'enthalpy-calorimetry',
      labelZh: '二、反應焓與量熱實驗',
      labelEn: 'Reaction Enthalpy & Calorimetry',
      descriptionZh: '熟練熱化學方程式的倍率、反轉與物態規則，透過咖啡杯熱量計與彈卡計測量反應熱，並利用黑斯定律組合未知反應焓。',
      color: 'amber'
    },
    {
      id: 'estimation-fuels',
      labelZh: '三、焓變估算與能源應用',
      labelEn: 'Enthalpy Estimation & Fuels',
      descriptionZh: '運用標準生成焓表與平均鍵能估算反應焓，並將熱化學概念延伸至食物營養熱值與能源燃料比較。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-chemical-energy',
      badge: '5-1',
      groupId: 'energy-first-law',
      titleZh: '化學能與靜電位能',
      titleEn: 'Chemical Energy & Electrostatic Potential Energy',
      summaryZh: '從庫侖靜電位能 E_el = κQ₁Q₂ / d 理解化學鍵的微觀能量來源，並建立「斷鍵吸能、成鍵放能」的直覺。',
      estimatedMinutes: 5,
      learnSectionId: 'ch05-c1-learn',
      practiceSectionId: 'ch05-c1-practice',
      flashcards: [
        {
          id: 'ch05-fc-1',
          termZh: '靜電位能',
          termEn: 'Electrostatic Potential Energy (E_el)',
          definition: '帶電粒子之間因靜電吸引或排斥產生的位能，公式為 E_el = κQ₁Q₂ / d。異性電荷相吸時為負值，越靠近能量越低。',
          example: '拉開 Na⁺ 與 Cl⁻ 離子（斷鍵）必須輸入能量使位能上升；離子靠近成鍵則釋放能量。'
        },
        {
          id: 'ch05-fc-11',
          termZh: '化學能的微觀本質',
          termEn: 'Microscopic Origin of Chemical Energy',
          definition: '化學能主要源自物質內原子核與電子、陽離子與陰離子之間的靜電位能；化學反應重排化學鍵時，位能差會以熱（q）或功（w）的形式釋放或吸收。',
          example: '炭火燃燒將位能差轉為熱輻射；香檳氣體膨脹推飛軟木塞則是將位能轉為機械功。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '關於異性電荷離子（例如 Na⁺ 與 Cl⁻）之間的靜電位能 E_el = κQ₁Q₂ / d，下列敘述何者正確？',
          options: [
            { id: 'a', text: 'E_el 恆為正值，兩離子越靠近越不穩定' },
            { id: 'b', text: 'E_el 為負值，將兩離子拉遠（斷開鍵結）時位能會升高（須吸收能量）' },
            { id: 'c', text: 'E_el 與距離 d 無關，只取決於環境溫度' },
            { id: 'd', text: '兩離子越靠近時 E_el 越高，因此成鍵會吸收能量' }
          ],
          correctId: 'b',
          explanation: '異性電荷乘積 Q₁Q₂ < 0，故 E_el < 0。距離 d 越大時負值越接近 0（位能升高），因此拉開互相吸引的離子（斷鍵）必須輸入能量。'
        },
        {
          id: 'c1-q2',
          question: '若兩個帶正電的粒子（同性相斥）之間的距離縮短為原本的一半，且電荷量不變，其靜電位能 E_el 會如何變化？',
          options: [
            { id: 'a', text: '變為原本的 2 倍（且為正值，排斥更強）' },
            { id: 'b', text: '減為原本的一半' },
            { id: 'c', text: '變為原本的 4 倍' },
            { id: 'd', text: '保持不變' }
          ],
          correctId: 'a',
          explanation: '靜電位能 E_el = κQ₁Q₂ / d 與距離 d 成反比，因此距離減半會使正值位能加倍，代表必須對系統做功才能將同性電荷推近。'
        },
        {
          id: 'c1-q3',
          question: '假設距離 d 相同，Ca²⁺ 與 O²⁻ 離子對的靜電位能絕對值約為 Na⁺ 與 Cl⁻ 離子對的幾倍？',
          options: [
            { id: 'a', text: '1 倍' },
            { id: 'b', text: '2 倍' },
            { id: 'c', text: '4 倍' },
            { id: 'd', text: '8 倍' }
          ],
          correctId: 'c',
          explanation: '電荷乘積 |Q₁Q₂| 對 Ca²⁺/O²⁻ 為 |(+2)(−2)| = 4，對 Na⁺/Cl⁻ 為 |(+1)(−1)| = 1；在相同距離下位能絕對值為 4 倍，這也是 CaO 離子鍵強度與熔點遠高於 NaCl 的主因。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '離子對靜電位能計算與比較（NaCl vs. CaO）',
          question: '已知庫侖常數 κ = 8.99 × 10⁹ J·m/C²、基本電荷 e = 1.60 × 10⁻¹⁹ C、亞佛加厥常數 N_A = 6.022 × 10²³ mol⁻¹。假設兩組離子對的核間距離皆為 d = 0.280 nm（2.80 × 10⁻¹⁰ m），分別計算一對 Na⁺/Cl⁻ 與一對 Ca²⁺/O²⁻ 的靜電位能（以 aJ 表示，1 aJ = 10⁻¹⁸ J）及對應的莫耳靜電位能（kJ/mol）。',
          solution: [
            '1. 計算 Na⁺ 與 Cl⁻ 的電荷乘積：Q₁Q₂ = (+1.60 × 10⁻¹⁹ C)(−1.60 × 10⁻¹⁹ C) = −2.56 × 10⁻³⁸ C²。',
            '2. 單對 Na⁺/Cl⁻ 靜電位能：E_el = (8.99 × 10⁹ J·m/C²)(−2.56 × 10⁻³⁸ C²) ÷ (2.80 × 10⁻¹⁰ m) = −8.22 × 10⁻¹⁹ J = −0.822 aJ。',
            '3. 換算 Na⁺/Cl⁻ 莫耳靜電位能：(−8.219 × 10⁻¹⁹ J) × (6.022 × 10²³ mol⁻¹) ÷ 1000 ≈ −495 kJ/mol。',
            '4. 計算 Ca²⁺/O²⁻：電荷乘積 (+2e)(−2e) 為 Na⁺/Cl⁻ 的 4 倍，因此單對位能 E_el = 4 × (−0.822 aJ) = −3.29 aJ，莫耳靜電位能 = 4 × (−495 kJ/mol) ≈ −1980 kJ/mol。',
            '5. 結論：兩組皆為負值（異性相吸），但雙倍電荷使靜電位能深 4 倍，代表 CaO 的離子作用力遠強於 NaCl。'
          ]
        }
      ]
    },
    {
      slug: 'c2-first-law',
      badge: '5-2',
      groupId: 'energy-first-law',
      titleZh: '熱力學第一定律與狀態函數',
      titleEn: 'First Law of Thermodynamics & State Functions',
      summaryZh: '區分開放、封閉與孤立系統，熟練 ΔE = q + w 的正負號約定，並分辨狀態函數與路徑函數。',
      estimatedMinutes: 6,
      learnSectionId: 'ch05-c2-learn',
      practiceSectionId: 'ch05-c2-practice',
      flashcards: [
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
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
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
          id: 'c2-q2',
          question: '一系統從外界吸收 650 J 的熱量，同時膨脹對外界做出 220 J 的功。此過程中系統的內能變化 ΔE 為多少？',
          options: [
            { id: 'a', text: '−870 J' },
            { id: 'b', text: '−430 J' },
            { id: 'c', text: '+430 J' },
            { id: 'd', text: '+870 J' }
          ],
          correctId: 'c',
          explanation: '系統吸熱故 q = +650 J；系統對外界做功故 w = −220 J。依熱力學第一定律 ΔE = q + w = +650 + (−220) = +430 J。'
        },
        {
          id: 'c2-q3',
          question: '關於同一顆電池「直接短路放電」與「驅動馬達放電」直到完全沒電的比較，下列何者正確？',
          options: [
            { id: 'a', text: '兩種路徑的內能變化 ΔE 相同，但熱量 q 與功 w 的分配不同' },
            { id: 'b', text: '兩種路徑的 q 與 w 完全相同，只有 ΔE 不同' },
            { id: 'c', text: '直接短路放電時做功 w 最大，散失熱量最少' },
            { id: 'd', text: '內能 E、熱量 q 與功 w 全部都是狀態函數' }
          ],
          correctId: 'a',
          explanation: '電池的初態與末態相同，因此狀態函數 ΔE 相同；但 q 與 w 為路徑函數，驅動馬達時部分能量轉為功（w < 0），直接短路則幾乎 100% 轉為熱散失。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '熱力學第一定律與電池放電路徑分析',
          question: '一顆完全充電的電池在放電至耗盡的過程中，內能變化固定為 ΔE = −1200 J。(1) 若以銅線直接短路（未對外界做功），求 q 與 w。(2) 若接上效率 65% 的電扇馬達（65% 轉為對外界做的機械功），求 q 與 w。(3) 若後續充電時外界輸入電功 w = +1400 J 且充電過程放出 200 J 的熱，驗證電池是否回到原始內能狀態。',
          solution: [
            '1. 短路路徑（w = 0 J）：由 ΔE = q + w 得 q = ΔE − w = −1200 J − 0 J = −1200 J（能量全部以熱散失）。',
            '2. 馬達路徑：對外界做功 w = 0.65 × (−1200 J) = −780 J（系統對外界做功為負號）。',
            '   由第一定律求熱量：q = ΔE − w = −1200 J − (−780 J) = −420 J（仍有 420 J 以熱散失）。',
            '3. 充電過程：q = −200 J、w = +1400 J，故 ΔE_充電 = q + w = −200 + 1400 = +1200 J。',
            '4. 完整循環淨內能變化：ΔE_淨 = −1200 J + 1200 J = 0 J，符合狀態函數「回到初態變化量為零」的特性。'
          ]
        }
      ]
    },
    {
      slug: 'c3-enthalpy-pv',
      badge: '5-3',
      groupId: 'energy-first-law',
      titleZh: '焓與壓力–體積功',
      titleEn: 'Enthalpy & Pressure–Volume (P–V) Work',
      summaryZh: '連結定壓條件與狀態函數焓（H = E + PV），掌握 w = −PΔV 以及定壓 q_P = ΔH 與定容 q_V = ΔE 的差異。',
      estimatedMinutes: 6,
      learnSectionId: 'ch05-c3-learn',
      practiceSectionId: 'ch05-c3-practice',
      flashcards: [
        {
          id: 'ch05-fc-4',
          termZh: '焓與焓變',
          termEn: 'Enthalpy (H) & Enthalpy Change (ΔH)',
          definition: '定義為 H = E + PV。在定壓且僅有壓力–體積功（w = −PΔV）的條件下，焓變直接等於系統吸收或釋放的熱量：ΔH = q_P。',
          example: '敞口燒杯中的酸鹼中和反應放熱（ΔH < 0）；冰塊融化吸熱（ΔH > 0）。'
        },
        {
          id: 'ch05-fc-12',
          termZh: '壓力–體積功',
          termEn: 'Pressure–Volume (P–V) Work',
          definition: '氣體在固定外壓 P 下改變體積時所做的功，公式為 w = −PΔV（單位換算：1 L·kPa = 1 J）。氣體膨脹（ΔV > 0）時系統對外做功，w < 0。',
          example: '100 kPa 下氣體體積增加 2.0 L，則 w = −(100 kPa)(2.0 L) = −200 J。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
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
          id: 'c3-q2',
          question: '氣體在 100.0 kPa 定壓下從 2.00 L 膨脹到 5.00 L，此過程的壓力–體積功 w 為多少？（提示：1 L·kPa = 1 J）',
          options: [
            { id: 'a', text: '+300 J' },
            { id: 'b', text: '−300 J' },
            { id: 'c', text: '−500 J' },
            { id: 'd', text: '+700 J' }
          ],
          correctId: 'b',
          explanation: 'ΔV = 5.00 − 2.00 = +3.00 L，故 w = −PΔV = −(100.0 kPa)(+3.00 L) = −300 L·kPa = −300 J。'
        },
        {
          id: 'c3-q3',
          question: '若反應在「體積固定鎖死」的剛性密閉容器中進行（ΔV = 0），且無其他非體積功，則下列何者正確？',
          options: [
            { id: 'a', text: 'w = 0，且 q_V = ΔE' },
            { id: 'b', text: 'q_V = 0，且 w = ΔE' },
            { id: 'c', text: '體積功 w = −P·V_初' },
            { id: 'd', text: '系統一定會吸收熱量' }
          ],
          correctId: 'a',
          explanation: '定容條件下 ΔV = 0，因此 w = −PΔV = 0。代入熱力學第一定律 ΔE = q_V + 0，即直接得到 ΔE = q_V。'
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
        }
      ]
    },
    {
      slug: 'c4-reaction-enthalpy',
      badge: '5-4',
      groupId: 'enthalpy-calorimetry',
      titleZh: '反應焓與熱化學方程式',
      titleEn: 'Enthalpies of Reaction & Thermochemical Equations',
      summaryZh: '學會操作熱化學方程式的三大規則（倍率、逆反應變號、物態標記），並熟練質量轉熱量的計量換算。',
      estimatedMinutes: 5,
      learnSectionId: 'ch05-c4-learn',
      practiceSectionId: 'ch05-c4-practice',
      flashcards: [
        {
          id: 'ch05-fc-17',
          termZh: '熱化學方程式三大規則',
          termEn: 'Rules for Thermochemical Equations',
          definition: '(1) 焓為廣延性質，係數乘以 n 倍則 ΔH 亦乘以 n 倍；(2) 反轉反應方向時 ΔH 數值相同但正負號相反；(3) ΔH 取決於各物種的物理狀態（s、l、g、aq），方程式必須明確標示物態。',
          example: '2 H₂(g) + O₂(g) → 2 H₂O(g) 的 ΔH = −483.6 kJ；若產物改為 H₂O(l)，因多釋放凝結熱，ΔH = −571.6 kJ。'
        },
        {
          id: 'ch05-fc-18',
          termZh: '放熱 vs. 吸熱反應焓圖',
          termEn: 'Exothermic vs. Endothermic Enthalpy Diagram',
          definition: '反應焓定義為 ΔH = H_產物 − H_反應物。放熱反應中產物焓低於反應物（ΔH < 0）；吸熱反應中產物焓高於反應物（ΔH > 0）。',
          example: '甲烷燃燒為放熱（ΔH = −890 kJ）；水分解為氫與氧為吸熱（ΔH > 0）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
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
          id: 'c4-q2',
          question: '已知鎂帶燃燒的熱化學方程式為 2 Mg(s) + O₂(g) → 2 MgO(s)，ΔH = −1204 kJ。若反應生成 1.00 mol MgO(s)，會放出多少熱量？',
          options: [
            { id: 'a', text: '1204 kJ' },
            { id: 'b', text: '602 kJ' },
            { id: 'c', text: '2408 kJ' },
            { id: 'd', text: '301 kJ' }
          ],
          correctId: 'b',
          explanation: '方程式中係數 2 mol MgO(s) 對應 ΔH = −1204 kJ，因此每生成 1.00 mol MgO(s) 放熱 1204 ÷ 2 = 602 kJ。'
        },
        {
          id: 'c4-q3',
          question: '甲烷燃燒時，產物為液態水 H₂O(l) 的放熱量比產物為水蒸氣 H₂O(g) 多出 88 kJ/mol CH₄，主要原因是什麼？',
          options: [
            { id: 'a', text: '液態水的莫耳質量大於水蒸氣' },
            { id: 'b', text: '甲烷在有液態水時燃燒得更完全' },
            { id: 'c', text: '2 mol H₂O(g) 凝結為 H₂O(l) 時額外釋放了凝結熱' },
            { id: 'd', text: '水蒸氣會與 CO₂ 反應吸收熱量' }
          ],
          correctId: 'c',
          explanation: '水由氣態凝結成液態是放熱過程（約 −44 kJ/mol H₂O），生成 2 mol H₂O(l) 較生成 2 mol H₂O(g) 多釋放 88 kJ。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '熱化學計量換算（克 → 莫耳 → kJ）與物態差異',
          question: '甲烷（CH₄，莫耳質量 16.04 g/mol）完全燃燒的兩種熱化學方程式如下：\n(1) CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)，ΔH = −890 kJ\n(2) CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)，ΔH = −802 kJ\n若完全燃燒 4.50 g 甲烷，分別計算產生液態水與水蒸氣時釋放的熱量（kJ），並解釋兩者差值的物理意義。',
          solution: [
            '1. 計算 CH₄ 莫耳數：n = 4.50 g ÷ 16.04 g/mol = 0.2805 mol CH₄。',
            '2. 產物為 H₂O(l) 時：q₁ = 0.2805 mol × (−890 kJ/mol) ≈ −250 kJ（釋放約 250 kJ 熱量）。',
            '3. 產物為 H₂O(g) 時：q₂ = 0.2805 mol × (−802 kJ/mol) ≈ −225 kJ（釋放約 225 kJ 熱量）。',
            '4. 差值與意義：250 − 225 = 25 kJ（精確值 0.2805 × 88 = 24.7 kJ），這正是產生的 0.561 mol 水蒸氣凝結為液態水時所釋放的潛熱。'
          ]
        }
      ]
    },
    {
      slug: 'c5-calorimetry',
      badge: '5-5',
      groupId: 'enthalpy-calorimetry',
      titleZh: '熱量計與比熱實驗室',
      titleEn: 'Calorimetry & Specific Heat',
      summaryZh: '透過 q = c·m·ΔT 比較各物質升溫幅度，並區分定壓咖啡杯熱量計（測 ΔH）與定容彈卡計（測 ΔE）的實驗計算。',
      estimatedMinutes: 7,
      learnSectionId: 'ch05-c5-learn',
      practiceSectionId: 'ch05-c5-practice',
      flashcards: [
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
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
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
          id: 'c5-q2',
          question: '使 100.0 g 液態水（比熱 c = 4.18 J/(g·°C)）從 20.0 °C 加熱至 30.0 °C，水必須吸收多少熱量？',
          options: [
            { id: 'a', text: '0.418 kJ' },
            { id: 'b', text: '4.18 kJ' },
            { id: 'c', text: '41.8 kJ' },
            { id: 'd', text: '418 kJ' }
          ],
          correctId: 'b',
          explanation: 'q = c·m·ΔT = 4.18 J/(g·°C) × 100.0 g × (30.0 − 20.0) °C = 4180 J = 4.18 kJ。'
        },
        {
          id: 'c5-q3',
          question: '將相同質量（100 g）的液態水（4.18）、鋁（0.90）、鐵（0.45）與液態汞（0.14 J/(g·K)）各輸入 5.0 kJ 的熱量，何者升溫幅度 ΔT 最大？',
          options: [
            { id: 'a', text: '液態水' },
            { id: 'b', text: '鋁金屬' },
            { id: 'c', text: '鐵金屬' },
            { id: 'd', text: '液態汞' }
          ],
          correctId: 'd',
          explanation: '由 ΔT = q / (c·m) 可知，在 q 與 m 相同時，比熱 c 越小升溫幅度 ΔT 越大。液態汞比熱最小（0.14 J/(g·K)），故升溫最多。'
        }
      ],
      problems: [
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
        }
      ]
    },
    {
      slug: 'c6-hess-law',
      badge: '5-6',
      groupId: 'enthalpy-calorimetry',
      titleZh: '黑斯定律與反應路徑',
      titleEn: "Hess's Law & Reaction Pathways",
      summaryZh: '利用焓是狀態函數的特性，透過反轉變號、係數縮放與方程式相加消去中間物，間接算出難以實測的反應焓。',
      estimatedMinutes: 6,
      learnSectionId: 'ch05-c6-learn',
      practiceSectionId: 'ch05-c6-practice',
      flashcards: [
        {
          id: 'ch05-fc-7',
          termZh: '黑斯定律',
          termEn: "Hess's Law",
          definition: '若一個化學反應能拆解為一連串步驟，則總反應的 ΔH 等於各步驟 ΔH 的總和，與中間路徑無關。',
          example: '結合 C → CO₂（−393.5 kJ）與反轉後的 CO → CO₂（+283.0 kJ），即可算出 C → CO 的 ΔH = −110.5 kJ。'
        },
        {
          id: 'ch05-fc-13',
          termZh: '中間物消去策略',
          termEn: 'Cancelling Intermediates',
          definition: '組合多個熱化學方程式時，先將目標方程式中唯一的反應物或產物對齊到正確的一側與係數，再相加使兩側相同物種與物態的中間物自動抵銷。',
          example: '若目標需要 1 mol C₂H₂ 在產物側，必須將原本 C₂H₂ 在反應物側的燃燒方程式反轉並變號。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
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
          id: 'c6-q2',
          question: '已知反應 A → B 的 ΔH = −150 kJ。應用黑斯定律時，反應 2 B → 2 A 的 ΔH 應為多少？',
          options: [
            { id: 'a', text: '−300 kJ' },
            { id: 'b', text: '+150 kJ' },
            { id: 'c', text: '+300 kJ' },
            { id: 'd', text: '−75 kJ' }
          ],
          correctId: 'c',
          explanation: '將原方程式反轉（ΔH 變號為 +150 kJ）並乘以 2（數值加倍），故 2 B → 2 A 的 ΔH = +300 kJ。'
        },
        {
          id: 'c6-q3',
          question: '黑斯定律之所以在所有熱化學計算中成立，最根本的熱力學依據是什麼？',
          options: [
            { id: 'a', text: '所有化學反應在室溫下皆為放熱反應' },
            { id: 'b', text: '焓（H）是狀態函數，ΔH 只取決於初態與末態，與反應路徑無關' },
            { id: 'c', text: '催化劑會改變反應的總焓變 ΔH' },
            { id: 'd', text: '熱量 q 在任何條件下都與路徑無關' }
          ],
          correctId: 'b',
          explanation: '焓 H 是狀態函數，就像登山的海拔變化只看起點與終點；無論拆成幾條步驟、經過何種中間物，淨 ΔH 永遠相同。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '黑斯定律計算乙炔（C₂H₂）合成反應焓',
          question: '利用下列已知熱化學方程式，求由元素合成 1 mol 乙炔（2 C(s) + H₂(g) → C₂H₂(g)）的反應焓 ΔH：\n(1) C₂H₂(g) + ⁵⁄₂ O₂(g) → 2 CO₂(g) + H₂O(l)，ΔH₁ = −1299.6 kJ\n(2) C(s) + O₂(g) → CO₂(g)，ΔH₂ = −393.5 kJ\n(3) H₂(g) + ½ O₂(g) → H₂O(l)，ΔH₃ = −285.8 kJ',
          solution: [
            '1. 目標產物為 C₂H₂(g)，故反轉 (1) 式（ΔH 變號）：2 CO₂(g) + H₂O(l) → C₂H₂(g) + ⁵⁄₂ O₂(g)，ΔH₁\' = +1299.6 kJ。',
            '2. 目標反應物需要 2 mol C(s)，故將 (2) 式乘以 2：2 C(s) + 2 O₂(g) → 2 CO₂(g)，ΔH₂\' = 2 × (−393.5) = −787.0 kJ。',
            '3. 目標反應物需要 1 mol H₂(g)，故保留 (3) 式：H₂(g) + ½ O₂(g) → H₂O(l)，ΔH₃\' = −285.8 kJ。',
            '4. 三式相加：2 CO₂(g)、H₂O(l) 以及 (2 + ½) = ⁵⁄₂ O₂(g) 剛好在左右兩側完全抵銷，得到目標方程式 2 C(s) + H₂(g) → C₂H₂(g)。',
            '5. 總反應焓：ΔH = +1299.6 + (−787.0) + (−285.8) = +226.8 kJ（吸熱反應）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-formation-enthalpy',
      badge: '5-7',
      groupId: 'estimation-fuels',
      titleZh: '標準生成焓計算器',
      titleEn: 'Standard Enthalpies of Formation',
      summaryZh: '認識標準態參考零點（ΔH°_f = 0），熟練 ΔH°_rxn = ΣnΔH°_f(產物) − ΣmΔH°_f(反應物) 的正向計算與未知物反推。',
      estimatedMinutes: 6,
      learnSectionId: 'ch05-c7-learn',
      practiceSectionId: 'ch05-c7-practice',
      flashcards: [
        {
          id: 'ch05-fc-8',
          termZh: '標準生成焓',
          termEn: 'Standard Enthalpy of Formation (ΔH°_f)',
          definition: '在標準態（100 kPa、298 K）下，由最穩定元素生成 1 mol 化合物時的焓變。最穩定元素的 ΔH°_f 定義為 0。',
          example: 'C(石墨)、O₂(g)、H₂(g) 的 ΔH°_f 皆為 0；但 C(鑽石) 的 ΔH°_f 為 +1.88 kJ/mol。'
        },
        {
          id: 'ch05-fc-14',
          termZh: '生成焓計算總反應焓公式',
          termEn: 'Enthalpy of Reaction from ΔH°_f',
          definition: '利用標準生成焓表計算任何反應的標準反應焓：ΔH°_rxn = ΣnΔH°_f(產物) − ΣmΔH°_f(反應物)，注意必須乘上平衡係數且是「產物減反應物」。',
          example: '若已知 ΔH°_rxn 與其他物質的 ΔH°_f，也能代數移項反推未知化合物的 ΔH°_f。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '在標準狀態（298 K、100 kPa）下，下列哪一個物質的標準生成焓 ΔH°_f「不為 0」？',
          options: [
            { id: 'a', text: 'O₂(g)' },
            { id: 'b', text: 'C(石墨)' },
            { id: 'c', text: 'N₂(g)' },
            { id: 'd', text: 'C(鑽石)' }
          ],
          correctId: 'd',
          explanation: '碳在 298 K、100 kPa 下最穩定的同素異形體是石墨 C(graphite)，ΔH°_f = 0；鑽石較不穩定，其 ΔH°_f = +1.88 kJ/mol。'
        },
        {
          id: 'c7-q2',
          question: '已知標準生成焓 ΔH°_f：CaCO₃(s) = −1207.1、CaO(s) = −635.5、CO₂(g) = −393.5 kJ/mol。求石灰石熱分解 CaCO₃(s) → CaO(s) + CO₂(g) 的 ΔH°_rxn：',
          options: [
            { id: 'a', text: '−178.1 kJ' },
            { id: 'b', text: '+178.1 kJ' },
            { id: 'c', text: '−2236.1 kJ' },
            { id: 'd', text: '+241.9 kJ' }
          ],
          correctId: 'b',
          explanation: 'ΔH°_rxn = [ΔH°_f(CaO) + ΔH°_f(CO₂)] − ΔH°_f(CaCO₃) = (−635.5 − 393.5) − (−1207.1) = −1029.0 + 1207.1 = +178.1 kJ（吸熱）。'
        },
        {
          id: 'c7-q3',
          question: '鋁熱反應 2 Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2 Fe(s) 中，已知 ΔH°_f[Fe₂O₃(s)] = −824.2 kJ/mol、ΔH°_f[Al₂O₃(s)] = −1675.7 kJ/mol。此反應的 ΔH°_rxn 為多少？',
          options: [
            { id: 'a', text: '−2499.9 kJ' },
            { id: 'b', text: '+851.5 kJ' },
            { id: 'c', text: '−851.5 kJ' },
            { id: 'd', text: '+2499.9 kJ' }
          ],
          correctId: 'c',
          explanation: 'Al(s) 與 Fe(s) 皆為最穩定標準態元素（ΔH°_f = 0），故 ΔH°_rxn = (−1675.7) − (−824.2) = −851.5 kJ，釋放劇烈熱量可熔化鐵。'
        }
      ],
      problems: [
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
        }
      ]
    },
    {
      slug: 'c8-bond-enthalpy',
      badge: '5-8',
      groupId: 'estimation-fuels',
      titleZh: '鍵能估算反應焓',
      titleEn: 'Bond Enthalpy Estimation',
      summaryZh: '理解斷鍵吸熱與成鍵放熱的微觀記帳，熟練 ΔH_rxn ≈ ΣD(斷鍵) − ΣD(成鍵) 並釐清氣相限定與誤差來源。',
      estimatedMinutes: 5,
      learnSectionId: 'ch05-c8-learn',
      practiceSectionId: 'ch05-c8-practice',
      flashcards: [
        {
          id: 'ch05-fc-9',
          termZh: '鍵能估算反應焓',
          termEn: 'Bond Enthalpy Estimation',
          definition: '斷開 1 mol 氣態共價鍵所需的平均能量（恆為正值）。可用於估算氣相反應焓：ΔH_rxn ≈ ΣD(斷鍵) − ΣD(成鍵)。',
          example: '若新生成的產物化學鍵比斷裂的反應物化學鍵更強，則反應放熱（ΔH < 0）。'
        },
        {
          id: 'ch05-fc-15',
          termZh: '鍵能法與生成焓法的順序差異',
          termEn: 'Sign Order: Bond Enthalpy vs. ΔH°_f',
          definition: '標準生成焓是「產物 − 反應物」；平均鍵能是「反應物（斷鍵） − 產物（成鍵）」，兩者剛好相反，切勿混淆！',
          example: '此外，鍵能定義於氣態分子，無法計入液相或固相間的凝結／汽化熱。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '使用「平均鍵能」估算反應焓 ΔH_rxn 時，下列公式與注意事項何者正確？',
          options: [
            { id: 'a', text: 'ΔH_rxn ≈ ΣD(成鍵) − ΣD(斷鍵)，適用於固態與液態反應' },
            { id: 'b', text: 'ΔH_rxn ≈ ΣD(斷鍵) − ΣD(成鍵)，最適用於所有反應物與產物皆為氣態的反應' },
            { id: 'c', text: '鍵能必定為負值，因為斷鍵會釋放能量' },
            { id: 'd', text: '平均鍵能算出的結果永遠比標準生成焓精確' }
          ],
          correctId: 'b',
          explanation: '斷鍵吸熱（+）、成鍵放熱（−），因此 ΔH_rxn ≈ ΣD(斷鍵) − ΣD(成鍵)。因鍵能定義於氣態分子，不計入液固相的分子間作用力，故最適用於氣相反應。'
        },
        {
          id: 'c8-q2',
          question: '已知平均鍵能：H—H = 436、Cl—Cl = 242、H—Cl = 431 kJ/mol。利用鍵能估算 H₂(g) + Cl₂(g) → 2 HCl(g) 的反應焓 ΔH：',
          options: [
            { id: 'a', text: '+184 kJ' },
            { id: 'b', text: '−184 kJ' },
            { id: 'c', text: '−247 kJ' },
            { id: 'd', text: '+247 kJ' }
          ],
          correctId: 'b',
          explanation: '斷鍵吸熱：436 + 242 = 678 kJ；成鍵放熱：2 × 431 = 862 kJ。因此 ΔH ≈ 678 − 862 = −184 kJ（放熱反應）。'
        },
        {
          id: 'c8-q3',
          question: '若使用氣態平均鍵能估算 2 H₂(g) + O₂(g) → 2 H₂O(l) 的反應焓，與實驗實測的標準生成焓精確值相比會產生明顯誤差，主要原因為何？',
          options: [
            { id: 'a', text: '鍵能表僅計入氣態共價鍵，忽略了 2 mol 水蒸氣凝結為液態水時釋放的熱量' },
            { id: 'b', text: '氫氣在常溫下是固態而非氣態' },
            { id: 'c', text: 'O=O 雙鍵無法被切斷' },
            { id: 'd', text: '水分子中不含 O—H 共價鍵' }
          ],
          correctId: 'a',
          explanation: '鍵能定義於孤立氣態分子，若產物為液態水 H₂O(l)，必須額外計入凝結放熱（約 −88 kJ / 2 mol H₂O），否則估算值會顯著偏高。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '利用平均鍵能估算乙烷氣相完全燃燒反應焓',
          question: '考慮乙烷（C₂H₆）的氣相完全燃燒反應：2 C₂H₆(g) + 7 O₂(g) → 4 CO₂(g) + 6 H₂O(g)。已知平均鍵能（kJ/mol）：C—H = 413、C—C = 348、O=O = 495、C=O（CO₂ 中）= 799、O—H = 463。請估算此反應的 ΔH_rxn，並與標準生成焓精確值（−2856 kJ）比較誤差來源。',
          solution: [
            '1. 盤點斷鍵（吸熱 +）：2 個 C₂H₆ 共含 12 個 C—H 鍵與 2 個 C—C 鍵；7 個 O₂ 含 7 個 O=O 鍵。',
            '   ΣD(斷鍵) = 12(413) + 2(348) + 7(495) = 4956 + 696 + 3465 = 9117 kJ。',
            '2. 盤點成鍵（放熱 −）：4 個 CO₂ 共含 8 個 C=O 鍵；6 個 H₂O 共含 12 個 O—H 鍵。',
            '   ΣD(成鍵) = 8(799) + 12(463) = 6392 + 5556 = 11948 kJ。',
            '3. 估算反應焓：ΔH_rxn ≈ 9117 − 11948 = −2831 kJ（生成極強的 C=O 與 O—H 鍵是燃燒大幅放熱的主因）。',
            '4. 誤差比較：與精確值 −2856 kJ 相差僅 +25 kJ（誤差約 0.9%），主因是表列值為跨多種分子的平均鍵能，而非各特定分子的精確鍵解離能。'
          ]
        }
      ]
    },
    {
      slug: 'c9-foods-fuels',
      badge: '5-9',
      groupId: 'estimation-fuels',
      titleZh: '食物熱值與能源燃料',
      titleEn: 'Foods & Fuels',
      summaryZh: '比較碳水化合物、蛋白質、脂肪與常見燃料的熱值（kJ/g），從元素 C、H、O 比例解讀能量密度與永續能源方向。',
      estimatedMinutes: 5,
      learnSectionId: 'ch05-c9-learn',
      practiceSectionId: 'ch05-c9-practice',
      flashcards: [
        {
          id: 'ch05-fc-10',
          termZh: '食物與燃料熱值',
          termEn: 'Fuel Value (kJ/g)',
          definition: '每完全燃燒 1 克物質所釋放的能量（習慣記為正值）。碳、氫比例越高且氧比例越低，熱值通常越高。',
          example: '脂肪熱值約 38 kJ/g，高於碳水化合物與蛋白質（17 kJ/g）；純氫氣熱值高達 142 kJ/g。'
        },
        {
          id: 'ch05-fc-16',
          termZh: '營養標示大卡（Cal / kcal）',
          termEn: 'Dietary Calorie (Cal)',
          definition: '食物包裝上的大寫「Cal」（大卡）等於 1 kcal = 1000 cal = 4.184 kJ，與化學熱力學中的小寫「cal」（4.184 J）相差 1000 倍。',
          example: '一份 2271 kJ 的漢堡換算為營養標示約為 2271 ÷ 4.184 ≈ 543 Cal。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '一份點心含有 10 g 脂肪與 20 g 碳水化合物（不含蛋白質）。已知平均熱值脂肪 38 kJ/g、碳水化合物 17 kJ/g，此點心的總熱值約為多少？',
          options: [
            { id: 'a', text: '510 kJ' },
            { id: 'b', text: '720 kJ' },
            { id: 'c', text: '930 kJ' },
            { id: 'd', text: '1140 kJ' }
          ],
          correctId: 'b',
          explanation: '脂肪：10 × 38 = 380 kJ；碳水化合物：20 × 17 = 340 kJ；總計 380 + 340 = 720 kJ。'
        },
        {
          id: 'c9-q2',
          question: '比較松木（C 50%, H 6%, O 44%）、無煙煤（C 82%, H 1%, O 2%）、天然氣（C 70%, H 23%, O 0%）與純氫氣（H 100%），每克熱值（kJ/g）由低到高的正確順序為何？',
          options: [
            { id: 'a', text: '純氫氣 < 天然氣 < 無煙煤 < 松木' },
            { id: 'b', text: '松木 < 無煙煤 < 天然氣 < 純氫氣' },
            { id: 'c', text: '無煙煤 < 松木 < 純氫氣 < 天然氣' },
            { id: 'd', text: '松木 < 天然氣 < 無煙煤 < 純氫氣' }
          ],
          correctId: 'b',
          explanation: '氧比例越低、氫碳比例越高，完全燃燒釋放的能量越大。實際熱值為松木（18）< 無煙煤（31）< 天然氣（49）< 純氫氣（142 kJ/g）。'
        },
        {
          id: 'c9-q3',
          question: '為什麼脂肪的熱值（38 kJ/g）是碳水化合物（17 kJ/g）的兩倍以上？',
          options: [
            { id: 'a', text: '脂肪分子含較高比例的 C—H 與 C—C 鍵、氧含量極低，且不溶於水' },
            { id: 'b', text: '脂肪分子中含有大量的金屬離子' },
            { id: 'c', text: '脂肪在體內分解時只進行吸熱反應' },
            { id: 'd', text: '碳水化合物不能在體內氧化成 CO₂ 與 H₂O' }
          ],
          correctId: 'a',
          explanation: '碳水化合物含較多氧原子（已部分氧化），而脂肪幾乎由 C、H 構成且氧比例極低，因此完全氧化為 CO₂ 與 H₂O 時單位質量釋放的能量倍增。'
        }
      ],
      problems: [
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
  ],
  reviewSectionId: 'ch05-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '【靜電位能 × 鍵能】從微觀靜電作用力來看，為什麼任何化學反應的「斷鍵步驟」必然吸熱、「成鍵步驟」必然放熱？',
      options: [
        { id: 'a', text: '斷鍵會使異性電荷距離增加、靜電位能升高；成鍵則使距離縮短、靜電位能降低並釋放能量' },
        { id: 'b', text: '斷鍵會增加電子總數，成鍵會消滅部分電子' },
        { id: 'c', text: '斷鍵只在低溫下發生，成鍵只在高溫下發生' },
        { id: 'd', text: '化學鍵能量來自原子核的核分裂反應' }
      ],
      correctId: 'a',
      explanation: '靜電位能 E_el = κQ₁Q₂ / d 中，互相吸引的正負電荷拉開（d 增加）必須輸入能量使位能升向 0；靠近成鍵（d 減小）則位能下降並對外放能。'
    },
    {
      id: 'rev-q2',
      question: '【第一定律 × 體積功 × 焓】某氣體在 100.0 kPa 定壓下放出 500 J 熱量，同時體積膨脹增加 2.00 L。此過程的 ΔH 與 ΔE 分別為何？（1 L·kPa = 1 J）',
      options: [
        { id: 'a', text: 'ΔH = −500 J，ΔE = −300 J' },
        { id: 'b', text: 'ΔH = −500 J，ΔE = −700 J' },
        { id: 'c', text: 'ΔH = +500 J，ΔE = +300 J' },
        { id: 'd', text: 'ΔH = −700 J，ΔE = −500 J' }
      ],
      correctId: 'b',
      explanation: '定壓下 ΔH = q_P = −500 J；膨脹做功 w = −PΔV = −100.0 × 2.00 = −200 J；故 ΔE = q + w = −500 + (−200) = −700 J。'
    },
    {
      id: 'rev-q3',
      question: '【定壓 vs. 定容量熱】下列關於「咖啡杯熱量計」與「彈卡計」所對應的熱力學函數，配對何者正確？',
      options: [
        { id: 'a', text: '咖啡杯熱量計（定壓）→ ΔE；彈卡計（定容）→ ΔH' },
        { id: 'b', text: '咖啡杯熱量計（定容）→ ΔH；彈卡計（定壓）→ ΔE' },
        { id: 'c', text: '咖啡杯熱量計（定壓）→ ΔH；彈卡計（定容）→ ΔE' },
        { id: 'd', text: '兩者皆在定溫定壓下測得標準生成焓 ΔH°_f' }
      ],
      correctId: 'c',
      explanation: '咖啡杯熱量計敞口於大氣（定壓），測得 q_P = ΔH；彈卡計為剛性密封鋼筒（定容 ΔV = 0），測得 q_V = ΔE。'
    },
    {
      id: 'rev-q4',
      question: '【熱化學方程式 × 物態】已知 CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l) 的 ΔH = −890 kJ，且 H₂O(l) → H₂O(g) 的 ΔH = +44 kJ。則產生氣態水 CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g) 的 ΔH 為何？',
      options: [
        { id: 'a', text: '−978 kJ' },
        { id: 'b', text: '−934 kJ' },
        { id: 'c', text: '−846 kJ' },
        { id: 'd', text: '−802 kJ' }
      ],
      correctId: 'd',
      explanation: '利用黑斯定律加上 2 × [H₂O(l) → H₂O(g)]（+88 kJ），可得 ΔH = −890 + 88 = −802 kJ。'
    },
    {
      id: 'rev-q5',
      question: '【咖啡杯量熱計計算】將 50.0 g HCl(aq) 與 50.0 g NaOH(aq)（含 0.050 mol HCl 與 0.050 mol NaOH）於咖啡杯中混合，溶液溫度上升 6.5 °C。假設溶液比熱為 4.18 J/(g·°C)，此中和反應的莫耳焓變 ΔH 約為多少？',
      options: [
        { id: 'a', text: '−54.3 kJ/mol' },
        { id: 'b', text: '+54.3 kJ/mol' },
        { id: 'c', text: '−27.2 kJ/mol' },
        { id: 'd', text: '−2.72 kJ/mol' }
      ],
      correctId: 'a',
      explanation: '溶液總質量 100.0 g，q_soln = 4.18 × 100.0 × 6.5 = +2717 J = +2.717 kJ；故 q_rxn = −2.717 kJ，除以 0.050 mol 得 ΔH ≈ −54.3 kJ/mol。'
    },
    {
      id: 'rev-q6',
      question: '【黑斯定律多步組合】已知 (1) S(s) + O₂(g) → SO₂(g)，ΔH = −297 kJ；(2) 2 SO₂(g) + O₂(g) → 2 SO₃(g)，ΔH = −198 kJ。求 S(s) + ³⁄₂ O₂(g) → SO₃(g) 的 ΔH：',
      options: [
        { id: 'a', text: '−495 kJ' },
        { id: 'b', text: '−396 kJ' },
        { id: 'c', text: '−198 kJ' },
        { id: 'd', text: '+396 kJ' }
      ],
      correctId: 'b',
      explanation: '將 (1) 式加上 ½ × (2) 式（−99 kJ），中間物 SO₂(g) 抵銷，得 ΔH = −297 + (−99) = −396 kJ。'
    },
    {
      id: 'rev-q7',
      question: '【標準生成焓 × 黑斯定律】已知 C(graphite) + O₂(g) → CO₂(g) 的 ΔH° = −393.5 kJ，C(diamond) + O₂(g) → CO₂(g) 的 ΔH° = −395.4 kJ。則由石墨轉變成鑽石 C(graphite) → C(diamond) 的 ΔH° 為何？',
      options: [
        { id: 'a', text: '−1.9 kJ' },
        { id: 'b', text: '+1.9 kJ' },
        { id: 'c', text: '−788.9 kJ' },
        { id: 'd', text: '+788.9 kJ' }
      ],
      correctId: 'b',
      explanation: '反轉鑽石燃燒式（+395.4 kJ）並與石墨燃燒式（−393.5 kJ）相加，得 ΔH° = −393.5 + 395.4 = +1.9 kJ（鑽石的 ΔH°_f 為正值）。'
    },
    {
      id: 'rev-q8',
      question: '【生成焓 vs. 鍵能估算】在估算下列哪一個反應的反應焓時，「平均鍵能法」與「標準生成焓精確值」之間的偏差會最大？',
      options: [
        { id: 'a', text: 'CH₄(g) + Cl₂(g) → CH₃Cl(g) + HCl(g)' },
        { id: 'b', text: 'H₂(g) + Cl₂(g) → 2 HCl(g)' },
        { id: 'c', text: '2 H₂(g) + O₂(g) → 2 H₂O(g)' },
        { id: 'd', text: '2 H₂(g) + O₂(g) → 2 H₂O(l)' }
      ],
      correctId: 'd',
      explanation: '平均鍵能法僅適用於所有物種皆為氣態的反應；選項 d 產物為液態水 H₂O(l)，忽略了凝結放熱（約 −88 kJ），因此偏差最大。'
    },
    {
      id: 'rev-q9',
      question: '【彈卡計校正 × 燃料熱值】以 1.000 g 苯甲酸（燃燒熱 26.38 kJ/g）校正彈卡計時，溫度上升 4.857 °C。若改燃燒 1.00 g 某液態燃料使溫度上升 8.84 °C，該燃料的熱值（kJ/g）最接近何者？',
      options: [
        { id: 'a', text: '18 kJ/g（接近松木）' },
        { id: 'b', text: '31 kJ/g（接近無煙煤）' },
        { id: 'c', text: '48 kJ/g（接近汽油）' },
        { id: 'd', text: '142 kJ/g（接近氫氣）' }
      ],
      correctId: 'c',
      explanation: '先求總熱容量 C_cal = 26.38 ÷ 4.857 = 5.431 kJ/°C；再算燃料放熱 = 5.431 × 8.84 ≈ 48.0 kJ，即每克熱值約 48 kJ/g，接近汽油。'
    },
    {
      id: 'rev-q10',
      question: '【熱值單位換算 × 營養標示】某份餐盒總能量經量測為 1900 kJ，換算為包裝營養標示常用的大卡（Cal，1 Cal = 4.184 kJ）約為多少？',
      options: [
        { id: 'a', text: '190 Cal' },
        { id: 'b', text: '454 Cal' },
        { id: 'c', text: '795 Cal' },
        { id: 'd', text: '4540 Cal' }
      ],
      correctId: 'b',
      explanation: '1900 kJ ÷ 4.184 kJ/Cal ≈ 454 Cal（kcal）。注意大寫 Cal 與小寫 cal 相差 1000 倍。'
    }
  ]
}
