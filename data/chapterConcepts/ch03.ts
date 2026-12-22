import type { ChapterConceptMap } from './types'

export const CH03_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 3,
  chapterKey: 'ch03',
  partLabel: 'Part I · Foundations & Stoichiometry · Chapter 3',
  titleZh: '化學反應與化學計量',
  subtitleEn: 'Chemical Reactions and Stoichiometry',
  introStory:
    '無論是汽車燃燒汽油排出二氧化碳、安全氣囊瞬間膨脹救命，還是太空艙內用吸收劑維持空氣清新，背後都遵循同一套定量密碼：質量守恆定律與莫耳橋樑。透過平衡方程式、式量、亞佛加厥數與限量試劑，你將能精準預測反應究竟會耗掉多少原料、產出多少產物。',
  groups: [
    {
      id: 'equations-patterns',
      labelZh: '一、反應式與反應模式',
      labelEn: 'Equations & Reaction Patterns',
      descriptionZh: '建立原子守恆觀念，熟練方程式平衡規則，並辨別化合、分解與燃燒三大基本反應。',
      color: 'teal'
    },
    {
      id: 'mole-formulas',
      labelZh: '二、式量、莫耳與化學式',
      labelEn: 'Formula Weight, Moles & Formulas',
      descriptionZh: '掌握式量與元素質量百分比，善用亞佛加厥數與莫耳質量換算，並從實驗數據推導實驗式與分子式。',
      color: 'amber'
    },
    {
      id: 'stoichiometry-yield',
      labelZh: '三、定量計量與產率',
      labelEn: 'Stoichiometry & Yield',
      descriptionZh: '以莫耳比串聯質量對質量換算，判別限量與過量試劑，並計算理論產率與百分產率。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-equation-balancing',
      badge: '3-1',
      groupId: 'equations-patterns',
      titleZh: '質量守恆與方程式平衡',
      titleEn: 'Conservation of Mass & Equation Balancing',
      summaryZh: '理解化學反應中原子只重排不滅，學會只調整係數而非下標，並正確清點括號內原子與判讀物態符號。',
      estimatedMinutes: 6,
      learnSectionId: 'ch03-c1-learn',
      practiceSectionId: 'ch03-c1-practice',
      flashcards: [
        {
          id: 'fc-conservation-mass',
          termZh: '質量守恆與方程式係數',
          termEn: 'Conservation of Mass & Coefficients',
          definition: '化學反應只會重新排列原子，不會創造或消滅原子；平衡時只能調整化學式前的係數，不可更改下標。',
          example: '2 H₂ + O₂ → 2 H₂O 兩側各有 4 個 H 與 2 個 O；若把 H₂O 改成 H₂O₂ 則會變成雙氧水。'
        },
        {
          id: 'fc-state-symbols',
          termZh: '物態符號與反應條件',
          termEn: 'Physical State Symbols & Reaction Conditions',
          definition: '化學方程式常以括號標示物質狀態：(s) 固態、(l) 液態、(g) 氣態、(aq) 水溶液；箭頭上方的 Δ 代表加熱。',
          example: 'CaCO₃(s) → CaO(s) + CO₂(g)（箭頭上方標示 Δ），表示固態碳酸鈣受熱分解為固體與氣體。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '化學式 3 Mg(OH)₂ 共代表含有多少個氧（O）原子？',
          options: [
            { id: 'a', text: '2 個' },
            { id: 'b', text: '3 個' },
            { id: 'c', text: '5 個' },
            { id: 'd', text: '6 個' }
          ],
          correctId: 'd',
          explanation: '括號內的 (OH)₂ 代表每個式單位有 2 個 O 原子，乘以前方係數 3 後共有 3 × 2 = 6 個氧原子。'
        },
        {
          id: 'c1-q2',
          question: '當甲烷與溴反應：__ CH₄(g) + __ Br₂(l) → __ CBr₄(s) + __ HBr(g) 以最小整數平衡後，Br₂ 前方的係數為何？',
          options: [
            { id: 'a', text: '1' },
            { id: 'b', text: '2' },
            { id: 'c', text: '4' },
            { id: 'd', text: '6' }
          ],
          correctId: 'c',
          explanation: '平衡後方程式為 CH₄ + 4 Br₂ → CBr₄ + 4 HBr。右側共有 4 + 4 = 8 個 Br 原子，因此左側 Br₂ 係數為 4。'
        },
        {
          id: 'c1-q3',
          question: '將方程式 __ Al₂(SO₄)₃(aq) + __ Ca(OH)₂(aq) → __ Al(OH)₃(s) + __ CaSO₄(s) 以最小整數係數平衡後，由左至右的係數依序為何？',
          options: [
            { id: 'a', text: '1, 2, 2, 3' },
            { id: 'b', text: '1, 3, 2, 3' },
            { id: 'c', text: '2, 3, 2, 3' },
            { id: 'd', text: '1, 3, 3, 2' }
          ],
          correctId: 'b',
          explanation: '先將多原子離子 SO₄²⁻ 與 OH⁻ 視為整體平衡：1 個 Al₂(SO₄)₃ 含 2 個 Al 與 3 個 SO₄，需配 2 個 Al(OH)₃（含 6 個 OH）與 3 個 CaSO₄（含 3 個 Ca），因此 Ca(OH)₂ 係數為 3。平衡式為 Al₂(SO₄)₃ + 3 Ca(OH)₂ → 2 Al(OH)₃ + 3 CaSO₄。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 高爐煉鐵方程式平衡與質量守恆驗證',
          question: '鐵礦冶煉高爐中的主要反應為 __ Fe₂O₃(s) + __ CO(g) → __ Fe(s) + __ CO₂(g)（原子量：Fe = 55.8, C = 12.0, O = 16.0）。(a) 請以最小整數係數平衡方程式，並說明為何不能將 CO₂ 改寫成 CO 來平衡氧原子。(b) 逐一清點左右兩側的 Fe、C、O 原子數。(c) 計算 1 mol Fe₂O₃ 完全反應前後的總質量，驗證質量守恆定律。',
          solution: [
            '(a) 平衡方程式為 Fe₂O₃(s) + 3 CO(g) → 2 Fe(s) + 3 CO₂(g)。不可將 CO₂ 的下標改為 CO，因為改變下標會把產物「二氧化碳」變成劇毒且化學性質截然不同的「一氧化碳」，不再代表原本的反應。',
            '(b) 原子清點：左方 Fe = 2、C = 3、O = 3 + 3 = 6；右方 Fe = 2、C = 3、O = 3 × 2 = 6，三種原子左右完全相等。',
            '(c) 質量守恆驗算：反應前總質量 = 1 × (2×55.8 + 3×16.0) + 3 × (12.0 + 16.0) = 159.6 + 84.0 = 243.6 g；反應後總質量 = 2 × 55.8 + 3 × (12.0 + 2×16.0) = 111.6 + 132.0 = 243.6 g。反應前後總質量完全相等。'
          ]
        }
      ]
    },
    {
      slug: 'c2-reaction-patterns',
      badge: '3-2',
      groupId: 'equations-patterns',
      titleZh: '三大基本反應模式',
      titleEn: 'Three Basic Reaction Patterns',
      summaryZh: '從煙火、安全氣囊與露營瓦斯爐的日常現象出發，辨識化合、分解與燃燒反應並預測金屬與非金屬化合產物。',
      estimatedMinutes: 6,
      learnSectionId: 'ch03-c2-learn',
      practiceSectionId: 'ch03-c2-practice',
      flashcards: [
        {
          id: 'fc-reaction-patterns',
          termZh: '化合、分解與燃燒反應',
          termEn: 'Combination, Decomposition & Combustion',
          definition: '化合為 A + B → C；分解為單一物質裂解 C → A + B；燃燒則是燃料與 O₂ 快速反應生焰，碳氫化合物生成 CO₂ 與 H₂O。',
          example: '安全氣囊 2 NaN₃(s) → 2 Na(s) + 3 N₂(g) 為分解反應；丙烷燃燒為燃燒反應。'
        },
        {
          id: 'fc-ionic-combination',
          termZh: '金屬與非金屬化合的電荷平衡',
          termEn: 'Charge Balance in Metal–Nonmetal Combination',
          definition: '金屬與非金屬化合形成離子固體時，產物最簡化學式必須由陽離子與陰離子的電荷總和為零來決定，而非直接抄寫反應物下標。',
          example: '鋁（Al³⁺）與氧（O²⁻）化合生成 Al₂O₃，平衡方程式為 4 Al(s) + 3 O₂(g) → 2 Al₂O₃(s)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '當乙二醇 C₂H₄(OH)₂ 在空氣中完全燃燒時，平衡後的化學方程式為何？',
          options: [
            { id: 'a', text: 'C₂H₄(OH)₂(l) + 5 O₂(g) → 2 CO₂(g) + 3 H₂O(g)' },
            { id: 'b', text: '2 C₂H₄(OH)₂(l) + 5 O₂(g) → 4 CO₂(g) + 6 H₂O(g)' },
            { id: 'c', text: 'C₂H₄(OH)₂(l) + 3 O₂(g) → 2 CO₂(g) + 3 H₂O(g)' },
            { id: 'd', text: '4 C₂H₄(OH)₂(l) + 10 O₂(g) → 8 CO₂(g) + 12 H₂O(g)' }
          ],
          correctId: 'b',
          explanation: '1 分子乙二醇燃燒會產生 2 CO₂ 與 3 H₂O（共需 7 個 O 原子），扣除本身的 2 個 O 原子後還需 5/2 個 O₂；全式同乘 2 得最小整數係數 2, 5, 4, 6。'
        },
        {
          id: 'c2-q2',
          question: '下列哪一個反應屬於「化合反應」，且產物最簡化學式正確符合電中性原則？',
          options: [
            { id: 'a', text: '2 Al(s) + 3 O₂(g) → 2 AlO₃(s)' },
            { id: 'b', text: '4 Al(s) + 3 O₂(g) → 2 Al₂O₃(s)' },
            { id: 'c', text: '2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)' },
            { id: 'd', text: 'CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)' }
          ],
          correctId: 'b',
          explanation: '鋁離子帶 +3 電荷、氧離子帶 −2 電荷，電中性最簡化學式為 Al₂O₃；兩種元素結合成單一產物屬於化合反應，且兩側 Al = 4、O = 6 完全平衡。(c) 為分解反應，(d) 為燃燒反應。'
        },
        {
          id: 'c2-q3',
          question: '比較石灰石受熱反應「CaCO₃(s) → CaO(s) + CO₂(g)」與甲醇燃燒「2 CH₃OH(l) + 3 O₂(g) → 2 CO₂(g) + 4 H₂O(g)」，下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩者皆為化合反應' },
            { id: 'b', text: '兩者皆為分解反應' },
            { id: 'c', text: '前者為分解反應，後者為燃燒反應' },
            { id: 'd', text: '前者需要氧氣參與，後者不消耗氧氣' }
          ],
          correctId: 'c',
          explanation: 'CaCO₃ 為單一化合物受熱裂解為 CaO 與 CO₂，屬於分解反應（C → A + B）；甲醇與 O₂ 快速反應生成 CO₂ 與 H₂O，屬於燃燒反應。'
        }
      ],
      problems: [
        {
          id: 'p4',
          label: '實驗設計題 · 控制硫與氧反應的產物比例',
          question: '硫與氧氣在 200 °C 密封透明反應管中加熱反應，可能生成 SO₂、SO₃ 或兩者混合物。手邊僅有硫粉、O₂ 鋼瓶、可抽真空密封的透明容器、精密分析天平與 200 °C 加熱爐。若起始放入 0.10 mol 硫（3.21 g）：(a) 僅生成 SO₂ 或僅生成 SO₃ 分別需加入幾莫耳 O₂？(b) 沒有流量計時如何確認加入正確莫耳數的 O₂？(c) 如何用不同 S : O₂ 比例設計實驗驗證產物是否受反應物比例控制？',
          solution: [
            '(a) 生成 SO₂（S + O₂ → SO₂）需 0.10 mol O₂（3.20 g）；生成 SO₃（2 S + 3 O₂ → 2 SO₃）需 0.15 mol O₂（4.80 g）。',
            '(b) 利用精密分析天平：先稱量抽真空容器＋硫的總質量，再分段充入 O₂ 並密封稱重，增重 3.20 g 即代表加入了 0.10 mol O₂，增重 4.80 g 即代表加入了 0.15 mol O₂。',
            '(c) 實驗設計：準備多組相同 0.10 mol 硫的密封管，分別充入 0.05、0.10、0.15、0.20 mol O₂，皆加熱至 200 °C 反應後冷卻觀察物理性質差異（SO₂ 常溫常壓下沸點 −10 °C 為氣體；SO₃ 沸點 45 °C 且室溫下易凝結為液體或白色針狀固體）並量測剩餘 O₂ 或產物總質量變化，即可判斷產物組成是否隨 S : O₂ 比例改變。'
          ]
        }
      ]
    },
    {
      slug: 'c3-formula-weight',
      badge: '3-3',
      groupId: 'mole-formulas',
      titleZh: '式量與元素質量組成',
      titleEn: 'Formula Weight & Percent Composition',
      summaryZh: '區分分子化合物的分子量與離子化合物的式量，正確展開括號原子數並計算各元素的質量百分比。',
      estimatedMinutes: 5,
      learnSectionId: 'ch03-c3-learn',
      practiceSectionId: 'ch03-c3-practice',
      flashcards: [
        {
          id: 'fc-formula-weight',
          termZh: '式量與分子量',
          termEn: 'Formula Weight (FW) & Molecular Weight (MW)',
          definition: '化學式中所有原子的原子量總和。對分子化合物可稱為分子量；對離子固體則以最簡化學式（實驗式）計算式量。',
          example: 'H₂SO₄ 分子量為 98.1 u；Ca(NO₃)₂ 式量為 40.1 + 2×14.0 + 6×16.0 = 164.1 u。'
        },
        {
          id: 'fc-percent-comp',
          termZh: '元素質量百分比',
          termEn: 'Percent Composition by Mass',
          definition: '化合物中某元素的總原子質量除以總式量再乘以 100%，所有元素的質量百分比總和為 100%。',
          example: 'H₂SO₄ 中硫佔 (32.1 / 98.1) × 100% = 32.7%。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '硝酸鈣 Ca(NO₃)₂（式量 164.1 amu，N 原子量 14.0 amu）中，氮元素的質量百分比最接近多少？',
          options: [
            { id: 'a', text: '8.54%' },
            { id: 'b', text: '13.7%' },
            { id: 'c', text: '17.1%' },
            { id: 'd', text: '24.4%' }
          ],
          correctId: 'c',
          explanation: '1 個 Ca(NO₃)₂ 含 2 個 N 原子，質量為 2 × 14.0 = 28.0 amu。%N = (28.0 / 164.1) × 100% ≈ 17.1%。'
        },
        {
          id: 'c3-q2',
          question: '硫酸鐵 Fe₂(SO₄)₃ 的式量為何？（原子量：Fe = 55.8, S = 32.1, O = 16.0）',
          options: [
            { id: 'a', text: '207.7 amu' },
            { id: 'b', text: '271.9 amu' },
            { id: 'c', text: '344.1 amu' },
            { id: 'd', text: '399.9 amu' }
          ],
          correctId: 'd',
          explanation: 'Fe₂(SO₄)₃ 含 2 個 Fe、3 個 S 與 12 個 O：2×55.8 + 3×32.1 + 12×16.0 = 111.6 + 96.3 + 192.0 = 399.9 amu。'
        },
        {
          id: 'c3-q3',
          question: '關於式量（FW）、分子量（MW）與元素質量百分比的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '離子固體 NaCl 由獨立分子構成，因此必須稱為分子量' },
            { id: 'b', text: '在 H₂SO₄ 中氫原子數量最多（2 個），因此氫的質量百分比必定最高' },
            { id: 'c', text: '純化合物所有元素質量百分比總和為 100%，且較重的原子即使數量少也可能佔很高質量比例' },
            { id: 'd', text: '取用樣品的克數越多，化合物中各元素的質量百分比就會越高' }
          ],
          correctId: 'c',
          explanation: '質量百分比取決於「原子數 × 原子量」相對於總式量的比例，與樣品總質量無關；H₂SO₄ 中雖然 H 有 2 個，但原子量僅 1.0 amu，故只佔約 2.0%，而單一 S 原子即佔 32.7%。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '應用題 · 農用氮肥的式量與含氮量比較',
          question: '常見兩種固體氮肥為硫酸銨 (NH₄)₂SO₄ 與尿素 CO(NH₂)₂（原子量：N = 14.0, H = 1.0, S = 32.1, C = 12.0, O = 16.0）。(a) 分別計算兩者的式量（或分子量）。(b) 分別計算兩者中氮（N）元素的質量百分比。(c) 若農夫各購買 10.0 kg 肥料，哪一種能提供較多的氮元素？多出幾公斤？',
          solution: [
            '(a) 硫酸銨 (NH₄)₂SO₄ 式量 = 2×14.0 + 8×1.0 + 32.1 + 4×16.0 = 28.0 + 8.0 + 32.1 + 64.0 = 132.1 amu。尿素 CO(NH₂)₂ 分子量 = 12.0 + 16.0 + 2×14.0 + 4×1.0 = 60.0 amu。',
            '(b) 硫酸銨 %N = (28.0 ÷ 132.1) × 100% = 21.2%；尿素 %N = (28.0 ÷ 60.0) × 100% = 46.7%。',
            '(c) 10.0 kg 硫酸銨含氮 10.0 × 0.212 = 2.12 kg；10.0 kg 尿素含氮 10.0 × 0.467 = 4.67 kg。兩者每個化學式單位雖同樣含 2 個 N 原子，但尿素整體較輕，含氮效率更高，可多提供 4.67 − 2.12 = 2.55 kg 的氮元素。'
          ]
        }
      ]
    },
    {
      slug: 'c4-mole-bridge',
      badge: '3-4',
      groupId: 'mole-formulas',
      titleZh: '亞佛加厥數與莫耳橋樑',
      titleEn: 'Avogadro’s Number & The Mole Bridge',
      summaryZh: '建立「克 ⇄ 莫耳 ⇄ 分子數 ⇄ 原子數」的雙向轉換能力，並釐清原子氮 N 與分子氮 N₂ 等化學式表記。',
      estimatedMinutes: 6,
      learnSectionId: 'ch03-c4-learn',
      practiceSectionId: 'ch03-c4-practice',
      flashcards: [
        {
          id: 'fc-mole-avogadro',
          termZh: '莫耳與亞佛加厥數',
          termEn: 'Mole (mol) & Avogadro’s Number',
          definition: '1 mol 物質所含的粒子數等於 12 g 純 ¹²C 的原子數，約為 6.02 × 10²³ mol⁻¹（亞佛加厥數 Nₐ）。',
          example: '1 mol H₂O 含有 6.02 × 10²³ 個水分子與 2 × (6.02 × 10²³) 個氫原子。'
        },
        {
          id: 'fc-molar-mass',
          termZh: '莫耳質量',
          termEn: 'Molar Mass (g/mol)',
          definition: '1 莫耳物質的質量（單位 g/mol），其數值等於該物質以原子質量單位 (u) 表示的式量。',
          example: 'NaCl 式量為 58.5 u，因此 1 mol NaCl 重 58.5 g。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '12.2 g 四氯化碳（CCl₄，莫耳質量 153.8 g/mol）樣品中，約含有多少個氯（Cl）原子？',
          options: [
            { id: 'a', text: '4.77 × 10²² 個' },
            { id: 'b', text: '1.91 × 10²³ 個' },
            { id: 'c', text: '6.02 × 10²³ 個' },
            { id: 'd', text: '7.34 × 10²⁴ 個' }
          ],
          correctId: 'b',
          explanation: 'CCl₄ 莫耳數 = 12.2 / 153.8 = 0.0793 mol；分子數 = 0.0793 × 6.02 × 10²³ = 4.77 × 10²² 個；每個分子含 4 個 Cl 原子，故 4 × 4.77 × 10²² = 1.91 × 10²³ 個 Cl 原子。'
        },
        {
          id: 'c4-q2',
          question: '9.00 g 葡萄糖（C₆H₁₂O₆，莫耳質量 180.0 g/mol）樣品中，約含有多少個氧（O）原子？（Nₐ = 6.02 × 10²³ mol⁻¹）',
          options: [
            { id: 'a', text: '3.01 × 10²² 個' },
            { id: 'b', text: '9.03 × 10²² 個' },
            { id: 'c', text: '1.81 × 10²³ 個' },
            { id: 'd', text: '6.02 × 10²³ 個' }
          ],
          correctId: 'c',
          explanation: '葡萄糖莫耳數 = 9.00 ÷ 180.0 = 0.0500 mol；分子數 = 0.0500 × 6.02 × 10²³ = 3.01 × 10²² 個；每個分子含 6 個 O 原子，故氧原子數 = 6 × 3.01 × 10²² = 1.81 × 10²³ 個。'
        },
        {
          id: 'c4-q3',
          question: '關於「1 mol 物質」與莫耳質量的敘述，下列何者正確？（原子量：N = 14.0, H = 1.0, O = 16.0）',
          options: [
            { id: 'a', text: '1 mol 氮原子（N）與 1 mol 氮氣分子（N₂）的質量相同，皆為 14.0 g' },
            { id: 'b', text: '1 mol N₂ 含 6.02 × 10²³ 個 N₂ 分子、1.20 × 10²⁴ 個 N 原子，質量為 28.0 g' },
            { id: 'c', text: '1 mol H₂O 重 18.0 u，而 1 個 H₂O 分子重 18.0 g' },
            { id: 'd', text: '只要同為 1 mol 的物質，不同物質的質量必定相等' }
          ],
          correctId: 'b',
          explanation: 'N₂ 為雙原子分子，1 mol N₂ 重 2 × 14.0 = 28.0 g，含 6.02 × 10²³ 個分子與 2 × 6.02 × 10²³ = 1.20 × 10²⁴ 個 N 原子。單一分子質量單位為 u，1 mol 物質質量單位才是 g。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '計算題 · 血糖標準液中的葡萄糖分子與氧原子數',
          question: '一支血糖檢測標準液樣品含有 5.23 g 葡萄糖（C₆H₁₂O₆，莫耳質量 180.0 g/mol；亞佛加厥數 Nₐ = 6.02 × 10²³ mol⁻¹）。(a) 該樣品含有幾莫耳葡萄糖？(b) 含有多少個葡萄糖分子？(c) 共含有多少個氧（O）原子？(d) 若有人說「樣品含 1 mol 氮」，為何必須指明是 N 還是 N₂？',
          solution: [
            '(a) 莫耳數：n(C₆H₁₂O₆) = 5.23 g ÷ 180.0 g/mol = 0.0291 mol（0.02906 mol）。',
            '(b) 分子數：0.02906 mol × 6.02 × 10²³ 個/mol = 1.75 × 10²² 個葡萄糖分子。',
            '(c) 氧原子數：每個 C₆H₁₂O₆ 分子含 6 個 O 原子，故氧原子總數 = 1.749 × 10²² × 6 = 1.05 × 10²³ 個氧原子。',
            '(d) 明確性說明：原子氮 N 的莫耳質量為 14.0 g/mol，雙原子分子氮氣 N₂ 的莫耳質量為 28.0 g/mol。若不寫明化學式，質量與實際氮原子數會相差兩倍。'
          ]
        }
      ]
    },
    {
      slug: 'c5-empirical-molecular',
      badge: '3-5',
      groupId: 'mole-formulas',
      titleZh: '實驗式與分子式推導',
      titleEn: 'Empirical & Molecular Formulas',
      summaryZh: '學會從質量百分比、燃燒分析產物（CO₂ 與 H₂O）及水合物失重數據，推導最簡實驗式與真實分子式。',
      estimatedMinutes: 7,
      learnSectionId: 'ch03-c5-learn',
      practiceSectionId: 'ch03-c5-practice',
      flashcards: [
        {
          id: 'fc-empirical-molecular',
          termZh: '實驗式與分子式',
          termEn: 'Empirical vs. Molecular Formula',
          definition: '實驗式表示各元素原子的最簡整數比；分子式的下標則是實驗式的整數倍（分子量 ÷ 實驗式量）。',
          example: '維生素 C 實驗式為 C₃H₄O₃（式量 88.0 u），分子量 176 u，故分子式為 C₆H₈O₆。'
        },
        {
          id: 'fc-combustion-analysis',
          termZh: '燃燒分析與水合物結晶水',
          termEn: 'Combustion Analysis & Hydrates',
          definition: '燃燒分析將樣品中的 C 全數轉為 CO₂、H 全數轉為 H₂O，含氧化合物的 O 則以「總樣品重 − (C + H)」求差額；水合物加熱失重可直接求出結晶水莫耳比 x。',
          example: '加熱 MgSO₄·7H₂O 失去的水蒸氣莫耳數與剩餘無水 MgSO₄ 的莫耳數比為 7 : 1。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '某碳氫氧化合物 2.203 g 完全燃燒後產生 4.401 g CO₂ 與 1.802 g H₂O，且測得莫耳質量為 88.1 g/mol。其分子式為何？',
          options: [
            { id: 'a', text: 'C₂H₄O' },
            { id: 'b', text: 'C₄H₄O₂' },
            { id: 'c', text: 'CH₂' },
            { id: 'd', text: 'C₄H₈O₂' }
          ],
          correctId: 'd',
          explanation: 'C 莫耳數 = 4.401 / 44.01 = 0.100 mol (1.201 g)；H 莫耳數 = (1.802 / 18.02) × 2 = 0.200 mol (0.202 g)；O 質量 = 2.203 − 1.201 − 0.202 = 0.800 g (0.0500 mol)。實驗式為 C₂H₄O (式量 44.05 g/mol)，乘以 2 得分子式 C₄H₈O₂。'
        },
        {
          id: 'c5-q2',
          question: '己二酸的元素質量百分比為 C 49.31%、H 6.90%、O 43.79%（原子量 C = 12.01, H = 1.008, O = 16.00），分子量為 146.1 g/mol。其實驗式與分子式分別為何？',
          options: [
            { id: 'a', text: '實驗式 C₃H₅O₂；分子式 C₆H₁₀O₄' },
            { id: 'b', text: '實驗式 C₃H₄O₂；分子式 C₆H₈O₄' },
            { id: 'c', text: '實驗式 C₆H₁₀O₄；分子式 C₁₂H₂₀O₈' },
            { id: 'd', text: '實驗式 CH₂O；分子式 C₅H₁₀O₅' }
          ],
          correctId: 'a',
          explanation: '假設 100 g 樣品：n(C) = 49.31/12.01 = 4.106；n(H) = 6.90/1.008 = 6.845；n(O) = 43.79/16.00 = 2.737。除以最小莫耳數 2.737 得 C : H : O = 1.50 : 2.50 : 1.00，同乘 2 得實驗式 C₃H₅O₂（式量 73.07 g/mol）。146.1 ÷ 73.07 ≈ 2，故分子式為 C₆H₁₀O₄。'
        },
        {
          id: 'c5-q3',
          question: '將 4.92 g 瀉鹽水合物（MgSO₄·xH₂O）充分加熱去除所有結晶水後，冷卻稱得無水 MgSO₄（120.4 g/mol）質量為 2.40 g（H₂O 莫耳質量 18.0 g/mol）。請問 x 最接近何數？',
          options: [
            { id: 'a', text: '2' },
            { id: 'b', text: '5' },
            { id: 'c', text: '7' },
            { id: 'd', text: '10' }
          ],
          correctId: 'c',
          explanation: '失去的結晶水質量 = 4.92 − 2.40 = 2.52 g，n(H₂O) = 2.52 ÷ 18.0 = 0.140 mol。無水鹽 n(MgSO₄) = 2.40 ÷ 120.4 = 0.0199 mol。比值 x = 0.140 ÷ 0.0199 = 7.02 ≈ 7（MgSO₄·7H₂O）。'
        }
      ],
      problems: [
        {
          id: 'p1',
          label: '鑑識計算題 · 從燃燒產物與質量判定未知液體',
          question: '實驗室有一瓶未標示的無色液體，疑似為丙烯酸（C₃H₄O₂，莫耳質量 72.06 g/mol）。取 0.275 g 該液體完全燃燒後，測得產生 0.374 g CO₂ 與 0.102 g H₂O（原子量 C = 12.01, H = 1.008, O = 16.00）。請計算驗證這瓶未知液體是否為丙烯酸？',
          solution: [
            '步驟 1：計算樣品中碳的質量與莫耳數：n(C) = 0.374 g ÷ 44.01 g/mol = 0.00850 mol → m(C) = 0.00850 × 12.01 = 0.102 g（佔樣品 37.1%）。',
            '步驟 2：計算樣品中氫的質量與莫耳數：n(H) = (0.102 g ÷ 18.02 g/mol) × 2 = 0.0113 mol → m(H) = 0.0113 × 1.008 = 0.0114 g（佔樣品 4.1%）。',
            '步驟 3：計算氧的質量與莫耳數：m(O) = 0.275 − (0.102 + 0.0114) = 0.162 g → n(O) = 0.162 ÷ 16.00 = 0.0101 mol。',
            '步驟 4：求莫耳比 C : H : O = 0.00850 : 0.0113 : 0.0101 ≈ 1 : 1.33 : 1.19（實驗式並非 C₃H₄O₂；丙烯酸理論含碳量為 36.03 / 72.06 = 50.0%，與測得的 37.1% 不符）。結論：該未知液體不是丙烯酸！'
          ]
        }
      ]
    },
    {
      slug: 'c6-stoichiometry',
      badge: '3-6',
      groupId: 'stoichiometry-yield',
      titleZh: '反應化學計量換算',
      titleEn: 'Reaction Stoichiometry',
      summaryZh: '掌握「克 A → 莫耳 A → 莫耳 B → 克 B」三步驟標準流程，並將莫耳比延伸至反應熱計算。',
      estimatedMinutes: 6,
      learnSectionId: 'ch03-c6-learn',
      practiceSectionId: 'ch03-c6-practice',
      flashcards: [
        {
          id: 'fc-stoichiometry',
          termZh: '化學計量',
          termEn: 'Stoichiometry',
          definition: '研究化學反應中反應物消耗量與產物生成量之間定量關係的學科，建立在質量守恆定律與原子量基礎上。',
          example: '透過平衡方程式可算出燃燒 1.00 g 丁烷會產生 3.03 g 二氧化碳。'
        },
        {
          id: 'fc-mole-ratio',
          termZh: '莫耳比橋樑（Mole Ratio）',
          termEn: 'Mole-to-Mole Ratio',
          definition: '平衡方程式前方的係數代表的是莫耳數比例，而非直接的克數比例；質量換算必須先轉成莫耳數，乘以係數比後再轉回克數。',
          example: 'N₂ + 3 H₂ → 2 NH₃ 中，3 mol H₂ 對應 2 mol NH₃（轉換因子 2 mol NH₃ / 3 mol H₂）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '太空艙利用固體氫氧化鋰吸收二氧化碳：2 LiOH(s) + CO₂(g) → Li₂CO₃(s) + H₂O(l)。若要完全吸收 44.0 g CO₂（44.0 g/mol），至少需要多少克 LiOH（23.95 g/mol）？',
          options: [
            { id: 'a', text: '12.0 g' },
            { id: 'b', text: '24.0 g' },
            { id: 'c', text: '47.9 g' },
            { id: 'd', text: '88.0 g' }
          ],
          correctId: 'c',
          explanation: 'n(CO₂) = 44.0 ÷ 44.0 = 1.00 mol。依係數比 2 mol LiOH : 1 mol CO₂，需 2.00 mol LiOH，質量 = 2.00 × 23.95 = 47.9 g。'
        },
        {
          id: 'c6-q2',
          question: '在工業合成氨反應 N₂(g) + 3 H₂(g) → 2 NH₃(g) 中，若 6.0 mol 氫氣與足量氮氣完全反應，最多可生成多少克 NH₃（莫耳質量 17.0 g/mol）？',
          options: [
            { id: 'a', text: '34.0 g' },
            { id: 'b', text: '68.0 g' },
            { id: 'c', text: '102 g' },
            { id: 'd', text: '153 g' }
          ],
          correctId: 'b',
          explanation: 'n(NH₃) = 6.0 mol H₂ × (2 mol NH₃ / 3 mol H₂) = 4.0 mol。m(NH₃) = 4.0 × 17.0 = 68.0 g。'
        },
        {
          id: 'c6-q3',
          question: '已知 1 mol 辛烷（C₈H₁₈，莫耳質量 114.0 g/mol）完全燃燒會放出 5470 kJ 熱量。若燃燒 57.0 g 辛烷，約會放出多少熱量？',
          options: [
            { id: 'a', text: '1368 kJ' },
            { id: 'b', text: '2735 kJ' },
            { id: 'c', text: '5470 kJ' },
            { id: 'd', text: '10940 kJ' }
          ],
          correctId: 'b',
          explanation: '反應熱與反應莫耳數成正比。n(C₈H₁₈) = 57.0 ÷ 114.0 = 0.500 mol，放出熱量 = 0.500 × 5470 = 2735 kJ。'
        }
      ],
      problems: [
        {
          id: 'p2',
          label: '應用題 · 氫氧化鈉吸收二氧化碳的化學計量',
          question: '固體氫氧化鈉可吸收二氧化碳形成碳酸鈉與水：2 NaOH(s) + CO₂(g) → Na₂CO₃(s) + H₂O(l)。若使用 2.40 g NaOH（40.0 g/mol）與足量 CO₂ 反應，最多可製備多少克 Na₂CO₃（106.0 g/mol）？',
          solution: [
            '步驟 1：將 NaOH 質量換算為莫耳數：n(NaOH) = 2.40 g ÷ 40.0 g/mol = 0.0600 mol。',
            '步驟 2：依係數比（2 mol NaOH ≙ 1 mol Na₂CO₃）計算產物莫耳數：n(Na₂CO₃) = 0.0600 × (1/2) = 0.0300 mol。',
            '步驟 3：換算為克數：m(Na₂CO₃) = 0.0300 mol × 106.0 g/mol = 3.18 g。'
          ]
        }
      ]
    },
    {
      slug: 'c7-limiting-reactant',
      badge: '3-7',
      groupId: 'stoichiometry-yield',
      titleZh: '限量試劑與百分產率',
      titleEn: 'Limiting Reactants & Percent Yield',
      summaryZh: '透過三明治比喻與反應前後莫耳表找出最先耗盡的限量試劑，並計算過量剩餘量、理論產率與百分產率。',
      estimatedMinutes: 7,
      learnSectionId: 'ch03-c7-learn',
      practiceSectionId: 'ch03-c7-practice',
      flashcards: [
        {
          id: 'fc-limiting-reactant',
          termZh: '限量試劑與過量試劑',
          termEn: 'Limiting & Excess Reactants',
          definition: '反應中最先完全消耗完畢的反應物稱為限量試劑，它決定了產物的最大生成量；其餘未用完者為過量試劑。',
          example: '2 H₂ + O₂ → 2 H₂O 中，若 10 mol H₂ 與 7 mol O₂ 反應，H₂ 先用完為限量試劑，剩餘 2 mol O₂。'
        },
        {
          id: 'fc-percent-yield',
          termZh: '理論產率與百分產率',
          termEn: 'Theoretical Yield & Percent Yield',
          definition: '依限量試劑算出的最大可能產量為理論產率；實際回收量除以理論產率再乘以 100% 即為百分產率。',
          example: '理論產率 43.5 g、實際僅得 33.5 g 時，百分產率為 (33.5 / 43.5) × 100% = 77.0%。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '在反應 2 CH₃OH(l) + 3 O₂(g) → 2 CO₂(g) + 4 H₂O(g) 中，若將 24 mol 甲醇與 15 mol 氧氣混合反應，反應結束時過量試劑及其剩餘莫耳數為何？',
          options: [
            { id: 'a', text: '9 mol CH₃OH(l)' },
            { id: 'b', text: '14 mol CH₃OH(l)' },
            { id: 'c', text: '10 mol CH₃OH(l)' },
            { id: 'd', text: '1 mol O₂(g)' }
          ],
          correctId: 'b',
          explanation: '15 mol O₂ 僅能與 15 × (2/3) = 10 mol CH₃OH 反應，故 O₂ 為限量試劑；反應後剩餘過量甲醇 24 − 10 = 14 mol CH₃OH。'
        },
        {
          id: 'c7-q2',
          question: '將 3.00 g 鈦金屬（Ti，47.9 g/mol）與 6.00 g 氯氣（Cl₂，70.9 g/mol）進行化合反應 Ti(s) + 2 Cl₂(g) → TiCl₄(l)（189.7 g/mol），實際得到 7.7 g TiCl₄。百分產率最接近何者？',
          options: [
            { id: 'a', text: '48%' },
            { id: 'b', text: '65%' },
            { id: 'c', text: '86%' },
            { id: 'd', text: '96%' }
          ],
          correctId: 'd',
          explanation: 'Ti 為 3.00 / 47.9 = 0.0626 mol；Cl₂ 為 6.00 / 70.9 = 0.0846 mol（需 2 倍於 Ti，故 Cl₂ 先耗盡為限量試劑）。理論產率 = (0.0846 / 2) × 189.7 = 8.02 g。百分產率 = (7.7 / 8.02) × 100% ≈ 96%。'
        },
        {
          id: 'c7-q3',
          question: '某學生依限量試劑算出產物的理論產率為 25.0 g，但實際純化秤重時卻得到 27.5 g（看似百分產率達 110%）。下列何者是最合理的解釋？',
          options: [
            { id: 'a', text: '加入過量的另一種反應物使產量突破理論上限' },
            { id: 'b', text: '反應速度太快而創造了額外的原子' },
            { id: 'c', text: '產物可能尚未乾燥（殘留溶劑或水分），或混有未分離的雜質' },
            { id: 'd', text: '此反應沒有副反應，因此百分產率必然大於 100%' }
          ],
          correctId: 'c',
          explanation: '受質量守恆與限量試劑限制，純產物的實際產率絕不可能大於理論產率；若測得大於 100%，通常是產物潮濕、殘留溶劑或混雜未反應物／副產物所致。'
        }
      ],
      problems: [
        {
          id: 'p3',
          label: '綜合計算題 · 氨氧化製硝酸的限量試劑與質量守恆驗算',
          question: '工業製備硝酸的關鍵步驟為 4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g)。若將 2.00 g NH₃（17.03 g/mol）與 2.50 g O₂（32.00 g/mol）混合反應：(a) 何者為限量試劑？(b) 生成多少克 NO（30.01 g/mol）與 H₂O（18.02 g/mol）？(c) 反應後過量反應物剩餘多少克？並驗證質量守恆。',
          solution: [
            '(a) 計算初始莫耳數：n(NH₃) = 2.00 ÷ 17.03 = 0.1174 mol；n(O₂) = 2.50 ÷ 32.00 = 0.07813 mol。消耗全部 NH₃ 需 0.1174 × (5/4) = 0.1468 mol O₂，但 O₂ 僅有 0.07813 mol，因此 O₂ 是限量試劑。',
            '(b) 以 O₂ 計算產物：n(NO) = 0.07813 × (4/5) = 0.06250 mol → m(NO) = 0.06250 × 30.01 = 1.88 g；n(H₂O) = 0.07813 × (6/5) = 0.09375 mol → m(H₂O) = 0.09375 × 18.02 = 1.69 g。',
            '(c) 消耗的 NH₃ = 0.07813 × (4/5) = 0.06250 mol（1.06 g），剩餘 NH₃ = 2.00 − 1.06 = 0.94 g。驗算總質量：反應前 2.00 + 2.50 = 4.50 g；反應後 1.88 + 1.69 + 0.94 = 4.51 g（四捨五入誤差內完全守恆）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch03-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '根據平衡的丁烷燃燒方程式 2 C₄H₁₀(g) + 13 O₂(g) → 8 CO₂(g) + 10 H₂O(g)，若將 1.00 mol 丁烷完全燃燒，需消耗多少莫耳 O₂ 並生成多少莫耳 CO₂？',
      options: [
        { id: 'a', text: '消耗 6.50 mol O₂，生成 4.00 mol CO₂' },
        { id: 'b', text: '消耗 13.0 mol O₂，生成 8.00 mol CO₂' },
        { id: 'c', text: '消耗 6.50 mol O₂，生成 5.00 mol CO₂' },
        { id: 'd', text: '消耗 5.00 mol O₂，生成 4.00 mol CO₂' }
      ],
      correctId: 'a',
      explanation: '依方程式係數比 2 : 13 : 8，將 1.00 mol C₄H₁₀ 乘以係數比得：n(O₂) = 1.00 × (13/2) = 6.50 mol，n(CO₂) = 1.00 × (8/2) = 4.00 mol。'
    },
    {
      id: 'rev-q2',
      question: '鎂金屬（Mg = 24.3）在氧氣（O = 16.0）中燃燒化合生成電中性的氧化鎂固體。寫出正確化學式後，氧化鎂中鎂的質量百分比最接近何者？',
      options: [
        { id: 'a', text: '43.2%' },
        { id: 'b', text: '50.0%' },
        { id: 'c', text: '60.3%' },
        { id: 'd', text: '75.2%' }
      ],
      correctId: 'c',
      explanation: 'Mg²⁺ 與 O²⁻ 化合生成 MgO（2 Mg + O₂ → 2 MgO），式量 = 24.3 + 16.0 = 40.3 amu。%Mg = (24.3 ÷ 40.3) × 100% ≈ 60.3%。'
    },
    {
      id: 'rev-q3',
      question: '在合成氨反應 N₂(g) + 3 H₂(g) → 2 NH₃(g) 中，若完全消耗 1.81 × 10²⁴ 個 H₂ 分子，理論上會產生多少莫耳的 NH₃？（Nₐ = 6.02 × 10²³ mol⁻¹）',
      options: [
        { id: 'a', text: '1.00 mol' },
        { id: 'b', text: '2.00 mol' },
        { id: 'c', text: '3.00 mol' },
        { id: 'd', text: '4.50 mol' }
      ],
      correctId: 'b',
      explanation: '先由分子數換成莫耳數：n(H₂) = (1.81 × 10²⁴) ÷ (6.02 × 10²³) ≈ 3.00 mol。再依係數比 3 mol H₂ : 2 mol NH₃，得 n(NH₃) = 3.00 × (2/3) = 2.00 mol。'
    },
    {
      id: 'rev-q4',
      question: '某純氣體化合物僅含硫（S = 32.1）與氧（O = 16.0），元素分析測得質量百分比為 S 40.1%、O 59.9%。此化合物的實驗式為何？',
      options: [
        { id: 'a', text: 'SO' },
        { id: 'b', text: 'SO₂' },
        { id: 'c', text: 'SO₃' },
        { id: 'd', text: 'S₂O₃' }
      ],
      correctId: 'c',
      explanation: '假設 100 g：n(S) = 40.1 ÷ 32.1 = 1.25 mol；n(O) = 59.9 ÷ 16.0 = 3.74 mol。比值 O/S = 3.74 ÷ 1.25 = 2.99 ≈ 3，故實驗式為 SO₃。'
    },
    {
      id: 'rev-q5',
      question: '將某未知碳氫化合物（僅含 C 與 H）於足量氧氣中完全燃燒，測得生成的 CO₂ 與 H₂O 莫耳數比恰好為 1 : 1。此化合物的實驗式必定為何？',
      options: [
        { id: 'a', text: 'CH' },
        { id: 'b', text: 'CH₂' },
        { id: 'c', text: 'CH₄' },
        { id: 'd', text: 'C₂H₂' }
      ],
      correctId: 'b',
      explanation: '1 mol CO₂ 含 1 mol C 原子，1 mol H₂O 含 2 mol H 原子；當 CO₂ : H₂O = 1 : 1 時，樣品中 C : H 原子莫耳比為 1 : 2，故實驗式必定為 CH₂。'
    },
    {
      id: 'rev-q6',
      question: '加熱分解 0.200 mol 氯酸鉀：2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)，完全反應後所收集到的氧氣中，共含有多少個「氧原子（O）」？（Nₐ = 6.02 × 10²³ mol⁻¹）',
      options: [
        { id: 'a', text: '1.20 × 10²³ 個' },
        { id: 'b', text: '1.81 × 10²³ 個' },
        { id: 'c', text: '3.61 × 10²³ 個' },
        { id: 'd', text: '6.02 × 10²³ 個' }
      ],
      correctId: 'c',
      explanation: 'n(O₂) = 0.200 × (3/2) = 0.300 mol 氧氣分子。每個 O₂ 分子含 2 個 O 原子，故氧原子為 0.600 mol，數量 = 0.600 × 6.02 × 10²³ = 3.61 × 10²³ 個。'
    },
    {
      id: 'rev-q7',
      question: '在密閉容器中進行反應 A + 2 B → C（莫耳質量：A = 20 g/mol, B = 15 g/mol, C = 50 g/mol）。若起始投入 20 g A 與 15 g B 並完全反應，反應結束時容器內含有什麼？',
      options: [
        { id: 'a', text: '1.0 mol C，無剩餘反應物' },
        { id: 'b', text: '0.5 mol C（25 g）與 0.5 mol A（10 g）' },
        { id: 'c', text: '0.5 mol C（25 g）與 0.5 mol B（7.5 g）' },
        { id: 'd', text: '1.0 mol C（50 g），總質量增加' }
      ],
      correctId: 'b',
      explanation: '初始 n(A) = 20/20 = 1.0 mol，n(B) = 15/15 = 1.0 mol。B 需係數 2 消耗，故 1.0 mol B 僅與 0.5 mol A 反應生成 0.5 mol C（25 g），剩餘 0.5 mol A（10 g），總質量 25 + 10 = 35 g 完全守恆。'
    },
    {
      id: 'rev-q8',
      question: '在氨合成反應 N₂(g) + 3 H₂(g) → 2 NH₃(g) 中，混合 28.0 g N₂（28.0 g/mol）與 10.0 g H₂（2.0 g/mol）。若實際百分產率為 60.0%，最多可回收多少克 NH₃（17.0 g/mol）？',
      options: [
        { id: 'a', text: '10.2 g' },
        { id: 'b', text: '20.4 g' },
        { id: 'c', text: '34.0 g' },
        { id: 'd', text: '56.7 g' }
      ],
      correctId: 'b',
      explanation: '初始 n(N₂) = 1.00 mol，n(H₂) = 5.00 mol；消耗 1.00 mol N₂ 僅需 3.00 mol H₂，故 N₂ 為限量試劑。理論產率 = 2.00 mol × 17.0 g/mol = 34.0 g；實際回收量 = 34.0 × 60.0% = 20.4 g。'
    },
    {
      id: 'rev-q9',
      question: '比較下列四份樣品，何者含有最多個氧（O）原子？',
      options: [
        { id: 'a', text: '1.00 mol CO₂' },
        { id: 'b', text: '0.50 mol Al(OH)₃' },
        { id: 'c', text: '0.50 mol Ca(NO₃)₂' },
        { id: 'd', text: '0.50 mol H₂SO₄' }
      ],
      correctId: 'c',
      explanation: '各樣品的氧原子莫耳數分別為：(a) 1.00 × 2 = 2.00 mol、(b) 0.50 × 3 = 1.50 mol、(c) 0.50 × (3×2) = 3.00 mol、(d) 0.50 × 4 = 2.00 mol。因此 Ca(NO₃)₂ 含氧原子最多。'
    },
    {
      id: 'rev-q10',
      question: '某學生將 10.0 g 鐵粉放在開放坩堝中加熱，冷卻秤重後發現固體質量增加為 14.3 g。下列解釋何者最符合質量守恆與化學計量？',
      options: [
        { id: 'a', text: '加熱會使鐵原子本身變重，代表質量守恆定律失效' },
        { id: 'b', text: '鐵粉與空氣中的氧氣化合生成氧化鐵（Fe₂O₃），增加的 4.3 g 來自結合進固體的氧' },
        { id: 'c', text: '鐵粉受熱分解成質量較大的物質' },
        { id: 'd', text: '開放系統中化學反應一定會無中生有產生質量' }
      ],
      correctId: 'b',
      explanation: '依 4 Fe + 3 O₂ → 2 Fe₂O₃（Fe = 55.8, O = 16.0），10.0 g Fe 為 0.179 mol，恰好結合 0.134 mol O₂（約 4.3 g），形成 14.3 g 氧化鐵固體，完全符合質量守恆定律。'
    }
  ]
}
