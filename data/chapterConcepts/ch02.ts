import type { ChapterConceptMap } from './types'

export const CH02_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 2,
  chapterKey: 'ch02',
  partLabel: 'Part I · Foundations & Stoichiometry · Chapter 2',
  titleZh: '原子、分子與離子',
  subtitleEn: 'Atoms, Molecules, and Ions',
  introStory:
    '從鉛筆留下的石墨痕跡、餐桌上的白色食鹽，到消毒酒精與呼吸必備的氧氣，宇宙萬物其實都由約一百種原子排列而成。本章帶你循著科學發現的腳步認識原子結構與同位素，學會閱讀週期表，並掌握分子、離子與無機／簡單有機化合物的化學式與系統命名規則。',
  groups: [
    {
      id: 'atomic-structure',
      labelZh: '一、原子結構與發現史',
      labelEn: 'Atomic Structure & Discovery',
      descriptionZh: '理解道耳頓原子說與倍比定律，重現電子與原子核的關鍵發現實驗，並掌握原子序、質量數與同位素記號。',
      color: 'teal'
    },
    {
      id: 'mass-periodic',
      labelZh: '二、原子量與週期表',
      labelEn: 'Atomic Weight & Periodic Table',
      descriptionZh: '學會利用質譜同位素豐度計算平均原子量，並掌握週期表的族、週期與金屬／類金屬／非金屬分類規律。',
      color: 'amber'
    },
    {
      id: 'molecules-ions-naming',
      labelZh: '三、分子、離子與命名',
      labelEn: 'Molecules, Ions & Nomenclature',
      descriptionZh: '分辨雙原子分子、分子式與實驗式，組裝電中性離子化合物，並熟練無機系統命名與簡單有機烷醇異構物。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-atomic-theory',
      badge: '2-1',
      groupId: 'atomic-structure',
      titleZh: '原子說與倍比定律',
      titleEn: 'Atomic Theory & Law of Multiple Proportions',
      summaryZh: '透過道耳頓四大假說串聯質量守恆與定比定律，並運用倍比定律計算不同化合物的元素質量簡整數比。',
      estimatedMinutes: 5,
      learnSectionId: 'ch02-c1-learn',
      practiceSectionId: 'ch02-c1-practice',
      flashcards: [
        {
          id: 'fc-multiple-prop',
          termZh: '倍比定律',
          termEn: 'Law of Multiple Proportions',
          definition: '若兩種元素 A 與 B 能形成超過一種化合物，則與固定質量 A 結合的 B 質量之間必呈簡單整數比。',
          example: '固定 1.0 g 氫時，水 (H₂O) 與過氧化氫 (H₂O₂) 所含氧質量分別為 8.0 g 與 16.0 g（1 : 2）。'
        },
        {
          id: 'fc-dalton-postulates',
          termZh: '道耳頓原子說與質量守恆',
          termEn: "Dalton's Atomic Theory & Mass Conservation",
          definition: '化學反應只是原子的重新排列組合，一種元素的原子不會憑空產生、消失或轉變成另一種元素，因此反應前後總質量守恆。',
          example: '7.0 g 氮氣與 16.0 g 氧氣完全反應生成單一化合物時，產物總質量必為 23.0 g。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在某次實驗中，7.0 g 的氮氣與 16.0 g 的氧氣恰好完全反應生成單一化合物。根據質量守恆定律，生成物的總質量應為多少？',
          options: [
            { id: 'a', text: '7.0 g' },
            { id: 'b', text: '16.0 g' },
            { id: 'c', text: '23.0 g' },
            { id: 'd', text: '9.0 g' }
          ],
          correctId: 'c',
          explanation: '化學反應只是原子重新排列，反應前後總質量完全守恆，因此總質量 = 7.0 g + 16.0 g = 23.0 g。'
        },
        {
          id: 'c1-q2',
          question: '一氧化碳（CO）中每 12.0 g 碳與 16.0 g 氧結合；二氧化碳（CO₂）中每 12.0 g 碳與 32.0 g 氧結合。兩化合物中氧質量的比例為 1 : 2，這最直接驗證了哪一條定律？',
          options: [
            { id: 'a', text: '定比定律（Law of Constant Composition）' },
            { id: 'b', text: '倍比定律（Law of Multiple Proportions）' },
            { id: 'c', text: '質量守恆定律（Law of Conservation of Mass）' },
            { id: 'd', text: '氣體體積定律' }
          ],
          correctId: 'b',
          explanation: '同一對元素（C 與 O）可形成兩種不同化合物，且固定碳質量（12.0 g）後氧質量比為簡單整數 1 : 2，正是倍比定律的典型範例。'
        },
        {
          id: 'c1-q3',
          question: '以現代原子結構的觀點檢視道耳頓原子說，下列哪兩項假說後來被發現需要修正？',
          options: [
            { id: 'a', text: '「原子組成元素」與「化合物具固定原子比例」' },
            { id: 'b', text: '「化學反應前後原子總數守恆」與「元素由原子組成」' },
            { id: 'c', text: '「原子不可再分割」與「同種元素的所有原子質量完全相同」' },
            { id: 'd', text: '「原子重新排列形成新化合物」與「不同元素原子性質不同」' }
          ],
          correctId: 'c',
          explanation: '後來發現原子內仍含質子、中子與電子等次原子粒子（可再分），且同一元素存在中子數與質量不同的同位素；但一般化學反應中原子仍守恆重排。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '計算題 · 倍比定律與未知化合物化學式推測',
          question: '化學家分析了兩種純粹由碳（C）與氧（O）組成的無色氣體樣品：樣品甲含有 6.00 g 碳與 8.00 g 氧；樣品乙含有 3.00 g 碳與 8.00 g 氧。(a) 請計算在固定 1.00 g 碳的基準下，兩種樣品各自結合多少克氧，並說明是否符合倍比定律。(b) 若已知樣品甲的分子式為 CO，推測樣品乙的分子式為何。',
          solution: [
            '(a) 樣品甲每 1.00 g 碳結合的氧質量 = 8.00 g ÷ 6.00 g ≈ 1.33 g（精確分數為 4/3 g）。',
            '樣品乙每 1.00 g 碳結合的氧質量 = 8.00 g ÷ 3.00 g ≈ 2.67 g（精確分數為 8/3 g）。',
            '兩者氧質量比 = (8/3) : (4/3) = 2 : 1，呈現簡單整數比，完全符合倍比定律。',
            '(b) 由於每固定數量的碳原子所結合的氧原子數，樣品乙是樣品甲的 2 倍，已知樣品甲為 CO，故推測樣品乙為 CO₂。'
          ]
        }
      ]
    },
    {
      slug: 'c2-discovery',
      badge: '2-2',
      groupId: 'atomic-structure',
      titleZh: '原子結構的發現史',
      titleEn: 'Discovery of Atomic Structure',
      summaryZh: '認識陰極射線荷質比、密立坎油滴實驗與拉塞福金箔散射如何一步步揭開電子與原子核的存在。',
      estimatedMinutes: 6,
      learnSectionId: 'ch02-c2-learn',
      practiceSectionId: 'ch02-c2-practice',
      flashcards: [
        {
          id: 'fc-nuclear-model',
          termZh: '核原子模型',
          termEn: 'Nuclear Model of the Atom',
          definition: '原子的幾乎全部質量與所有正電荷都集中在極微小的原子核內；電子則分布於核外廣大空間中。',
          example: '若將氫原子放大到足球場大小，原子核僅如場中央的一顆小彈珠。'
        },
        {
          id: 'fc-cathode-oil-drop',
          termZh: '陰極射線與油滴實驗的互補',
          termEn: 'Cathode Ray & Millikan Oil-Drop Experiments',
          definition: '陰極射線實驗測出電子的荷質比（e/m = 1.76 × 10⁸ C/g）；油滴實驗測出單一電子電量（e = 1.602 × 10⁻¹⁹ C），兩者相除即可求得電子質量。',
          example: 'm = (1.602 × 10⁻¹⁹ C) ÷ (1.76 × 10⁸ C/g) ≈ 9.10 × 10⁻²⁸ g。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '在密立坎（Millikan）油滴實驗與湯姆森（Thomson）陰極射線實驗中，是哪一項實驗直接測出「單一電子的電量」，進而讓電子質量得以被計算出來？',
          options: [
            { id: 'a', text: '湯姆森陰極射線管實驗' },
            { id: 'b', text: '密立坎油滴實驗' },
            { id: 'c', text: '拉塞福金箔散射實驗' },
            { id: 'd', text: '道耳頓氣體混合實驗' }
          ],
          correctId: 'b',
          explanation: '湯姆森測出電子的荷質比 (e/m)，而密立坎油滴實驗測出單一電子電荷 (1.602 × 10⁻¹⁹ C)，兩者相除即可算出電子質量。'
        },
        {
          id: 'c2-q2',
          question: '在拉塞福金箔散射實驗中，絕大多數 α 粒子直接穿過金箔，只有極少數發生大角度反彈。這項結果最有力地支持下列哪一項結論？',
          options: [
            { id: 'a', text: '原子是密度均勻、不可穿透的實心球體' },
            { id: 'b', text: '原子的正電荷均勻分散在整個原子球內（梅子布丁模型）' },
            { id: 'c', text: '原子內部大多是空曠空間，正電荷與幾乎全部質量集中在極小的原子核' },
            { id: 'd', text: '金原子中完全不含有帶負電的電子' }
          ],
          correctId: 'c',
          explanation: '若正電荷均勻分散，α 粒子不會受到足夠強的靜電排斥力而反彈；只有當正電荷與質量極度集中於微小原子核時，才會造成極少數大角度散射。'
        },
        {
          id: 'c2-q3',
          question: '將 α、β、γ 三種放射線同時通過一組垂直於行進方向的帶電平行金屬板（正極板在上、負極板在下），它們的偏轉情形為何？',
          options: [
            { id: 'a', text: 'α 向負極小幅偏轉、β 向正極大幅偏轉、γ 直線不偏轉' },
            { id: 'b', text: 'α 向正極大幅偏轉、β 向負極小幅偏轉、γ 直線不偏轉' },
            { id: 'c', text: 'α 與 β 都向負極偏轉、γ 向正極偏轉' },
            { id: 'd', text: '三種射線皆帶負電，全部向正極偏轉' }
          ],
          correctId: 'a',
          explanation: 'α 粒子帶 2+ 且質量大（約電子的 7400 倍），故向負極小幅偏轉；β 射線為高速電子（1−、質量極輕），向正極大幅偏轉；γ 射線為電中性電磁波，不受電場影響。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '計算題 · 由油滴實驗數據推算基本電荷與電子質量',
          question: '某組仿油滴實驗測得四顆帶電油滴的電荷分別為：A = −3.20 × 10⁻¹⁹ C、B = −4.81 × 10⁻¹⁹ C、C = −6.41 × 10⁻¹⁹ C、D = −8.01 × 10⁻¹⁹ C。已知陰極射線實驗測得電子的荷質比大小為 1.76 × 10⁸ C/g。(a) 試由相鄰油滴的電荷差值估計單一電子的電量大小 e，並列出各油滴附著幾個多餘電子。(b) 據此計算單一電子的質量（單位：g）。',
          solution: [
            '(a) 計算相鄰油滴電荷的絕對差值：|B − A| = 1.61 × 10⁻¹⁹ C、|C − B| = 1.60 × 10⁻¹⁹ C、|D − C| = 1.60 × 10⁻¹⁹ C，平均最小單位電荷 e ≈ 1.60 × 10⁻¹⁹ C。',
            '將各油滴總電量除以 1.60 × 10⁻¹⁹ C，得出附著電子數依序為：A = 2 個、B = 3 個、C = 4 個、D = 5 個。',
            '(b) 電子質量 m = e ÷ (e/m) = (1.60 × 10⁻¹⁹ C) ÷ (1.76 × 10⁸ C/g) ≈ 9.09 × 10⁻²⁸ g（與公認值 9.109 × 10⁻²⁸ g 非常接近）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-modern-atom',
      badge: '2-3',
      groupId: 'atomic-structure',
      titleZh: '現代原子結構與同位素',
      titleEn: 'Modern Atomic Structure & Isotopes',
      summaryZh: '熟悉質子、中子與電子的電荷與質量比例，判讀核種符號、同位素差異，並體會原子的奈米／皮米尺度。',
      estimatedMinutes: 6,
      learnSectionId: 'ch02-c3-learn',
      practiceSectionId: 'ch02-c3-practice',
      flashcards: [
        {
          id: 'fc-atomic-mass-number',
          termZh: '原子序與質量數',
          termEn: 'Atomic Number & Mass Number',
          definition: '原子序 (Z) 為原子核內的質子數，決定元素種類；質量數 (A) 為質子數加上中子數。',
          example: '¹⁴₆C 含有 6 個質子、6 個電子與 14 − 6 = 8 個中子。'
        },
        {
          id: 'fc-isotopes',
          termZh: '同位素',
          termEn: 'Isotopes',
          definition: '質子數相同（同一元素）但中子數不同、因而質量數不同的原子；化學性質幾乎完全相同。',
          example: '¹²C 與 ¹³C 皆為碳原子，都能形成化學性質幾乎一致的二氧化碳分子。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '氧-18 同位素的完整核種符號應如何表示？（已知氧的原子序為 8）',
          options: [
            { id: 'a', text: '¹⁰₈O' },
            { id: 'b', text: '¹⁸₈O' },
            { id: 'c', text: '¹⁰₁₈O' },
            { id: 'd', text: '⁸₁₈O' }
          ],
          correctId: 'b',
          explanation: '左上角標示質量數（18），左下角標示原子序／質子數（8），因此為 ¹⁸₈O。'
        },
        {
          id: 'c3-q2',
          question: '鐵離子 ⁵⁶₂₆Fe³⁺ 分別含有幾個質子、幾個中子與幾個電子？',
          options: [
            { id: 'a', text: '26 個質子、30 個中子、23 個電子' },
            { id: 'b', text: '26 個質子、30 個中子、29 個電子' },
            { id: 'c', text: '26 個質子、56 個中子、23 個電子' },
            { id: 'd', text: '23 個質子、33 個中子、26 個電子' }
          ],
          correctId: 'a',
          explanation: '原子序 Z = 26 代表有 26 個質子；中子數 = 質量數 − 質子數 = 56 − 26 = 30；淨電荷為 3+，代表失去 3 個電子，剩下 26 − 3 = 23 個電子。'
        },
        {
          id: 'c3-q3',
          question: '比較碳的兩種同位素 ¹²C 與 ¹⁴C，下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩者質子數不同，因此屬於不同元素' },
            { id: 'b', text: '兩者中子數相同，但核外電子數差 2 個' },
            { id: 'c', text: '兩者質子數與電子數皆相同（各為 6），中子數不同，化學性質幾乎一致' },
            { id: 'd', text: '¹⁴C 因為較重，無法與氧氣燃燒生成二氧化碳' }
          ],
          correctId: 'c',
          explanation: '同位素具有相同的質子數與中性狀態電子數（決定化學性質），僅中子數不同（¹²C 為 6 個、¹⁴C 為 8 個），故化學反應行為幾乎完全相同。'
        }
      ],
      problems: [
        {
          id: 'p1',
          label: '題目 1 · 原子尺度計算：硬幣與鉛筆線上的原子數',
          question: '一顆碳原子的直徑約為 1.54 Å（1 Å = 10⁻¹⁰ m = 100 pm）。(a) 請將此直徑換算為皮米（pm）。(b) 一條寬 0.20 mm 的鉛筆線橫切面上，大約可以並排多少顆碳原子？',
          solution: [
            '(a) 1.54 Å × (100 pm / 1 Å) = 154 pm。',
            '(b) 先將 0.20 mm 換算為 pm：0.20 mm × (10⁻³ m / 1 mm) × (1 pm / 10⁻¹² m) = 2.0 × 10⁸ pm。再除以單顆碳原子直徑 154 pm，得 (2.0 × 10⁸) / 154 ≈ 1.3 × 10⁶ 顆碳原子（約 130 萬顆）！'
          ]
        },
        {
          id: 'p2',
          label: '題目 2 · 同位素組成與離子記號',
          question: '請寫出包含左上角質量數的完整化學符號：(a) 含有 22 個質子、26 個中子與 19 個電子的離子；(b) 含有 16 個中子與 18 個電子的硫離子（已知硫的原子序為 16）。',
          solution: [
            '(a) 質子數 22 對應元素鈦（Ti），質量數 = 22 + 26 = 48；質子比電子多 3 個，淨電荷為 3+，故為 ⁴⁸Ti³⁺。',
            '(b) 硫（S）有 16 個質子，質量數 = 16 + 16 = 32；電子比質子多 2 個，淨電荷為 2−，故為 ³²S²⁻。'
          ]
        }
      ]
    },
    {
      slug: 'c4-atomic-weight',
      badge: '2-4',
      groupId: 'mass-periodic',
      titleZh: '原子量與質譜分析',
      titleEn: 'Atomic Weights & Mass Spectrometry',
      summaryZh: '理解原子質量單位（u）的定義、質譜圖訊號判讀，並計算多同位素加權平均原子量與反推天然豐度。',
      estimatedMinutes: 6,
      learnSectionId: 'ch02-c4-learn',
      practiceSectionId: 'ch02-c4-practice',
      flashcards: [
        {
          id: 'fc-atomic-weight',
          termZh: '平均原子量',
          termEn: 'Atomic Weight',
          definition: '自然界中該元素各同位素質量依其天然豐度（小數比例）加權平均得到的數值，以原子質量單位 (u) 表示。',
          example: '天然氯含 75.78% ³⁵Cl 與 24.22% ³⁷Cl，加權平均原子量為 35.45 u。'
        },
        {
          id: 'fc-amu-mass-spec',
          termZh: '原子質量單位與質譜儀',
          termEn: 'amu & Mass Spectrometer',
          definition: '規定單一 ¹²C 原子的質量精確等於 12 u（1 u ≈ 1.66054 × 10⁻²⁴ g）；質譜儀依離子的質量與電荷比分離同位素並測得豐度。',
          example: '質譜圖橫軸為原子質量（或 m/z），縱軸峰高代表各同位素的相對豐度百分比。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '溴（Br）在自然界有兩種主要且豐度相近的同位素：⁷⁹Br 與 ⁸¹Br。不需計算機，試估計溴的平均原子量最接近何值？',
          options: [
            { id: 'a', text: '約 79 u' },
            { id: 'b', text: '約 80 u' },
            { id: 'c', text: '約 81 u' },
            { id: 'd', text: '約 160 u' }
          ],
          correctId: 'b',
          explanation: '因為 ⁷⁹Br 與 ⁸¹Br 的天然豐度接近各半（約 50% vs 50%），加權平均約落在兩者正中間 80 u。'
        },
        {
          id: 'c4-q2',
          question: '天然硼（B）由 ¹⁰B（質量 10.013 u，豐度 19.9%）與 ¹¹B（質量 11.009 u，豐度 80.1%）組成。硼的平均原子量約為何？',
          options: [
            { id: 'a', text: '10.21 u' },
            { id: 'b', text: '10.51 u' },
            { id: 'c', text: '10.81 u' },
            { id: 'd', text: '11.01 u' }
          ],
          correctId: 'c',
          explanation: '加權平均 = (0.199 × 10.013 u) + (0.801 × 11.009 u) = 1.9926 + 8.8182 ≈ 10.81 u，因 ¹¹B 豐度較高而更靠近 11 u。'
        },
        {
          id: 'c4-q3',
          question: '關於原子質量單位（u）與質譜儀（Mass Spectrometer）的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '1 u 精確定義為單一 ¹H 原子的質量' },
            { id: 'b', text: '週期表上氯的原子量為 35.45 u，代表每顆氯原子都有 0.45 個中子' },
            { id: 'c', text: '1 u 精確定義為單一 ¹²C 原子質量的 1/12，質譜儀可分別量出各同位素質量與相對豐度' },
            { id: 'd', text: '質譜圖上只有單一尖峰代表該元素必含三種以上同位素' }
          ],
          correctId: 'c',
          explanation: '現代原子質量標準定義 ¹²C = 12 u（精確值）。氯的 35.45 u 是天然 ³⁵Cl 與 ³⁷Cl 依豐度加權平均的結果，並非單顆原子的質量。'
        }
      ],
      problems: [
        {
          id: 'p3',
          label: '題目 3 · 由同位素質量與豐度計算平均原子量',
          question: '天然矽（Si）由三種穩定同位素組成：²⁸Si（質量 27.97693 u，豐度 92.23%）、²⁹Si（質量 28.97649 u，豐度 4.68%）與 ³⁰Si（質量 29.97377 u，豐度 3.09%）。試計算矽的平均原子量。',
          solution: [
            '將各同位素質量乘以小數豐度後相加：',
            '(0.9223 × 27.97693 u) + (0.0468 × 28.97649 u) + (0.0309 × 29.97377 u)',
            '= 25.8031 + 1.3561 + 0.9262 = 28.0854 u ≈ 28.09 u。'
          ]
        },
        {
          id: 'p4',
          label: '題目 4 · 由平均原子量反推雙同位素豐度',
          question: '銅（Cu）有兩種天然同位素，質量分別為 62.9296 u（⁶³Cu）與 64.9278 u（⁶⁵Cu）。已知銅的平均原子量為 63.55 u，試求兩種同位素各自的天然豐度百分比。',
          solution: [
            '設 ⁶³Cu 的分數豐度為 x，則 ⁶⁵Cu 為 (1 − x)：',
            '62.9296 x + 64.9278 (1 − x) = 63.55',
            '整理得：−1.9982 x = −1.3778 → x ≈ 0.6895（68.95%）。',
            '因此 ⁶³Cu 豐度約 68.95%（或依有效數字寫 69%），⁶⁵Cu 豐度約 31.05%（31%）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-periodic-table',
      badge: '2-5',
      groupId: 'mass-periodic',
      titleZh: '週期表的結構與分類',
      titleEn: 'Structure & Classification of the Periodic Table',
      summaryZh: '認識族與週期的週期規律，區分金屬、類金屬與非金屬，並熟悉鹼金屬、鹼土金屬、鹵素與鈍氣特徵。',
      estimatedMinutes: 5,
      learnSectionId: 'ch02-c5-learn',
      practiceSectionId: 'ch02-c5-practice',
      flashcards: [
        {
          id: 'fc-periodic-table',
          termZh: '族與週期',
          termEn: 'Groups & Periods',
          definition: '週期表中直行稱為「族」（共 1–18 族，同族元素化學性質相似）；橫列稱為「週期」。',
          example: 'Li、Na、K 同屬第 1 族鹼金屬，皆柔軟且易與水劇烈反應。'
        },
        {
          id: 'fc-metals-nonmetals',
          termZh: '金屬、類金屬與非金屬',
          termEn: 'Metals, Metalloids & Nonmetals',
          definition: '週期表左側與中央多為導電導熱佳的金屬；右上角多為非金屬；兩者交界階梯線附近的 B、Si、Ge、As 為兼具部分性質的類金屬。',
          example: '氫（H）雖放在第 1 族上方，但屬於非金屬氣體（H₂）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '週期表中哪一族元素包含「兩個氣體、一個液體與兩個固體」（常溫下），但化學性質皆非常活潑且常形成 1− 陰離子？',
          options: [
            { id: 'a', text: '鹼金屬（第 1 族）' },
            { id: 'b', text: '鹼土金屬（第 2 族）' },
            { id: 'c', text: '鹵素（第 17 族）' },
            { id: 'd', text: '鈍氣（第 18 族）' }
          ],
          correctId: 'c',
          explanation: '第 17 族鹵素包含 F₂、Cl₂（氣體）、Br₂（液體）與 I₂、At（固體），常得到 1 個電子形成 1− 陰離子。'
        },
        {
          id: 'c5-q2',
          question: '下列哪一組元素在週期表分類中「全部屬於類金屬（Metalloids）」？',
          options: [
            { id: 'a', text: 'B（硼）、Si（矽）、Ge（鍺）、As（砷）' },
            { id: 'b', text: 'Al（鋁）、Si（矽）、P（磷）、S（硫）' },
            { id: 'c', text: 'Li（鋰）、Na（鈉）、K（鉀）、Rb（銣）' },
            { id: 'd', text: 'C（碳）、N（氮）、O（氧）、F（氟）' }
          ],
          correctId: 'a',
          explanation: 'B、Si、Ge、As 皆位於金屬與非金屬交界階梯線上，屬於典型的類金屬（如矽、鍺廣泛用於半導體）。'
        },
        {
          id: 'c5-q3',
          question: '放射性同位素 ⁹⁰Sr 一旦進入人體，容易取代骨骼中的鈣（Ca）而長期沉積。從週期表的結構來看，最合理的解釋為何？',
          options: [
            { id: 'a', text: 'Sr 與 Ca 位於同一橫列（同週期）' },
            { id: 'b', text: 'Sr 與 Ca 原子量完全相同' },
            { id: 'c', text: 'Sr 與 Ca 同屬第 2 族鹼土金屬，化學性質極為相似' },
            { id: 'd', text: 'Sr 屬於鈍氣，不會在體內發生任何改變' }
          ],
          correctId: 'c',
          explanation: '同族元素的價電子環境與化學性質非常相似。Sr 與 Ca 同屬第 2 族鹼土金屬，皆易失去 2 個電子形成 2+ 陽離子（Sr²⁺、Ca²⁺）。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '應用題 · 由週期表位置分類元素與預測化學性質',
          question: '某五種元素的週期表位置如下：X（第 3 週期、第 1 族）、Y（第 3 週期、第 14 族）、Z（第 4 週期、第 17 族）、W（第 2 週期、第 18 族）、Q（第 3 週期、第 2 族）。(a) 請分別判斷五者的分類（金屬／類金屬／非金屬）與族別名稱（若屬主要族別）。(b) 預測 X、Q、Z 各自常形成的穩定離子，以及 X 與 Z、Q 與 Z 結合的化合物化學式。(c) 其中哪一種元素在常溫常壓下呈液態？哪一種常以單原子氣體存在？',
          solution: [
            '(a) 對應元素依序為 X = Na（金屬，鹼金屬）、Y = Si（類金屬，第 14 族）、Z = Br（非金屬，鹵素）、W = Ne（非金屬，鈍氣）、Q = Mg（金屬，鹼土金屬）。',
            '(b) 穩定離子分別為 X⁺（Na⁺）、Q²⁺（Mg²⁺）、Z⁻（Br⁻）；電中性化合物化學式為 XZ（NaBr）與 QZ₂（MgBr₂）。',
            '(c) 常溫常壓下呈液態的非金屬是 Z（溴，Br₂）；極不活潑、常以單原子氣體存在的是 W（氖，Ne）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-molecules',
      badge: '2-6',
      groupId: 'molecules-ions-naming',
      titleZh: '分子、化學式與模型',
      titleEn: 'Molecules, Chemical Formulas & Models',
      summaryZh: '熟記自然界七種雙原子分子，區分分子式與實驗式，並比較五種常用的分子結構表示與立體模型。',
      estimatedMinutes: 5,
      learnSectionId: 'ch02-c6-learn',
      practiceSectionId: 'ch02-c6-practice',
      flashcards: [
        {
          id: 'fc-diatomic',
          termZh: '雙原子分子',
          termEn: 'Diatomic Molecules',
          definition: '由兩個相同或不同原子組成的分子；自然界中有七種元素常以雙原子分子形式存在。',
          example: 'H₂、N₂、O₂、F₂、Cl₂、Br₂ 與 I₂ 皆為常見雙原子元素。'
        },
        {
          id: 'fc-empirical-molecular',
          termZh: '分子式 vs. 實驗式',
          termEn: 'Molecular vs. Empirical Formula',
          definition: '分子式標示單一分子內實際的原子數量；實驗式則僅呈現各元素原子的最簡整數比。',
          example: '葡萄糖的分子式為 C₆H₁₂O₆，實驗式為 CH₂O；離子化合物一律使用實驗式。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '運動時肌肉累積的乳酸（Lactic acid）分子式為 C₃H₆O₃，它的實驗式（Empirical Formula）為何？',
          options: [
            { id: 'a', text: 'CHO' },
            { id: 'b', text: 'CH₂O' },
            { id: 'c', text: 'C₃H₆O₃' },
            { id: 'd', text: 'CH₃O' }
          ],
          correctId: 'b',
          explanation: '將 C₃H₆O₃ 的各原子下標同除以最大公因數 3，得到最簡整數比 CH₂O。'
        },
        {
          id: 'c6-q2',
          question: '下列哪一種元素在自然界常溫常壓下「不是」以雙原子分子的形式存在？',
          options: [
            { id: 'a', text: '氯（Cl）' },
            { id: 'b', text: '氮（N）' },
            { id: 'c', text: '氬（Ar）' },
            { id: 'd', text: '碘（I）' }
          ],
          correctId: 'c',
          explanation: '七種常見雙原子元素為 H₂、N₂、O₂、F₂、Cl₂、Br₂ 與 I₂。氬（Ar）是第 18 族鈍氣，在自然界中以單原子氣體存在。'
        },
        {
          id: 'c6-q3',
          question: '在表示甲烷（CH₄）的五種分子模型中，哪一種模型最能真實反映「原子的相對大小比例與分子的實際佔據體積」？',
          options: [
            { id: 'a', text: '分子式（Molecular formula）' },
            { id: 'b', text: '平面結構式（Structural formula）' },
            { id: 'c', text: '球棍模型（Ball-and-stick model）' },
            { id: 'd', text: '空間填充模型（Space-filling model）' }
          ],
          correctId: 'd',
          explanation: '空間填充模型依原子真實半徑比例放大繪製並相互接觸，最能呈現分子的實際外觀體積；球棍模型則更適合觀察鍵角。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '應用題 · 實驗式化簡與分子模型選用',
          question: '請完成下列問題：(a) 寫出丁烯（C₄H₈）、草酸（H₂C₂O₄）與苯（C₆H₆）的實驗式。(b) 若分析出某氣態碳氫化合物的實驗式為 CH₂，能否只靠此資訊確定它的分子式必為乙烯（C₂H₄）？請說明理由與仍需測定的物理量。(c) 若要繪製論文插圖，同時清楚呈現四面體 CH₄ 的立體鍵角方向，最適合採用哪兩種表示法？',
          solution: [
            '(a) 丁烯 C₄H₈ 同除以 4 → CH₂；草酸 H₂C₂O₄ 同除以 2 → HCO₂；苯 C₆H₆ 同除以 6 → CH。',
            '(b) 不能。因為 C₂H₄（乙烯）與 C₄H₈（丁烯）等多種烯類都擁有相同實驗式 CH₂；必須額外測定該氣體的分子量（molar mass / molecular weight），才能決定實驗式的整數倍數並寫出真實分子式。',
            '(c) 最適合採用「透視圖（Perspective drawing，利用實線、實心楔形與虛線楔形）」或「球棍模型（Ball-and-stick model）」。'
          ]
        }
      ]
    },
    {
      slug: 'c7-ions',
      badge: '2-7',
      groupId: 'molecules-ions-naming',
      titleZh: '離子與離子化合物',
      titleEn: 'Ions & Ionic Compounds',
      summaryZh: '學會由週期表預測主族陽、陰離子電荷，辨識離子化合物與分子化合物，並以電中性原則組裝含多原子離子的化學式。',
      estimatedMinutes: 5,
      learnSectionId: 'ch02-c7-learn',
      practiceSectionId: 'ch02-c7-practice',
      flashcards: [
        {
          id: 'fc-cation-anion',
          termZh: '陽離子與陰離子',
          termEn: 'Cations & Anions',
          definition: '原子失去電子帶正電成為陽離子（多為金屬）；得到電子帶負電成為陰離子（多為非金屬）。',
          example: 'Na 失去 1 個電子成為 Na⁺；Cl 得到 1 個電子成為 Cl⁻。'
        },
        {
          id: 'fc-polyatomic-neutrality',
          termZh: '多原子離子與電中性原則',
          termEn: 'Polyatomic Ions & Charge Neutrality',
          definition: '離子化合物的總正電荷必須恰好抵銷總負電荷，且一律寫成實驗式。當多原子離子（如 NO₃⁻、SO₄²⁻、NH₄⁺）在化學式中出現超過 1 個時，必須加上括號。',
          example: '1 個 Mg²⁺ 需搭配 2 個 NO₃⁻，化學式寫作 Mg(NO₃)₂。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '鈉離子（Na⁺）與硫離子（S²⁻）結合形成的離子化合物，其正確化學式為何？',
          options: [
            { id: 'a', text: 'Na₂S' },
            { id: 'b', text: 'NaS' },
            { id: 'c', text: 'NaS₂' },
            { id: 'd', text: 'Na₂S₂' }
          ],
          correctId: 'a',
          explanation: '為使正負電荷總和為 0，需要 2 個 Na⁺（共 +2）來平衡 1 個 S²⁻（−2），化學式為 Na₂S。'
        },
        {
          id: 'c7-q2',
          question: '下列四種化合物中，哪一種屬於「離子化合物（Ionic Compound）」？',
          options: [
            { id: 'a', text: 'SO₂' },
            { id: 'b', text: 'CCl₄' },
            { id: 'c', text: 'NH₄NO₃' },
            { id: 'd', text: 'N₂O₄' }
          ],
          correctId: 'c',
          explanation: '雖然 NH₄NO₃ 全由非金屬元素組成，但它是由多原子陽離子 NH₄⁺ 與多原子陰離子 NO₃⁻ 靠靜電力結合而成的離子化合物；其餘三者皆為共價分子化合物。'
        },
        {
          id: 'c7-q3',
          question: '鈣離子（Ca²⁺）與磷酸根離子（PO₄³⁻）結合形成的電中性化合物，其正確化學式為何？',
          options: [
            { id: 'a', text: 'CaPO₄' },
            { id: 'b', text: 'Ca₂(PO₄)₃' },
            { id: 'c', text: 'Ca₃PO₄₂' },
            { id: 'd', text: 'Ca₃(PO₄)₂' }
          ],
          correctId: 'd',
          explanation: '電荷 2+ 與 3− 的最小公倍數為 6，故需 3 個 Ca²⁺（共 +6）與 2 個 PO₄³⁻（共 −6）；PO₄³⁻ 為多原子離子且數量大於 1，必須加括號寫作 Ca₃(PO₄)₂。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '應用題 · 離子電荷平衡與多原子離子括號判讀',
          question: '請運用電中性原則寫出下列離子配對的正確化學式，並說明是否需要括號：(a) Mg²⁺ 與 PO₄³⁻；(b) NH₄⁺ 與 CO₃²⁻；(c) Al³⁺ 與 SO₄²⁻。(d) 說明為何 (NH₄)₂CO₃ 雖完全不含金屬元素卻屬於離子化合物，而 CO₂ 則屬於分子化合物。',
          solution: [
            '(a) 電荷最小公倍數為 6 → 3 個 Mg²⁺（+6）配 2 個 PO₄³⁻（−6），寫作 Mg₃(PO₄)₂（PO₄³⁻ 為多原子離子且出現 2 次，須加括號）。',
            '(b) 電荷最小公倍數為 2 → 2 個 NH₄⁺（+2）配 1 個 CO₃²⁻（−2），寫作 (NH₄)₂CO₃（NH₄⁺ 出現 2 次須加括號，CO₃²⁻ 僅 1 個不需括號）。',
            '(c) 電荷最小公倍數為 6 → 2 個 Al³⁺（+6）配 3 個 SO₄²⁻（−6），寫作 Al₂(SO₄)₃（SO₄²⁻ 出現 3 次，須加括號）。',
            '(d) (NH₄)₂CO₃ 由帶正電的 NH₄⁺ 與帶負電的 CO₃²⁻ 透過靜電引力組成離子晶體，因此屬於離子化合物；CO₂ 則由非金屬原子共價鍵結成獨立分子，屬分子化合物。'
          ]
        }
      ]
    },
    {
      slug: 'c8-nomenclature',
      badge: '2-8',
      groupId: 'molecules-ions-naming',
      titleZh: '無機化合物命名工坊',
      titleEn: 'Naming Inorganic Compounds',
      summaryZh: '掌握含氧陰離子字首字尾階梯（per-/-ate/-ite/hypo-）、過渡金屬羅馬數字、酸類命名轉換與二元分子希臘字首。',
      estimatedMinutes: 7,
      learnSectionId: 'ch02-c8-learn',
      practiceSectionId: 'ch02-c8-practice',
      flashcards: [
        {
          id: 'fc-oxyanions',
          termZh: '含氧陰離子命名',
          termEn: 'Oxyanions (-ate / -ite)',
          definition: '含氧多原子陰離子中，較常見且氧較多者字尾為 -ate，少一個氧者為 -ite；再增減氧則加 per- 或 hypo-。',
          example: 'ClO₄⁻ (perchlorate)、ClO₃⁻ (chlorate)、ClO₂⁻ (chlorite)、ClO⁻ (hypochlorite)。'
        },
        {
          id: 'fc-acids',
          termZh: '酸類命名規則',
          termEn: 'Naming Acids',
          definition: '無氧酸 (-ide) 改為 hydro-___-ic acid；含氧酸則將 -ate 改為 -ic acid、-ite 改為 -ous acid。',
          example: 'HCl 為 hydrochloric acid；H₂SO₄ 為 sulfuric acid；H₂SO₃ 為 sulfurous acid。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '化合物 NaClO₂ 的正確系統英文名稱為何？',
          options: [
            { id: 'a', text: 'Sodium chlorine oxide' },
            { id: 'b', text: 'Sodium chlorite' },
            { id: 'c', text: 'Sodium chlorate' },
            { id: 'd', text: 'Sodium hypochlorite' }
          ],
          correctId: 'b',
          explanation: 'ClO₂⁻ 比氯酸根 ClO₃⁻ (chlorate) 少一個氧原子，故為亞氯酸根 chlorite，合併鈉離子即為 sodium chlorite。'
        },
        {
          id: 'c8-q2',
          question: '紅棕色鐵鏽主要成分之一 Fe₂O₃ 的正確系統英文名稱為何？',
          options: [
            { id: 'a', text: 'Iron oxide' },
            { id: 'b', text: 'Diiron trioxide' },
            { id: 'c', text: 'Iron(II) oxide' },
            { id: 'd', text: 'Iron(III) oxide' }
          ],
          correctId: 'd',
          explanation: 'Fe 為可變價過渡金屬，必須以羅馬數字標示電荷。3 個 O²⁻ 共帶 6−，故 2 個鐵離子每個帶 3+，正確名稱為 iron(III) oxide。'
        },
        {
          id: 'c8-q3',
          question: '水溶液中的 H₂SO₃ 源自亞硫酸根 SO₃²⁻（sulfite），依含氧酸命名規則其正確英文名稱為何？',
          options: [
            { id: 'a', text: 'Sulfuric acid' },
            { id: 'b', text: 'Sulfurous acid' },
            { id: 'c', text: 'Hydrosulfuric acid' },
            { id: 'd', text: 'Dihydrogen sulfite' }
          ],
          correctId: 'b',
          explanation: '含氧酸中，-ite 陰離子（sulfite）對應字尾改為 -ous acid，因此 H₂SO₃ 稱為 sulfurous acid；sulfuric acid 則是 H₂SO₄。'
        }
      ],
      problems: [
        {
          id: 'p5',
          label: '題目 5 · 無機化合物命名與化學式寫法',
          question: '請寫出下列物質的英文系統名稱或化學式：(a) Fe(NO₃)₂、(b) Cr₂(CO₃)₃、(c) iron(III) carbonate、(d) chloric acid、(e) dinitrogen tetroxide。',
          solution: [
            '(a) iron(II) nitrate（硝酸根 NO₃⁻ 為 1−，兩個共 2−，故鐵為 2+）。',
            '(b) chromium(III) carbonate（碳酸根 CO₃²⁻ 共 3 個得 6−，2 個鉻分攤得每個 Cr³⁺）。',
            '(c) Fe₂(CO₃)₃。',
            '(d) HClO₃（-ic acid 對應 -ate 陰離子 chlorate ClO₃⁻）。',
            '(e) N₂O₄（di- 代表 2，tetra- 遇 oxide 省去 a 成 tetroxide 代表 4）。'
          ]
        }
      ]
    },
    {
      slug: 'c9-organic-intro',
      badge: '2-9',
      groupId: 'molecules-ions-naming',
      titleZh: '簡單有機化合物入門',
      titleEn: 'Introduction to Simple Organic Compounds',
      summaryZh: '認識碳骨架的烷類通式、將氫替換為羥基（—OH）衍生的醇類，並辨別相同分子式但接法不同的結構異構物。',
      estimatedMinutes: 5,
      learnSectionId: 'ch02-c9-learn',
      practiceSectionId: 'ch02-c9-practice',
      flashcards: [
        {
          id: 'fc-isomers',
          termZh: '結構異構物',
          termEn: 'Structural Isomers',
          definition: '擁有完全相同的分子式，但原子彼此連接順序或官能基位置不同的化合物。',
          example: '1-丙醇（—OH 在端碳）與 2-丙醇（—OH 在中間碳）皆為 C₃H₈O。'
        },
        {
          id: 'fc-alkanes-alcohols',
          termZh: '烷類與醇類通式',
          termEn: 'Alkanes (-ane) & Alcohols (-ol)',
          definition: '飽和直鏈烷類僅含 C—C 與 C—H 單鍵，通式為 CₙH₂ₙ₊₂；將其中一個 H 取代為羥基（—OH）即成醇類，通式為 CₙH₂ₙ₊₁OH。',
          example: '乙烷為 C₂H₆（常溫氣體）；乙醇為 C₂H₅OH（常溫液體）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '汽油的重要指標成分「辛烷（octane）」屬於含 8 個碳原子的烷類，其正確分子式為何？',
          options: [
            { id: 'a', text: 'C₈H₁₆' },
            { id: 'b', text: 'C₈H₁₇' },
            { id: 'c', text: 'C₈H₁₈' },
            { id: 'd', text: 'C₈H₂₀' }
          ],
          correctId: 'c',
          explanation: '飽和烷類的通式為 CₙH₂ₙ₊₂，代入 n = 8 可得 H 原子數為 2(8) + 2 = 18，分子式為 C₈H₁₈。'
        },
        {
          id: 'c9-q2',
          question: '將甲烷、乙烷、丙烷等氣態烷類中的一個氫原子替換為「羥基（—OH）」後，會形成哪一類有機化合物，且常溫狀態有何變化？',
          options: [
            { id: 'a', text: '形成醇類（Alcohols），常溫下全變為無色液體' },
            { id: 'b', text: '形成離子化合物，常溫下為白色結晶固體' },
            { id: 'c', text: '仍為碳氫化合物，常溫下依舊是無色氣體' },
            { id: 'd', text: '形成含氧酸類，溶於水完全分解' }
          ],
          correctId: 'a',
          explanation: '羥基（—OH）為醇類（字尾 -ol）的官能基，會大幅改變物質性質，使甲醇、乙醇、丙醇在常溫下皆呈液態。'
        },
        {
          id: 'c9-q3',
          question: '關於 1-丙醇（CH₃–CH₂–CH₂–OH）與俗稱異丙醇的 2-丙醇（CH₃–CH(OH)–CH₃），下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩者屬於同一種化合物，只是書寫順序不同' },
            { id: 'b', text: '兩者分子式不同，因為 —OH 接的位置不一樣' },
            { id: 'c', text: '兩者是同位素，差異在於碳原子的中子數' },
            { id: 'd', text: '兩者互為結構異構物，分子式皆為 C₃H₈O，但性質略有不同' }
          ],
          correctId: 'd',
          explanation: '1-丙醇與 2-丙醇擁有完全相同的原子組成（C₃H₈O），但官能基 —OH 連接在不同碳上，因此互為結構異構物（Structural isomers）。'
        }
      ],
      problems: [
        {
          id: 'p6',
          label: '題目 6 · 簡單有機化合物與異構物',
          question: '(a) 寫出含六個碳的直鏈烷類「己烷（hexane）」之分子式。(b) 若將己烷的其中一個 H 原子替換為 —OH 官能基，所衍生的醇類名稱與分子式為何？(c) 正丁烷與異丁烷為何屬於結構異構物？',
          solution: [
            '(a) 烷類通式為 CₙH₂ₙ₊₂，n = 6 時分子式為 C₆H₁₄。',
            '(b) 稱為己醇（hexanol，例如 1-hexanol），分子式為 C₆H₁₃OH（或 C₆H₁₄O）。',
            '(c) 兩者分子式皆為 C₄H₁₀，但正丁烷四個碳連成一直鏈，異丁烷則具有支鏈結構，因原子連接順序不同而成為異構物。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch02-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '比較質子（1.0073 u）、中子（1.0087 u）與電子（5.486 × 10⁻⁴ u）的質量，若某中性碳原子含 6 個質子、6 個中子與 6 個電子，哪一項敘述最正確？',
      options: [
        { id: 'a', text: '原子的質量主要來自核外 6 個高速旋轉的電子' },
        { id: 'b', text: '單一質子的質量約為單一電子的 1800 倍以上，原子核集中超過 99.9% 的質量' },
        { id: 'c', text: '電子與質子質量相近，因此原子核只佔約一半質量' },
        { id: 'd', text: '中子不帶電，因此完全不具質量' }
      ],
      correctId: 'b',
      explanation: '1.0073 ÷ (5.486 × 10⁻⁴) ≈ 1836；幾乎所有原子質量都集中在原子核內的質子與中子中。'
    },
    {
      id: 'rev-q2',
      question: '固定 28.0 g 氮氣分別與氧氣形成 N₂O（需 16.0 g 氧）與 NO₂（需 64.0 g 氧）。根據倍比定律，兩種化合物所含氧的質量比為多少？',
      options: [
        { id: 'a', text: '1 : 2' },
        { id: 'b', text: '1 : 3' },
        { id: 'c', text: '1 : 4' },
        { id: 'd', text: '2 : 3' }
      ],
      correctId: 'c',
      explanation: '在固定氮質量（28.0 g）的基準下，氧的結合質量比為 16.0 g : 64.0 g = 1 : 4（對應 N₂O = N₁O₀.₅ 與 NO₂ = N₁O₂，0.5 : 2 = 1 : 4）。'
    },
    {
      id: 'rev-q3',
      question: '已知溴的原子序為 35，屬於第 17 族鹵素。核種離子 ⁸¹₃₅Br⁻ 的質子數、中子數與電子數分別為何？',
      options: [
        { id: 'a', text: '35 質子、46 中子、36 電子' },
        { id: 'b', text: '35 質子、46 中子、34 電子' },
        { id: 'c', text: '35 質子、81 中子、36 電子' },
        { id: 'd', text: '36 質子、45 中子、35 電子' }
      ],
      correctId: 'a',
      explanation: '質子數 = Z = 35；中子數 = 81 − 35 = 46；陰離子帶 1− 電荷表示多得 1 個電子，故電子數 = 35 + 1 = 36。'
    },
    {
      id: 'rev-q4',
      question: '假想元素 X 在自然界只有兩種同位素：¹⁰X（質量 10.00 u）與 ¹¹X（質量 11.00 u）。若質譜測得 X 的平均原子量為 10.25 u，則 ¹⁰X 的天然豐度為何？',
      options: [
        { id: 'a', text: '25%' },
        { id: 'b', text: '50%' },
        { id: 'c', text: '75%' },
        { id: 'd', text: '90%' }
      ],
      correctId: 'c',
      explanation: '設 ¹⁰X 的分數豐度為 x：10.00 x + 11.00(1 − x) = 10.25 → −x = −0.75 → x = 0.75（75%）。驗算：0.75×10 + 0.25×11 = 10.25 u。'
    },
    {
      id: 'rev-q5',
      question: '在常溫常壓（25 °C、1 atm）下，週期表中唯一呈液態的「非金屬元素」與唯一呈液態的「金屬元素」依序為何？',
      options: [
        { id: 'a', text: '氯（Cl₂）與鎵（Ga）' },
        { id: 'b', text: '溴（Br₂）與汞（Hg）' },
        { id: 'c', text: '碘（I₂）與汞（Hg）' },
        { id: 'd', text: '溴（Br₂）與鈉（Na）' }
      ],
      correctId: 'b',
      explanation: '第 17 族鹵素的溴（Br₂）是常溫唯一液態非金屬；第 12 族的汞（Hg）是常溫唯一液態金屬。'
    },
    {
      id: 'rev-q6',
      question: '下列四種常見化合物中，哪一種的實驗式（Empirical Formula）與「葡萄糖（C₆H₁₂O₆）」不同？',
      options: [
        { id: 'a', text: '乙酸（C₂H₄O₂）' },
        { id: 'b', text: '乳酸（C₃H₆O₃）' },
        { id: 'c', text: '甲醛（CH₂O）' },
        { id: 'd', text: '乙二醇（C₂H₆O₂）' }
      ],
      correctId: 'd',
      explanation: '葡萄糖、乙酸、乳酸與甲醛的實驗式皆為 CH₂O；唯有乙二醇（C₂H₆O₂）各下標同除以 2 後得到 CH₃O，實驗式不同。'
    },
    {
      id: 'rev-q7',
      question: '某第 2 族元素（鈣，Ca）與硝酸根（NO₃⁻）結合成離子化合物，其正確化學式與英文名稱為何？',
      options: [
        { id: 'a', text: 'CaNO₃；calcium(II) nitrate' },
        { id: 'b', text: 'Ca(NO₃)₂；calcium nitrate' },
        { id: 'c', text: 'Ca(NO₃)₂；calcium(II) nitrate' },
        { id: 'd', text: 'Ca₂NO₃；calcium dinitrate' }
      ],
      correctId: 'b',
      explanation: '鈣屬第 2 族主族金屬，固定形成 Ca²⁺，命名不加羅馬數字；搭配 2 個 NO₃⁻ 成 Ca(NO₃)₂，名為 calcium nitrate。'
    },
    {
      id: 'rev-q8',
      question: '比較 CuCl₂（離子化合物）與 SCl₂（二元分子化合物）的正確英文系統命名，下列配對何者完全正確？',
      options: [
        { id: 'a', text: 'copper dichloride；sulfur dichloride' },
        { id: 'b', text: 'copper(II) chloride；sulfur(II) chloride' },
        { id: 'c', text: 'copper(II) chloride；sulfur dichloride' },
        { id: 'd', text: 'copper(I) chloride；monosulfur dichloride' }
      ],
      correctId: 'c',
      explanation: '離子化合物中的可變價過渡金屬 Cu 須標示羅馬數字，故 CuCl₂ 為 copper(II) chloride；二元分子化合物則使用希臘字首且省略第一個元素的 mono-，故 SCl₂ 為 sulfur dichloride。'
    },
    {
      id: 'rev-q9',
      question: '比照氯的含氧陰離子階梯（perchlorate ClO₄⁻），已知溴對應的含氧陰離子 BrO₄⁻ 稱為 perbromate，則酸 HBrO₄ 的正確英文名稱為何？',
      options: [
        { id: 'a', text: 'Hydrobromic acid' },
        { id: 'b', text: 'Bromous acid' },
        { id: 'c', text: 'Bromic acid' },
        { id: 'd', text: 'Perbromic acid' }
      ],
      correctId: 'd',
      explanation: '含氧酸命名規則中，保留 per- 字首並將 -ate 字尾改為 -ic acid，因此 perbromate（BrO₄⁻）對應的酸即為 perbromic acid。'
    },
    {
      id: 'rev-q10',
      question: '比較乙烷（C₂H₆）、乙醇（C₂H₅OH）與丙醇（C₃H₇OH），下列哪一項敘述最符合有機化合物入門概念？',
      options: [
        { id: 'a', text: '將乙烷的一個 H 換成 —OH 後會得到醇類乙醇，常溫由氣體變為液體' },
        { id: 'b', text: '乙醇與丙醇皆只含單鍵，因此屬於碳氫化合物（Hydrocarbons）' },
        { id: 'c', text: '直鏈丙烷（C₃H₈）的實驗式為 CH₃' },
        { id: 'd', text: '將 —OH 接在乙烷的不同碳原子上會產生 1-乙醇與 2-乙醇兩種位置異構物' }
      ],
      correctId: 'a',
      explanation: '乙烷為無色氣體，換上 —OH 羥基形成乙醇後常溫為液體；醇類含氧故非純碳氫化合物；丙烷實驗式仍為 C₃H₈；乙烷兩碳對稱等價，需至少 3 個碳（丙醇）才會出現 1-／2- 的 —OH 位置異構物。'
    }
  ]
}
