import type { ChapterConceptMap } from './types'

export const CH20_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 20,
  chapterKey: 'ch20',
  partLabel: 'Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 20',
  titleZh: '電化學',
  subtitleEn: 'Electrochemistry',
  introStory:
    '現代社會仰賴電力驅動手機、電動車與醫療器材，但電能本身難以直接儲存，必須透過氧化還原反應轉化為可攜帶的化學能。本章將從電子轉移與半反應平衡出發，一路深入伏打電池、標準還原電位、自由能與能斯特方程式，並解密商用電池、金屬防鏽與工業電解背後的化學法則。',
  groups: [
    {
      id: 'g1-redox-cells',
      labelZh: '氧化還原與伏打電池基礎',
      labelEn: 'Redox & Voltaic Cells',
      descriptionZh: '辨識電子轉移與氧化數變化、以半反應法平衡方程式，並建構自發供電的伏打電池。',
      color: 'teal'
    },
    {
      id: 'g2-potentials-nernst',
      labelZh: '電池電位、熱力學與能斯特方程式',
      labelEn: 'Cell Potentials, Thermodynamics & Nernst',
      descriptionZh: '利用標準還原電位預測自發性、串聯 E° 與 ΔG°／K，並以能斯特方程式掌握非標準條件與濃差電池。',
      color: 'amber'
    },
    {
      id: 'g3-applications',
      labelZh: '電化學應用：電池、腐蝕與電解',
      labelEn: 'Batteries, Corrosion & Electrolysis',
      descriptionZh: '探索鉛蓄、鋰離子與氫燃料電池設計，解析鐵生鏽與陰極保護，並進行電解與電鍍的法拉第定量計算。',
      color: 'emerald'
    }
  ],
  concepts: [
    // =========================================================================
    // 20-1
    // =========================================================================
    {
      slug: 'c1-redox-oxidation-states',
      badge: '20-1',
      groupId: 'g1-redox-cells',
      titleZh: '氧化數與氧化還原反應',
      titleEn: 'Oxidation States and Redox Reactions',
      summaryZh: '透過氧化數變化追蹤電子流向，準確辨識被氧化／被還原物質以及氧化劑與還原劑。',
      estimatedMinutes: 6,
      learnSectionId: 'ch20-c1-learn',
      practiceSectionId: 'ch20-c1-practice',
      flashcards: [
        {
          id: 'ch20-fc-1',
          termZh: '氧化與還原',
          termEn: 'Oxidation and Reduction',
          definition: '氧化是指原子失去電子、氧化數上升的過程；還原是指原子獲得電子、氧化數下降的過程。兩者必同時發生。',
          example: 'Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g) 中，Zn 由 0 升至 +2（氧化），H⁺ 由 +1 降至 0（還原）。'
        },
        {
          id: 'ch20-fc-2',
          termZh: '氧化劑與還原劑',
          termEn: 'Oxidizing Agent & Reducing Agent',
          definition: '氧化劑（Oxidant）促使他人氧化、自己獲得電子而被還原；還原劑（Reductant）促使他人還原、自己失去電子而被氧化。',
          example: '在鎳鎘電池放電反應中，Cd 失去電子被氧化，因此 Cd 是還原劑；NiO₂ 得到電子被還原，因此 NiO₂ 是氧化劑。'
        },
        {
          id: 'ch20-fc-3',
          termZh: '氧化數',
          termEn: 'Oxidation Number (Oxidation State)',
          definition: '為追蹤共價或離子反應中電子分配而建立的「記帳數字」，並非分子中真實的靜電電荷，但能快速判斷是否發生氧化還原。',
          example: '過氯酸根 ClO₄⁻ 中 O 為 −2，故 Cl 的氧化數為 +7；過氧化氫 H₂O₂ 中 O 為特殊的 −1。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在過氯酸根離子 ClO₄⁻ 中，氯（Cl）的氧化數為何？',
          options: [
            { id: 'a', text: '−1' },
            { id: 'b', text: '+3' },
            { id: 'c', text: '+5' },
            { id: 'd', text: '+7' }
          ],
          correctId: 'd',
          explanation: '在多數含氧離子中 O 的氧化數為 −2，設 Cl 為 x，則 x + 4(−2) = −1，解得 x = +7。'
        },
        {
          id: 'c1-q2',
          question: '在酸性反應 2 Br⁻(aq) + H₂O₂(aq) + 2 H⁺(aq) → Br₂(aq) + 2 H₂O(l) 中，何者擔任「還原劑」？',
          options: [
            { id: 'a', text: 'Br⁻(aq)' },
            { id: 'b', text: 'H₂O₂(aq)' },
            { id: 'c', text: 'H⁺(aq)' },
            { id: 'd', text: 'Br₂(aq)' }
          ],
          correctId: 'a',
          explanation: 'Br⁻ 的氧化數從 −1 升至 Br₂ 中的 0，代表它失去電子而被氧化，因此 Br⁻ 是還原劑；H₂O₂ 中的 O 從 −1 降至 −2，為氧化劑。'
        },
        {
          id: 'c1-q3',
          question: '關於氧化還原反應的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '若某物質被還原，代表其氧化數上升且失去電子' },
            { id: 'b', text: '還原劑在反應過程中自身會被氧化' },
            { id: 'c', text: '只有在形成離子化合物時才會發生氧化還原反應' },
            { id: 'd', text: '反應物與產物氧化數皆不變的沉澱反應也屬於氧化還原反應' }
          ],
          correctId: 'b',
          explanation: '還原劑提供電子給其他物質使其還原，自身失去電子而被氧化。共價反應（如 2 H₂ + O₂ → 2 H₂O）同樣屬於氧化還原反應。'
        }
      ],
      problems: [
        {
          id: 'ch20-p1',
          label: '題目 1｜基礎｜辨識火箭推進劑中的氧化數變化',
          question:
            '聯胺（N₂H₄）與四氧化二氮（N₂O₄）混合會自燃並產生 N₂ 與 H₂O，常作為太空船推進劑。請寫出平衡方程式，標出各元素的氧化數，並指出氧化劑、還原劑與每莫耳 N₂O₄ 反應時轉移的電子莫耳數。',
          solution: [
            '步驟 1（配平反應式）：2 N₂H₄(l) + N₂O₄(l) → 3 N₂(g) + 4 H₂O(g)。',
            '步驟 2（標定氧化數）：在 N₂H₄ 中 H 為 +1，故 N 為 −2；在 N₂O₄ 中 O 為 −2，故 N 為 +4；產物 N₂ 中 N 為 0，H₂O 中 H 為 +1、O 為 −2。',
            '步驟 3（判斷氧化與還原）：N₂H₄ 中的 N 由 −2 升至 0（被氧化），因此 N₂H₄ 是還原劑；N₂O₄ 中的 N 由 +4 降至 0（被還原），因此 N₂O₄ 是氧化劑。',
            '步驟 4（計算轉移電子數）：1 mol N₂O₄ 含 2 mol N，每個 N 從 +4 降至 0 需得 4 e⁻，總共轉移 2 × 4 = 8 mol 電子。'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-2
    // =========================================================================
    {
      slug: 'c2-half-reaction-balancing',
      badge: '20-2',
      groupId: 'g1-redox-cells',
      titleZh: '半反應法平衡方程式',
      titleEn: 'Balancing Redox Equations',
      summaryZh: '按「非 H/O 原子 → H₂O → H⁺（鹼性加 OH⁻）→ 電子」的系統步驟，精準配平酸鹼水溶液的氧化還原反應。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c2-learn',
      practiceSectionId: 'ch20-c2-practice',
      flashcards: [
        {
          id: 'ch20-fc-4',
          termZh: '半反應',
          termEn: 'Half-Reaction',
          definition: '將氧化還原反應拆開，單獨呈現氧化（電子在產物側）或還原（電子在反應物側）的平衡離子方程式。',
          example: '氧化半反應：Sn²⁺ → Sn⁴⁺ + 2 e⁻；還原半反應：2 Fe³⁺ + 2 e⁻ → 2 Fe²⁺。'
        },
        {
          id: 'ch20-fc-5',
          termZh: '鹼性條件中和法',
          termEn: 'Basic-Solution Balancing Strategy',
          definition: '先假設在酸性溶液中配平 O（加 H₂O）與 H（加 H⁺），接著在兩側同時加入與 H⁺ 等量的 OH⁻ 將 H⁺ 中和為 H₂O，最後消去多餘水分子。',
          example: 'CN⁻ + 2 OH⁻ → CNO⁻ + H₂O + 2 e⁻（最終方程式不含 H⁺）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '在酸性水溶液中以半反應法平衡單一半反應時，正確的元素與電荷平衡順序為何？',
          options: [
            { id: 'a', text: '電子 → H → O → 其他原子' },
            { id: 'b', text: 'O → H → 其他原子 → 電子' },
            { id: 'c', text: '其他原子 → 加 H₂O 配 O → 加 H⁺ 配 H → 加 e⁻ 配電荷' },
            { id: 'd', text: '其他原子 → 加 H⁺ 配 H → 加 e⁻ 配電荷 → 加 H₂O 配 O' }
          ],
          correctId: 'c',
          explanation: '必須先配平非 H、O 的原子，再用 H₂O 配 O、用 H⁺ 配 H，最後加電子配平兩側淨電荷，才不會互相干擾。'
        },
        {
          id: 'c2-q2',
          question: '將 Cr(s) + NO₃⁻(aq) → Cr³⁺(aq) + NO(g) 在酸性溶液中平衡至最小整數係數後，平衡式為何？',
          options: [
            { id: 'a', text: 'Cr(s) + NO₃⁻(aq) + 4 H⁺(aq) → Cr³⁺(aq) + NO(g) + 2 H₂O(l)' },
            { id: 'b', text: 'Cr(s) + NO₃⁻(aq) + 2 H⁺(aq) → Cr³⁺(aq) + NO(g) + H₂O(l)' },
            { id: 'c', text: 'Cr(s) + 3 NO₃⁻(aq) → Cr³⁺(aq) + 3 NO(g)' },
            { id: 'd', text: '2 Cr(s) + NO₃⁻(aq) + 4 H⁺(aq) → 2 Cr³⁺(aq) + NO(g) + 2 H₂O(l)' }
          ],
          correctId: 'a',
          explanation: '氧化：Cr → Cr³⁺ + 3 e⁻；還原：NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O。兩者皆轉移 3 e⁻，直接相加得 Cr + NO₃⁻ + 4 H⁺ → Cr³⁺ + NO + 2 H₂O（兩側淨電荷皆為 +3）。'
        },
        {
          id: 'c2-q3',
          question: '在鹼性溶液中完成並平衡 CN⁻(aq) + MnO₄⁻(aq) → CNO⁻(aq) + MnO₂(s) 後，總反應式中 OH⁻ 出現在哪一側、係數為何？',
          options: [
            { id: 'a', text: '反應物側，係數 2' },
            { id: 'b', text: '產物側，係數 2' },
            { id: 'c', text: '反應物側，係數 4' },
            { id: 'd', text: '產物側，係數 6' }
          ],
          correctId: 'b',
          explanation: '總平衡式為 3 CN⁻ + H₂O + 2 MnO₄⁻ → 3 CNO⁻ + 2 MnO₂ + 2 OH⁻，產物側有 2 個 OH⁻，兩側淨電荷皆為 −5。'
        }
      ],
      problems: [
        {
          id: 'ch20-p2',
          label: '題目 2｜進階｜鹼性溶液中鋁還原亞硝酸根的半反應平衡',
          question:
            '請在鹼性水溶液中，使用半反應法完成並平衡下列反應至最小整數係數：NO₂⁻(aq) + Al(s) → NH₃(aq) + Al(OH)₄⁻(aq)，並確認最終方程式中 OH⁻ 的位置與係數。',
          solution: [
            '步驟 1（按酸性配平還原半反應）：NO₂⁻ + 7 H⁺ + 6 e⁻ → NH₃ + 2 H₂O。',
            '步驟 2（按酸性配平氧化半反應）：Al + 4 H₂O → Al(OH)₄⁻ + 4 H⁺ + 3 e⁻。',
            '步驟 3（乘倍消去電子）：氧化半反應乘 2 得 2 Al + 8 H₂O → 2 Al(OH)₄⁻ + 8 H⁺ + 6 e⁻。',
            '步驟 4（相加並化簡）：NO₂⁻ + 2 Al + 6 H₂O → NH₃ + 2 Al(OH)₄⁻ + H⁺。',
            '步驟 5（轉為鹼性環境）：兩側同加 1 OH⁻，右側 H⁺ + OH⁻ 合併為 H₂O 並與左側消去 1 個 H₂O，最終得 OH⁻(aq) + NO₂⁻(aq) + 2 Al(s) + 5 H₂O(l) → NH₃(aq) + 2 Al(OH)₄⁻(aq)（OH⁻ 在反應物側，係數 1，兩側淨電荷皆為 −2）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-3
    // =========================================================================
    {
      slug: 'c3-voltaic-cells',
      badge: '20-3',
      groupId: 'g1-redox-cells',
      titleZh: '伏打電池構造與離子遷移',
      titleEn: 'Voltaic Cells and Ion Migration',
      summaryZh: '理解陽極、陰極、外電路電子流向與鹽橋離子遷移如何共同維持電中性並產生持續電流。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c3-learn',
      practiceSectionId: 'ch20-c3-practice',
      flashcards: [
        {
          id: 'ch20-fc-6',
          termZh: '陽極與陰極（伏打電池）',
          termEn: 'Anode (−) and Cathode (+)',
          definition: '發生氧化的電極稱為陽極（Anode），發生還原的電極稱為陰極（Cathode）。在自發供電的伏打電池中，陽極為負極（−）、陰極為正極（+），電子由陽極經外電路流向陰極。',
          example: '記憶口訣「An Ox – Red Cat」：Anode = Oxidation，Reduction = Cathode。'
        },
        {
          id: 'ch20-fc-7',
          termZh: '鹽橋',
          termEn: 'Salt Bridge',
          definition: '內含不參與反應之惰性電解質（如 NaNO₃ 凝膠）的 U 型管，讓陰離子移向陽極、陽離子移向陰極，以維持兩半電池溶液的電中性並形成閉合迴路。',
          example: '一旦拔除鹽橋，兩杯溶液電荷累積無法中和，外電路電流會立刻歸零。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '關於正常運作中的伏打電池（Voltaic Cell），下列敘述何者正確？',
          options: [
            { id: 'a', text: '電子經由外電路從陽極流向陰極' },
            { id: 'b', text: '氧化反應發生在陰極' },
            { id: 'c', text: '鹽橋中的陰離子會向陰極半電池移動' },
            { id: 'd', text: '陰極帶有負電荷（−）' }
          ],
          correctId: 'a',
          explanation: '在伏打電池中，陽極（−）發生氧化並釋出電子，電子經外電路流向陰極（+）使陽離子還原；鹽橋中的陰離子流向陽極、陽離子流向陰極以保持電中性。'
        },
        {
          id: 'c3-q2',
          question: '一伏打電池的半反應為 Ni(s) → Ni²⁺(aq) + 2 e⁻ 與 Cu²⁺(aq) + 2 e⁻ → Cu(s)。關於 Cu 電極所在的半電池，下列描述何者最準確？',
          options: [
            { id: 'a', text: 'Cu 電極質量減少，且鹽橋陽離子流入該半電池' },
            { id: 'b', text: 'Cu 電極質量增加，且鹽橋陽離子流入該半電池' },
            { id: 'c', text: 'Cu 電極質量減少，且鹽橋陰離子流入該半電池' },
            { id: 'd', text: 'Cu 電極質量增加，且鹽橋陰離子流入該半電池' }
          ],
          correctId: 'b',
          explanation: 'Cu²⁺ 獲得電子還原成金屬 Cu 析出在電極表面（質量增加）；因溶液中正電荷減少，鹽橋的陽離子必須流入陰極半電池補充正電荷。'
        },
        {
          id: 'c3-q3',
          question: '在電池簡記法 Fe(s) | Fe²⁺(aq) || Ag⁺(aq) | Ag(s) 中，雙直線「||」與左側半電池分別代表什麼？',
          options: [
            { id: 'a', text: '「||」代表相界，左側為陰極' },
            { id: 'b', text: '「||」代表鹽橋或多孔隔板，左側為陽極（氧化半電池）' },
            { id: 'c', text: '「||」代表鹽橋，左側為陰極（還原半電池）' },
            { id: 'd', text: '「||」代表外接電源，左側為負極' }
          ],
          correctId: 'b',
          explanation: '依慣例電池簡記法為「陽極 | 陽極溶液 || 陰極溶液 | 陰極」，單線代表相界，雙線代表鹽橋或多孔隔板。'
        }
      ],
      problems: [
        {
          id: 'ch20-p3',
          label: '題目 3｜基礎｜設計惰性電極伏打電池並標示粒子流向',
          question:
            '已知酸性條件下的自發反應為 Cr₂O₇²⁻(aq) + 14 H⁺(aq) + 6 I⁻(aq) → 2 Cr³⁺(aq) + 3 I₂(s) + 7 H₂O(l)。若將兩組溶液分別置於兩個燒杯並以白金（Pt）箔作為電極與鹽橋連接，請說明：(a) 陽極與陰極半反應；(b) 電子流向與兩極正負號；(c) 電極質量是否改變。',
          solution: [
            '(a) 氧化（陽極）：6 I⁻(aq) → 3 I₂(s) + 6 e⁻；還原（陰極）：Cr₂O₇²⁻(aq) + 14 H⁺(aq) + 6 e⁻ → 2 Cr³⁺(aq) + 7 H₂O(l)。',
            '(b) 電子由浸在 KI 溶液中的白金陽極（負極 −）流出，經外電路流向浸在酸性 K₂Cr₂O₇ 溶液中的白金陰極（正極 +）；鹽橋陽離子移向陰極杯，陰離子移向陽極杯。',
            '(c) 白金屬於惰性電極，僅提供電子轉移的導電表面而本身不參與反應，因此兩支白金電極本身的質量皆不改變。'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-4
    // =========================================================================
    {
      slug: 'c4-standard-reduction-potentials',
      badge: '20-4',
      groupId: 'g2-potentials-nernst',
      titleZh: '標準還原電位與氧化還原強度',
      titleEn: 'Standard Reduction Potentials',
      summaryZh: '以標準氫電極（SHE）為零點，計算標準電池電位 E°cell 並比較氧化劑與還原劑的相對強弱。',
      estimatedMinutes: 8,
      learnSectionId: 'ch20-c4-learn',
      practiceSectionId: 'ch20-c4-practice',
      flashcards: [
        {
          id: 'ch20-fc-8',
          termZh: '標準氫電極（SHE）',
          termEn: 'Standard Hydrogen Electrode (SHE)',
          definition: '以白金電極接觸 1 M H⁺(aq) 與 100 kPa H₂(g)，人為定義其標準還原電位 E°red = 0 V，作為量測所有半電池電位的基準參考點。',
          example: '將 Zn/Zn²⁺ 與 SHE 接成電池測得 +0.76 V（Zn 為陽極），推得 E°red(Zn²⁺/Zn) = −0.76 V。'
        },
        {
          id: 'ch20-fc-9',
          termZh: '標準還原電位（內含性質）',
          termEn: 'Standard Reduction Potential (E°red)',
          definition: '在 25 °C、1 M、100 kPa 下半反應進行還原的傾向。E°red 愈正代表愈易還原（反應物為強氧化劑）；且電位是「能量／電荷（J/C）」的比值，故改變反應係數時不可將 E°red 乘倍。',
          example: 'F₂ (E°red = +2.87 V) 是最強氧化劑；Li (E°red = −3.05 V) 是最強還原劑。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '已知 E°red(Ni²⁺/Ni) = −0.28 V，E°red(Ag⁺/Ag) = +0.80 V。則伏打電池 2 Ag⁺(aq) + Ni(s) → 2 Ag(s) + Ni²⁺(aq) 的標準電動勢 E°cell 為何？',
          options: [
            { id: 'a', text: '+0.52 V' },
            { id: 'b', text: '+1.08 V' },
            { id: 'c', text: '+1.88 V' },
            { id: 'd', text: '−1.08 V' }
          ],
          correctId: 'b',
          explanation: 'E°red 是內含性質，即使 Ag 半反應乘以 2 也不得把 +0.80 V 乘以 2。E°cell = E°red(陰極) − E°red(陽極) = (+0.80) − (−0.28) = +1.08 V。'
        },
        {
          id: 'c4-q2',
          question: '已知 E°red：Cr₂O₇²⁻/Cr³⁺ = +1.33 V、NO₃⁻/NO = +0.96 V、Ag⁺/Ag = +0.80 V。三者作為「氧化劑」由弱到強的順序為何？',
          options: [
            { id: 'a', text: 'Cr₂O₇²⁻ < NO₃⁻ < Ag⁺' },
            { id: 'b', text: 'NO₃⁻ < Ag⁺ < Cr₂O₇²⁻' },
            { id: 'c', text: 'Ag⁺ < NO₃⁻ < Cr₂O₇²⁻' },
            { id: 'd', text: 'Ag⁺ < Cr₂O₇²⁻ < NO₃⁻' }
          ],
          correctId: 'c',
          explanation: 'E°red 愈正代表愈容易獲得電子（愈容易被還原），因此氧化能力愈強：Ag⁺ (+0.80 V) < NO₃⁻ (+0.96 V) < Cr₂O₇²⁻ (+1.33 V)。'
        },
        {
          id: 'c4-q3',
          question: '將 Fe/Fe²⁺ (E°red = −0.44 V) 分別與 Cu/Cu²⁺ (+0.34 V)、Ni/Ni²⁺ (−0.28 V)、Zn/Zn²⁺ (−0.76 V) 組成三個伏打電池，鐵在哪幾組電池中擔任「陽極」？',
          options: [
            { id: 'a', text: '僅 Fe–Zn 電池' },
            { id: 'b', text: '僅 Fe–Cu 電池' },
            { id: 'c', text: 'Fe–Cu 與 Fe–Ni 兩組電池' },
            { id: 'd', text: '全部三組電池' }
          ],
          correctId: 'c',
          explanation: '陽極是 E°red 較負（較小）的一側。Fe (−0.44 V) 比 Cu (+0.34 V) 與 Ni (−0.28 V) 都更負，故在 Fe–Cu 與 Fe–Ni 中皆為陽極；但在 Fe–Zn 中 Zn (−0.76 V) 更負，由 Zn 當陽極。'
        }
      ],
      problems: [
        {
          id: 'ch20-p4',
          label: '題目 4｜基礎｜利用已知電池電壓反推未知標準還原電位',
          question:
            '一伏打電池以 2 Eu²⁺(aq) + Ni²⁺(aq) → 2 Eu³⁺(aq) + Ni(s) 進行自發反應，測得標準電池電位 E°cell = +0.07 V。已知 E°red(Ni²⁺/Ni) = −0.28 V，請計算半反應 Eu³⁺(aq) + e⁻ → Eu²⁺(aq) 的標準還原電位 E°red。',
          solution: [
            '步驟 1（辨識陰陽極）：Ni²⁺ 還原成 Ni(s)，故 Ni²⁺/Ni 為陰極；Eu²⁺ 氧化成 Eu³⁺，故 Eu³⁺/Eu²⁺ 為陽極。',
            '步驟 2（代入標準電池電位公式）：E°cell = E°red(陰極) − E°red(陽極)。',
            '步驟 3（解未知數）：+0.07 V = (−0.28 V) − E°red(Eu³⁺/Eu²⁺)。',
            '步驟 4（求得結果）：E°red(Eu³⁺/Eu²⁺) = −0.28 V − 0.07 V = −0.35 V（注意係數 2 不影響 E°red）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-5
    // =========================================================================
    {
      slug: 'c5-free-energy-equilibrium',
      badge: '20-5',
      groupId: 'g2-potentials-nernst',
      titleZh: '自由能、平衡常數與最大電功',
      titleEn: 'Free Energy, Equilibrium Constant, and Electrical Work',
      summaryZh: '連結熱力學與電化學三大樞紐：ΔG° = −nFE°、E° = (RT/nF) ln K，並量化電池可輸出的最大電功。',
      estimatedMinutes: 8,
      learnSectionId: 'ch20-c5-learn',
      practiceSectionId: 'ch20-c5-practice',
      flashcards: [
        {
          id: 'ch20-fc-10',
          termZh: '法拉第常數（F）',
          termEn: 'Faraday Constant',
          definition: '1 莫耳電子所攜帶的總電荷量：F = 96,485 C/mol = 96,485 J/(V·mol)，是連結電荷、電壓與焦耳能量的橋樑。',
          example: '由 ΔG° = −nFE° 可見，每 1 V 電位差對應每莫耳電子 96.485 kJ 的自由能變化。'
        },
        {
          id: 'ch20-fc-11',
          termZh: '最大電功與千瓦小時',
          termEn: 'Maximum Electrical Work (wmax) & kWh',
          definition: '自發電池可對外界作的最大有用電功等於自由能變化 wmax = ΔG = −nFEcell；工業電能常用千瓦小時表示，1 kWh = 3.6 × 10⁶ J。',
          example: '若反應為非自發（E < 0, ΔG > 0），外加電源電壓 Eext 必須大於 |Ecell| 才能驅動反應。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '對於一個在標準條件下 E° > 0 V 的氧化還原反應，下列關於 ΔG° 與平衡常數 K 的敘述何者正確？',
          options: [
            { id: 'a', text: 'ΔG° > 0 且 K > 1' },
            { id: 'b', text: 'ΔG° < 0 且 K > 1' },
            { id: 'c', text: 'ΔG° > 0 且 0 < K < 1' },
            { id: 'd', text: 'ΔG° < 0 且 0 < K < 1' }
          ],
          correctId: 'b',
          explanation: '由 ΔG° = −nFE° 與 ΔG° = −RT ln K 可知：E° > 0 時，ΔG° 必為負（正反應自發），且 ln K > 0 即 K > 1。'
        },
        {
          id: 'c5-q2',
          question: '若將某氧化還原方程式的所有係數皆乘以 1/2（轉移電子數 n 減半），則 E°、ΔG° 與 K 的變化分別為何？',
          options: [
            { id: 'a', text: 'E° 減半、ΔG° 減半、K 減半' },
            { id: 'b', text: 'E° 不變、ΔG° 減半、K 變為原本的平方根（√K）' },
            { id: 'c', text: 'E° 不變、ΔG° 不變、K 不變' },
            { id: 'd', text: 'E° 加倍、ΔG° 減半、K 變為 K²' }
          ],
          correctId: 'b',
          explanation: 'E° 是內含性質不受係數影響；ΔG° = −nFE° 為外延性質，隨 n 減半而減半；又 K = exp(−ΔG°/RT)，故新平衡常數為 K^(1/2) = √K。'
        },
        {
          id: 'c5-q3',
          question: '298 K 下某兩電子轉移反應（n = 2）的 E° = +0.30 V，則其 ΔG° 最接近下列何值？（F = 96,485 J/(V·mol)）',
          options: [
            { id: 'a', text: '−28.9 kJ/mol' },
            { id: 'b', text: '−57.9 kJ/mol' },
            { id: 'c', text: '+57.9 kJ/mol' },
            { id: 'd', text: '−115.8 kJ/mol' }
          ],
          correctId: 'b',
          explanation: 'ΔG° = −nFE° = −(2)(96,485)(0.30) = −57,891 J/mol ≈ −57.9 kJ/mol。'
        }
      ],
      problems: [
        {
          id: 'ch20-p5',
          label: '題目 5｜中階｜計算銀氧化反應的 ΔG°、K 與最大電功',
          question:
            '已知 298 K 下 E°red(O₂/H₂O) = +1.23 V，E°red(Ag⁺/Ag) = +0.80 V，F = 96,485 J/(V·mol)，R = 8.314 J/(mol·K)。針對反應 4 Ag(s) + O₂(g) + 4 H⁺(aq) → 4 Ag⁺(aq) + 2 H₂O(l)，請計算：(a) E°；(b) ΔG°（kJ/mol）；(c) 平衡常數 K；(d) 若改寫為 2 Ag + ½ O₂ + 2 H⁺ → 2 Ag⁺ + H₂O，這三個數值各為何？',
          solution: [
            '(a) 還原為 O₂ (+1.23 V)、氧化為 Ag (+0.80 V)，故 E° = 1.23 − 0.80 = +0.43 V。',
            '(b) 轉移電子數 n = 4，ΔG° = −nFE° = −(4)(96,485)(0.43) = −1.66 × 10⁵ J/mol ≈ −1.7 × 10² kJ/mol。',
            '(c) ln K = −ΔG° / (RT) = (1.66 × 10⁵) / (8.314 × 298) ≈ 67.0（若用 −170 kJ 約 68.6），故 K ≈ 1 × 10²⁹（教科書有效數字取 −170 kJ 時得 9 × 10²⁹）。',
            '(d) 方程式減半時：E° 仍為 +0.43 V（不變），n = 2 故 ΔG° 減半為 −83 kJ/mol，K 開根號變為約 3 × 10¹⁴（或 4 × 10¹⁴）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-6
    // =========================================================================
    {
      slug: 'c6-nernst-concentration-cells',
      badge: '20-6',
      groupId: 'g2-potentials-nernst',
      titleZh: '能斯特方程式與濃差電池',
      titleEn: 'Nernst Equation and Concentration Cells',
      summaryZh: '量化離子濃度與氣體分壓對電池電壓的影響，並理解濃差電池、pH 計與生物細胞膜電位原理。',
      estimatedMinutes: 8,
      learnSectionId: 'ch20-c6-learn',
      practiceSectionId: 'ch20-c6-practice',
      flashcards: [
        {
          id: 'ch20-fc-12',
          termZh: '能斯特方程式',
          termEn: 'Nernst Equation',
          definition: '描述非標準條件下電池電位與反應商 Q 的關係：E = E° − (RT/nF) ln Q；在 298 K 可簡化為 E = E° − (0.0592 V / n) log Q。',
          example: '增加反應物濃度或降低產物濃度會使 Q 變小，進而提高電池電壓 E；當電池放電至平衡時 Q = K 且 E = 0 V。'
        },
        {
          id: 'ch20-fc-13',
          termZh: '濃差電池',
          termEn: 'Concentration Cell',
          definition: '兩半電池使用完全相同的電極與物種（因此 E°cell = 0 V），純粹靠兩側溶液濃度差產生電動勢的伏打電池；稀溶液側為陽極（氧化增濃），濃溶液側為陰極（還原變稀）。',
          example: 'pH 計電極、電鰻發電細胞以及人類心臟節律細胞的 K⁺ 膜電位，皆運用濃差電位原理。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '對於伏打電池 Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)（E° = +1.10 V），下列哪項操作會使電池電壓 E「升高」？',
          options: [
            { id: 'a', text: '在陽極半電池加入更多 ZnCl₂ 固體提高 [Zn²⁺]' },
            { id: 'b', text: '提高陰極半電池的 [Cu²⁺] 並稀釋陽極的 [Zn²⁺]' },
            { id: 'c', text: '將鋅電極的表面積裁切為原本的一半' },
            { id: 'd', text: '讓電池持續放電一小時' }
          ],
          correctId: 'b',
          explanation: 'Q = [Zn²⁺]/[Cu²⁺]。提高 [Cu²⁺] 並降低 [Zn²⁺] 會使 Q < 1、log Q < 0，依能斯特方程式 E 升高；純固體面積不影響 Q。'
        },
        {
          id: 'c6-q2',
          question: '以兩個相同的 Ni/Ni²⁺ 半電池組成濃差電池，左側 [Ni²⁺] = 1.00 × 10⁻³ M，右側 [Ni²⁺] = 1.00 M（298 K）。下列何者正確？',
          options: [
            { id: 'a', text: '因為 E°cell = 0 V，所以此電池電壓恆為 0 V' },
            { id: 'b', text: '右側（濃溶液）為陽極，且 E = +0.089 V' },
            { id: 'c', text: '左側（稀溶液）為陽極，且 E ≈ +0.089 V' },
            { id: 'd', text: '左側（稀溶液）為陰極，且右側電極質量減少' }
          ],
          correctId: 'c',
          explanation: '稀溶液端 Ni(s) 氧化成 Ni²⁺ 提高濃度（陽極），濃溶液端 Ni²⁺ 還原析出（陰極）。E = 0 − (0.0592/2) log(10⁻³/1.00) = +0.0888 V ≈ +0.089 V。'
        },
        {
          id: 'c6-q3',
          question: '當一顆伏打電池完全「沒電」（E = 0 V）時，從熱力學角度代表什麼狀態？',
          options: [
            { id: 'a', text: 'E° = 0 V 且 Q = 1' },
            { id: 'b', text: '反應已達化學平衡，此時 Q = K 且 ΔG = 0' },
            { id: 'c', text: '陽極與陰極的金屬質量完全相等' },
            { id: 'd', text: '鹽橋中的離子已經全部反應完畢' }
          ],
          correctId: 'b',
          explanation: '放電過程中 Q 不斷增大，直到 Q = K 時 ΔG = −nFE = 0，系統達到平衡而無淨電流。'
        }
      ],
      problems: [
        {
          id: 'ch20-p6',
          label: '題目 6｜進階｜以濃差電池原理反推未知溶液的 pH 值',
          question:
            '在 298 K 下，以兩個氫氣電極（P(H₂) 皆為 100.0 kPa）組成濃差電池：電極 2 為標準氫電極（[H⁺] = 1.00 M），電極 1 浸在未知 pH 的溶液中。測得電池電壓 E = +0.211 V，且電子由電極 1 流向電極 2。請求出電極 1 溶液的 pH 值。',
          solution: [
            '步驟 1（確認陰陽極與總反應）：電子由電極 1 流向電極 2，故電極 1 為陽極（H₂ → 2 H⁺(x M) + 2 e⁻）、電極 2 為陰極（2 H⁺(1.00 M) + 2 e⁻ → H₂）。總反應為 2 H⁺(1.00 M) → 2 H⁺(x M)，E° = 0 V，n = 2。',
            '步驟 2（代入能斯特方程式求 Q）：0.211 = 0 − (0.0592 / 2) log Q ⇒ log Q = −(0.211 × 2) / 0.0592 = −7.13。',
            '步驟 3（由 Q 求 [H⁺]）：Q = x² / (1.00)² = 10^(−7.13) = 7.4 × 10⁻⁸ ⇒ x = [H⁺] = √(7.4 × 10⁻⁸) = 2.7 × 10⁻⁴ M。',
            '步驟 4（計算 pH）：pH = −log(2.7 × 10⁻⁴) = 3.57。'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-7
    // =========================================================================
    {
      slug: 'c7-batteries-fuel-cells',
      badge: '20-7',
      groupId: 'g3-applications',
      titleZh: '商業電池、鋰電池與氫燃料電池',
      titleEn: 'Batteries and Fuel Cells',
      summaryZh: '比較一次／二次電池與燃料電池的電極反應、串聯電壓、能量密度與電動車材料安全權衡。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c7-learn',
      practiceSectionId: 'ch20-c7-practice',
      flashcards: [
        {
          id: 'ch20-fc-14',
          termZh: '一次電池 vs. 二次電池',
          termEn: 'Primary Cell vs. Secondary Cell',
          definition: '一次電池（如鹼性電池）放電後不可逆，無法充電；二次電池（如鉛蓄、鎳氫、鋰離子電池）可藉外加電源逆轉電極反應而重複充電。',
          example: '鉛蓄電池放電產生的固體 PbSO₄ 附著在極板上，使充電時能順利還原回 Pb 與 PbO₂。'
        },
        {
          id: 'ch20-fc-15',
          termZh: '質量與體積能量密度',
          termEn: 'Specific & Volumetric Energy Density',
          definition: '質量能量密度（Wh/kg）衡量每公斤儲能多寡（決定電池輕重）；體積能量密度（Wh/L）衡量每公升儲能多寡（決定體積大小）。',
          example: '鋰原子質量極輕且 E°red = −3.05 V，使鋰離子電池同時擁有最高的質量與體積能量密度，成為電動車與手機首選。'
        },
        {
          id: 'ch20-fc-16',
          termZh: '氫氣 PEM 燃料電池',
          termEn: 'Hydrogen–PEM Fuel Cell',
          definition: '並非封閉式儲能電池，而是須持續供應 H₂ 與 O₂ 燃料的伏打電池；質子交換膜（PEM）扮演鹽橋只允許 H⁺ 通過，產物僅有水。',
          example: '陽極 2 H₂ → 4 H⁺ + 4 e⁻；陰極 O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O，運作約 80 °C 並以 Pt 催化。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '關於常見商用電池的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '一次電池可透過外接充電器反覆使用' },
            { id: 'b', text: '電池標示「+」號的端點是發生氧化反應的陽極' },
            { id: 'c', text: '反應物與產物多為固體的電池（如鉛蓄電池）因固體不進入 Q，放電電壓較為平穩' },
            { id: 'd', text: '將兩顆 1.5 V 電池串聯後，總電壓仍維持 1.5 V' }
          ],
          correctId: 'c',
          explanation: '固體活度為 1 不出現在反應商 Q 中，因此放電期間電壓相對平穩；串聯電池的總電壓為各單胞電壓之和，且正極（+）為發生還原的陰極。'
        },
        {
          id: 'c7-q2',
          question: '許多電動車將鋰離子電池陰極從 LiCoO₂ 改為尖晶石型 LiMn₂O₄，主要考量為何？',
          options: [
            { id: 'a', text: 'LiMn₂O₄ 的儲電容量比 LiCoO₂ 高出兩倍' },
            { id: 'b', text: 'LiMn₂O₄ 不易發生熱失控燃燒、壽命較長且錳較便宜環保（但容量約為 LiCoO₂ 的 2/3）' },
            { id: 'c', text: 'LiMn₂O₄ 屬於一次電池不需要充電' },
            { id: 'd', text: 'LiMn₂O₄ 使用水作為電解液所以完全沒有電壓' }
          ],
          correctId: 'b',
          explanation: 'LiMn₂O₄ 雖容量僅約 LiCoO₂ 的三分之二，但在安全性（抗熱失控）、壽命、成本與環保上具備顯著優勢。'
        },
        {
          id: 'c7-q3',
          question: '氫氣質子交換膜（PEM）燃料電池與傳統鋰離子電池最大的根本差異為何？',
          options: [
            { id: 'a', text: '燃料電池不涉及氧化還原反應' },
            { id: 'b', text: '燃料電池非封閉系統，須從外部持續供應燃料（H₂）與氧化劑（O₂）才能發電' },
            { id: 'c', text: '燃料電池必須外接市電才能產生電壓' },
            { id: 'd', text: '燃料電池的副產物是大量 CO₂ 溫室氣體' }
          ],
          correctId: 'b',
          explanation: '燃料電池與電池一樣是自發伏打電池，但反應物不封裝在殼內而是從外部持續供給，氫燃料電池的反應產物只有水。'
        }
      ],
      problems: [
        {
          id: 'ch20-p7',
          label: '題目 7｜中階｜鹼性電池放電時的反應物消耗與電量計算',
          question:
            '某鹼性電池放電時，陽極消耗了 4.50 g 的鋅粉（Zn = 65.38 g/mol）。依近似總反應 Zn(s) + 2 MnO₂(s) + 2 H₂O(l) → Zn(OH)₂(s) + 2 MnO(OH)(s)（MnO₂ = 86.94 g/mol，F = 96,485 C/mol），請計算：(a) 陰極同時被還原的 MnO₂ 質量（g）；(b) 從 Zn 轉移至 MnO₂ 的總電量（C）。',
          solution: [
            '步驟 1（計算消耗的 Zn 莫耳數）：n(Zn) = 4.50 g / 65.38 g/mol = 0.06883 mol。',
            '(a) 依方程式係數比 Zn : MnO₂ = 1 : 2，故消耗 n(MnO₂) = 2 × 0.06883 = 0.1377 mol；質量 = 0.1377 mol × 86.94 g/mol = 12.0 g MnO₂。',
            '(b) 每 1 mol Zn 氧化釋出 2 mol e⁻，故轉移電子數 = 2 × 0.06883 = 0.1377 mol e⁻；總電量 Q = 0.1377 mol × 96,485 C/mol = 1.33 × 10⁴ C。'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-8
    // =========================================================================
    {
      slug: 'c8-corrosion-cathodic-protection',
      badge: '20-8',
      groupId: 'g3-applications',
      titleZh: '金屬腐蝕機構與陰極保護',
      titleEn: 'Corrosion and Cathodic Protection',
      summaryZh: '剖析水滴微電池如何造成鐵生鏽，並運用 E°red 設計鍍鋅與犧牲陽極的陰極保護策略。',
      estimatedMinutes: 7,
      learnSectionId: 'ch20-c8-learn',
      practiceSectionId: 'ch20-c8-practice',
      flashcards: [
        {
          id: 'ch20-fc-17',
          termZh: '鐵的電化學腐蝕（生鏽）',
          termEn: 'Electrochemical Corrosion of Iron',
          definition: '鐵在同時接觸水與氧氣時形成局部伏打電池：應力處或缺氧處為陽極（Fe → Fe²⁺ + 2 e⁻），富氧處為陰極（O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O），Fe²⁺ 再氧化成水合氧化鐵（Fe₂O₃·xH₂O）。',
          example: '酸性環境與道路除冰鹽（電解質）會大幅加速生鏽；當溶液 pH > 9 時則幾乎不腐蝕。'
        },
        {
          id: 'ch20-fc-18',
          termZh: '陰極保護與犧牲陽極',
          termEn: 'Cathodic Protection & Sacrificial Anode',
          definition: '將比受保護金屬更容易氧化（E°red 更負）的活性金屬與其電性連接，讓活性金屬作為「犧牲陽極」優先腐蝕，強迫受保護金屬成為陰極。',
          example: '鍍鋅鐵（Zn, −0.76 V）與埋地鐵管外接鎂塊（Mg, −2.37 V）皆能有效保護鐵（−0.44 V）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '已知 E°red：Ag⁺ (+0.80 V)、Cu²⁺ (+0.34 V)、Ni²⁺ (−0.28 V)、Fe²⁺ (−0.44 V)、Zn²⁺ (−0.76 V)。下列哪一種金屬能為鐵提供「陰極保護」？',
          options: [
            { id: 'a', text: 'Ag' },
            { id: 'b', text: 'Cu' },
            { id: 'c', text: 'Ni' },
            { id: 'd', text: 'Zn' }
          ],
          correctId: 'd',
          explanation: '犧牲陽極的標準還原電位必須比鐵（−0.44 V）更負，才能比鐵更優先被氧化。僅有 Zn（−0.76 V）符合條件。'
        },
        {
          id: 'c8-q2',
          question: '將三根相同的鐵棒分別浸入三杯敞口水溶液：A 杯純水（pH 7.0）、B 杯稀鹽酸（pH 4.0）、C 杯稀氫氧化鈉（pH 10.0）。哪一杯中的鐵棒最容易嚴重生鏽？',
          options: [
            { id: 'a', text: 'A 杯（pH 7.0）' },
            { id: 'b', text: 'B 杯（pH 4.0）' },
            { id: 'c', text: 'C 杯（pH 10.0）' },
            { id: 'd', text: '三杯腐蝕速率完全相同' }
          ],
          correctId: 'b',
          explanation: 'O₂ 還原半反應消耗 H⁺（O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O），酸性（pH 4.0）提高 [H⁺] 使還原驅動力上升且增加離子導電度；而 pH > 9 的鹼性環境則會抑制鐵腐蝕。'
        },
        {
          id: 'c8-q3',
          question: '為何鋁（E°red = −1.66 V）在熱力學上比鐵（−0.44 V）活潑得多，但路邊的鋁罐卻比鐵罐更耐腐蝕？',
          options: [
            { id: 'a', text: '鋁在空氣中完全不會與氧氣反應' },
            { id: 'b', text: '鋁表面會迅速形成一層緻密且不透水氧的氧化鋁（Al₂O₃）保護膜，阻止內部繼續氧化' },
            { id: 'c', text: '鋁的標準還原電位其實比氧氣還正' },
            { id: 'd', text: '鋁無法導電，因此無法構成腐蝕電池' }
          ],
          correctId: 'b',
          explanation: '鋁氧化生成的薄層水合 Al₂O₃ 緻密且絕緣，能隔絕氧氣與水氣（鈍化現象）；相反地，鐵鏽疏鬆多孔且體積膨脹，反而無法保護底層鐵。'
        }
      ],
      problems: [
        {
          id: 'ch20-p8',
          label: '題目 8｜中階｜比較鍍鋅鐵與鍍錫馬口鐵刮傷後的命運',
          question:
            '鐵片表面常鍍上一層鋅（Zn，E°red = −0.76 V）或錫（Sn，E°red = −0.14 V）來防鏽（已知 E°red(Fe²⁺/Fe) = −0.44 V）。請從電化學角度比較：若兩種鐵片表面同時被刮出一道深痕露出底層鐵並淋雨，哪一種仍受保護？哪一種反而加速生鏽？並說明原因。',
          solution: [
            '步驟 1（比較三者氧化傾向）：E°red 愈負愈易氧化，氧化傾向為 Zn (−0.76 V) > Fe (−0.44 V) > Sn (−0.14 V)。',
            '步驟 2（鍍鋅鐵刮傷分析）：Zn 比 Fe 更易氧化，刮傷處浸水後 Zn 擔任犧牲陽極（Zn → Zn²⁺ + 2 e⁻），電子流向鐵使鐵成為陰極（僅讓 O₂ 在表面還原），鐵依然受到陰極保護不會生鏽。',
            '步驟 3（鍍錫鐵刮傷分析）：Fe 比 Sn 更易氧化，一旦錫層破損露出底層鐵，鐵被迫擔任陽極（Fe → Fe²⁺ + 2 e⁻）而錫成為陰極，接觸兩種金屬形成伽凡尼電池，反而使鐵的鏽蝕速度比裸鐵更快！'
          ]
        }
      ]
    },

    // =========================================================================
    // 20-9
    // =========================================================================
    {
      slug: 'c9-electrolysis-faraday',
      badge: '20-9',
      groupId: 'g3-applications',
      titleZh: '電解槽、電鍍與法拉第定量',
      titleEn: 'Electrolysis and Faraday Stoichiometry',
      summaryZh: '以外加電源驅動非自發反應，比較熔融鹽與水溶液電解產物，並以 Q = I × t 精算析出質量與耗電量。',
      estimatedMinutes: 8,
      learnSectionId: 'ch20-c9-learn',
      practiceSectionId: 'ch20-c9-practice',
      flashcards: [
        {
          id: 'ch20-fc-19',
          termZh: '電解槽極性與定義',
          termEn: 'Electrolytic Cell',
          definition: '利用外加電源（電子幫浦）驅動非自發氧化還原反應的裝置。陽極依舊發生氧化（但接電源正極 +），陰極依舊發生還原（但接電源負極 −）。',
          example: '電解熔融 NaCl 時，陰極（−）還原產生 Na(l)，陽極（+）氧化產生 Cl₂(g)。'
        },
        {
          id: 'ch20-fc-20',
          termZh: '法拉第電解定量鏈',
          termEn: 'Faraday Quantitative Roadmap',
          definition: '電流（A）× 時間（s）= 電量（C）→ 除以 F（96,485 C/mol）得電子莫耳數 → 依半反應係數換算出物質莫耳數 → 乘以莫耳質量得產物克數。',
          example: '每析出 1 mol Al（Al³⁺ + 3 e⁻ → Al）需通過 3 mol 電子，即 289,455 C 電量。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '工業上為何必須電解「熔融氯化鈉」而非「氯化鈉水溶液」來製備金屬鈉（Na）？',
          options: [
            { id: 'a', text: '氯化鈉水溶液無法導電' },
            { id: 'b', text: '水的標準還原電位（−0.83 V）比 Na⁺（−2.71 V）更正，在水溶液中水會優先在陰極還原產生 H₂ 而非金屬鈉' },
            { id: 'c', text: 'Na⁺ 在水溶液中會直接被氧化成 Na²⁺' },
            { id: 'd', text: '熔融氯化鈉的熔點比室溫還低，較省能源' }
          ],
          correctId: 'b',
          explanation: '在陰極競爭還原時，E°red 較正者優先還原。因為 H₂O (−0.83 V) 遠高於 Na⁺ (−2.71 V)，所以電解食鹽水在陰極得到的是 H₂ 與 OH⁻，無法獲得金屬鈉。'
        },
        {
          id: 'c9-q2',
          question: '以 10.0 A 恆定電流電解熔融 AlCl₃ 共 1.00 小時（3600 s），陰極約可析出多少克金屬鋁？（Al = 27.0 g/mol，F = 96,485 C/mol）',
          options: [
            { id: 'a', text: '1.12 g' },
            { id: 'b', text: '3.36 g' },
            { id: 'c', text: '10.1 g' },
            { id: 'd', text: '30.2 g' }
          ],
          correctId: 'b',
          explanation: 'Q = 10.0 × 3600 = 3.60 × 10⁴ C；n(e⁻) = 36,000 / 96,485 = 0.373 mol；因 Al³⁺ + 3 e⁻ → Al，n(Al) = 0.373 / 3 = 0.1244 mol；m = 0.1244 × 27.0 = 3.36 g。'
        },
        {
          id: 'c9-q3',
          question: '電解含未知金屬離子 M³⁺ 的 MCl₃ 水溶液，共通過 3610 C 電量，在陰極析出 0.648 g 金屬 M。則金屬 M 最可能是下列何者？（原子量：V = 50.9, Cr = 52.0, Mn = 54.9, Co = 58.9）',
          options: [
            { id: 'a', text: 'V' },
            { id: 'b', text: 'Cr' },
            { id: 'c', text: 'Mn' },
            { id: 'd', text: 'Co' }
          ],
          correctId: 'b',
          explanation: 'n(e⁻) = 3610 / 96,485 = 0.03742 mol；因 M³⁺ 需 3 e⁻，n(M) = 0.03742 / 3 = 0.01247 mol；莫耳質量 = 0.648 / 0.01247 = 52.0 g/mol，為鉻（Cr）。'
        }
      ],
      problems: [
        {
          id: 'ch20-p9',
          label: '題目 9｜進階｜電鍍鉻所需時間與工業煉鋁耗電量估算',
          question:
            '(a) 欲從 CrCl₃ 水溶液中以 1.50 A 電流在鋼件表面鍍上 1.00 g 鉻（Cr = 52.00 g/mol），需通電多少分鐘？\n(b) 工業上以霍爾–埃魯法（Al³⁺ + 3 e⁻ → Al，Al = 26.98 g/mol）在 5.00 V 電壓、50% 電流效率下生產 500 kg 鋁，需消耗多少千瓦小時（kWh）電能？（F = 96,485 C/mol，1 kWh = 3.6 × 10⁶ J）',
          solution: [
            '(a) n(Cr) = 1.00 / 52.00 = 0.01923 mol；Cr³⁺ + 3 e⁻ → Cr 需 n(e⁻) = 3 × 0.01923 = 0.05769 mol；Q = 0.05769 × 96,485 = 5566 C；t = 5566 / 1.50 = 3711 s ≈ 61.9 分鐘（約 62 min）。',
            '(b) 500 kg Al = 5.00 × 10⁵ g / 26.98 g/mol = 1.853 × 10⁴ mol Al；理論電子數 = 3 × 1.853 × 10⁴ = 5.560 × 10⁴ mol e⁻。',
            '計入 50% 效率，實際需通過電量 Q = (5.560 × 10⁴ / 0.50) × 96,485 = 1.073 × 10¹⁰ C。',
            '耗電能量 E = Q × V = 1.073 × 10¹⁰ C × 5.00 V = 5.36 × 10¹⁰ J = 5.36 × 10¹⁰ / (3.6 × 10⁶) ≈ 1.49 × 10⁴ kWh（約 14,900 度電）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch20-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '在自發反應 Fe(s) + 2 Fe³⁺(aq) → 3 Fe²⁺(aq) 中，關於氧化數與氧化劑／還原劑的判斷何者正確？',
      options: [
        { id: 'a', text: 'Fe(s) 被還原，是氧化劑' },
        { id: 'b', text: 'Fe³⁺ 被氧化，是還原劑' },
        { id: 'c', text: 'Fe(s) 被氧化為 Fe²⁺（還原劑），Fe³⁺ 被還原為 Fe²⁺（氧化劑）' },
        { id: 'd', text: '此反應前後皆為鐵元素，不屬於氧化還原反應' }
      ],
      correctId: 'c',
      explanation: 'Fe(s) 氧化數由 0 升至 +2（失電子，還原劑）；Fe³⁺ 氧化數由 +3 降至 +2（得電子，氧化劑）。'
    },
    {
      id: 'rev-q2',
      question: '在酸性溶液中平衡 Cr₂O₇²⁻(aq) + 6 Cl⁻(aq) + ? H⁺(aq) → 2 Cr³⁺(aq) + 3 Cl₂(g) + ? H₂O(l) 時，H⁺ 與 H₂O 的係數分別為何？',
      options: [
        { id: 'a', text: 'H⁺ = 7，H₂O = 7' },
        { id: 'b', text: 'H⁺ = 14，H₂O = 7' },
        { id: 'c', text: 'H⁺ = 14，H₂O = 14' },
        { id: 'd', text: 'H⁺ = 6，H₂O = 3' }
      ],
      correctId: 'b',
      explanation: 'Cr₂O₇²⁻ 含 7 個 O，故右側補 7 H₂O、左側補 14 H⁺；檢查兩側電荷皆為 +6。'
    },
    {
      id: 'rev-q3',
      question: '關於「伏打電池」與「電解槽」的共同點與差異，下列何者完全正確？',
      options: [
        { id: 'a', text: '兩者皆在陽極發生氧化、陰極發生還原，但伏打電池陽極為 (−)、電解槽陽極為 (+)' },
        { id: 'b', text: '伏打電池陽極發生氧化，但電解槽改為陰極發生氧化' },
        { id: 'c', text: '兩者的總反應皆具有 ΔG < 0 與 Ecell > 0' },
        { id: 'd', text: '伏打電池不需要鹽橋，電解槽才需要鹽橋' }
      ],
      correctId: 'a',
      explanation: '無論哪一種電化學電池，定義上永遠是「陽極氧化、陰極還原」；差異在於極性符號與自發性（伏打電池自發陽極負，電解槽由外加電源正極拉走電子故陽極正）。'
    },
    {
      id: 'rev-q4',
      question: '已知 E°red(Cd²⁺/Cd) = −0.40 V、E°red(Sn²⁺/Sn) = −0.14 V。若以這兩個半電池組成標準伏打電池，下列何者正確？',
      options: [
        { id: 'a', text: 'Cd 為陰極，E°cell = +0.54 V' },
        { id: 'b', text: 'Sn 為陰極，E°cell = +0.26 V' },
        { id: 'c', text: 'Sn 為陽極，E°cell = −0.26 V' },
        { id: 'd', text: '因兩者 E°red 皆為負值，無法組成自發伏打電池' }
      ],
      correctId: 'b',
      explanation: 'Sn²⁺/Sn (−0.14 V) 較正故為陰極，Cd²⁺/Cd (−0.40 V) 較負故為陽極；E°cell = (−0.14) − (−0.40) = +0.26 V > 0，可自發供電。'
    },
    {
      id: 'rev-q5',
      question: '已知 E°red：Cl₂/Cl⁻ (+1.36 V)、Br₂/Br⁻ (+1.06 V)、Fe³⁺/Fe²⁺ (+0.77 V)、I₂/I⁻ (+0.54 V)。在標準條件下，哪幾種鹵素單質能自發將 Fe²⁺ 氧化為 Fe³⁺？',
      options: [
        { id: 'a', text: '僅 I₂' },
        { id: 'b', text: '僅 Cl₂' },
        { id: 'c', text: 'Cl₂ 與 Br₂' },
        { id: 'd', text: 'Cl₂、Br₂ 與 I₂ 皆可' }
      ],
      correctId: 'c',
      explanation: '要使 E° = E°red(鹵素) − E°red(Fe³⁺/Fe²⁺) > 0，鹵素的 E°red 必須大於 +0.77 V，因此 Cl₂ (+1.36 V) 與 Br₂ (+1.06 V) 可以，I₂ (+0.54 V) 則不行。'
    },
    {
      id: 'rev-q6',
      question: '某電池在 298 K 下之 E°cell = +0.592 V，若反應轉移電子數 n = 2，則其平衡常數 K 約為多少？',
      options: [
        { id: 'a', text: '10⁵' },
        { id: 'b', text: '10¹⁰' },
        { id: 'c', text: '10²⁰' },
        { id: 'd', text: '10⁻²⁰' }
      ],
      correctId: 'c',
      explanation: '由 E° = (0.0592 / n) log K 得 log K = (2 × 0.592) / 0.0592 = 20，故 K = 10²⁰。'
    },
    {
      id: 'rev-q7',
      question: '以 Fe(s) + 2 Ag⁺(aq) → Fe²⁺(aq) + 2 Ag(s)（n = 2）組成伏打電池，298 K 下若將陰極 [Ag⁺] 提高為原本的 10 倍（其餘不變），電池電壓會如何改變？',
      options: [
        { id: 'a', text: '上升約 0.0592 V' },
        { id: 'b', text: '上升約 0.0296 V' },
        { id: 'c', text: '下降約 0.0592 V' },
        { id: 'd', text: '保持不變' }
      ],
      correctId: 'a',
      explanation: 'Q = [Fe²⁺] / [Ag⁺]²。[Ag⁺] 變為 10 倍時，Q 變為 1/100（log Q 減 2），ΔE = −(0.0592 / 2)(−2) = +0.0592 V。'
    },
    {
      id: 'rev-q8',
      question: '關於鋰離子電池（Li-ion）在「放電（供電）」與「充電」時的離子遷移方向，下列何者正確？',
      options: [
        { id: 'a', text: '放電時 Li⁺ 由石墨陽極經電解質移向 LiCoO₂ 陰極，同時電子經外電路流向陰極' },
        { id: 'b', text: '放電時 Li⁺ 由 LiCoO₂ 移向石墨，且電子在電解質內部移動' },
        { id: 'c', text: '充電時 Li⁺ 自發移向 LiCoO₂，不需外加電源' },
        { id: 'd', text: '鋰離子電池單胞電壓僅 1.2 V，低於鎳氫電池' }
      ],
      correctId: 'a',
      explanation: '放電時 Li⁺ 自發從石墨層間脫出，經電解質嵌入 LiCoO₂ 陰極，電子則經外電路作功（單胞電壓高達 ~3.7 V）；充電時外加電源反向驅動 Li⁺ 回到石墨。'
    },
    {
      id: 'rev-q9',
      question: '自由女神像翻修工程中，工程師在內部鐵骨架與外部銅皮之間加裝了鐵氟龍（Teflon）絕緣墊片，其核心化學目的為何？',
      options: [
        { id: 'a', text: '讓銅變成犧牲陽極以保護鐵骨架' },
        { id: 'b', text: '阻斷鐵與銅之間的電性接觸，避免形成伽凡尼腐蝕電池使較活潑的鐵骨架急速鏽蝕' },
        { id: 'c', text: '加速鐵表面氧化生成保護性鐵鏽' },
        { id: 'd', text: '增加鐵銅間的導電度以防止靜電累積' }
      ],
      correctId: 'b',
      explanation: 'Cu (E°red = +0.34 V) 比 Fe (−0.44 V) 貴金屬得多，兩者直接接觸並遇潮濕海風時，Fe 會作為陽極急速腐蝕；絕緣墊片能切斷電子通路。'
    },
    {
      id: 'rev-q10',
      question: '使用活性鎳電極在 NiSO₄(aq) 溶液中對鋼件進行電鍍鎳（Ni²⁺ + 2 e⁻ → Ni）時，下列敘述何者正確？',
      options: [
        { id: 'a', text: '鋼件應連接外加電源的正極作為陽極' },
        { id: 'b', text: '鎳片應接電源正極作為陽極並逐漸溶解補充 Ni²⁺，鋼件接負極作為陰極鍍上鎳層' },
        { id: 'c', text: '因為水比 Ni²⁺ 更易還原，陰極只會產生氫氣而無法鍍鎳' },
        { id: 'd', text: '此電鍍槽標準電位高達 +2.5 V，必須高壓才能啟動' }
      ],
      correctId: 'b',
      explanation: 'Ni²⁺ (−0.28 V) 比 H₂O (−0.83 V) 更易還原，故在接電源負極的鋼件陰極析出；陽極的鎳片則溶解補充 Ni²⁺，總反應 E°cell = 0 V，僅需微小電壓即可電鍍。'
    }
  ]
}
