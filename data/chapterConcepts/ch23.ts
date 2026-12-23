import type { ChapterConceptMap } from './types'

export const CH23_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 23,
  chapterKey: 'ch23',
  partLabel: 'Part V · Nuclear, Descriptive & Biological · Chapter 23',
  titleZh: '過渡金屬與配位化學',
  subtitleEn: 'Transition Metals and Coordination Chemistry',
  introStory:
    '人類血液因含鐵的血紅素而鮮紅，章魚與鱟卻因含銅的血藍蛋白而流著藍色血液；同一批氯化鈷氨結晶會呈紫、綠、橘不同色彩，紅寶石與祖母綠裡都只摻了微量的鉻離子卻一紅一綠。本章將帶你走進 d 軌域的世界，揭開過渡金屬氧化態、磁性、配位鍵、螯合效應、異構物與晶場理論（Crystal-Field Theory）如何譜寫出色彩繽紛的配位化學。',
  groups: [
    {
      id: 'g1-metals-complexes',
      labelZh: '過渡金屬本質與配位基礎',
      labelEn: 'Transition Metals & Complex Fundamentals',
      descriptionZh: '從週期趨勢、鑭系收縮與五大固體磁性，進入配位錯合物的維爾納理論與幾何構型。',
      color: 'teal'
    },
    {
      id: 'g2-ligands-isomers',
      labelZh: '配體、螯合效應、命名與異構物',
      labelEn: 'Ligands, Chelation, Nomenclature & Isomerism',
      descriptionZh: '理解多牙螯合劑的熵增穩定性、系統命名規則、構造與幾何異構物，以及手性旋光現象。',
      color: 'amber'
    },
    {
      id: 'g3-color-cft',
      labelZh: '顏色、磁性與晶場理論',
      labelEn: 'Color, Magnetism & Crystal-Field Theory',
      descriptionZh: '結合互補色環與吸收光譜，運用晶場分裂與光譜化學序列解釋錯合物色彩、高低自旋與電荷轉移躍遷。',
      color: 'emerald'
    }
  ],
  concepts: [
    // =========================================================================
    // 23-1
    // =========================================================================
    {
      slug: 'c1-transition-metal-trends',
      badge: '23-1',
      groupId: 'g1-metals-complexes',
      titleZh: '過渡金屬的週期性質與鑭系收縮',
      titleEn: 'Physical Trends, Oxidation States & Lanthanide Contraction',
      summaryZh: '分析第 4 週期金屬半徑、氧化態變化與「先失 s 電子、再失 d 電子」規則，理解第 5 與第 6 週期半徑相近的鑭系收縮成因。',
      estimatedMinutes: 7,
      learnSectionId: 'ch23-c1-learn',
      practiceSectionId: 'ch23-c1-practice',
      flashcards: [
        {
          id: 'ch23-fc-1',
          termZh: '鑭系收縮',
          termEn: 'Lanthanide Contraction',
          definition: '第 6 週期過渡金屬之前填入 14 個 4f 電子，因 f 電子屏蔽效應弱、有效核電荷持續升高，使原子半徑顯著收縮，恰好抵銷新增電子層帶來的膨脹，導致第 5 與第 6 週期同族金屬半徑極為接近。',
          example: 'Zr（160 pm）與 Hf（159 pm）、Nb（146 pm）與 Ta（146 pm）在自然界總是一起出現且難以分離。'
        },
        {
          id: 'ch23-fc-2',
          termZh: 'd 電子游離規則',
          termEn: 'Ionization Order of Transition Metals',
          definition: '過渡金屬形成陽離子時，必定先失去最外層的 ns 電子，之後才逐步失去 (n−1)d 電子。',
          example: 'Fe 為 [Ar] 3d⁶ 4s²，氧化成 Fe²⁺ 為 [Ar] 3d⁶，再進一步氧化成 Fe³⁺ 為 [Ar] 3d⁵。'
        },
        {
          id: 'ch23-fc-3',
          termZh: '多重氧化態趨勢',
          termEn: 'Variable Oxidation States',
          definition: '從 Sc 到 Mn，最高氧化態由 +3 遞增至 +7（等于 4s + 3d 電子總數）；過了 Mn 之後因有效核電荷增大，d 電子愈趨近核心電子，最高氧化態隨之下降。',
          example: '第 5、6 週期較大的 4d/5d 軌域可達更高氧化態，例如 RuO₄ 與 OsO₄ 中的 +8 價。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '鐵原子（Fe）的基態電子組態為 [Ar] 3d⁶ 4s²。請問 Fe²⁺ 與 Fe³⁺ 的電子組態依序為何？',
          options: [
            { id: 'a', text: '[Ar] 3d⁴ 4s² 與 [Ar] 3d³ 4s²' },
            { id: 'b', text: '[Ar] 3d⁶ 與 [Ar] 3d⁵' },
            { id: 'c', text: '[Ar] 3d⁵ 4s¹ 與 [Ar] 3d⁴ 4s¹' },
            { id: 'd', text: '[Ar] 3d⁴ 4s² 與 [Ar] 3d⁵' }
          ],
          correctId: 'b',
          explanation: '過渡金屬游離時永遠先失去能量上較外層的 4s 電子。Fe 失去兩個 4s 電子得 Fe²⁺（[Ar] 3d⁶），再失去一個 3d 電子得 Fe³⁺（[Ar] 3d⁵）。'
        },
        {
          id: 'c1-q2',
          question: '為何第 5 週期的鋯（Zr）與第 6 週期的鉿（Hf）具有幾乎相同的原子半徑與化學性質？',
          options: [
            { id: 'a', text: '兩者具有相同的質子數' },
            { id: 'b', text: '兩者都只填滿 3d 軌域' },
            { id: 'c', text: '鑭系元素填入 4f 軌域引起鑭系收縮，抵銷主量子數增加的影響' },
            { id: 'd', text: 'Hf 失去外層 6s 電子形成較小半徑的穩定合金' }
          ],
          correctId: 'c',
          explanation: '4f 電子的屏蔽效果很差，導致經過鑭系元素後有效核電荷大增並產生鑭系收縮，使第 6 週期過渡金屬半徑幾乎等同第 5 週期同族元素。'
        },
        {
          id: 'c1-q3',
          question: '在第 4 週期過渡金屬中，哪一個元素的最高常見氧化態達到最大值 +7？',
          options: [
            { id: 'a', text: 'Cr（第 6 族）' },
            { id: 'b', text: 'Mn（第 7 族）' },
            { id: 'c', text: 'Fe（第 8 族）' },
            { id: 'd', text: 'Zn（第 12 族）' }
          ],
          correctId: 'b',
          explanation: '從 Sc（+3）到 Mn（+7），最高氧化態等於 4s 與 3d 價電子總數；過了 Mn 之後 d 電子被原子核束縛得更緊，難以全部游離。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-1',
          label: '寫出過渡金屬離子的基態組態與未成對 d 電子數',
          question: '寫出以下化合物中過渡金屬離子的氧化態、電子組態及 3d/4d 價電子數：(a) CuO、(b) Cu₂O、(c) V₂O₅、(d) MnO。',
          solution: [
            '步驟 1：(a) CuO 中 O 為 −2，故 Cu 為 +2。Cu 原為 [Ar] 3d¹⁰ 4s¹，先失 4s¹ 再失 1 個 3d 電子 → Cu²⁺：[Ar] 3d⁹（9 個 3d 電子）。',
            '步驟 2：(b) Cu₂O 中 Cu 為 +1，失去 4s¹ → Cu⁺：[Ar] 3d¹⁰（10 個 3d 電子，全滿且抗磁）。',
            '步驟 3：(c) V₂O₅ 中 V 為 +5。V 原為 [Ar] 3d³ 4s²，失去全部 5 個價電子 → V⁵⁺：[Ar]（0 個 3d 電子）。',
            '步驟 4：(d) MnO 中 Mn 為 +2。Mn 原為 [Ar] 3d⁵ 4s²，失去兩個 4s 電子 → Mn²⁺：[Ar] 3d⁵（5 個 3d 電子）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-2
    // =========================================================================
    {
      slug: 'c2-solid-magnetism',
      badge: '23-2',
      groupId: 'g1-metals-complexes',
      titleZh: '固體磁性與居禮溫度',
      titleEn: 'Magnetism in Transition Metals & Curie Temperature',
      summaryZh: '比較反磁、順磁、鐵磁、反鐵磁與亞鐵磁材料的微觀自旋排列，並觀察熱運動超過居禮／尼爾溫度後的相轉變。',
      estimatedMinutes: 6,
      learnSectionId: 'ch23-c2-learn',
      practiceSectionId: 'ch23-c2-practice',
      flashcards: [
        {
          id: 'ch23-fc-4',
          termZh: '鐵磁性與永久磁鐵',
          termEn: 'Ferromagnetism',
          definition: '鄰近原子上的未成對電子自旋彼此耦合並同向平行排列，即使移除外加磁場仍能維持磁化狀態，形成永久磁鐵。',
          example: '純過渡金屬中只有 Fe、Co、Ni 具有鐵磁性；強力合金包括 Nd₂Fe₁₄B 與 SmCo₅。'
        },
        {
          id: 'ch23-fc-5',
          termZh: '反鐵磁性 vs 亞鐵磁性',
          termEn: 'Antiferromagnetism vs Ferrimagnetism',
          definition: '兩者相鄰自旋皆呈反平行排列；反鐵磁性的正反磁矩完全抵銷（淨磁矩為零），亞鐵磁性因不同離子自旋數或位點數目不等而無法完全抵銷，仍具強磁性。',
          example: 'MnO 與 Fe₂O₃ 為反鐵磁性；磁鐵礦 Fe₃O₄ 含不等量 Fe²⁺ 與 Fe³⁺ 位點，屬亞鐵磁性。'
        },
        {
          id: 'ch23-fc-6',
          termZh: '居禮溫度／尼爾溫度',
          termEn: 'Curie / Néel Temperature (Tc / Tn)',
          definition: '當加熱超過臨界溫度時，熱能足以打亂有序的自旋耦合，使鐵磁與亞鐵磁體（超過 Tc）或反鐵磁體（超過 Tn）全數轉變為順磁性。',
          example: '鎳（Ni）的居禮溫度為 354 °C，加熱超過此溫度便會脫離永久磁鐵。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '將被磁鐵吸住的鎳製迴紋針以火焰加熱至 400 °C 後突然掉落，最合理的化學物理原因為何？',
          options: [
            { id: 'a', text: '鎳在高溫下轉變成反磁性的 Zn 合金' },
            { id: 'b', text: '溫度超過鎳的居禮溫度（354 °C），熱能打破自旋同向耦合而轉為順磁性' },
            { id: 'c', text: '高溫導致鎳原子失去所有 3d 電子' },
            { id: 'd', text: '磁鐵本身的磁場完全被空氣遮蔽' }
          ],
          correctId: 'b',
          explanation: '鎳的居禮溫度 Tc = 354 °C；超過此溫度後，熱擾動克服鄰近未成對電子的平行耦合作用，鐵磁性轉變為僅微弱受磁場吸引的順磁性，因此迴紋針因重力掉落。'
        },
        {
          id: 'c2-q2',
          question: '下列哪一種磁性材料「不能」用來製造永久磁鐵？',
          options: [
            { id: 'a', text: '鐵磁性材料（如 Nd₂Fe₁₄B）' },
            { id: 'b', text: '亞鐵磁性材料（如 Fe₃O₄）' },
            { id: 'c', text: '反鐵磁性材料（如 MnO）' },
            { id: 'd', text: '鐵磁性合金（如 SmCo₅）' }
          ],
          correctId: 'c',
          explanation: '反鐵磁性材料中相鄰電子的自旋方向相反且大小完全相等，淨磁矩為零，無法維持永久磁化。'
        },
        {
          id: 'c2-q3',
          question: '根據 TiCl₄ 中鈦的氧化態判斷，你預期 TiCl₄ 會呈現何種磁性？',
          options: [
            { id: 'a', text: '順磁性，因 Ti 有 2 個未成對電子' },
            { id: 'b', text: '鐵磁性，因含第 4 週期過渡金屬' },
            { id: 'c', text: '反磁性，因 Ti⁴⁺ 為 [Ar] 3d⁰ 無未成對電子' },
            { id: 'd', text: '亞鐵磁性，因氯離子與鈦離子磁矩不等' }
          ],
          correctId: 'c',
          explanation: 'TiCl₄ 中 Ti 為 +4 價（失去 4s² 與 3d² 全部價電子），成為 [Ar] 組態且所有電子成對，因此為反磁性。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-2',
          label: '辨別磁鐵礦與赤鐵礦的磁性差異',
          question: '鐵的兩種重要氧化物為赤鐵礦（Fe₂O₃）與磁鐵礦（Fe₃O₄）。(a) 寫出其中鐵的氧化態；(b) 說明為何其中一種為反鐵磁性，另一種為亞鐵磁性。',
          solution: [
            '步驟 1：(a) Fe₂O₃ 中每個 Fe 為 +3 價（Fe³⁺，3d⁵）；Fe₃O₄ 可寫為 FeO·Fe₂O₃，同時含有 Fe²⁺（3d⁶，1 個）與 Fe³⁺（3d⁵，2 個），平均氧化態為 +8/3。',
            '步驟 2：(b) Fe₂O₃ 中所有鐵離子皆為相同的 Fe³⁺，若晶格中反向排列，磁矩完全抵銷，因此為反鐵磁性。',
            '步驟 3：Fe₃O₄ 中同時存在磁矩不同的 Fe²⁺（4 個未成對電子）與 Fe³⁺（5 個未成對電子），且分別位於不同晶格位點，反向排列後無法完全抵銷，因此表現出亞鐵磁性（具有淨磁矩，可被磁鐵強烈吸引）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-3
    // =========================================================================
    {
      slug: 'c3-complex-structure-werner',
      badge: '23-3',
      groupId: 'g1-metals-complexes',
      titleZh: '配位錯合物、維爾納理論與幾何構型',
      titleEn: "Coordination Spheres, Werner's Theory & Geometries",
      summaryZh: '透過沉澱與電導度實驗區分內外配位圈，學會計算金屬氧化態與配位數，並認識線性、四面體、平面四方形與八面體幾何。',
      estimatedMinutes: 7,
      learnSectionId: 'ch23-c3-learn',
      practiceSectionId: 'ch23-c3-practice',
      flashcards: [
        {
          id: 'ch23-fc-7',
          termZh: '主價數與副價數（維爾納理論）',
          termEn: 'Primary & Secondary Valence',
          definition: '主價數即中心金屬的氧化態；副價數即直接鍵結於金屬上的配體原子數，稱為配位數（Coordination Number）。配位圈內的物種以方括號 [ ] 標示且在水中不易解離。',
          example: '[Co(NH₃)₅Cl]Cl₂ 中 Co 主價數為 +3，副價數（配位數）為 6；外層只有 2 個 Cl⁻ 會與 Ag⁺ 沉澱。'
        },
        {
          id: 'ch23-fc-8',
          termZh: '金屬–配體鍵結本質',
          termEn: 'Lewis Acid–Base Interaction',
          definition: '配體帶有未共用電子對，作為路易斯鹼（電子對予體）；過渡金屬離子有空價軌域，作為路易斯酸（電子對受體），兩者形成配位共價鍵。',
          example: 'Ag⁺(aq) + 2 NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq)（配位數 2，線性幾何）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '將 1 mol 的 RhCl₃·4NH₃ 溶於水後加入過量 AgNO₃(aq)，實驗測得產生 1 mol AgCl(s) 沉澱。此錯合物的正確寫法為何？',
          options: [
            { id: 'a', text: '[Rh(NH₃)₄Cl₃]' },
            { id: 'b', text: '[Rh(NH₃)₄Cl₂]Cl' },
            { id: 'c', text: '[Rh(NH₃)₄Cl]Cl₂' },
            { id: 'd', text: '[Rh(NH₃)₄]Cl₃' }
          ],
          correctId: 'b',
          explanation: '只有位於配位圈外的游離 Cl⁻ 才能與 Ag⁺ 反應產生 AgCl 沉澱。沉澱量為 1 mol 代表圈外只有 1 個 Cl⁻，其餘 2 個 Cl⁻ 與 4 個 NH₃ 都在配位圈內，配位數為 6。'
        },
        {
          id: 'c3-q2',
          question: '請問錯合物 [Rh(NH₃)₅Cl](NO₃)₂ 中，中心金屬銠（Rh）的氧化態為何？',
          options: [
            { id: 'a', text: '+1' },
            { id: 'b', text: '+2' },
            { id: 'c', text: '+3' },
            { id: 'd', text: '+4' }
          ],
          correctId: 'c',
          explanation: 'NH₃ 為電中性（0），Cl⁻ 為 −1，2 個 NO₃⁻ 共 −2。電中性規則：x + 5(0) + (−1) + 2(−1) = 0 → x = +3。'
        },
        {
          id: 'c3-q3',
          question: '下列哪一組金屬離子在配位數為 4 時，特別偏好「平面四方形（square planar）」幾何構型？',
          options: [
            { id: 'a', text: 'd⁰ 離子（如 Ti⁴⁺）' },
            { id: 'b', text: 'd⁵ 離子（如 Fe³⁺）' },
            { id: 'c', text: 'd⁸ 離子（如 Pt²⁺、Pd²⁺、Au³⁺）' },
            { id: 'd', text: 'd¹⁰ 離子（如 Zn²⁺）' }
          ],
          correctId: 'c',
          explanation: '第 5、6 週期的 d⁸ 過渡金屬離子（如 Pd²⁺、Pt²⁺、Au³⁺）幾乎一律形成平面四方形配位幾何，因為空出的 dx²−y² 軌域能大幅穩定能量。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-3',
          label: '以莫耳電導度判定 Pt(IV) 錯合物的配位圈結構',
          question: '已知 0.050 M 的 NaCl（1:1 型，2 個離子）與 BaCl₂（1:2 型，3 個離子）莫耳電導度分別約為 107 與 197 ohm⁻¹。實驗測得 Pt(NH₃)₄Cl₄ 與 Pt(NH₃)₂Cl₄ 的 0.050 M 莫耳電導度分別為 228 與 0 ohm⁻¹。寫出兩者的現代配位化學式並求 Pt 配位數。',
          solution: [
            '步驟 1：Pt(NH₃)₄Cl₄ 的莫耳電導度為 228 ohm⁻¹，與 1:2 型電解質（3 個離子）相符，代表配位圈外有 2 個游離 Cl⁻，圈內有 4 個 NH₃ 與 2 個 Cl⁻ → [Pt(NH₃)₄Cl₂]Cl₂。',
            '步驟 2：Pt(NH₃)₂Cl₄ 的莫耳電導度為 0 ohm⁻¹，表示它在水中不解離成離子，是電中性錯分子 → [Pt(NH₃)₂Cl₄]。',
            '步驟 3：兩者配位圈內皆包含 6 個配體（4+2 與 2+4），因此 Pt(IV) 的配位數均為 6（八面體幾何）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-4
    // =========================================================================
    {
      slug: 'c4-ligands-chelate-effect',
      badge: '23-4',
      groupId: 'g2-ligands-isomers',
      titleZh: '常見配體、螯合效應與生物錯合物',
      titleEn: 'Common Ligands, Chelate Effect & Bioinorganic Complexes',
      summaryZh: '認識單牙、雙牙與多牙配體，從熵增熱力學理解螯合效應，並連結硬水處理、EDTA 解毒、血紅素 CO 中毒與葉綠素。',
      estimatedMinutes: 7,
      learnSectionId: 'ch23-c4-learn',
      practiceSectionId: 'ch23-c4-practice',
      flashcards: [
        {
          id: 'ch23-fc-9',
          termZh: '螯合劑／多牙配體',
          termEn: 'Chelating Agent / Polydentate Ligand',
          definition: '具有兩個或以上予體原子（donor atoms）、能同時「像蟹爪一樣」抓取同一個中心金屬離子的配體。常見如雙牙 en、ox²⁻、bipy、o-phen，四牙紫質環，以及六牙 EDTA⁴⁻。',
          example: 'EDTA⁴⁻ 以 2 個 N 與 4 個 O 共 6 個予體原子包覆 Pb²⁺ 或 Ca²⁺，常用於重金屬解毒與硬水測定。'
        },
        {
          id: 'ch23-fc-10',
          termZh: '螯合效應',
          termEn: 'Chelate Effect',
          definition: '與結構類似的單牙配體相比，雙牙或多牙螯合配體所形成的錯合物平衡常數（Kf）大幅增加。核心熱力學驅動力是置換時溶液總粒子數上升，產生有利的正熵變（ΔS° > 0）。',
          example: '[Ni(en)₃]²⁺ 的 Kf（6.8×10¹⁷）比 [Ni(NH₃)₆]²⁺（1.2×10⁹）高出超過 10⁸ 倍。'
        },
        {
          id: 'ch23-fc-11',
          termZh: '紫質錯合物',
          termEn: 'Porphyrin Complexes',
          definition: '由具四個氮予體原子的平面共軛大環（porphine 衍生物）鎖住金屬離子所構成的重要生物分子。',
          example: '血紅素（heme）中心為 Fe²⁺，負責攜帶 O₂；葉綠素（chlorophyll）中心為 Mg²⁺，負責吸收紅藍光進行光合作用。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '已知 Co³⁺ 的配位數在所有錯合物中幾乎皆為 6。請問碳酸根離子 CO₃²⁻ 在 [Co(NH₃)₄(CO₃)]⁺ 中扮演何種配體？',
          options: [
            { id: 'a', text: '單牙配體（monodentate）' },
            { id: 'b', text: '雙牙配體（bidentate）' },
            { id: 'c', text: '三牙配體（tridentate）' },
            { id: 'd', text: '六牙配體（hexadentate）' }
          ],
          correctId: 'b',
          explanation: '4 個 NH₃ 佔去 4 個配位位置，為了達到配位數 6，CO₃²⁻ 必須同時以兩個氧原子佔據剩餘的 2 個位置，屬於雙牙配體。'
        },
        {
          id: 'c4-q2',
          question: '在 [Cu(H₂O)₄]²⁺ + en ⇌ [Cu(H₂O)₂(en)]²⁺ + 2 H₂O 反應中，螯合效應得以顯著提高平衡常數的最主要熱力學因素為何？',
          options: [
            { id: 'a', text: '反應為強烈吸熱（ΔH° > 0）' },
            { id: 'b', text: '反應後自由粒子數由 2 增為 3，造成顯著正熵變（ΔS° > 0）' },
            { id: 'c', text: '水分子與 Cu²⁺ 之間完全沒有靜電引力' },
            { id: 'd', text: 'en 帶有多重負電荷形成離子晶格' }
          ],
          correctId: 'b',
          explanation: '1 個雙牙 en 可替換 2 個 H₂O 分子，使反應物總莫耳數由 2 增加至產物的 3，熵值明顯增加，使 ΔG° = ΔH° − TΔS° 變得更負。'
        },
        {
          id: 'c4-q3',
          question: '為何吸入少量一氧化碳（CO）即可導致嚴重缺氧中毒？',
          options: [
            { id: 'a', text: 'CO 會直接氧化葉綠素中的 Mg²⁺' },
            { id: 'b', text: 'CO 與血紅素 Fe²⁺ 的平衡結合常數約為 O₂ 的 210 倍，會大量置換氧氣' },
            { id: 'c', text: 'CO 是極弱場配體，會讓紅血球破裂' },
            { id: 'd', text: 'CO 會將血紅素中的 Fe²⁺ 沉澱為固體鐵' }
          ],
          correctId: 'b',
          explanation: 'CO 與血紅素（Hb）結合形成 COHb 的親和力遠高於 O₂，即使空氣僅含 0.1% CO，長時間暴露也會使約一半以上的血紅素喪失攜氧能力。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-4',
          label: '硬水 Ca²⁺ 與 Mg²⁺ 的 EDTA 螯合滴定定量',
          question: '取 0.100 L 硬水樣品以 0.0104 M EDTA⁴⁻ 滴定測得 Ca²⁺ 與 Mg²⁺ 總量需 31.5 mL。另取 0.100 L 同樣品先沉澱去除 Ca²⁺ 後，僅滴定 Mg²⁺ 需 18.7 mL EDTA⁴⁻。求原水中 Mg²⁺ 與 Ca²⁺ 的濃度（mg/L）。（原子量：Mg = 24.31，Ca = 40.08）',
          solution: [
            '步驟 1：EDTA⁴⁻ 與兩種離子皆以 1:1 反應。Mg²⁺ 莫耳數 = 0.0187 L × 0.0104 mol/L = 1.945 × 10⁻⁴ mol。',
            '步驟 2：[Mg²⁺] = (1.945 × 10⁻⁴ mol × 24.31 g/mol × 1000 mg/g) / 0.100 L ≈ 47.3 mg/L。',
            '步驟 3：Ca²⁺ 消耗體積 = 31.5 − 18.7 = 12.8 mL。Ca²⁺ 莫耳數 = 0.0128 L × 0.0104 mol/L = 1.331 × 10⁻⁴ mol。',
            '步驟 4：[Ca²⁺] = (1.331 × 10⁻⁴ mol × 40.08 g/mol × 1000 mg/g) / 0.100 L ≈ 53.4 mg/L。'
          ]
        },
        {
          id: 'ch23-prob-5',
          label: '以 ΔG° 估算 CO 置換血紅素上 O₂ 的平衡常數',
          question: '在 298 K 血液環境下，Hb + O₂ → HbO₂ 的 ΔG° ≈ −70 kJ/mol，Hb + CO → HbCO 的 ΔG° ≈ −80 kJ/mol。試估算反應 HbO₂ + CO ⇌ HbCO + O₂ 的平衡常數 K。（R = 8.314 J/(mol·K)）',
          solution: [
            '步驟 1：運用黑斯定律，將第二式減去第一式得 ΔG° = (−80) − (−70) = −10 kJ/mol = −10,000 J/mol。',
            '步驟 2：代入 ΔG° = −RT ln K → ln K = 10,000 / (8.314 × 298) ≈ 4.036。',
            '步驟 3：K = e^(4.036) ≈ 57，顯示即使僅用粗略熱力學估算，平衡仍顯著偏向毒性碳氧血紅素 HbCO。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-5
    // =========================================================================
    {
      slug: 'c5-coordination-nomenclature',
      badge: '23-5',
      groupId: 'g2-ligands-isomers',
      titleZh: '配位化合物系統命名法',
      titleEn: 'Systematic Nomenclature of Coordination Compounds',
      summaryZh: '掌握配體英文字母排序、前綴（di-/bis-）、陰離子 -ido 與特殊名（ammine/aqua/carbonyl）及錯陰離子 -ate 命名規則。',
      estimatedMinutes: 7,
      learnSectionId: 'ch23-c5-learn',
      practiceSectionId: 'ch23-c5-practice',
      flashcards: [
        {
          id: 'ch23-fc-12',
          termZh: '配體命名規則（IUPAC）',
          termEn: 'Ligand Naming Rules',
          definition: '配體置於金屬名稱之前並按英文字母排序（忽略 di-、tri-、bis-、tris- 等數量前綴）。陰離子配體通常以 -ido 結尾（如 chlorido、cyanido），中性配體常沿用分子名，但 NH₃ 為 ammine、H₂O 為 aqua、CO 為 carbonyl。',
          example: '[Co(NH₃)₅Cl]²⁺ 寫作 pentaamminechloridocobalt(III)，因為 ammine 的 a 在 chlorido 的 c 之前。'
        },
        {
          id: 'ch23-fc-13',
          termZh: '錯陰離子 -ate 字尾與羅馬數字',
          termEn: 'Anionic Complex Suffix (-ate)',
          definition: '當配位錯離子帶淨負電荷時，中心金屬英文名稱結尾改為 -ate（部分金屬如 Fe 使用拉丁詞根 ferrate），並在括號內以羅馬數字標明氧化態（0 價則標示 (0)）。',
          example: 'K₄[Fe(CN)₆] 命名為 potassium hexacyanidoferrate(II)；K₄[Ni(CN)₄] 命名為 potassium tetracyanidonickelate(0)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '請問化合物 [Rh(NH₃)₄Cl₂]Cl 的正確系統命名為何？',
          options: [
            { id: 'a', text: 'rhodium(III) tetraamminedichlorido chloride' },
            { id: 'b', text: 'tetraammoniadichloridorhodium(III) chloride' },
            { id: 'c', text: 'tetraamminedichloridorhodium(III) chloride' },
            { id: 'd', text: 'tetraamminedichloridorhodium(II) chloride' }
          ],
          correctId: 'c',
          explanation: 'NH₃ 在配位化學中拼作 ammine（兩個 m），且字母順序先於 chlorido；Rh 氧化態為 +3，陽離子先命名、外層陰離子 chloride 置後。'
        },
        {
          id: 'c5-q2',
          question: '化合物 [Co(en)₃]Br₃ 中有三個乙二胺（ethylenediamine）配體，應使用下列哪一個數量前綴？',
          options: [
            { id: 'a', text: 'triethylenediamine' },
            { id: 'b', text: 'tris(ethylenediamine)' },
            { id: 'c', text: 'terethylenediamine' },
            { id: 'd', text: 'triple(ethylenediamine)' }
          ],
          correctId: 'b',
          explanation: '多牙配體或名稱已含數量字首（如 ethylenediamine 中的 di-）的配體，數量 2、3、4 必須使用 bis-、tris-、tetrakis- 並加括號。'
        },
        {
          id: 'c5-q3',
          question: '請問「ammonium hexachloridopalladate(IV)」所對應的正確化學式為何？',
          options: [
            { id: 'a', text: 'NH₄[PdCl₆]' },
            { id: 'b', text: '(NH₄)₂[PdCl₆]' },
            { id: 'c', text: '(NH₄)₄[PdCl₆]' },
            { id: 'd', text: '[Pd(NH₄)₂Cl₆]' }
          ],
          correctId: 'b',
          explanation: 'Pd 為 +4，6 個 Cl⁻ 為 −6，錯陰離子 [PdCl₆]²⁻ 淨電荷為 −2，需要兩個 +1 的 NH₄⁺ 達成電中性。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-6',
          label: '完成化學式與系統命名的雙向轉換',
          question: '請寫出下列物質的系統名稱或化學式：(a) 命名 [Cr(OH₂)₄Cl₂]Cl；(b) 命名 K₄[Ni(CN)₄]；(c) 寫出 hexaammineiron(II) nitrate 的化學式。',
          solution: [
            '步驟 1：(a) 含 4 個 aqua 與 2 個 chlorido（a 在 c 前），Cr 氧化態為 +3 → tetraaquadichloridochromium(III) chloride。',
            '步驟 2：(b) 陽離子 potassium，錯陰離子含 4 個 cyanido，Ni 氧化態 = 4(−1) 與 4(+1) 抵銷為 0 → potassium tetracyanidonickelate(0)。',
            '步驟 3：(c) Fe(II) 接 6 個中性 NH₃ 成為 [Fe(NH₃)₆]²⁺，搭配 2 個 NO₃⁻ → [Fe(NH₃)₆](NO₃)₂。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-6
    // =========================================================================
    {
      slug: 'c6-constitutional-geometric-isomers',
      badge: '23-6',
      groupId: 'g2-ligands-isomers',
      titleZh: '構造異構物與幾何異構物',
      titleEn: 'Constitutional & Geometric Isomerism',
      summaryZh: '利用分類決策樹區分鍵結異構、配位圈異構與順反幾何異構，並解釋順鉑抗癌活性與四面體無順反異構的幾何原因。',
      estimatedMinutes: 7,
      learnSectionId: 'ch23-c6-learn',
      practiceSectionId: 'ch23-c6-practice',
      flashcards: [
        {
          id: 'ch23-fc-14',
          termZh: '鍵結異構與配位圈異構',
          termEn: 'Linkage & Coordination-Sphere Isomers',
          definition: '兩者皆屬構造異構物（鍵結方式不同）。鍵結異構發生於具兩種可選予體原子的配體（如 NO₂⁻ 可用 N 或 O 鍵結、SCN⁻ 可用 S 或 N 鍵結）；配位圈異構則是相同總組成下，配體與圈外反離子／結晶水位置互換。',
          example: 'CrCl₃·6H₂O 有三種水合異構物：[Cr(OH₂)₆]Cl₃（紫）、[Cr(OH₂)₅Cl]Cl₂·H₂O（綠）與 [Cr(OH₂)₄Cl₂]Cl·2H₂O（綠）。'
        },
        {
          id: 'ch23-fc-15',
          termZh: '順反幾何異構物',
          termEn: 'cis / trans Geometric Isomers',
          definition: '化學鍵完全相同但配體空間相對位置不同的立體異構物。相同配體位於相鄰位置為 cis（順式），相對位置（180°）為 trans（反式）。',
          example: 'cis-[Pt(NH₃)₂Cl₂]（順鉑）具偶極矩且能同時抓住 DNA 兩處鳥糞嘌呤氮原子抑制複製；trans 異構物則距離過遠無抗癌效果。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '請問下列哪一種四配位或六配位錯合物「不具有」幾何（順反）異構物？',
          options: [
            { id: 'a', text: '平面四方形 [Pt(NH₃)₂Cl₂]' },
            { id: 'b', text: '八面體 [Fe(CO)₄Cl₂]' },
            { id: 'c', text: '四面體 [Cd(H₂O)₂Cl₂]' },
            { id: 'd', text: '八面體 [Cr(OH₂)₃Cl₃]' }
          ],
          correctId: 'c',
          explanation: '正四面體的四個頂點彼此皆為等價且相鄰（鍵角皆為 109.5°），不存在相對（180°）位置，因此無法形成 cis / trans 幾何異構物。'
        },
        {
          id: 'c6-q2',
          question: '八面體錯合物 [Co(NH₃)₅(SCN)]²⁺ 最可能產生哪一種構造異構物？',
          options: [
            { id: 'a', text: '鍵結異構物（Linkage isomers）' },
            { id: 'b', text: '光學鏡像異構物' },
            { id: 'c', text: '順反幾何異構物' },
            { id: 'd', text: '不會產生任何異構物' }
          ],
          correctId: 'a',
          explanation: '硫氰酸根 SCN⁻ 同時擁有 S 與 N 兩種可能予體原子，因此能與 Co³⁺ 形成鍵結異構物（−SCN 與 −NCS）。'
        },
        {
          id: 'c6-q3',
          question: '關於平面四方形錯合物 [Pt(NH₃)₂Cl₂] 的順式（cis）與反式（trans）異構物，下列敘述何者正確？',
          options: [
            { id: 'a', text: '反式具有淨偶極矩且為臨床有效抗癌藥' },
            { id: 'b', text: '順式具有淨偶極矩且能螯合 DNA 雙鹼基，具抗癌藥效' },
            { id: 'c', text: '兩者極性完全相同，僅顏色有差異' },
            { id: 'd', text: '反式因兩個 Cl⁻ 相距 90° 而穩定' }
          ],
          correctId: 'b',
          explanation: '順鉑（cisplatin）兩個 Cl⁻ 相鄰（90°），鍵偶極無法抵銷故具淨偶極矩，在細胞內置換為水後可與 DNA 兩個相鄰鳥糞嘌呤氮形成螯合交聯；反鉑兩個 Cl⁻ 相距 180°，極性抵銷且無此治療作用。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-7',
          label: '以化學檢驗區分未知配位圈異構物',
          question: '兩種化合物的組成皆為 CoBr(SO₄)·5NH₃。化合物 A 加 AgNO₃ 無沉澱，但加 BaCl₂ 產生白色沉澱；化合物 B 恰好相反，加 AgNO₃ 產生沉澱但加 BaCl₂ 無反應。寫出 A 與 B 的化學式並指明它們屬於何種異構物。',
          solution: [
            '步驟 1：Ba²⁺ 可與游離的 SO₄²⁻ 生成 BaSO₄(s) 白色沉澱；Ag⁺ 可與游離的 Br⁻ 生成 AgBr(s) 沉澱。',
            '步驟 2：化合物 A 有游離 SO₄²⁻ 但無游離 Br⁻，表示 Br⁻ 在配位圈內 → [Co(NH₃)₅Br]SO₄。',
            '步驟 3：化合物 B 有游離 Br⁻ 但無游離 SO₄²⁻，表示 SO₄²⁻ 在配位圈內 → [Co(NH₃)₅(SO₄)]Br。',
            '步驟 4：兩者總組成相同但配位圈內外離子互換，屬於「配位圈異構物（Coordination-sphere isomers）」，皆為強電解質且 Co 均為 +3 價。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-7
    // =========================================================================
    {
      slug: 'c7-optical-isomerism-chirality',
      badge: '23-7',
      groupId: 'g2-ligands-isomers',
      titleZh: '光學異構物、手性與旋光儀',
      titleEn: 'Optical Isomerism, Chirality & Polarimetry',
      summaryZh: '判斷錯合物鏡像是否可重疊（手性），區分右旋、左旋與外消旋混合物，並理解偏振光旋光儀的偵測原理。',
      estimatedMinutes: 6,
      learnSectionId: 'ch23-c7-learn',
      practiceSectionId: 'ch23-c7-practice',
      flashcards: [
        {
          id: 'ch23-fc-16',
          termZh: '手性與鏡像異構物',
          termEn: 'Chirality & Enantiomers',
          definition: '如同左手與右手，無法與自身鏡像完全重疊的分子或離子稱為具手性（chiral），此一對立體異構物互為光學異構物（enantiomers），僅在手性環境（如酵素）中表現出不同化學活性。',
          example: 'octahedral [Co(en)₃]³⁺ 與 cis-[Co(en)₂Cl₂]⁺ 皆為手性錯離子；trans-[Co(en)₂Cl₂]⁺ 則具有對稱面而不具手性。'
        },
        {
          id: 'ch23-fc-17',
          termZh: '外消旋混合物',
          termEn: 'Racemic Mixture',
          definition: '右旋（d-isomer，使偏振面順時針旋轉）與左旋（l-isomer，使偏振面逆時針旋轉）以等莫耳比例（50:50）混合的溶液，因兩者旋光效應互相抵銷，淨旋光角為 0°。',
          example: '一般非手性實驗室環境合成 [Co(en)₃]³⁺ 時，會得到無旋光性的 1:1 外消旋混合物。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '請問下列哪一個配位離子具有「手性（chiral）」，因此存在一對無法重疊的光學異構物？',
          options: [
            { id: 'a', text: '八面體 trans-[Co(en)₂Cl₂]⁺' },
            { id: 'b', text: '八面體 cis-[Co(en)₂Cl₂]⁺' },
            { id: 'c', text: '平面四方形 [Pd(en)(CN)₂]' },
            { id: 'd', text: '四面體 [CdBr₂Cl₂]²⁻' }
          ],
          correctId: 'b',
          explanation: 'trans-[Co(en)₂Cl₂]⁺、平面四方形錯合物與僅接兩種配體的四面體錯合物皆具有鏡面對稱面，鏡像可以重疊；只有 cis-[Co(en)₂Cl₂]⁺ 缺少對稱面而具手性。'
        },
        {
          id: 'c7-q2',
          question: '當一束平面偏振光通過 50% d 異構物與 50% l 異構物組成的 [Co(en)₃]³⁺ 外消旋混合物溶液時，會觀察到什麼現象？',
          options: [
            { id: 'a', text: '偏振光被完全吸收而變暗' },
            { id: 'b', text: '偏振面順時針大幅旋轉' },
            { id: 'c', text: '偏振面淨旋轉角度為 0°' },
            { id: 'd', text: '偏振面隨機高頻震盪' }
          ],
          correctId: 'c',
          explanation: '等量右旋與左旋鏡像異構物造成的偏振面旋轉角度大小相等、方向相反，彼此完全抵銷，因此不具淨光學活性。'
        },
        {
          id: 'c7-q3',
          question: '如果一個四面體錯合物 [Co(NH₃)BrClI]⁻ 連接了四個完全不同的單牙配體，關於它的立體異構敘述何者正確？',
          options: [
            { id: 'a', text: '它有順反幾何異構物，但無光學異構物' },
            { id: 'b', text: '它具手性，存在一對鏡像異構物' },
            { id: 'c', text: '因為不含碳原子，絕不可能具旋光性' },
            { id: 'd', text: '它具有對稱面，與鏡像完全可重疊' }
          ],
          correctId: 'b',
          explanation: '四面體中心連接四個相異基團時便沒有任何對稱面，鏡像無法重疊，因此具備手性！手性是幾何性質，不需要含碳原子（維爾納曾合成純無機手性鈷錯合物證實此點）。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-8',
          label: '比較雙牙配體錯合物 cis 與 trans 異構物的光學活性',
          question: '判定下列錯合物是否具手性：(a) 平面四方形 [Pd(en)(CN)₂]；(b) 八面體 [Ni(en)(NH₃)₄]²⁺；(c) 八面體 cis-[V(en)₂ClBr]。請說明判定依據。',
          solution: [
            '步驟 1：(a) 平面四方形分子所有原子與配體中心都在同一個水平面上，該平面本身即為對稱面 → 非手性。',
            '步驟 2：(b) [Ni(en)(NH₃)₄]²⁺ 含一個 en 環與四個相同 NH₃，沿著 en 環中心可找到鏡面對稱面，鏡像可完全重疊 → 非手性。',
            '步驟 3：(c) cis-[V(en)₂ClBr] 類似螺旋槳狀雙螯合結構且加上兩種不同鹵素，無任何對稱面，鏡像不可重疊 → 具手性，有一對光學異構物。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-8
    // =========================================================================
    {
      slug: 'c8-color-complementary-spectrum',
      badge: '23-8',
      groupId: 'g3-color-cft',
      titleZh: '配位化合物的顏色、互補色與吸收光譜',
      titleEn: 'Color, Complementary Wheel & Absorption Spectra',
      summaryZh: '理解吸收光與肉眼所見互補色的關係，並熟練運用 Δ = Nₐhc / λ 在吸收波長、光子能量與莫耳晶場分裂能間換算。',
      estimatedMinutes: 7,
      learnSectionId: 'ch23-c8-learn',
      practiceSectionId: 'ch23-c8-practice',
      flashcards: [
        {
          id: 'ch23-fc-18',
          termZh: '互補色原理',
          termEn: 'Complementary Colors',
          definition: '當白光穿透透明溶液時，若錯合物吸收了某一段可見光波長，未被吸收的其餘色光會混合進入人眼，呈現與吸收光位於色環對側的互補色。',
          example: '吸收藍光（~460 nm）→ 看起來呈橘色；吸收紅光（~680 nm）→ 看起來呈綠色。'
        },
        {
          id: 'ch23-fc-19',
          termZh: '波長與晶場分裂能換算',
          termEn: 'Photon Energy & Splitting Energy',
          definition: 'd–d 躍遷吸收光子的能量等於軌域能隙 Δ = hν = hc / λ；換成每莫耳能量時為 Δ = Nₐhc / λ（波長愈短，能量愈高，分裂能 Δ 愈大）。',
          example: '吸收峰 500 nm 對應單光子能量 3.97×10⁻¹⁹ J，換算每莫耳約 239 kJ/mol。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '錯離子 trans-[Co(NH₃)₄Cl₂]⁺ 的最大吸收峰位於紅光區（680 nm）。請問該溶液肉眼觀察到的顏色最接近何者？',
          options: [
            { id: 'a', text: '紅色' },
            { id: 'b', text: '橘黃色' },
            { id: 'c', text: '綠色' },
            { id: 'd', text: '藍色' }
          ],
          correctId: 'c',
          explanation: '色環上紅光的互補色為綠色，因此強烈吸收紅光會使溶液呈現鮮明的綠色。'
        },
        {
          id: 'c8-q2',
          question: '已知 [Ti(OH₂)₆]³⁺ 的單一 d–d 吸收峰位於約 500 nm。其晶場分裂能 Δ 約為多少 kJ/mol？（h = 6.626×10⁻³⁴ J·s，c = 2.998×10⁸ m/s，Nₐ = 6.022×10²³ mol⁻¹）',
          options: [
            { id: 'a', text: '120 kJ/mol' },
            { id: 'b', text: '239 kJ/mol' },
            { id: 'c', text: '478 kJ/mol' },
            { id: 'd', text: '610 kJ/mol' }
          ],
          correctId: 'b',
          explanation: 'Δ = Nₐhc / λ = (6.022×10²³ × 6.626×10⁻³⁴ × 2.998×10⁸) / (500×10⁻⁹) ≈ 2.39×10⁵ J/mol = 239 kJ/mol。'
        },
        {
          id: 'c8-q3',
          question: '如果將一瓶 [Ti(H₂O)₆]³⁺ 水溶液加水稀釋至原本濃度的一半，它的可見光吸收光譜會如何改變？',
          options: [
            { id: 'a', text: '最大吸收峰波長明顯往藍光區移動' },
            { id: 'b', text: '最大吸收峰波長不變，但吸光度高度減半' },
            { id: 'c', text: '出現第二個對稱吸收峰' },
            { id: 'd', text: '吸收峰高度增加為原來的兩倍' }
          ],
          correctId: 'b',
          explanation: '吸收峰波長 λmax 由錯離子本身能隙 Δ 決定，不會因濃度稀釋而改變；依據比爾定律，吸光度與濃度成正比，故高度減半。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-9',
          label: '從 Δ 值預測 [MoI₆]³⁻ 的吸收波長與可見光區域',
          question: '實驗測得錯離子 [MoI₆]³⁻ 的晶場分裂能 Δ 為 198.58 kJ/mol。請計算它對應的電子躍遷吸收波長（nm），並判斷是否落入可見光範圍（400–750 nm）以及推測大致顏色。',
          solution: [
            '步驟 1：先求單一光子能量 E = Δ / Nₐ = (198.58 × 10³ J/mol) / (6.022 × 10²³ mol⁻¹) = 3.298 × 10⁻¹⁹ J。',
            '步驟 2：λ = hc / E = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (3.298 × 10⁻¹⁹) = 6.024 × 10⁻⁷ m = 602.4 nm。',
            '步驟 3：602 nm 位於可見光範圍的橘光區（585–620 nm），吸收橘光後肉眼看到其互補色——藍色。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-9
    // =========================================================================
    {
      slug: 'c9-octahedral-crystal-field',
      badge: '23-9',
      groupId: 'g3-color-cft',
      titleZh: '八面體晶場理論、光譜化學序列與高低自旋',
      titleEn: 'Octahedral CFT, Spectrochemical Series & High/Low Spin',
      summaryZh: '理解配體點電荷如何將五個 d 軌域分裂為 t₂ 與 e 能階，並結合光譜化學序列與自旋成對能判斷高低自旋與磁性。',
      estimatedMinutes: 8,
      learnSectionId: 'ch23-c9-learn',
      practiceSectionId: 'ch23-c9-practice',
      flashcards: [
        {
          id: 'ch23-fc-20',
          termZh: '八面體晶場分裂（t₂ 與 e）',
          termEn: 'Octahedral Crystal-Field Splitting',
          definition: '六個配體沿 x、y、z 軸逼近金屬，直接指向軸線的 dz² 與 dx²−y² 軌域受到較強排斥而能量升高（e 組）；指向軸間的 dxy、dxz、dyz 排斥較弱而能量降低（t₂ 組），兩者能隙為 Δ。（部分進階教材亦記為 t₂g 與 eg。）',
          example: 'Ti³⁺（d¹）的單一電子位於 t₂ 軌域，吸收 495 nm 光子即可躍遷至 e 軌域（d–d 躍遷）。'
        },
        {
          id: 'ch23-fc-21',
          termZh: '光譜化學序列',
          termEn: 'Spectrochemical Series',
          definition: '依據配體拉大晶場分裂能 Δ 的能力由弱至強排列：Cl⁻ < F⁻ < H₂O < NH₃ < en < NO₂⁻ (N鍵結) < CN⁻。左側稱弱場配體，右側稱強場配體。',
          example: 'Ni²⁺ 錯合物配體從 H₂O → NH₃ → en 增強時，Δ 變大，吸收峰從 720 nm 藍移至 570 nm 與 545 nm。'
        },
        {
          id: 'ch23-fc-22',
          termZh: '高自旋與低自旋錯合物',
          termEn: 'High-Spin & Low-Spin Complexes',
          definition: '在八面體 d⁴–d⁷ 錯合物中，若 Δ 小於成對能（P），電子傾向先單獨進入 e 軌域保持最大未成對數（高自旋）；若 Δ 大於 P，電子先成對填滿 t₂ 軌域（低自旋）。第 5、6 週期金屬幾乎全為低自旋。',
          example: 'Co³⁺（d⁶）配弱場 F⁻ 得順磁高自旋 [CoF₆]³⁻（4 個未成對）；配強場 CN⁻ 得反磁低自旋 [Co(CN)₆]³⁻（0 個未成對）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '在八面體晶場中，哪兩個 d 軌域的電子雲瓣直接指向配體並因此具有較高能量（e 組）？',
          options: [
            { id: 'a', text: 'dxy 與 dxz' },
            { id: 'b', text: 'dxz 與 dyz' },
            { id: 'c', text: 'dz² 與 dx²−y²' },
            { id: 'd', text: 'dxy 與 dyz' }
          ],
          correctId: 'c',
          explanation: 'dz² 與 dx²−y² 軌域位於座標軸（x、y、z）上，正對八面體六個配體負點電荷，受到排斥力最強、能量較高。'
        },
        {
          id: 'c9-q2',
          question: '實驗測得 [Fe(CN)₆]³⁻ 有 1 個未成對電子，而 [Fe(NCS)₆]³⁻ 有 5 個未成對電子。關於這兩者的判斷何者正確？',
          options: [
            { id: 'a', text: '兩者皆為高自旋，但 Fe 氧化態不同' },
            { id: 'b', text: '[Fe(CN)₆]³⁻ 為低自旋（CN⁻ 強場），[Fe(NCS)₆]³⁻ 為高自旋（NCS⁻ 弱場）' },
            { id: 'c', text: 'NCS⁻ 在光譜化學序列中遠強於 CN⁻' },
            { id: 'd', text: '[Fe(CN)₆]³⁻ 為反磁性物質' }
          ],
          correctId: 'b',
          explanation: 'Fe³⁺ 為 d⁵。強場 CN⁻ 使 Δ > P，5 個電子全數填入 t₂ 軌域成 t₂⁵（1 個未成對，低自旋）；弱場 NCS⁻ 使 Δ < P，電子分散佔據 t₂³ e²（5 個未成對，高自旋）。'
        },
        {
          id: 'c9-q3',
          question: '兩個皆為低自旋的 Co(III) 八面體錯合物，甲溶液呈橘色、乙溶液呈黃色。哪一個錯合物含有場強較大的配體？',
          options: [
            { id: 'a', text: '甲溶液（橘色），因吸收較長波長光' },
            { id: 'b', text: '乙溶液（黃色），因吸收能量較高的紫光（短波長）' },
            { id: 'c', text: '兩者配體場強必定完全相同' },
            { id: 'd', text: '無法僅從顏色判斷相對 Δ 大小' }
          ],
          correctId: 'b',
          explanation: '橘色吸收藍光（~460 nm），黃色吸收能量更高、波長更短的紫光（~410 nm）。因此黃色的乙溶液具有較大的晶場分裂能 Δ 與較強場的配體（如 [Co(en)₃]³⁺ 強於 [Co(NH₃)₆]³⁺）。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-10',
          label: '結合光譜化學序列預測 [Co(NH₃)₆]³⁺ 與 [Co(en)₃]³⁺ 的顏色與磁性',
          question: '已知 [Co(NH₃)₆]Cl₃ 呈橘色且具反磁性，可見光區僅有一個吸收峰。(a) 求 Co³⁺ 的 d 電子組態並判定高低自旋；(b) 估計最大吸收波長；(c) 若將 NH₃ 全部換成 en 形成 [Co(en)₃]³⁺，預測其磁性與顏色變化。',
          solution: [
            '步驟 1：(a) Co 原為 [Ar] 3d⁷ 4s²，Co³⁺ 失去 2 個 4s 與 1 個 3d 電子 → [Ar] 3d⁶。反磁性代表 0 個未成對電子，故 6 個電子全填入 t₂（低自旋 t₂⁶ e⁰）。',
            '步驟 2：(b) 橘色的互補吸收色為藍光（430–490 nm），估計最大吸收峰位於約 460 nm 附近。',
            '步驟 3：(c) 光譜化學序列中 en > NH₃，因此 Δ 變得更大，[Co(en)₃]³⁺ 依然是低自旋反磁性（0 個未成對電子）。吸收峰將往更短波長的紫光區移動，溶液顏色由橘轉為金黃色（yellow）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 23-10
    // =========================================================================
    {
      slug: 'c10-tetrahedral-square-planar-ct',
      badge: '23-10',
      groupId: 'g3-color-cft',
      titleZh: '四面體、平面四方形晶場與電荷轉移顯色',
      titleEn: 'Tetrahedral, Square-Planar Fields & Charge-Transfer Color',
      summaryZh: '對比八面體、四面體（Δt ≈ 4/9 Δo）與平面四方形晶場分裂圖，並認識不含 d 電子的 LMCT 與 MLCT 電荷轉移顯色機制。',
      estimatedMinutes: 7,
      learnSectionId: 'ch23-c10-learn',
      practiceSectionId: 'ch23-c10-practice',
      flashcards: [
        {
          id: 'ch23-fc-23',
          termZh: '四面體晶場分裂（Δt）',
          termEn: 'Tetrahedral Crystal-Field Splitting',
          definition: '四面體晶場的軌域高低與八面體恰好相反：e 組（dz²、dx²−y²）能量較低，t₂ 組（dxy、dxz、dyz）能量較高；因配體數少且無軌域直指配體，Δt 約僅為 Δo 的 4/9，因此幾乎所有四面體錯合物皆為高自旋。',
          example: '四面體 [NiCl₄]²⁻（d⁸）排布為 e⁴ t₂⁴，有 2 個未成對電子，呈順磁性。'
        },
        {
          id: 'ch23-fc-24',
          termZh: '平面四方形晶場分裂',
          termEn: 'Square-Planar Crystal-Field Splitting',
          definition: '移去 z 軸上的兩個配體後，dz² 能量大幅降低，dx²−y² 則成為能量最高的空軌域。常見於低自旋反磁性的 d⁸ 金屬錯合物。',
          example: '[Ni(CN)₄]²⁻ 與順鉑 [Pt(NH₃)₂Cl₂] 皆為低自旋 d⁸ 平面四方形，無未成對電子（反磁性）。'
        },
        {
          id: 'ch23-fc-25',
          termZh: '電荷轉移躍遷（LMCT / MLCT）',
          termEn: 'Charge-Transfer Transitions',
          definition: '電子在配體與金屬軌域之間跨中心躍遷，強度通常遠大於 d–d 躍遷。配體電子躍遷至金屬空 d 軌域稱為 LMCT；金屬電子躍遷至配體空軌域則稱為 MLCT。',
          example: 'MnO₄⁻（Mn⁷⁺, d⁰）紫紅色與 CrO₄²⁻（Cr⁶⁺, d⁰）鮮黃色皆源於 LMCT；ClO₄⁻ 因 Cl 無低能階空 d 軌域而呈白色。'
        }
      ],
      quizQuestions: [
        {
          id: 'c10-q1',
          question: '實驗發現 [NiCl₄]²⁻ 具有順磁性，而 [Ni(CN)₄]²⁻ 具有反磁性。兩者皆含 Ni²⁺（d⁸）且配位數皆為 4，則它們的幾何構型依序為何？',
          options: [
            { id: 'a', text: '[NiCl₄]²⁻ 為平面四方形，[Ni(CN)₄]²⁻ 為四面體' },
            { id: 'b', text: '[NiCl₄]²⁻ 為四面體（2 個未成對），[Ni(CN)₄]²⁻ 為平面四方形（0 個未成對）' },
            { id: 'c', text: '兩者皆為四面體，僅因配體質量不同' },
            { id: 'd', text: '兩者皆為平面四方形，差別在高自旋與低自旋' }
          ],
          correctId: 'b',
          explanation: 'Ni²⁺ 為 d⁸。四面體晶場（e⁴ t₂⁴）恆為高自旋，留下 2 個未成對電子而順磁；平面四方形將最高能階 dx²−y² 留空，8 個電子全數成對而反磁。'
        },
        {
          id: 'c10-q2',
          question: '四面體錯離子 [MnCl₄]²⁻（Mn²⁺ 為 d⁵）預期具有幾個未成對電子？',
          options: [
            { id: 'a', text: '1 個' },
            { id: 'b', text: '3 個' },
            { id: 'c', text: '4 個' },
            { id: 'd', text: '5 個' }
          ],
          correctId: 'd',
          explanation: '四面體分裂能 Δt 約僅為 Δo 的 4/9，幾乎總是小於成對能而形成高自旋排布（e² t₂³），因此 d⁵ 離子擁有全部 5 個未成對電子。'
        },
        {
          id: 'c10-q3',
          question: 'KMnO₄（深紫色）與 KClO₄（白色）同為正四面體含氧酸根且中心元素皆為 +7 價，為何顏色差異如此懸殊？',
          options: [
            { id: 'a', text: 'KMnO₄ 中有 5 個 d 電子進行 d–d 躍遷' },
            { id: 'b', text: 'KMnO₄ 可發生可見光區的氧→錳 LMCT 電荷轉移躍遷；Cl 缺少低能階空 d 軌域，KClO₄ 僅吸收紫外光' },
            { id: 'c', text: 'KClO₄ 是共價氣體不吸收任何光線' },
            { id: 'd', text: 'KMnO₄ 顏色完全來自鉀離子 K⁺ 的焰色' }
          ],
          correctId: 'b',
          explanation: 'Mn(VII) 為 d⁰，無法進行 d–d 躍遷，但其紫紅色來自極強的配體到金屬電荷轉移（LMCT，565 nm）；Cl(VII) 缺乏低能階空 d 軌域，躍遷能隙落入紫外光區，因此外觀為白色。'
        }
      ],
      problems: [
        {
          id: 'ch23-prob-11',
          label: '比較等電子體 VO₄³⁻、CrO₄²⁻ 與 MnO₄⁻ 的顏色與氧化態關係',
          question: 'VO₄³⁻（無色）、CrO₄²⁻（鮮黃色）與 MnO₄⁻（深紫色）為一組等電子（d⁰）正四面體含氧陰離子。(a) 說明它們為何皆不表現 d–d 躍遷；(b) 比較 CrO₄²⁻ 與 MnO₄⁻ 的 LMCT 吸收波長長短；(c) 說明中心金屬氧化態升高如何影響 LMCT 能隙。',
          solution: [
            '步驟 1：(a) V(+5)、Cr(+6)、Mn(+7) 皆為 [Ar] 3d⁰ 組態，沒有 d 電子可被激發，因此不會發生 d–d 躍遷，顯色來自配體到金屬電荷轉移（LMCT）。',
            '步驟 2：(b) MnO₄⁻ 呈紫紅色（吸收 ~565 nm 黃綠光）；CrO₄²⁻ 呈黃色，代表吸收較高能量的藍紫光（波長短於 565 nm）。',
            '步驟 3：(c) 隨中心金屬正電荷由 +5 → +6 → +7 升高，空 d 軌域被核電荷拉得更低（更穩定），使氧配體至空 d 軌域的 LMCT 能隙依序縮小，吸收波長從 UV（VO₄³⁻）→ 藍紫（CrO₄²⁻）→ 黃綠（MnO₄⁻）紅移。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch23-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列哪一組過渡金屬離子在形成陽離子後，其 3d 軌域「完全沒有電子（d⁰）」？',
      options: [
        { id: 'a', text: 'Fe³⁺ 與 Mn²⁺' },
        { id: 'b', text: 'Ti⁴⁺ 與 V⁵⁺' },
        { id: 'c', text: 'Cu⁺ 與 Zn²⁺' },
        { id: 'd', text: 'Co³⁺ 與 Ni²⁺' }
      ],
      correctId: 'b',
      explanation: 'Ti（3d² 4s²）失 4 個電子為 Ti⁴⁺（d⁰）；V（3d³ 4s²）失 5 個電子為 V⁵⁺（d⁰）。Cu⁺ 與 Zn²⁺ 則為全滿 d¹⁰。'
    },
    {
      id: 'rev-q2',
      question: '自然界中第五週期的 Nb 與第六週期的 Ta 具有幾乎相同的原子半徑（約 146 pm），這主要是哪種效應造成的？',
      options: [
        { id: 'a', text: '螯合效應' },
        { id: 'b', text: '鑭系收縮' },
        { id: 'c', text: '晶場分裂效應' },
        { id: 'd', text: '同離子效應' }
      ],
      correctId: 'b',
      explanation: '4f 軌域填滿過程屏蔽弱導致核引力大增，稱為鑭系收縮，使第 5、6 週期同族過渡金屬半徑幾乎相等。'
    },
    {
      id: 'rev-q3',
      question: '當鐵磁性物質（如 Ni）加熱超過居禮溫度（Tc）時，其磁性質會轉變成什麼？',
      options: [
        { id: 'a', text: '反磁性' },
        { id: 'b', text: '順磁性' },
        { id: 'c', text: '超強永久磁鐵' },
        { id: 'd', text: '亞鐵磁性' }
      ],
      correctId: 'b',
      explanation: '熱動能克服自旋間平行耦合作用後，各原子未成對電子的自旋方向回復隨機排列，轉為順磁性。'
    },
    {
      id: 'rev-q4',
      question: '某八面體錯鹽實驗式為 PtCl₄·3NH₃，0.050 M 水溶液測得莫耳電導度約為 97 ohm⁻¹（等同 1:1 型強電解質 NaCl）。請問其正確化學式與加入過量 AgNO₃ 時的沉澱量為何？',
      options: [
        { id: 'a', text: '[Pt(NH₃)₃Cl₃]Cl，沉澱 1 mol AgCl' },
        { id: 'b', text: '[Pt(NH₃)₃Cl₂]Cl₂，沉澱 2 mol AgCl' },
        { id: 'c', text: '[Pt(NH₃)₃Cl]Cl₃，沉澱 3 mol AgCl' },
        { id: 'd', text: '[Pt(NH₃)₃Cl₄]，無沉澱' }
      ],
      correctId: 'a',
      explanation: '1:1 型電解質代表解離出 2 個離子（1 個錯陽離子與 1 個圈外游離 Cl⁻），因此配位圈內有 3 NH₃ 與 3 Cl⁻，沉澱 1 mol AgCl。'
    },
    {
      id: 'rev-q5',
      question: '關於反應 [Ni(H₂O)₆]²⁺ + 3 en ⇌ [Ni(en)₃]²⁺ + 6 H₂O 的平衡常數遠大於氨水置換反應，下列敘述何者最正確？',
      options: [
        { id: 'a', text: '因為 en 是帶負電的離子配體' },
        { id: 'b', text: '因為粒子總數由 4 增加到 7，帶來顯著正熵變（螯合效應）' },
        { id: 'c', text: '因為 Ni²⁺ 在 [Ni(en)₃]²⁺ 中配位數降為 3' },
        { id: 'd', text: '因為 NH₃ 不能與過渡金屬鍵結' }
      ],
      correctId: 'b',
      explanation: 'en 是雙牙中性配體，3 個 en 置換 6 個 H₂O 使總粒子數增加 3 莫耳，熵增（ΔS° > 0）是螯合效應大幅提升 Kf 的核心因素。'
    },
    {
      id: 'rev-q6',
      question: '下列哪一個錯合物的系統命名「完全正確」？',
      options: [
        { id: 'a', text: 'Na₂[MoOCl₄]：sodium oxotetrachloridomolybdate(IV)' },
        { id: 'b', text: 'K₄[Fe(CN)₆]：potassium hexacyanidoferrate(II)' },
        { id: 'c', text: '[Co(en)₃]Cl₃：triethylenediaminecobalt(III) chloride' },
        { id: 'd', text: '[Co(NH₃)₅Cl]Cl₂：chloridopentaamminecobalt(III) chloride' }
      ],
      correctId: 'b',
      explanation: 'A 項配體應依字母排序為 tetrachloridooxo；C 項多牙配體應使用 tris(ethylenediamine)；D 項 ammine 應在 chlorido 之前。只有 B 項完全正確。'
    },
    {
      id: 'rev-q7',
      question: '某錯合物 [MA₂B₂] 經實驗分離出「兩種」物理性質截然不同的異構物。請問這項實驗結果可以告訴我們關於該四配位分子幾何構型的什麼資訊？',
      options: [
        { id: 'a', text: '它必定為四面體' },
        { id: 'b', text: '它必定為平面四方形（cis 與 trans）' },
        { id: 'c', text: '它必定為線性結構' },
        { id: 'd', text: '無法判斷幾何構型' }
      ],
      correctId: 'b',
      explanation: '四面體 MA₂B₂ 所有頂點等價，只存在 1 種結構；能分離出兩種幾何異構物即證明它採平面四方形構型（cis 與 trans）。'
    },
    {
      id: 'rev-q8',
      question: '已知 [Ni(H₂O)₆]²⁺（綠）、[Ni(NH₃)₆]²⁺（藍紫）與 [Ni(en)₃]²⁺（紫）的可見光吸收峰分別位於 720 nm、570 nm 與 545 nm。若將配體換成更強場的 bipy（吸收峰約 520 nm），其溶液最可能呈現何種顏色？',
      options: [
        { id: 'a', text: '綠色' },
        { id: 'b', text: '藍紫色' },
        { id: 'c', text: '偏紅／洋紅色（Red / Red-violet）' },
        { id: 'd', text: '無色透明' }
      ],
      correctId: 'c',
      explanation: '520 nm 位於純綠光區，其互補色為紅色至紫紅色（紅寶石色系）；吸收峰藍移也印證了 bipy 的場強大於 en。'
    },
    {
      id: 'rev-q9',
      question: '下列哪一個八面體錯離子具有「最少」的未成對電子數？',
      options: [
        { id: 'a', text: '[FeF₆]³⁻（Fe³⁺，弱場）' },
        { id: 'b', text: '[RhCl₆]³⁻（Rh³⁺，第 5 週期 4d⁶）' },
        { id: 'c', text: '[Cr(OH₂)₆]³⁺（Cr³⁺，3d³）' },
        { id: 'd', text: '[Ni(NH₃)₆]²⁺（Ni²⁺，3d⁸）' }
      ],
      correctId: 'b',
      explanation: 'Rh³⁺ 是第 5 週期 4d⁶ 金屬，晶場分裂能 Δ 遠大於 3d 金屬，即使接弱場 Cl⁻ 也一律採低自旋（t₂⁶ e⁰），共有 0 個未成對電子！其他三者分別有 5、3、2 個未成對電子。'
    },
    {
      id: 'rev-q10',
      question: '同時結合色彩與磁性，下列關於過渡金屬錯合物的敘述何者「錯誤」？',
      options: [
        { id: 'a', text: 'MnO₄⁻ 雖無 d 電子，仍可透過 LMCT 呈現濃烈紫紅色' },
        { id: 'b', text: '四面體錯合物因 Δt 約為 Δo 的 4/9，幾乎皆為高自旋' },
        { id: 'c', text: 'cis-[Co(en)₂Cl₂]⁺ 具手性，可將平面偏振光旋轉' },
        { id: 'd', text: '[CoF₆]³⁻ 因為是弱場 d⁶ 低自旋錯合物，故呈反磁性' }
      ],
      correctId: 'd',
      explanation: 'F⁻ 為弱場配體，[CoF₆]³⁻ 應為「高自旋」d⁶（t₂⁴ e²），含有 4 個未成對電子，具有明顯順磁性。'
    }
  ]
}
