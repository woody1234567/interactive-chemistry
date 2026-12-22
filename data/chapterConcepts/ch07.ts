import type { ChapterConceptMap } from './types'

export const CH07_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 7,
  chapterKey: 'ch07',
  partLabel: 'Part II · Atomic Structure & Bonding · Chapter 7',
  titleZh: '元素的週期性質',
  subtitleEn: 'Periodic Properties of the Elements',
  introStory:
    '從手機裡的鋰離子電池、街燈的鈉黃光、煙火的紅綠焰色，到電腦晶片中的矽與守護地球的臭氧層，元素週期表不只是牆上的掛圖，而是一份由「質子數與有效核電荷」主導的物質密碼表。掌握幾個核心規則，就能預測原子大小、失得電子難易度與化學反應活潑性。',
  groups: [
    {
      id: 'periodic-sizes',
      labelZh: '一、週期律與原子／離子尺寸',
      labelEn: 'Periodic Law & Atomic/Ionic Sizes',
      descriptionZh: '理解原子序如何取代原子量重塑週期表，並用有效核電荷與遮蔽效應解釋原子半徑、分子鍵長與離子大小趨勢。',
      color: 'teal'
    },
    {
      id: 'energy-trends',
      labelZh: '二、游離能與電子親和力',
      labelEn: 'Ionization Energy & Electron Affinity',
      descriptionZh: '掌握原子失去與獲得電子時的能量變化、逐級游離能斷層、過渡金屬離子組態與軌域排斥導致的反常現象。',
      color: 'amber'
    },
    {
      id: 'element-families',
      labelZh: '三、族性趨勢與元素家族',
      labelEn: 'Group Trends & Element Families',
      descriptionZh: '串聯金屬性、氧化物酸鹼性與第 1、2、16、17、18 族代表性元素的巨觀物理性質與化學反應規律。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-periodic-history',
      badge: '7-1',
      groupId: 'periodic-sizes',
      titleZh: '週期表的誕生與原子序密碼',
      titleEn: 'Development of the Periodic Table & Atomic Number',
      summaryZh: '從門得列夫留空位預言「類矽（鍺）」到莫斯利 X 光實驗，認識為什麼質子數（Z）才是週期律真正的排列依據。',
      estimatedMinutes: 5,
      learnSectionId: 'ch07-c1-learn',
      practiceSectionId: 'ch07-c1-practice',
      flashcards: [
        {
          id: 'fc-mendeleev',
          termZh: '門得列夫週期律與空位預言',
          termEn: 'Mendeleev’s Periodic Law & Predictions',
          definition: '門得列夫堅持將化學性質相似的元素排在同一族，並大膽為尚未發現的元素留下空位，藉此精準預測新元素的密度、熔點與氧化物化學式。',
          example: '1871 年預言的「類矽（eka-silicon）」在 1886 年被發現為鍺（Ge），原子量、密度與氧化物 XO₂ 幾乎完全吻合。'
        },
        {
          id: 'fc-moseley',
          termZh: '莫斯利定律與原子序',
          termEn: 'Moseley’s Law & Atomic Number (Z)',
          definition: '1913 年莫斯利發現元素特徵 X 光頻率的平方根（√ν）與原子核質子數（原子序 Z）成嚴格線性關係，確立現代週期表應依 Z 而非原子量排列。',
          example: 'Ar（原子量 39.95，Z = 18）雖比 K（原子量 39.10，Z = 19）重，但依原子序排列時 Ar 正確位於鈍氣族、K 位於鹼金屬族。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '氬（Ar）的原子量（39.95）大於鉀（K，39.10），但在現代週期表中 Ar 卻排在 K 的前面。真正決定元素排列順序的物理量為何？',
          options: [
            { id: 'a', text: '元素的室溫密度' },
            { id: 'b', text: '原子核內的中子數' },
            { id: 'c', text: '原子核內的質子數（原子序 Z）' },
            { id: 'd', text: '元素被人類發現的年份' }
          ],
          correctId: 'c',
          explanation: '莫斯利的 X 光實驗證明元素的本質身份由原子核內的質子數（原子序 Z）決定：Ar 有 18 個質子，K 有 19 個質子，因此 Ar 必排在 K 之前，兩者化學性質也各自歸入鈍氣與鹼金屬族。'
        },
        {
          id: 'c1-q2',
          question: '門得列夫在建立早期週期表時，之所以能成功預言鍺（Ge，當時稱「類矽」）的密度與 GeO₂、GeCl₄ 組成，最關鍵的做法為何？',
          options: [
            { id: 'a', text: '只按照元素字母順序排列' },
            { id: 'b', text: '堅持將化學性質相似的元素置於同一縱行（族），並為缺漏處保留空位' },
            { id: 'c', text: '把所有非金屬全部獨立刪除' },
            { id: 'd', text: '利用質譜儀直接測出同位素含量' }
          ],
          correctId: 'b',
          explanation: '門得列夫以「族的相似性」為優先原則，不強行填滿表格而在矽下方留下空位，再利用鄰近同族元素的性質內插，精準預測了鍺（Ge）的原子量、密度、比熱與化合物化學式。'
        },
        {
          id: 'c1-q3',
          question: '根據莫斯利定律，特徵 X 光頻率的平方根（√ν）與原子序 Z 成線性正相關。若未知元素 X 發射的特徵 X 光波長比鐵（Fe，Z = 26）更短，下列推論何者正確？',
          options: [
            { id: 'a', text: 'X 的頻率較低，因此 Z 小於 26' },
            { id: 'b', text: 'X 的頻率較高，因此 Z 大於 26' },
            { id: 'c', text: 'X 的質子數必定與 Fe 相同' },
            { id: 'd', text: 'X 的波長與原子序完全無關' }
          ],
          correctId: 'b',
          explanation: '由 ν = c / λ 可知，波長 λ 越短代表頻率 ν 越高、√ν 越大；根據莫斯利直線關係，√ν 越大代表原子序 Z 越大，故 X 的 Z 必大於 26。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '定量計算 · 莫斯利 X 光直線鑑別未知元素',
          question: '已知光速 c = 2.998 × 10⁸ m/s。實驗測得氖（Ne，Z = 10）的特徵 X 光波長為 1461 pm，鋅（Zn，Z = 30）的特徵 X 光波長為 143.5 pm。\n(a) 請分別計算兩者的頻率平方根 √ν（以 10⁸ Hz½ 表示）。\n(b) 建立 √ν = m·Z + b 的線性關係，並求斜率 m 與截距 b。\n(c) 若某未知元素的特徵 X 光波長為 78.6 pm，請估算其原子序 Z 並判斷為何種元素（提示：1 pm = 10⁻¹² m）。',
          solution: [
            '1. 計算 √ν：Ne 的 ν = (2.998 × 10⁸) / (1461 × 10⁻¹²) = 2.052 × 10¹⁷ Hz → √ν = 4.53 × 10⁸ Hz½。',
            '2. Zn 的 ν = (2.998 × 10⁸) / (143.5 × 10⁻¹²) = 2.089 × 10¹⁸ Hz → √ν = 14.45 × 10⁸ Hz½。',
            '3. 建立直線方程式：斜率 m = (14.45 − 4.53) / (30 − 10) = 0.496 × 10⁸ Hz½ / Z；截距 b = 4.53 − 0.496 × 10 = −0.43 × 10⁸ Hz½。',
            '4. 預測未知元素：λ = 78.6 pm → ν = (2.998 × 10⁸) / (78.6 × 10⁻¹²) = 3.814 × 10¹⁸ Hz → √ν = 19.53 × 10⁸ Hz½。代入直線得 Z = (19.53 − (−0.43)) / 0.496 = 40.2 ≈ 40，即鋯（Zr，Z = 40）。'
          ]
        }
      ]
    },
    {
      slug: 'c2-zeff',
      badge: '7-2',
      groupId: 'periodic-sizes',
      titleZh: '有效核電荷與遮蔽效應',
      titleEn: 'Effective Nuclear Charge & Shielding',
      summaryZh: '用「燈泡與毛玻璃燈罩」類比理解 Z_eff = Z − S、史萊特遮蔽規則，以及 2s 軌域穿透 1s 核心層的能量效應。',
      estimatedMinutes: 6,
      learnSectionId: 'ch07-c2-learn',
      practiceSectionId: 'ch07-c2-practice',
      flashcards: [
        {
          id: 'fc-zeff',
          termZh: '有效核電荷',
          termEn: 'Effective Nuclear Charge (Z_eff)',
          definition: '多電子原子中，外層電子扣除內層與其他電子排斥遮蔽後，實際感受到的淨原子核吸引力（Z_eff = Z − S）。',
          example: '同週期由左到右核心電子數不變、質子數增加，故 Z_eff 穩定遞增。'
        },
        {
          id: 'fc-penetration',
          termZh: '軌域穿透效應',
          termEn: 'Orbital Penetration Effect',
          definition: '外層軌域的徑向機率分布深入內層核心電子區域、更靠近原子核的能力；穿透越強，受到的遮蔽越弱、有效核電荷越大、能量越低。',
          example: '2s 軌域具有靠近原子核的小內峰，能穿透 1s 核心層，因此多電子原子中能量 2s < 2p。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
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
          id: 'c2-q2',
          question: '從第 2 週期末端的氖（Ne，Z = 10）跨到第 3 週期開頭的鈉（Na，Z = 11）時，最外層價電子的有效核電荷（Z_eff）會發生什麼變化？',
          options: [
            { id: 'a', text: '穩定微幅上升，因為質子數多了 1 個' },
            { id: 'b', text: '完全維持不變' },
            { id: 'c', text: '出現劇烈驟降，因為 Na 的 3s¹ 電子多了整整一層 8 顆內層核心電子遮蔽' },
            { id: 'd', text: '驟降至零，原子核完全失去吸引力' }
          ],
          correctId: 'c',
          explanation: 'Ne 的價電子在 n = 2 層，只有 2 顆 1s 核心電子遮蔽；Na 的第 11 顆電子進入 n = 3 層，內層核心電子一口氣跳升到 10 顆（1s² 2s² 2p⁶），形成厚重的遮蔽「燈罩」，使 Z_eff 劇烈驟降。'
        },
        {
          id: 'c2-q3',
          question: '在多電子原子中，同處於 n = 2 主殼層的 2s 軌域能量為何比 2p 軌域更低？',
          options: [
            { id: 'a', text: '2s 軌域的電子質量比 2p 電子小' },
            { id: 'b', text: '2s 軌域的徑向機率分布有靠近原子核的小內峰，能穿透 1s 核心層感受到較高的 Z_eff' },
            { id: 'c', text: '2p 軌域無法容納自旋相反的電子' },
            { id: 'd', text: '原子核會排斥 2p 電子而吸引 2s 電子' }
          ],
          correctId: 'b',
          explanation: '雖然 2s 與 2p 都在 n = 2 層，但 2s 軌域在距核約 50 pm 以內仍有明顯的小機率內峰，能「穿透」1s 遮蔽層直接感受更強核引力，故 Z_eff(2s) > Z_eff(2p)、能量 2s < 2p。'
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
        }
      ]
    },
    {
      slug: 'c3-atomic-radii',
      badge: '7-3',
      groupId: 'periodic-sizes',
      titleZh: '原子半徑與分子鍵長預測',
      titleEn: 'Atomic Radii & Bond Length Estimation',
      summaryZh: '區分鍵結共價半徑與凡得瓦半徑，掌握主族原子尺寸週期趨勢，並利用半徑相加估算分子中的單鍵鍵長。',
      estimatedMinutes: 5,
      learnSectionId: 'ch07-c3-learn',
      practiceSectionId: 'ch07-c3-practice',
      flashcards: [
        {
          id: 'fc-bonding-radius',
          termZh: '鍵結原子半徑（共價半徑）',
          termEn: 'Bonding Atomic Radius',
          definition: '分子中兩相鄰成鍵原子的原子核距離的一半，通常小於非鍵結碰撞時的凡得瓦半徑。',
          example: 'I₂ 分子的核間距為 266 pm，因此碘的鍵結原子半徑為 133 pm。'
        },
        {
          id: 'fc-atomic-radius-trend',
          termZh: '原子半徑的週期與族性趨勢',
          termEn: 'Periodic Trends in Atomic Radius',
          definition: '主族元素在同一週期由左到右縮小（Z_eff 遞增，電子雲拉緊）；在同一族由上到下變大（主量子數 n 增加，電子層向外延伸）。',
          example: 'F (57 pm) < C (76 pm) < Li (128 pm) < Na (166 pm) < K (203 pm)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '關於同一元素的「鍵結原子半徑（共價半徑）」與「非鍵結（凡得瓦）半徑」之比較，下列何者正確？',
          options: [
            { id: 'a', text: '鍵結原子半徑一定大於凡得瓦半徑' },
            { id: 'b', text: '兩者在數值上完全相同' },
            { id: 'c', text: '鍵結原子半徑小於凡得瓦半徑，因為成鍵時兩原子的電子雲彼此重疊吸引而靠得更近' },
            { id: 'd', text: '非鍵結半徑只適用於金屬固體，不適用於分子' }
          ],
          correctId: 'c',
          explanation: '兩原子形成共價鍵時電子雲相互重疊並受到雙核吸引，核間距小於兩原子在氣體中碰撞反彈的非鍵結距離，因此鍵結原子半徑較小。'
        },
        {
          id: 'c3-q2',
          question: '下列哪一組元素的排列順序，符合「原子半徑由小到大」的週期表趨勢？',
          options: [
            { id: 'a', text: 'K < Na < Li < F' },
            { id: 'b', text: 'F < O < C < Si < Na' },
            { id: 'c', text: 'Si < C < O < F < Na' },
            { id: 'd', text: 'Na < Si < C < O < F' }
          ],
          correctId: 'b',
          explanation: '同週期左→右縮小，故第 2 週期 F < O < C；同族上→下變大，故 C < Si；而同在第 3 週期的 Na 位於最左端（Z_eff 最小），半徑最大，因此 F < O < C < Si < Na。'
        },
        {
          id: 'c3-q3',
          question: '已知鍵結原子半徑：C = 76 pm、Cl = 102 pm、P = 107 pm、Br = 120 pm。依半徑加成法估算，下列哪一個化學鍵的鍵長最長？',
          options: [
            { id: 'a', text: 'CCl₄ 中的 C—Cl 鍵' },
            { id: 'b', text: 'PCl₃ 中的 P—Cl 鍵' },
            { id: 'c', text: 'PBr₃ 中的 P—Br 鍵' },
            { id: 'd', text: 'CBr₄ 中的 C—Br 鍵' }
          ],
          correctId: 'c',
          explanation: '估算鍵長 d ≈ r_A + r_B：C—Cl = 76 + 102 = 178 pm；C—Br = 76 + 120 = 196 pm；P—Cl = 107 + 102 = 209 pm；P—Br = 107 + 120 = 227 pm（最長）。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '定量計算 · 鍵結原子半徑與分子鍵長誤差分析',
          question: '已知鍵結原子半徑如下：C = 76 pm、S = 105 pm、Cl = 102 pm、P = 107 pm、Br = 120 pm。\n(a) 請估算甲硫醇（CH₃SH）的 C—S 鍵、四氯化碳（CCl₄）的 C—Cl 鍵、三氯化磷（PCl₃）的 P—Cl 鍵與三溴化磷（PBr₃）的 P—Br 鍵之鍵長。\n(b) 已知上述四個鍵的實驗量測鍵長依序為 182 pm、177 pm、204 pm、222 pm。請計算各鍵估算值的相對誤差百分比（公式：(估算 − 實驗) / 實驗 × 100%），並說明為何簡單加成法通常能預測單鍵鍵長至數個 pm 內。',
          solution: [
            '1. C—S（CH₃SH）：估算 = 76 + 105 = 181 pm；相對誤差 = (181 − 182) / 182 × 100% = −0.55%。',
            '2. C—Cl（CCl₄）：估算 = 76 + 102 = 178 pm；相對誤差 = (178 − 177) / 177 × 100% = +0.56%。',
            '3. P—Cl（PCl₃）：估算 = 107 + 102 = 209 pm；相對誤差 = (209 − 204) / 204 × 100% = +2.45%。',
            '4. P—Br（PBr₃）：估算 = 107 + 120 = 227 pm；相對誤差 = (227 − 222) / 222 × 100% = +2.25%。',
            '5. 物理意義：共價單鍵中各元素原子核間距具有高度可加性，因此鍵結半徑加成法誤差皆在 2.5% 以內；微小偏差來自鍵的極性（靜電吸引使鍵略微縮短）與周圍取代基的空間環境差異。'
          ]
        }
      ]
    },
    {
      slug: 'c4-ionic-radii',
      badge: '7-4',
      groupId: 'periodic-sizes',
      titleZh: '離子半徑、等電子系列與鋰電池',
      titleEn: 'Ionic Radii, Isoelectronic Series & Li-Ion Batteries',
      summaryZh: '比較母原子與陰陽離子的體積劇變，精通等電子系列排序，並連結 Li⁺ 與 Na⁺ 在電極層間穿梭的電池材料挑戰。',
      estimatedMinutes: 6,
      learnSectionId: 'ch07-c4-learn',
      practiceSectionId: 'ch07-c4-practice',
      flashcards: [
        {
          id: 'fc-isoelectronic',
          termZh: '等電子系列',
          termEn: 'Isoelectronic Series',
          definition: '擁完全相同電子數目的一組離子或原子；在此系列中，核電荷（質子數）越大，半徑越小。',
          example: '10 電子系列半徑由大到小為：O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺。'
        },
        {
          id: 'fc-cation-anion-size',
          termZh: '陽離子縮小 vs. 陰離子膨脹',
          termEn: 'Cation Contraction vs. Anion Expansion',
          definition: '陽離子失去最外層電子使排斥減少（常少一整層殼層），故體積遠小於母原子；陰離子增加電子使電子雲排斥增強，故體積大於母原子。',
          example: 'Na (166 pm) → Na⁺ (116 pm)；Cl (102 pm) → Cl⁻ (167 pm)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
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
          id: 'c4-q2',
          question: '關於鐵（Fe）及其常見陽離子 Fe²⁺、Fe³⁺ 的半徑比較，下列何者正確？',
          options: [
            { id: 'a', text: 'Fe³⁺ > Fe²⁺ > Fe' },
            { id: 'b', text: 'Fe > Fe²⁺ > Fe³⁺' },
            { id: 'c', text: 'Fe²⁺ > Fe³⁺ > Fe' },
            { id: 'd', text: '三者質子數相同，因此半徑完全相同' }
          ],
          correctId: 'b',
          explanation: '三者質子數皆為 26，但電子數依次減少（26 → 24 → 23），電子間排斥力越來越小、剩餘電子承受的淨核引力增強，因此半徑 Fe > Fe²⁺ > Fe³⁺。'
        },
        {
          id: 'c4-q3',
          question: '為什麼現今手機與電動車普遍首選鋰離子（Li⁺，90 pm）而非儲量更豐富的鈉離子（Na⁺，116 pm）作為傳統石墨／層狀氧化物電池的載體？',
          options: [
            { id: 'a', text: 'Li⁺ 帶 2+ 電荷，傳輸速度是 Na⁺ 的兩倍' },
            { id: 'b', text: 'Li⁺ 半徑小且質量輕，能較順暢地嵌入與脫出電極晶格層間，造成的體積膨脹應力小' },
            { id: 'c', text: 'Na⁺ 無法通過電池的隔離膜，因為它不帶電荷' },
            { id: 'd', text: '鋰在地殼中的含量遠高於鈉' }
          ],
          correctId: 'b',
          explanation: 'Li⁺ 與 Na⁺ 皆帶 1+ 電荷，但 Li⁺ 半徑明顯較小且更輕盈，嵌入石墨與鈷酸鋰（LiCoO₂）層間時阻力與晶格應變較小，有利於高能量密度與長循環壽命。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '材料應用與定量比較 · Li⁺ 與 Na⁺ 離子體積膨脹效應',
          question: '已知 10 電子等電子系列中：O²⁻ (126 pm)、F⁻ (119 pm)、Na⁺ (116 pm)、Mg²⁺ (86 pm)、Al³⁺ (68 pm)；另知 Li⁺ 的離子半徑為 90 pm。\n(a) 解釋為何這五種 10 電子離子的半徑會由 O²⁻ 一路驟減至 Al³⁺（並註明各自質子數）。\n(b) 若將離子視為球體（V = 4/3 π r³），計算 Na⁺ 的半徑與體積分別比 Li⁺ 大多少百分比（或倍率）？並據此說明為何鈉離子電池較難直接沿用傳統鋰電池電極材料。',
          solution: [
            '1. 等電子系列分析：五者皆擁有相同的 10 顆電子（組態 1s² 2s² 2p⁶），但質子數依序為 O²⁻ (8p⁺) < F⁻ (9p⁺) < Na⁺ (11p⁺) < Mg²⁺ (12p⁺) < Al³⁺ (13p⁺)。原子核正電荷越強，對相同數量電子雲的向內吸引力越大，半徑便從 126 pm 大幅縮減至 68 pm。',
            '2. 半徑差異計算：(116 − 90) / 90 × 100% = +28.9%（半徑比值 116 / 90 ≈ 1.29）。',
            '3. 球體體積倍率：V(Na⁺) / V(Li⁺) = (116 / 90)³ = (1.289)³ ≈ 2.14 倍（體積增加約 114%）。',
            '4. 電池材料影響：充放電過程中若反覆有體積超過兩倍大的離子擠進擠出傳統石墨與鈷酸鋰層間，會導致嚴重的晶格膨脹、應力破裂與擴散阻力上升，因此鈉離子電池必須開發層間距更大的新型電極材料（例如硬碳或普魯士藍類化合物）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-ionization-energy',
      badge: '7-5',
      groupId: 'energy-trends',
      titleZh: '游離能、逐級躍升與離子組態',
      titleEn: 'Ionization Energy & Ion Electron Configurations',
      summaryZh: '理解第一游離能趨勢與 Be→B、N→O 反常現象，透過逐級游離能斷層判斷價電子數，並熟練過渡金屬陽離子組態規則。',
      estimatedMinutes: 6,
      learnSectionId: 'ch07-c5-learn',
      practiceSectionId: 'ch07-c5-practice',
      flashcards: [
        {
          id: 'fc-ionization-energy',
          termZh: '游離能',
          termEn: 'Ionization Energy (I₁, I₂, …)',
          definition: '從孤立氣態原子或離子的基態中移除一顆電子所需的最小能量，恆為吸熱（正值）。移除內層核心電子時會出現劇烈躍升。',
          example: 'Na 的 I₁ = 496 kJ/mol，但移除核心電子的 I₂ 暴增至 4562 kJ/mol。'
        },
        {
          id: 'fc-cation-config-rule',
          termZh: '陽離子電子組態移除順序',
          termEn: 'Cation Electron Removal Rule',
          definition: '中性原子形成陽離子時，電子必定先從主量子數 n 最大的軌域移除；若同一 n 層有多個副殼層，則先移除角動量量子數 l 較高的副殼層（如 p 先於 s）。',
          example: 'Fe ([Ar] 4s² 3d⁶) 先失去 4s² 形成 Fe²⁺ ([Ar] 3d⁶)，再失去 1 顆 3d 形成 Fe³⁺ ([Ar] 3d⁵)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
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
          id: 'c5-q2',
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
          id: 'c5-q3',
          question: '某第 3 週期主族元素 X 的逐級游離能（kJ/mol）如下：I₁ = 738、I₂ = 1451、I₃ = 7733。請問 X 最可能是哪一個元素？',
          options: [
            { id: 'a', text: 'Na（第 1 族）' },
            { id: 'b', text: 'Mg（第 2 族）' },
            { id: 'c', text: 'Al（第 13 族）' },
            { id: 'd', text: 'Si（第 14 族）' }
          ],
          correctId: 'b',
          explanation: '從 I₂ (1451) 跳升至 I₃ (7733) 暴增超過 5.3 倍，代表前兩顆是容易移除的外層價電子，第 3 顆已觸及穩定的內層核心電子（[Ne] 核心），因此 X 具有 2 顆價電子，為第 2 族的鎂（Mg）。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '數據判讀與組態演練 · 逐級游離能斷層與離子電子組態',
          question: '(a) 某第 3 週期元素 X 的逐級游離能（kJ/mol）為：I₁ = 786、I₂ = 1577、I₃ = 3232、I₄ = 4356、I₅ = 16091。請計算相鄰兩級游離能的比值（Iₙ₊₁ / Iₙ），找出最大躍升位置，並判斷 X 的價電子數與元素名稱。\n(b) 請寫出 Co³⁺（Co，Z = 27，[Ar] 4s² 3d⁷）與 Sn²⁺（Sn，Z = 50，[Kr] 5s² 4d¹⁰ 5p²）的基態電子組態，並說明兩者的電子移除優先原則。',
          solution: [
            '1. 相鄰比值計算：I₂/I₁ = 1577/786 = 2.01；I₃/I₂ = 3232/1577 = 2.05；I₄/I₃ = 4356/3232 = 1.35；I₅/I₄ = 16091/4356 = 3.69（最大躍升）。',
            '2. 元素判斷：在移除第 4 顆後能量劇烈暴增，代表 X 只有 4 顆價電子，第 5 顆觸及內層 [Ne] 核心電子；因此第 3 週期擁有 4 顆價電子的元素 X 為矽（Si，[Ne] 3s² 3p²）。',
            '3. Co³⁺ 電子組態：依「先移除最大主量子數 n」規則，Co 先移除兩顆 4s 電子再移除一顆 3d 電子，得 [Ar] 3d⁶。',
            '4. Sn²⁺ 電子組態：最大主量子數 n = 5 同時含 5s 與 5p，故先移除角動量量子數 l 較高的兩顆 5p 電子，保留 5s²，得 [Kr] 5s² 4d¹⁰。'
          ]
        }
      ]
    },
    {
      slug: 'c6-electron-affinity',
      badge: '7-6',
      groupId: 'energy-trends',
      titleZh: '電子親和力與正負符號解密',
      titleEn: 'Electron Affinity & Sign Conventions',
      summaryZh: '釐清 EA 正負號代表的放熱與穩定度意義，破解第 15 族與 F vs. Cl 的反常現象，並連結游離能的鏡像關係。',
      estimatedMinutes: 5,
      learnSectionId: 'ch07-c6-learn',
      practiceSectionId: 'ch07-c6-practice',
      flashcards: [
        {
          id: 'fc-electron-affinity',
          termZh: '電子親和力',
          termEn: 'Electron Affinity (EA)',
          definition: '氣態原子獲得一顆電子形成陰離子時的能量變化。負值代表放熱且陰離子穩定；正值代表吸熱且陰離子不穩定。',
          example: 'Cl 的 EA = −349 kJ/mol（高度穩定）；鈍氣 Ar 的 EA > 0（不形成 Ar⁻）。'
        },
        {
          id: 'fc-ea-ie-mirror',
          termZh: '電子親和力與游離能的鏡像關係',
          termEn: 'EA–IE Mirror Relationship',
          definition: '氣態陰離子 X⁻(g) 移除一顆電子變回中性原子 X(g) 的反應，恰好是原子獲得電子的逆反應，因此 I₁(X⁻) = −EA(X)。',
          example: 'Cl(g) 的 EA = −349 kJ/mol；則 Cl⁻(g) → Cl(g) + e⁻ 的游離能為 +349 kJ/mol。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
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
          id: 'c6-q2',
          question: '氟（F）在週期表右上角且原子半徑比氯（Cl）小，但氯的電子親和力（−349 kJ/mol）卻比氟（−328 kJ/mol）更負（更放熱），最主要原因為何？',
          options: [
            { id: 'a', text: '氟原子只有 1s 軌域能容納電子' },
            { id: 'b', text: '氟的 2p 軌域體積極小，電子雲擁擠，加入額外電子時產生的電子間排斥力大於氯的 3p 軌域' },
            { id: 'c', text: '氯是金屬，比非金屬氟更喜歡得電子' },
            { id: 'd', text: '氟原子核不帶正電' }
          ],
          correctId: 'b',
          explanation: '第二週期元素（如 F、O）的 2p 軌域空間非常緊密，新增電子必須承受強烈的電子—電子排斥力；第三週期 Cl 的 3p 軌域空間較寬鬆，因此 Cl 成為全週期表電子親和力最負（最放熱）的元素。'
        },
        {
          id: 'c6-q3',
          question: '已知氯原子的電子親和力 EA(Cl) = −349 kJ/mol。請問氣態氯離子失去一顆電子的反應 Cl⁻(g) → Cl(g) + e⁻ 之能量變化 ΔE 為多少？',
          options: [
            { id: 'a', text: '−349 kJ/mol' },
            { id: 'b', text: '+349 kJ/mol' },
            { id: 'c', text: '+1251 kJ/mol' },
            { id: 'd', text: '−1251 kJ/mol' }
          ],
          correctId: 'b',
          explanation: 'Cl⁻(g) → Cl(g) + e⁻ 正好是 Cl(g) + e⁻ → Cl⁻(g) 的逆反應，因此能量大小相等、符號相反，必須吸收 +349 kJ/mol 才能將電子移回中性氯原子。'
        }
      ],
      problems: [
        {
          id: 'prob-kh-energy',
          label: '游離能與電子親和力 · 氫化鉀（KH）的離子本質',
          question: '鉀金屬與氫氣反應生成固態氫化鉀（KH）。已知氣態第一游離能 I₁(K) = 419 kJ/mol、I₁(H) = 1312 kJ/mol；電子親和力 EA(K) = −48 kJ/mol、EA(H) = −73 kJ/mol。請計算以下兩個氣態電子轉移過程的能量變化，並說明為何 KH 中含有 K⁺ 與 H⁻ 而非 K⁻ 與 H⁺：\n(a) K(g) + H(g) → K⁺(g) + H⁻(g)\n(b) K(g) + H(g) → K⁻(g) + H⁺(g)',
          solution: [
            '1. 反應 (a) 生成 K⁺ 與 H⁻：需吸收 K 的第一游離能，並加上 H 的電子親和力：ΔE(a) = I₁(K) + EA(H) = 419 + (−73) = +346 kJ/mol。',
            '2. 反應 (b) 生成 K⁻ 與 H⁺：需吸收 H 的第一游離能，並加上 K 的電子親和力：ΔE(b) = I₁(H) + EA(K) = 1312 + (−48) = +1264 kJ/mol。',
            '3. 比較兩者：雖然氣態中兩者皆需吸熱（後續形成固態晶格時會釋放龐大晶格能補償），但生成 K⁺ + H⁻ 所需的能量遠低於 K⁻ + H⁺（相差超過 900 kJ/mol）！這正是氫遇上低游離能鹼金屬時會搶走電子形成氫負離子（H⁻）的根本熱力學原因。'
          ]
        }
      ]
    },
    {
      slug: 'c7-metals-oxides',
      badge: '7-7',
      groupId: 'element-families',
      titleZh: '金屬、非金屬與氧化物酸鹼性',
      titleEn: 'Metals, Nonmetals, Metalloids & Oxides',
      summaryZh: '掌握金屬性週期趨勢、類金屬半導體摻雜特性，並學會判別鹼性金屬氧化物與酸性非金屬氧化物的水溶液與中和反應。',
      estimatedMinutes: 5,
      learnSectionId: 'ch07-c7-learn',
      practiceSectionId: 'ch07-c7-practice',
      flashcards: [
        {
          id: 'fc-metallic-character',
          termZh: '金屬性',
          termEn: 'Metallic Character',
          definition: '元素表現金屬物理與化學性質（低游離能、易失電子成陽離子、氧化物呈鹼性）的傾向；在週期表上左下最強、右上最弱。',
          example: '第 14 族由上到下從非金屬 C → 類金屬 Si/Ge → 金屬 Sn/Pb，金屬性顯著增強。'
        },
        {
          id: 'fc-metalloids',
          termZh: '類金屬與半導體摻雜',
          termEn: 'Metalloids & Semiconductors',
          definition: '位於金屬與非金屬階梯邊界的元素（如 Si、Ge），外觀具微弱光澤但質脆；透過加入微量摻雜劑可精準調控導電度，是晶片的核心材料。',
          example: '矽（Si）在純態時導電性介於導體與絕緣體之間，摻雜後可製成電晶體與積體電路。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '將固態氧化鎳（NiO，不溶於水）與乾冰（CO₂）分別進行酸鹼測試，下列敘述何者正確？',
          options: [
            { id: 'a', text: 'NiO 不溶於水，因此也不會與強酸反應' },
            { id: 'b', text: 'NiO 屬於鹼性金屬氧化物，能溶於稀硝酸生成 Ni(NO₃)₂ 與水；CO₂ 溶於水則形成酸性碳酸溶液' },
            { id: 'c', text: 'CO₂ 是非金屬氧化物，溶於水會使溴瑞香草酚藍指示劑變藍' },
            { id: 'd', text: '兩者皆只會與強鹼 NaOH 反應' }
          ],
          correctId: 'b',
          explanation: '金屬氧化物（即使不溶於水如 NiO）仍具鹼性，能與酸反應生成鹽和水；非金屬氧化物（如 CO₂）呈酸性，溶於水形成 H₂CO₃ 使指示劑轉黃。'
        },
        {
          id: 'c7-q2',
          question: '關於元素週期表中「金屬性（Metallic Character）」的變化趨勢，下列哪一組排列是由「金屬性最弱 → 最強」？',
          options: [
            { id: 'a', text: 'Na < Mg < Al < P' },
            { id: 'b', text: 'P < Al < Mg < Na' },
            { id: 'c', text: 'Ba < Ca < Mg < Be' },
            { id: 'd', text: 'Cs < K < Na < Li' }
          ],
          correctId: 'b',
          explanation: '金屬性由右到左增強、由上到下增強（與第一游離能相反）。同在第 3 週期由右到左依序為 P（非金屬） < Al < Mg < Na（金屬性最強）。'
        },
        {
          id: 'c7-q3',
          question: '將十氧化四磷（P₄O₁₀）與氧化鈣（CaO）分別加入含有溴瑞香草酚藍指示劑的純水中，會發生下列何種現象？',
          options: [
            { id: 'a', text: '兩者皆呈深藍色（鹼性）' },
            { id: 'b', text: 'P₄O₁₀ 生成 H₃PO₄ 使指示劑轉黃；CaO 生成 Ca(OH)₂ 使指示劑轉藍' },
            { id: 'c', text: 'P₄O₁₀ 生成 Ca(OH)₂ 轉藍；CaO 生成酸性溶液轉黃' },
            { id: 'd', text: '兩者皆不溶於水且指示劑不變色' }
          ],
          correctId: 'b',
          explanation: 'P₄O₁₀ 為非金屬氧化物，與水反應 P₄O₁₀ + 6 H₂O → 4 H₃PO₄ 呈酸性（轉黃）；CaO 為金屬氧化物，與水反應 CaO + H₂O → Ca(OH)₂ 呈鹼性（轉藍）。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '實驗鑑別與化學計量 · 未知氧化物酸鹼分析與 NiO 酸溶',
          question: '實驗桌上有三個未貼標籤的試樣：CaO(s)、NiO(s) 與 SO₂(g)。\n(a) 請設計一套僅使用「純水 + 溴瑞香草酚藍指示劑（酸黃／鹼藍）」與「稀硝酸 HNO₃(aq)」的步驟，將三者明確區分出來。\n(b) 已知 NiO 與硝酸反應方程式為 NiO(s) + 2 HNO₃(aq) → Ni(NO₃)₂(aq) + H₂O(l)。若欲完全溶解 7.47 g NiO（Ni = 58.69、O = 16.00 g/mol），至少需要 2.0 M HNO₃ 溶液多少 mL？',
          solution: [
            '1. 水溶與指示劑測試：將三樣品分別導入或投入含溴瑞香草酚藍指示劑的純水中。SO₂(g) 為酸性非金屬氧化物，溶水生成 H₂SO₃ 使指示劑轉黃；CaO(s) 為可溶鹼性金屬氧化物，溶水生成 Ca(OH)₂ 使指示劑呈深藍；NiO(s) 不溶於純水，燒杯底部沉積綠色固體。',
            '2. 確認 NiO 鹼性：於含不溶綠色固體的燒杯中加入稀 HNO₃(aq)，固體溶解並生成綠色 Ni(NO₃)₂ 水溶液與水，證明其為鹼性金屬氧化物。',
            '3. NiO 莫耳數：M(NiO) = 58.69 + 16.00 = 74.69 g/mol → n(NiO) = 7.47 / 74.69 = 0.1000 mol。',
            '4. 所需 HNO₃ 體積：依係數比 1 : 2，需 n(HNO₃) = 2 × 0.1000 = 0.2000 mol → V = n / C = 0.2000 mol / 2.0 mol·L⁻¹ = 0.100 L = 100 mL。'
          ]
        }
      ]
    },
    {
      slug: 'c8-group-1-2',
      badge: '7-8',
      groupId: 'element-families',
      titleZh: '第 1 族與第 2 族金屬趨勢',
      titleEn: 'Group 1 & Group 2 Metals Trends',
      summaryZh: '比較鹼金屬與鹼土金屬的熔點、游離能、遇水反應劇烈度、特殊氧氣產物（過氧化物／超氧化物）及焰色反應。',
      estimatedMinutes: 5,
      learnSectionId: 'ch07-c8-learn',
      practiceSectionId: 'ch07-c8-practice',
      flashcards: [
        {
          id: 'fc-superoxide',
          termZh: '過氧化物與超氧化物',
          termEn: 'Peroxide (O₂²⁻) & Superoxide (O₂⁻)',
          definition: '較重的鹼金屬與氧氣反應時生成的特殊氧陰離子化合物；超氧化鉀（KO₂）能吸收 CO₂ 並釋放 O₂。',
          example: 'Na 與 O₂ 生成 Na₂O₂（過氧化物）；K、Rb、Cs 與 O₂ 生成 KO₂ 等超氧化物。'
        },
        {
          id: 'fc-alkali-earth-trends',
          termZh: '鹼金屬與鹼土金屬的活潑性與焰色',
          termEn: 'Group 1 & 2 Reactivity & Flame Tests',
          definition: '同族由上到下原子半徑變大、I₁ 降低，失電子愈容易，遇水反應愈劇烈；高溫激發價電子回落基態時會釋放特定波長的焰色光。',
          example: '焰色：Li 深紅、Na 亮黃（589 nm）、K 淡紫、Ca 磚紅、Sr 亮紅、Ba 黃綠。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '將鋰（Li）、鈉（Na）、鉀（K）三種鹼金屬分別置於充足的氧氣（O₂）中燃燒，其主要產物依序為何？',
          options: [
            { id: 'a', text: 'Li₂O、Na₂O、K₂O' },
            { id: 'b', text: 'Li₂O、Na₂O₂、KO₂' },
            { id: 'c', text: 'LiO₂、Na₂O₂、K₂O' },
            { id: 'd', text: 'Li₂O₂、NaO₂、K₂O' }
          ],
          correctId: 'b',
          explanation: '鹼金屬隨原子序增加，離子半徑變大更能穩定體積較大的氧陰離子：Li 生成正常氧化物 Li₂O（O²⁻），Na 主要生成過氧化物 Na₂O₂（O₂²⁻），K、Rb、Cs 則生成超氧化物 MO₂（O₂⁻）。'
        },
        {
          id: 'c8-q2',
          question: '關於第 2 族鹼土金屬（Be、Mg、Ca、Sr、Ba）與水反應的劇烈程度比較，下列敘述何者正確？',
          options: [
            { id: 'a', text: 'Be 遇冷水會立刻劇烈爆炸' },
            { id: 'b', text: 'Mg 與冷水反應極慢，但可與高溫水蒸氣反應生成 MgO 與 H₂' },
            { id: 'c', text: 'Ca、Sr、Ba 皆不與冷水反應' },
            { id: 'd', text: '同族由上到下第一游離能升高，故遇水反應越來越慢' }
          ],
          correctId: 'b',
          explanation: '第 2 族由上到下 I₁ 遞減、活性遞增：Be 即使紅熱也不與水反應；Mg 僅與水蒸氣反應；Ca、Sr、Ba 則可與室溫冷水反應且愈往下愈劇烈。'
        },
        {
          id: 'c8-q3',
          question: '在焰色試驗中，含鈉（Na）鹽類會發出鮮明的 589 nm 亮黃色火焰，其背後的微觀發光機制為何？',
          options: [
            { id: 'a', text: '原子核分裂釋放出的伽瑪射線' },
            { id: 'b', text: '高溫將價電子激發至高能階（如 3p），當電子跌回低能階（3s）時釋放特定波長的可見光光子' },
            { id: 'c', text: '鈉金屬與氮氣化合直接發出黃色煙霧' },
            { id: 'd', text: '電子永久脫離原子並吸收了黃色光' }
          ],
          correctId: 'b',
          explanation: '焰色光譜是原子發射光譜：熱能使價電子躍遷至激發態，電子回到基態時將能階差以特定波長的可見光釋出（如鈉的 3p → 3s 躍遷對應 589 nm 黃光）。'
        }
      ],
      problems: [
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
    },
    {
      slug: 'c9-nonmetals',
      badge: '7-9',
      groupId: 'element-families',
      titleZh: '代表性非金屬家族趨勢',
      titleEn: 'Hydrogen, Oxygen Group, Halogens & Noble Gases',
      summaryZh: '認識氫的雙重身分、氧族同素異形體（O₂/O₃/S₈）、鹵素三態與密度劇變，以及氙（Xe）如何打破鈍氣的「惰性神話」。',
      estimatedMinutes: 5,
      learnSectionId: 'ch07-c9-learn',
      practiceSectionId: 'ch07-c9-practice',
      flashcards: [
        {
          id: 'fc-allotropes',
          termZh: '同素異形體',
          termEn: 'Allotropes',
          definition: '由同一種元素組成、但原子排列或分子結構不同的多種單質形式，具有截然不同的物理與化學性質。',
          example: '氧氣（O₂）與臭氧（O₃）；鑽石與石墨；黃色八員環硫（S₈）。'
        },
        {
          id: 'fc-hydrogen-dual',
          termZh: '氫的非金屬本質與雙重角色',
          termEn: 'Dual Nature of Hydrogen',
          definition: '氫雖常列於第 1 族上方（1s¹），但第一游離能極高（1312 kJ/mol），是非金屬：與非金屬共用電子形成共價分子，與活潑金屬反應則奪電子形成 H⁻ 氫化物。',
          example: '½ H₂ + ½ Cl₂ → HCl（共價分子）；2 Na + H₂ → 2 NaH（含 H⁻ 離子）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '氫（H）雖然電子組態為 1s¹ 且常畫在第 1 族上方，但化學家仍將它歸類為非金屬。下列哪一項證據最能支持此結論？',
          options: [
            { id: 'a', text: '氫在室溫下具金屬光澤且導電良好' },
            { id: 'b', text: '氫的第一游離能極高（1312 kJ/mol），與非金屬形成共價分子（如 HCl），且遇鹼金屬會搶電子形成 H⁻' },
            { id: 'c', text: '氫遇水會劇烈反應生成強鹼 NaOH' },
            { id: 'd', text: '氫原子的半徑比銫（Cs）更大' }
          ],
          correctId: 'b',
          explanation: '氫的 I₁ 遠高於所有金屬，不會輕易完全失電子成裸露陽離子氣體；與氯共用電子成 HCl，遇低游離能鹼金屬則形成氫負離子 H⁻（如 NaH），表現出典型的非金屬行為。'
        },
        {
          id: 'c9-q2',
          question: '室溫下液態溴（Br₂，3.12 g/cm³）的密度約為氣態氯（Cl₂，3.12 g/L）的 1000 倍。造成如此巨大差異的最主要原因為何？',
          options: [
            { id: 'a', text: '溴原子的原子核質量是氯原子的 1000 倍' },
            { id: 'b', text: '室溫下發生了相態劇變：Cl₂ 是分子間距極大的氣體，而 Br₂ 是分子緊密堆積的液體' },
            { id: 'c', text: '溴分子在液態中會解離成單原子金屬' },
            { id: 'd', text: '氯氣是離子化合物，而溴是共價網狀固體' }
          ],
          correctId: 'b',
          explanation: '單一 Br₂ 分子的質量僅為 Cl₂ 的約 2.25 倍，真正造成 1000 倍密度差距的原因是氣體與液體之間的體積堆積差異（1 g/cm³ = 1000 g/L）。'
        },
        {
          id: 'c9-q3',
          question: '第 18 族鈍氣過去被認為完全不會反應，但 1962 年科學家成功合成了首個氙（Xe）化合物，之後也能直接以 Xe 與 F₂ 製備 XeF₂、XeF₄、XeF₆。為什麼 Xe 比 He、Ne、Ar 更容易發生反應？',
          options: [
            { id: 'a', text: 'Xe 只有 2 顆價電子，不是八隅體' },
            { id: 'b', text: 'Xe 的原子半徑較大、價電子受核束縛較弱，第一游離能（1170 kJ/mol）已低到足以被強氧化劑奪走電子' },
            { id: 'c', text: 'Xe 在室溫下是活潑的鹼金屬固體' },
            { id: 'd', text: 'Xe 的電子親和力是所有元素中最負的' }
          ],
          correctId: 'b',
          explanation: '沿第 18 族由上到下，原子半徑增大、第一游離能驟降（He 2372 → Ne 2081 → Ar 1521 → Xe 1170 kJ/mol），使 Xe 足以被 F₂ 或 PtF₆ 等極強氧化劑氧化形成穩定氟化物。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '綜合分析 · 臭氧熱力學與鹵素密度／莫耳體積比較',
          question: '(a) 氧的兩種同素異形體可依 3 O₂(g) → 2 O₃(g)（ΔH° = +284.6 kJ）相互轉化。請計算生成 1.00 mol 臭氧 O₃(g) 需吸收多少 kJ 熱量，並判斷常溫下 O₂ 與 O₃ 何者熱力學較穩定、何者氧化力較強？\n(b) 已知室溫下 Cl₂(g) 莫耳質量 70.90 g/mol、密度 3.12 g/L；Br₂(l) 莫耳質量 159.80 g/mol、密度 3.12 g/cm³（= 3120 g/L）。請分別計算兩者的莫耳體積（以 L/mol 表示），並說明相態如何造成 1000 倍的密度差異。',
          solution: [
            '1. 臭氧生成熱：方程式產生 2 mol O₃ 吸收 284.6 kJ，故每生成 1.00 mol O₃ 需吸收 ΔH° = 284.6 / 2 = +142.3 kJ。',
            '2. 穩定度比較：由於 O₂ 轉化為 O₃ 為強吸熱過程，代表 O₃ 的能量高於 O₂，因此常溫下 O₂ 熱力學較穩定；O₃ 不穩定且容易釋放氧原子，氧化力強於 O₂。',
            '3. Cl₂(g) 莫耳體積：Vₘ(Cl₂) = 70.90 g/mol ÷ 3.12 g/L = 22.7 L/mol。',
            '4. Br₂(l) 莫耳體積：Vₘ(Br₂) = 159.80 g/mol ÷ 3120 g/L = 0.0512 L/mol（51.2 cm³/mol）。',
            '5. 結論：兩者單分子質量僅差約 2.25 倍，但氣態 Cl₂ 的莫耳體積約為液態 Br₂ 的 444 倍，正是「分子間距劇烈縮小（氣態 → 液態）」主導了密度暴增 1000 倍的結果。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch07-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '結合莫斯利定律與原子半徑趨勢，下列哪一組同週期元素是依「原子序由小到大」且同時「鍵結原子半徑由大到小」排列正確？',
      options: [
        { id: 'a', text: 'F, O, N, C' },
        { id: 'b', text: 'Li, Be, B, C, N, O, F' },
        { id: 'c', text: 'Na, K, Rb, Cs' },
        { id: 'd', text: 'Cl, S, P, Si' }
      ],
      correctId: 'b',
      explanation: '第 2 週期 Li(Z=3) → F(Z=9) 依序遞增原子序，核心電子維持 2 顆不變而 Z_eff 遞增，因此鍵結原子半徑穩定由大縮小（128 pm → 57 pm）。'
    },
    {
      id: 'rev-q2',
      question: '以史萊特規則（同層 0.35、n−1 層 0.85、更內層 1.00）估算第 16 族的氧（O，Z = 8，1s² 2s² 2p⁴）與硫（S，Z = 16，1s² 2s² 2p⁶ 3s² 3p⁴）最外層價電子的 Z_eff，結果依序為何？',
      options: [
        { id: 'a', text: 'O：6.00+，S：6.00+' },
        { id: 'b', text: 'O：4.55+，S：5.45+' },
        { id: 'c', text: 'O：5.45+，S：4.55+' },
        { id: 'd', text: 'O：3.25+，S：4.80+' }
      ],
      correctId: 'b',
      explanation: 'O 有 6 顆 n = 2 價電子與 2 顆 n = 1 核心電子：S = 5×0.35 + 2×0.85 = 3.45 → Z_eff = 8 − 3.45 = 4.55+。S 有 6 顆 n = 3 價電子、8 顆 n = 2 次外層與 2 顆 n = 1 內層：S = 5×0.35 + 8×0.85 + 2×1.00 = 10.55 → Z_eff = 16 − 10.55 = 5.45+。'
    },
    {
      id: 'rev-q3',
      question: '已知鍵結原子半徑：C = 76 pm、S = 105 pm、H = 31 pm。請問甲硫醇（CH₃SH）分子中的 C—S 鍵估算鍵長與「實際 C—H 鍵（約 110 pm）」相比，下列何者正確？',
      options: [
        { id: 'a', text: 'C—S 估算鍵長為 181 pm，顯著長於 C—H 鍵' },
        { id: 'b', text: 'C—S 估算鍵長為 107 pm，短於 C—H 鍵' },
        { id: 'c', text: 'C—S 估算鍵長為 29 pm，幾乎重合' },
        { id: 'd', text: '凡得瓦半徑相加一定等於共價鍵長' }
      ],
      correctId: 'a',
      explanation: 'd(C—S) ≈ r(C) + r(S) = 76 + 105 = 181 pm（實驗值 182 pm），明顯長於小體積氫原子形成的 C—H 鍵（估算 107 pm、實驗 110 pm）。'
    },
    {
      id: 'rev-q4',
      question: '將常見離子分為 10 電子與 18 電子等電子系列後，下列哪一個半徑大小關係完全正確？',
      options: [
        { id: 'a', text: 'Na⁺ > F⁻ > O²⁻' },
        { id: 'b', text: 'Al³⁺ > Mg²⁺ > Na⁺' },
        { id: 'c', text: 'O²⁻ > F⁻ > Na⁺ 且 S²⁻ > Cl⁻ > K⁺' },
        { id: 'd', text: 'Li⁺（90 pm）> Na⁺（116 pm）' }
      ],
      correctId: 'c',
      explanation: '10 電子系列質子數 O(8) < F(9) < Na(11)，故 O²⁻ > F⁻ > Na⁺；18 電子系列質子數 S(16) < Cl(17) < K(19)，故 S²⁻ > Cl⁻ > K⁺。'
    },
    {
      id: 'rev-q5',
      question: '第 2 週期與第 3 週期的第一游離能曲線上，同時出現「Be → B（降）、Mg → Al（降）」以及「N → O（降）、P → S（降）」兩類局部反常。兩類反常各自對應的軌域原因依序為何？',
      options: [
        { id: 'a', text: '前者是進入穿透力較弱的 np 軌域；後者是 np⁴ 開始出現成對電子排斥力' },
        { id: 'b', text: '前者是電子填進 3d 軌域；後者是核內中子數減少' },
        { id: 'c', text: '兩者皆是因為進入新的主量子數殼層' },
        { id: 'd', text: '前者是成對電子排斥；後者是穿透力較弱的 ns 軌域' }
      ],
      correctId: 'a',
      explanation: '第 2 → 13 族（Be→B、Mg→Al）新電子進入能量較高、穿透較弱的 np 軌域；第 15 → 16 族（N→O、P→S）則是由半滿 np³ 進入 np⁴，被迫同軌域配對產生額外排斥力。'
    },
    {
      id: 'rev-q6',
      question: '某第 3 週期元素 Y 的逐級游離能（kJ/mol）為 I₁ = 578、I₂ = 1817、I₃ = 2745、I₄ = 11577；已知它常見的離子具 [Ne] 鈍氣組態。請問 Y 的符號與離子電子組態為何？',
      options: [
        { id: 'a', text: 'Mg，Mg²⁺ = [Ne]' },
        { id: 'b', text: 'Al，Al³⁺ = [Ne]' },
        { id: 'c', text: 'Si，Si⁴⁺ = [Ne]' },
        { id: 'd', text: 'Fe，Fe³⁺ = [Ar] 3d⁵' }
      ],
      correctId: 'b',
      explanation: '最大躍升出現在 I₃ (2745) → I₄ (11577)（超過 4.2 倍），代表 Y 有 3 顆價電子，為第 3 週期的鋁（Al，[Ne] 3s² 3p¹），失去 3 顆價電子後形成 Al³⁺（[Ne]）。'
    },
    {
      id: 'rev-q7',
      question: '已知氣態第一游離能 I₁(Na) = 496 kJ/mol、I₁(Li) = 520 kJ/mol；電子親和力 EA(Cl) = −349 kJ/mol、EA(F) = −328 kJ/mol。比較以下兩個氣態單電子轉移反應的 ΔE，何者正確？',
      options: [
        { id: 'a', text: 'Na(g) + Cl(g) → Na⁺(g) + Cl⁻(g) 所需能量（+147 kJ/mol）低於 Li(g) + F(g) → Li⁺(g) + F⁻(g)（+192 kJ/mol）' },
        { id: 'b', text: '兩者在氣態下都是劇烈放熱反應' },
        { id: 'c', text: 'Li + F 只需 +147 kJ/mol，Na + Cl 需 +192 kJ/mol' },
        { id: 'd', text: 'EA 為負值代表 Cl⁻ 不穩定' }
      ],
      correctId: 'a',
      explanation: 'ΔE(Na + Cl) = I₁(Na) + EA(Cl) = 496 + (−349) = +147 kJ/mol；ΔE(Li + F) = I₁(Li) + EA(F) = 520 + (−328) = +192 kJ/mol。兩者在氣態皆需吸熱，真正驅動固態鹽類生成的是後續釋放的龐大晶格能。'
    },
    {
      id: 'rev-q8',
      question: '將常見氧化物 Na₂O、CaO、SO₂ 與 P₄O₁₀ 依其水溶液酸鹼性分類，下列哪一組判斷正確？',
      options: [
        { id: 'a', text: '全部都是鹼性氧化物' },
        { id: 'b', text: 'Na₂O 與 CaO 為鹼性金屬氧化物；SO₂ 與 P₄O₁₀ 為酸性非金屬氧化物' },
        { id: 'c', text: 'Na₂O 為酸性氧化物；SO₂ 為鹼性氧化物' },
        { id: 'd', text: 'P₄O₁₀ 溶於水會產生 OH⁻ 使指示劑變藍' }
      ],
      correctId: 'b',
      explanation: '週期表左側的金屬氧化物多為離子固體，溶水產生 OH⁻ 呈鹼性（如 Na₂O、CaO）；右側的非金屬氧化物多為分子化合物，溶水形成含氧酸呈酸性（如 SO₂ → H₂SO₃、P₄O₁₀ → H₃PO₄）。'
    },
    {
      id: 'rev-q9',
      question: '關於鹼金屬（第 1 族）與鹼土金屬（第 2 族）的敘述，下列何者「全部正確」？',
      options: [
        { id: 'a', text: '鹼金屬遇水生成 H₂ 與強鹼，且 Li₂O、Na₂O₂、KO₂ 分別屬於氧化物、過氧化物、超氧化物' },
        { id: 'b', text: 'K 與冷水反應比 Li 溫和，焰色為亮黃色' },
        { id: 'c', text: 'KO₂ 與 CO₂ 反應只消耗 O₂ 而不產生 O₂' },
        { id: 'd', text: 'Be 遇冷水會立刻著火燃燒，Ca 與水不反應' }
      ],
      correctId: 'a',
      explanation: '第 1 族由上到下活潑性增強（Li < Na < K），燃燒時依半徑增大依序生成氧化物 Li₂O、過氧化物 Na₂O₂ 與超氧化物 KO₂（可用於呼吸器吸收 CO₂ 產氧）。'
    },
    {
      id: 'rev-q10',
      question: '下列關於非金屬元素（氫、氧族、鹵素與鈍氣）的綜合敘述，何者正確？',
      options: [
        { id: 'a', text: 'O₂ 與 O₃ 是同一元素的同位素，且常溫下 O₃ 比 O₂ 更穩定' },
        { id: 'b', text: 'HCl、HBr、HI 與 HF 在水中全部都是強酸' },
        { id: 'c', text: '氫具有雙重非金屬性格（可形成 HCl 與 H⁻）；O₂ 與 O₃ 為同素異形體；Br₂ 為室溫液態；Xe 可與 F₂ 反應' },
        { id: 'd', text: '所有鈍氣（包含 Xe 與 Rn）的第一游離能都高於氟，絕對無法形成化合物' }
      ],
      correctId: 'c',
      explanation: 'O₂ 與 O₃ 是同素異形體（不是同位素）且 O₂ 較穩定；鹵化氫中 HF 為弱酸；氫具非金屬性格、Br₂ 為室溫唯一液態非金屬、Xe 的 I₁ (1170 kJ/mol) 低到足以與 F₂ 形成氟化物，故選 (c)。'
    }
  ]
}
