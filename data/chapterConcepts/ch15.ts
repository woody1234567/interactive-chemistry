import type { ChapterConceptMap } from './types'

export const CH15_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 15,
  chapterKey: 'ch15',
  partLabel: 'Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 15',
  titleZh: '化學平衡',
  subtitleEn: 'Chemical Equilibrium',
  introStory:
    '把無色四氧化二氮封進玻璃管回溫，紅棕色二氧化氮深到某個程度就「停住不動」，但微觀世界裡正逆分子碰撞卻一刻也沒停過。從動態平衡的速率相等、質量作用定律與 Kc／Kp 換算、K 的數量級與方程式代數操作，到異相平衡、反應商 Q、ICE 表二次求解、勒沙特列原理，以及哈伯法製氨與汽車觸媒轉化器的工程權衡，本章將帶你建立完整的化學平衡定量與直覺思維。',
  groups: [
    {
      id: 'eq-basics-constants',
      labelZh: '一、動態平衡與平衡常數',
      labelEn: 'Dynamic Equilibrium & Equilibrium Constants',
      descriptionZh: '理解動態平衡中正逆速率相等的本質，掌握質量作用定律、Kc 與 Kp 換算、K 的數量級意義，以及改寫與組合方程式時 K 的運算規則。',
      color: 'teal'
    },
    {
      id: 'heterogeneous-quant',
      labelZh: '二、異相平衡與定量求解',
      labelEn: 'Heterogeneous Equilibria & Quantitative Solving',
      descriptionZh: '辨識純固體與純液體活性為 1 的異相平衡，運用反應商 Q 判斷進行方向，並以 ICE 表結合一元二次方程式精確求解平衡組成。',
      color: 'amber'
    },
    {
      id: 'le-chatelier-apps',
      labelZh: '三、勒沙特列原理與工業應用',
      labelEn: 'Le Châtelier Principle & Industrial Applications',
      descriptionZh: '運用勒沙特列原理與阿瑞尼斯活化能解析濃度、壓力、溫度與催化劑對平衡的影響，並走進哈伯法製氨與汽車廢氣 NO 排放控制的工程權衡。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-dynamic-equilibrium',
      badge: '15-1',
      groupId: 'eq-basics-constants',
      titleZh: '動態平衡的本質與速率',
      titleEn: 'Dynamic Equilibrium & Reaction Rates',
      summaryZh: '透過 N₂O₄ ⇌ 2 NO₂ 的濃度與速率時間曲線，理解巨觀靜止但微觀正逆反應持續等速發生的動態平衡。',
      estimatedMinutes: 6,
      learnSectionId: 'ch15-c1-learn',
      practiceSectionId: 'ch15-c1-practice',
      flashcards: [
        {
          id: 'dynamic-equilibrium',
          termZh: '動態平衡',
          termEn: 'Dynamic Equilibrium',
          definition: '在密閉系統與固定溫度下，正反應速率等於逆反應速率的狀態。巨觀上各物種濃度維持不變，但微觀上正逆反應仍不停等速發生。',
          example: '密封玻璃管中的無色 N₂O₄(g) 與紅棕色 NO₂(g) 顏色停止變深，但分子仍在持續互變。'
        },
        {
          id: 'c1-fc-2',
          termZh: '動態平衡的常見迷思',
          termEn: 'Rate Equality vs. Concentration Equality',
          definition: '達成平衡時必定成立的是「正反應速率 = 逆反應速率（Ratef = Rater）」；速率常數（kf 與 kr）通常不相等，反應物與產物的濃度也只需維持定值，不一定相等。',
          example: '對基元可逆反應 N₂O₄(g) ⇌ 2 NO₂(g)，平衡時 kf[N₂O₄] = kr[NO₂]²，故 Kc = [NO₂]² / [N₂O₄] = kf / kr。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '當可逆反應 N₂O₄(g) ⇌ 2 NO₂(g) 在密閉容器中達到動態平衡時，下列何者必定成立？',
          options: [
            { id: 'a', text: '正反應與逆反應的速率常數相等（kf = kr）' },
            { id: 'b', text: '正反應速率等於逆反應速率（Ratef = Rater）' },
            { id: 'c', text: 'N₂O₄ 與 NO₂ 的莫耳濃度相等（[N₂O₄] = [NO₂]）' },
            { id: 'd', text: '所有分子碰撞與化學轉換都已完全停止' }
          ],
          correctId: 'b',
          explanation: '動態平衡的唯一必要條件是正、逆反應速率相等（Ratef = Rater），濃度只需維持定值，不一定要彼此相等。'
        },
        {
          id: 'c1-q2',
          question: '在定溫與固定速率常數 kf、kr 下，分別從「純 N₂O₄(g) 出發」與「等總原子數的純 NO₂(g) 出發」進行 N₂O₄(g) ⇌ 2 NO₂(g)，達平衡後下列何者正確？',
          options: [
            { id: 'a', text: '兩組實驗會抵達相同的平衡濃度與相同的 Kc' },
            { id: 'b', text: '從純 NO₂ 出發的實驗，最終 [NO₂] 一定比純 N₂O₄ 組高一倍' },
            { id: 'c', text: '從純 N₂O₄ 出發的實驗永遠無法生成 NO₂' },
            { id: 'd', text: '兩組實驗的 Kc 互為倒數' }
          ],
          correctId: 'a',
          explanation: '化學平衡可由正、逆任一方向抵達；只要總元素原子數與溫度相同，兩組系統最終會達到完全相同的平衡組成與 Kc = kf / kr。'
        },
        {
          id: 'c1-q3',
          question: '密封玻璃管中的無色 N₂O₄(g) 回溫後逐漸出現紅棕色 NO₂(g)，一段時間後顏色不再變深。此時微觀上發生什麼事？',
          options: [
            { id: 'a', text: '管內所有的 N₂O₄ 已全部轉換成 NO₂' },
            { id: 'b', text: '分子停止碰撞，分解與結合反應都永久停止' },
            { id: 'c', text: 'N₂O₄ 分解與 NO₂ 結合的速率相等，使 [NO₂] 維持不變' },
            { id: 'd', text: '管內氣體總壓力不斷上升直到玻璃管破裂' }
          ],
          correctId: 'c',
          explanation: '顏色停止變深代表巨觀上 [NO₂] 不再隨時間改變，原因是微觀上正反應分解與逆反應結合的速率恰好相等，處於動態平衡。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 由速率常數推導動態平衡濃度與速率驗證',
          question: '假設基元可逆反應 N₂O₄(g) ⇌ 2 NO₂(g) 在某溫度下的正反應速率常數 kf = 0.50 s⁻¹，逆反應速率常數 kr = 1.0 M⁻¹s⁻¹。若密閉容器中初始濃度為 [N₂O₄]₀ = 0.45 M、[NO₂]₀ = 0 M，請計算：(a) 平衡常數 Kc；(b) 達平衡時 [N₂O₄] 與 [NO₂]；(c) 驗證平衡時正、逆反應速率相等。',
          solution: [
            '1. 求平衡常數 Kc：由平衡條件 kf[N₂O₄] = kr[NO₂]² 得 Kc = [NO₂]² / [N₂O₄] = kf / kr = 0.50 / 1.0 = 0.50。',
            '2. 設平衡時 [N₂O₄] 減少 x M，則 [N₂O₄] = 0.45 − x、[NO₂] = 2x。代入平衡式：(2x)² / (0.45 − x) = 0.50。',
            '3. 整理為一元二次方程式：4x² + 0.50x − 0.225 = 0。利用公式解取正根：x = [−0.50 + √(0.25 + 3.60)] / 8 = (−0.50 + 1.962) / 8 = 0.183 M。',
            '4. 計算平衡濃度：[N₂O₄]eq = 0.45 − 0.183 = 0.267 M；[NO₂]eq = 2 × 0.183 = 0.366 M。',
            '5. 速率驗證：Ratef = kf[N₂O₄]eq = 0.50 × 0.267 = 0.134 M/s；Rater = kr[NO₂]eq² = 1.0 × (0.366)² = 0.134 M/s。兩者相等，驗證已達動態平衡！'
          ]
        }
      ]
    },
    {
      slug: 'c2-equilibrium-expression',
      badge: '15-2',
      groupId: 'eq-basics-constants',
      titleZh: '質量作用定律與 Kc／Kp',
      titleEn: 'Law of Mass Action, Kc & Kp',
      summaryZh: '寫出任意平衡反應的 Kc 與 Kp 表達式，理解無單位活性的意義，並熟練 Kp = Kc(RT)^Δn 的換算。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c2-learn',
      practiceSectionId: 'ch15-c2-practice',
      flashcards: [
        {
          id: 'law-of-mass-action',
          termZh: '質量作用定律',
          termEn: 'Law of Mass Action',
          definition: '對於一般平衡式 aA + bB ⇌ dD + eE，達平衡時產物濃度（係數次方）乘積除以反應物濃度（係數次方）乘積等於常數 Kc，僅與方程式寫法及溫度有關。',
          example: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) 的平衡表達式為 Kc = [NH₃]² / ([N₂][H₂]³)。'
        },
        {
          id: 'kc-kp-relation',
          termZh: 'Kc 與 Kp 的換算',
          termEn: 'Relationship Between Kc and Kp',
          definition: '氣相反應可用平衡分壓表達 Kp，兩者關係為 Kp = Kc(RT)^Δn，其中 Δn = 氣態產物總係數 − 氣態反應物總係數。當 Δn = 0 時 Kp = Kc。',
          example: '合成氨氣體莫耳數從 4 減為 2（Δn = −2），在 1 bar 標準下使用 R = 0.08314 L·bar/(mol·K) 換算。'
        },
        {
          id: 'activity-dimensionless',
          termZh: '活性與無單位平衡常數',
          termEn: 'Activity & Dimensionless K',
          definition: '熱力學上代入 K 的是物質相對於標準狀態（1 M 或 1 bar）的無單位比值「活性」，因此 Kc 與 Kp 皆不附單位；純固體與純液體活性恆等於 1。',
          example: '0.010 M 的溶液其理想活性為 0.010 M / 1 M = 0.010。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '對於反應 2 HI(g) ⇌ H₂(g) + I₂(g)，已知在 490 °C 下 Kc = 0.022，則同一溫度下的 Kp 為何？',
          options: [
            { id: 'a', text: '0.022' },
            { id: 'b', text: '0.14' },
            { id: 'c', text: '1.40' },
            { id: 'd', text: '無法計算，必須知道容器體積' }
          ],
          correctId: 'a',
          explanation: '氣態產物係數總和（1 + 1 = 2）等於氣態反應物係數（2），故 Δn = 0，Kp = Kc(RT)⁰ = Kc = 0.022。'
        },
        {
          id: 'c2-q2',
          question: '下列哪一項是氣相反應 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) 正確的濃度平衡常數表達式？',
          options: [
            { id: 'a', text: 'Kc = ([SO₂]²[O₂]) / [SO₃]²' },
            { id: 'b', text: 'Kc = (2[SO₂][O₂]) / (2[SO₃])' },
            { id: 'c', text: 'Kc = [SO₃]² / ([SO₂]²[O₂])' },
            { id: 'd', text: 'Kc = (2[SO₃]) / (2[SO₂][O₂])' }
          ],
          correctId: 'c',
          explanation: '依質量作用定律，產物放在分子、反應物放在分母，且平衡方程式的係數必須寫成濃度的次方而非乘數，故為 [SO₃]² / ([SO₂]²[O₂])。'
        },
        {
          id: 'c2-q3',
          question: '熱力學上將 Kc 與 Kp 視為無單位純數值的根本原因為何？',
          options: [
            { id: 'a', text: '因為所有氣體分子本身沒有質量' },
            { id: 'b', text: '因為代入平衡表達式的是濃度或分壓相對於標準狀態（1 M 或 1 bar）的無單位比值「活性」' },
            { id: 'c', text: '因為平衡反應中 Δn 永遠等於 0，所有單位自動抵銷' },
            { id: 'd', text: '因為平衡常數只在 0 °C 時定義' }
          ],
          correctId: 'b',
          explanation: '活性 a = [X]/1 M（或 P_X/1 bar）已除以標準狀態而消去單位，因此不論 Δn 是否為 0，熱力學 Kc 與 Kp 皆為無單位數值。'
        }
      ],
      problems: [
        {
          id: 'p1',
          label: '題 1 · Kc 與 Kp 換算（哈伯法合成氨）',
          question: '哈伯法反應 N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) 在 300 °C（573 K）時測得 Kc = 9.60。請以 IUPAC 標準壓力 1 bar（R = 0.08314 L·bar/(mol·K)）計算此溫度下的無單位平衡常數 Kp。',
          solution: [
            '計算氣體莫耳數變化量：Δn = (氣態產物係數) − (氣態反應物係數) = 2 − (1 + 3) = −2。',
            '將溫度換算為絕對溫度：T = 300 + 273 = 573 K。',
            '代入 Kp = Kc (RT)^Δn = (9.60) × (0.08314 × 573)^(−2) = 9.60 / (47.64)² = 4.23 × 10⁻³。',
            '（若以 atm 為標準則使用 R = 0.08206 L·atm/(mol·K)，得出 Kp ≈ 4.34 × 10⁻³。）'
          ]
        }
      ]
    },
    {
      slug: 'c3-magnitude-of-k',
      badge: '15-3',
      groupId: 'eq-basics-constants',
      titleZh: '平衡常數 K 的大小與粒子世界',
      titleEn: 'Magnitude of K & Particulate View',
      summaryZh: '從數量級直覺與粒子盒視覺化，一眼判斷平衡混合物是由產物主導、反應物主導，還是兩者共存。',
      estimatedMinutes: 5,
      learnSectionId: 'ch15-c3-learn',
      practiceSectionId: 'ch15-c3-practice',
      flashcards: [
        {
          id: 'magnitude-of-k',
          termZh: '平衡常數 K 的數量級',
          termEn: 'Magnitude of K',
          definition: 'K >> 1 表示平衡向右偏移、產物占壓倒性多數；K << 1 表示平衡向左偏移、反應物占多數；K ≈ 1 則兩者數量相當。',
          example: '光氣合成 CO + Cl₂ ⇌ COCl₂ 在 100 °C 下 Kc = 4.56 × 10⁹，幾乎完全偏向產物。'
        },
        {
          id: 'c3-fc-2',
          termZh: 'K 值的正值限制',
          termEn: 'Positivity of Equilibrium Constant',
          definition: '由於濃度與分壓皆為正值（或零），平衡常數 K 永遠大於 0。極小的正數（如 10⁻¹⁵）代表幾乎不產生產物，絕不會變成負數。',
          example: '常溫空氣中 ½ N₂(g) + ½ O₂(g) ⇌ NO(g) 的 Kp ≈ 10⁻¹⁵，因此大氣中極少自發生成 NO。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '下列四個平衡反應中，哪一個在該溫度下「幾乎完全轉化為產物」？',
          options: [
            { id: 'a', text: 'CO(g) + Cl₂(g) ⇌ COCl₂(g)，Kc = 4.56 × 10⁹' },
            { id: 'b', text: 'H₂(g) + I₂(g) ⇌ 2 HI(g)，Kc = 50.5' },
            { id: 'c', text: 'N₂O₄(g) ⇌ 2 NO₂(g)，Kc = 0.212' },
            { id: 'd', text: '½ N₂(g) + ½ O₂(g) ⇌ NO(g)，Kp = 8.0 × 10⁻¹⁶' }
          ],
          correctId: 'a',
          explanation: 'Kc = 4.56 × 10⁹ 遠大於 1（K >> 1），代表分子（產物）相對於分母（反應物）佔壓倒性多數，平衡極度向右偏移。'
        },
        {
          id: 'c3-q2',
          question: '對反應 A(g) ⇌ B(g)（K = [B]/[A]），若三個同體積容器達平衡後分別含有：容器 (i) 4 顆 A、6 顆 B；容器 (ii) 9 顆 A、1 顆 B；容器 (iii) 2 顆 A、8 顆 B。Kc 由小到大的排序為何？',
          options: [
            { id: 'a', text: '(i) < (ii) < (iii)' },
            { id: 'b', text: '(ii) < (i) < (iii)' },
            { id: 'c', text: '(iii) < (i) < (ii)' },
            { id: 'd', text: '三個容器總粒子數皆為 10，故 Kc 相等' }
          ],
          correctId: 'b',
          explanation: 'Kc = B 粒子數 / A 粒子數：容器 (ii) = 1/9 ≈ 0.11、容器 (i) = 6/4 = 1.5、容器 (iii) = 8/2 = 4.0，故順序為 (ii) < (i) < (iii)。'
        },
        {
          id: 'c3-q3',
          question: '已知某反應在 298 K 時的平衡常數 K = 1.0 × 10⁻¹⁵，下列敘述何者正確？',
          options: [
            { id: 'a', text: '此反應在 298 K 下完全沒有任何產物分子存在' },
            { id: 'b', text: '平衡混合物中反應物占壓倒性多數，產物濃度極微' },
            { id: 'c', text: '代表反應必定以極高速率向左進行' },
            { id: 'd', text: '代表逆反應的平衡常數為負數 −1.0 × 10¹⁵' }
          ],
          correctId: 'b',
          explanation: 'K << 1 表示平衡極度偏向反應物（僅有極少量產物），但 K 並不會提供反應速率快慢的資訊，且逆反應的 K 為 1/(1.0×10⁻¹⁵) = 1.0×10¹⁵（仍為正數）。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '應用題 · 粒子盒比值計算與極大 K 值的殘留反應物估算',
          question: '(a) 三個 1.0 L 容器中進行 A(g) ⇌ B(g)（每顆粒子代表 0.10 mol），平衡時分別為：容器 (i) 4 顆 A、6 顆 B；容器 (ii) 9 顆 A、1 顆 B；容器 (iii) 2 顆 A、8 顆 B。請分別計算 Kc。\n(b) 已知光氣合成 CO(g) + Cl₂(g) ⇌ COCl₂(g) 在 100 °C 時 Kc = 4.56 × 10⁹。若平衡時測得 [COCl₂] = 0.50 M 且 [CO] = [Cl₂] = x，請估算平衡時殘留的 [CO] 濃度。',
          solution: [
            '(a) 體積皆為 1.0 L，每顆粒子代表 0.10 mol/L：',
            '• 容器 (i)：[A] = 0.40 M、[B] = 0.60 M ⇒ Kc = 0.60 / 0.40 = 1.5。',
            '• 容器 (ii)：[A] = 0.90 M、[B] = 0.10 M ⇒ Kc = 0.10 / 0.90 = 0.11。',
            '• 容器 (iii)：[A] = 0.20 M、[B] = 0.80 M ⇒ Kc = 0.80 / 0.20 = 4.0。',
            '(b) 代入表達式：Kc = [COCl₂] / ([CO][Cl₂]) = 0.50 / x² = 4.56 × 10⁹。',
            '• 移項得 x² = 0.50 / (4.56 × 10⁹) = 1.10 × 10⁻¹⁰，開根號得 x = 1.05 × 10⁻⁵ M。',
            '• 結果顯示平衡時反應物僅剩微量（約 10⁻⁵ M），幾乎完全轉化為產物 COCl₂。'
          ]
        }
      ]
    },
    {
      slug: 'c4-manipulating-k',
      badge: '15-4',
      groupId: 'eq-basics-constants',
      titleZh: '改寫方程式與組合 K 值',
      titleEn: 'Manipulating & Combining Equilibrium Constants',
      summaryZh: '掌握逆寫取倒數（1/K）、倍乘變次方（Kⁿ）與多步相加取乘積（K₁ × K₂）三條平衡常數代數規則。',
      estimatedMinutes: 6,
      learnSectionId: 'ch15-c4-learn',
      practiceSectionId: 'ch15-c4-practice',
      flashcards: [
        {
          id: 'manipulating-k',
          termZh: '平衡方程式的代數操作',
          termEn: 'Manipulating Equilibrium Constants',
          definition: '逆寫方程式時 K 取倒數（1/K）；方程式係數乘上 n 倍時 K 變為 n 次方（Kⁿ）；將多條反應相加成淨反應時，總 K 等於各步 K 的乘積。',
          example: 'N₂O₄ ⇌ 2 NO₂ 的 Kc = 0.212，則逆反應 2 NO₂ ⇌ N₂O₄ 的 Kc = 1/0.212 = 4.72。'
        },
        {
          id: 'c4-fc-2',
          termZh: '引用 K 值的必要條件',
          termEn: 'Specifying Equation & Temperature with K',
          definition: '同一化學平衡系統只要方程式寫法不同（方向相反或係數倍數不同），對應的 K 值便會改變；因此報告 K 值時必須同時標明平衡方程式與溫度。',
          example: '100 °C 下 N₂O₄ ⇌ 2 NO₂ 的 Kc = 0.212，而 ½ N₂O₄ ⇌ NO₂ 的 Kc = √0.212 = 0.460。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '若反應 N₂O₄(g) ⇌ 2 NO₂(g) 在 300 K 時 Kc = 0.0059，則反應 2 NO₂(g) ⇌ N₂O₄(g) 在 300 K 時的 Kc 為何？',
          options: [
            { id: 'a', text: '0.0059' },
            { id: 'b', text: '−0.0059' },
            { id: 'c', text: '169' },
            { id: 'd', text: '3.5 × 10⁻⁵' }
          ],
          correctId: 'c',
          explanation: '逆反應的平衡常數是正反應的倒數：1 / 0.0059 ≈ 169（平衡常數永遠是正數）。'
        },
        {
          id: 'c4-q2',
          question: '已知 100 °C 下 N₂O₄(g) ⇌ 2 NO₂(g) 的 Kc = 0.212，則同溫下反應 ½ N₂O₄(g) ⇌ NO₂(g) 的 Kc 約為何？',
          options: [
            { id: 'a', text: '0.106' },
            { id: 'b', text: '0.460' },
            { id: 'c', text: '0.045' },
            { id: 'd', text: '4.72' }
          ],
          correctId: 'b',
          explanation: '方程式係數乘上 ½ 倍時，平衡常數必須取 ½ 次方（開根號）：Kc′ = √0.212 ≈ 0.460。'
        },
        {
          id: 'c4-q3',
          question: '已知兩步可逆反應在同溫下分別為：A ⇌ B（K₁ = 2.0）與 B ⇌ C（K₂ = 5.0）。則淨反應 A ⇌ C 的平衡常數為何？',
          options: [
            { id: 'a', text: '7.0' },
            { id: 'b', text: '3.0' },
            { id: 'c', text: '2.5' },
            { id: 'd', text: '10.0' }
          ],
          correctId: 'd',
          explanation: '將多條平衡方程式相加消去中間物 B 時，總平衡常數等於各步平衡常數的乘積（而非相加）：K = K₁ × K₂ = 2.0 × 5.0 = 10.0。'
        }
      ],
      problems: [
        {
          id: 'p2',
          label: '題 2 · 多步平衡組合計算（類黑斯定律）',
          question: '已知 25 °C 水溶液中兩條解離平衡：\n(1) HF(aq) ⇌ H⁺(aq) + F⁻(aq)   Kc1 = 6.8 × 10⁻⁴\n(2) H₂C₂O₄(aq) ⇌ 2 H⁺(aq) + C₂O₄²⁻(aq)   Kc2 = 3.8 × 10⁻⁶\n請計算反應 2 HF(aq) + C₂O₄²⁻(aq) ⇌ 2 F⁻(aq) + H₂C₂O₄(aq) 的平衡常數 Kc。',
          solution: [
            '將方程式 (1) 乘以 2，對應的平衡常數取平方：2 HF(aq) ⇌ 2 H⁺(aq) + 2 F⁻(aq)，K′₁ = (6.8 × 10⁻⁴)² = 4.62 × 10⁻⁷。',
            '將方程式 (2) 反轉方向，對應的平衡常數取倒數：2 H⁺(aq) + C₂O₄²⁻(aq) ⇌ H₂C₂O₄(aq)，K′₂ = 1 / (3.8 × 10⁻⁶) = 2.63 × 10⁵。',
            '將兩式相加消去 2 H⁺(aq)，淨反應的平衡常數為兩者乘積：Kc = K′₁ × K′₂ = (4.62 × 10⁻⁷) × (2.63 × 10⁵) = 0.12。'
          ]
        }
      ]
    },
    {
      slug: 'c5-heterogeneous-equilibria',
      badge: '15-5',
      groupId: 'heterogeneous-quant',
      titleZh: '異相平衡與固液活性',
      titleEn: 'Heterogeneous Equilibria & Unit Activity',
      summaryZh: '了解純固體、純液體與稀溶液溶劑因活性恆為 1 而從 K 表達式中省略，並判斷異相系統能否達成平衡。',
      estimatedMinutes: 6,
      learnSectionId: 'ch15-c5-learn',
      practiceSectionId: 'ch15-c5-practice',
      flashcards: [
        {
          id: 'heterogeneous-equilibria',
          termZh: '異相平衡',
          termEn: 'Heterogeneous Equilibrium',
          definition: '牽涉兩種以上相態的平衡系統。因純固體、純液體及稀溶液溶劑的濃度（密度）固定且活性為 1，均不列入平衡常數表達式。',
          example: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g) 的平衡表達式僅為 Kp = P(CO₂)，與固體多寡無關。'
        },
        {
          id: 'c5-fc-2',
          termZh: '異相平衡的達成條件',
          termEn: 'Requirement for All Solid Phases',
          definition: '雖然純固體的質量不會改變 K 的數值，但要使系統能建立雙向平衡，必須有足夠的固體物種讓正、逆反應皆能進行（或能由現有物質反應生成）。',
          example: '在 CaCO₃(s) ⇌ CaO(s) + CO₂(g) 中，單獨放入 CaCO₃(s) 與過壓 CO₂(g) 因缺少 CaO(s) 而無法逆反應降壓至平衡。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '對於異相平衡 AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)，下列何者為正確的平衡常數表達式？',
          options: [
            { id: 'a', text: 'Kc = [Ag⁺][Cl⁻] / [AgCl]' },
            { id: 'b', text: 'Kc = [Ag⁺][Cl⁻]' },
            { id: 'c', text: 'Kc = [AgCl] / ([Ag⁺][Cl⁻])' },
            { id: 'd', text: 'Kc = 1 / [AgCl]' }
          ],
          correctId: 'b',
          explanation: '純固體 AgCl(s) 的活性為 1，必須從平衡表達式中省略，因此僅剩 Kc = [Ag⁺][Cl⁻]。'
        },
        {
          id: 'c5-q2',
          question: '已知一個裝有過量 CaCO₃(s)、CaO(s) 與 CO₂(g) 的密閉鐘罩在 900 °C 下已達平衡。若再額外投入 50 g 的 CaO(s) 固體並保持溫度不變，CO₂ 的平衡壓力會如何變化？',
          options: [
            { id: 'a', text: '大幅上升' },
            { id: 'b', text: '大幅下降' },
            { id: 'c', text: '先升後降' },
            { id: 'd', text: '完全不變' }
          ],
          correctId: 'd',
          explanation: 'Kp = P(CO₂)，純固體 CaO(s) 不出現在平衡表達式中，增加固體質量完全不影響平衡分壓。'
        },
        {
          id: 'c5-q3',
          question: '對於 CaCO₃(s) ⇌ CaO(s) + CO₂(g)（900 °C 下平衡分壓為 1.04 bar），下列哪一組起始混合物放入密閉容器定溫下「無法達成」平衡？',
          options: [
            { id: 'a', text: '只有 CaCO₃(s)' },
            { id: 'b', text: 'CaO(s) + 2.0 bar 的 CO₂(g)' },
            { id: 'c', text: 'CaCO₃(s) + 2.0 bar 的 CO₂(g)' },
            { id: 'd', text: 'CaCO₃(s) + CaO(s)' }
          ],
          correctId: 'c',
          explanation: '起始 CO₂ 分壓（2.0 bar）高於平衡值（1.04 bar），必須進行逆反應消耗 CO₂ 降壓；但選項 c 缺少 CaO(s)，逆反應無法進行，故無法建立平衡。'
        }
      ],
      problems: [
        {
          id: 'p5',
          label: '題 5 · 異相平衡綜合題（水煤氣反應）',
          question: '800 °C（1073 K）時，水蒸氣通過灼熱焦炭發生 C(s) + H₂O(g) ⇌ CO(g) + H₂(g)，已知 Kp = 14.3。若在 1.00 L 容器中放入固體碳與 0.100 mol H₂O(g)，求：(a) 各氣體平衡分壓與總壓；(b) 達成平衡至少需要多少公克的固體碳（C 原子量 = 12.01 g/mol，R = 0.08314 L·bar/(mol·K)）？',
          solution: [
            '先由理想氣體方程式求水蒸氣初始分壓：P(H₂O)₀ = nRT/V = (0.100)(0.08314)(1073)/1.00 = 8.92 bar。',
            '固體 C(s) 不寫入 Kp 式，列出氣體 ICE 表得 (x)(x) / (8.92 − x) = 14.3 ⇒ x² + 14.3x − 127.6 = 0。',
            '取正根得 x = 6.22 bar。故平衡分壓為 P(CO) = 6.22 bar、P(H₂) = 6.22 bar、P(H₂O) = 8.92 − 6.22 = 2.70 bar。',
            '平衡總壓：Ptotal = 2.70 + 6.22 + 6.22 = 15.14 bar。',
            '反應消耗 6.22 bar 的 H₂O，對應莫耳數 n = PV/RT = (6.22)(1.00)/(0.08314 × 1073) = 0.0697 mol，因此至少需 0.0697 mol C = 0.0697 × 12.01 = 0.837 g 固體碳。'
          ]
        }
      ]
    },
    {
      slug: 'c6-reaction-quotient',
      badge: '15-6',
      groupId: 'heterogeneous-quant',
      titleZh: '反應商 Q 與方向預測',
      titleEn: 'Reaction Quotient Q & Direction Prediction',
      summaryZh: '比較任意時刻的反應商 Q 與平衡常數 K，快速預測反應會向右、向左進行，或是已達平衡。',
      estimatedMinutes: 6,
      learnSectionId: 'ch15-c6-learn',
      practiceSectionId: 'ch15-c6-practice',
      flashcards: [
        {
          id: 'reaction-quotient',
          termZh: '反應商 Q',
          termEn: 'Reaction Quotient (Q)',
          definition: '把反應進行中「任意時刻」的濃度或分壓代入平衡式得到的比值。Q < K 時反應向右；Q = K 時已達平衡；Q > K 時反應向左。',
          example: '抽樣測得尚未平衡的氣體混合物，即可用 Q 與 K 的大小比較立刻判斷後續反應方向。'
        },
        {
          id: 'c6-fc-2',
          termZh: '容器體積改變對 Qc 的影響',
          termEn: 'Effect of Volume Change on Qc',
          definition: '將各氣體濃度以 n/V 代入後，Qc 與 V^(−Δn) 成正比。若 Δn = 0，體積項完全抵銷；若 Δn ≠ 0，改變容器體積會改變 Qc，進而使反應偏移。',
          example: '合成氨（Δn = −2）放大體積會使 Qc 變大（Q > K），平衡向左偏移。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '某反應在某時刻測得的反應商 Qc 大於平衡常數 Kc（Qc > Kc），系統將如何變化以達成平衡？',
          options: [
            { id: 'a', text: '向右進行，消耗反應物並產生更多產物' },
            { id: 'b', text: '向左進行，消耗產物並再生更多反應物' },
            { id: 'c', text: '已經處於平衡狀態，無淨變化' },
            { id: 'd', text: '平衡常數 Kc 會自動增大直到等於 Qc' }
          ],
          correctId: 'b',
          explanation: 'Qc > Kc 代表分子（產物）相對於分母（反應物）過高，因此逆反應占優勢，反應會向左移動直到 Qc 降至等於 Kc。'
        },
        {
          id: 'c6-q2',
          question: '在 472 °C 下合成氨 N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) 的 Kc = 0.105。若某時刻測得 [N₂] = 1.0 M、[H₂] = 2.0 M、[NH₃] = 2.0 M，則 Qc 與淨反應方向為何？',
          options: [
            { id: 'a', text: 'Qc = 0.50，向左進行' },
            { id: 'b', text: 'Qc = 0.50，向右進行' },
            { id: 'c', text: 'Qc = 0.063，向右進行' },
            { id: 'd', text: 'Qc = 1.00，已達平衡' }
          ],
          correctId: 'a',
          explanation: 'Qc = [NH₃]² / ([N₂][H₂]³) = (2.0)² / [(1.0)(2.0)³] = 4.0 / 8.0 = 0.50。因 Qc (0.50) > Kc (0.105)，反應會向左移動。'
        },
        {
          id: 'c6-q3',
          question: '下列哪一個平衡系統在定溫下「將容器體積放大兩倍」後，反應商 Qc 完全不會改變？',
          options: [
            { id: 'a', text: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)' },
            { id: 'b', text: 'COCl₂(g) ⇌ CO(g) + Cl₂(g)' },
            { id: 'c', text: 'H₂(g) + I₂(g) ⇌ 2 HI(g)' },
            { id: 'd', text: '2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)' }
          ],
          correctId: 'c',
          explanation: '只有 H₂ + I₂ ⇌ 2 HI 的氣體係數差 Δn = 2 − (1 + 1) = 0，體積項 V 在分子與分母完全抵銷，因此 Qc 不受體積改變影響。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '應用題 · 體積變化如何影響 Q 與反應方向',
          question: '在 472 °C 下，合成氨 N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) 的 Kc = 0.105。若 1.00 L 容器內有 1.00 mol N₂、2.00 mol H₂ 與 2.00 mol NH₃：\n(a) 計算 Qc 並判斷進行方向；\n(b) 若定溫下將體積擴大至 2.00 L，新的 Qc 為何？\n(c) 與 448 °C 的 H₂(g) + I₂(g) ⇌ 2 HI(g)（Kc = 50.5，0.010 mol H₂、0.030 mol I₂、0.020 mol HI 在 2.00 L 與 4.00 L 中）對比，說明 Δn 如何決定體積效應。',
          solution: [
            '(a) 1.00 L 下 [N₂] = 1.00 M、[H₂] = 2.00 M、[NH₃] = 2.00 M，Qc = (2.00)² / [(1.00)(2.00)³] = 0.500 > 0.105，故反應向左進行。',
            '(b) 擴大至 2.00 L 後各濃度減半：[N₂] = 0.500 M、[H₂] = 1.00 M、[NH₃] = 1.00 M，Qc′ = (1.00)² / [(0.500)(1.00)³] = 2.00（變為原來的 4 倍，因 Δn = −2 故 Qc ∝ V²），更偏向左側。',
            '(c) 對 HI 系統（Δn = 0）：在 2.00 L 時 Qc = (0.010)² / [(0.0050)(0.015)] = 1.33；擴大至 4.00 L 時 Qc = (0.0050)² / [(0.0025)(0.0075)] = 1.33，完全不變。兩者均因 Qc < 50.5 而向右進行。'
          ]
        }
      ]
    },
    {
      slug: 'c7-ice-table',
      badge: '15-7',
      groupId: 'heterogeneous-quant',
      titleZh: 'ICE 表與二次方程式求解',
      titleEn: 'ICE Table & Quadratic Equilibrium Solving',
      summaryZh: '建立初始（I）、變化（C）與平衡（E）記帳表，求解一元二次方程式並篩選具化學意義的合理根。',
      estimatedMinutes: 8,
      learnSectionId: 'ch15-c7-learn',
      practiceSectionId: 'ch15-c7-practice',
      flashcards: [
        {
          id: 'ice-table',
          termZh: 'ICE 表法',
          termEn: 'ICE Chart (Initial–Change–Equilibrium)',
          definition: '依序列出各物種的初始量（I）、由係數決定的變化量（C）與平衡量（E），再代入 K 表達式求解未知數的標準定量工具。',
          example: '解出一元二次方程式若得到兩個數學根，必須捨棄會造成負濃度（不具化學意義）的那一組。'
        },
        {
          id: 'c7-fc-2',
          termZh: '二次方程選根與驗算準則',
          termEn: 'Physical Root Selection & Verification',
          definition: '平衡時所有物種的濃度與分壓皆必須大於或等於 0。選出可行區間內的唯一正根後，務必將結果代回平衡表達式驗算是否吻合題給的 K。',
          example: '若 [H₂]eq = 1.00 − x 且兩根為 2.323 與 0.935，則必須捨棄 2.323（會得負濃度），採納 0.935。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '反應 H₂(g) + I₂(g) ⇌ 2 HI(g) 的初始濃度為 [H₂]₀ = 1.000 × 10⁻³ M、[I₂]₀ = 2.000 × 10⁻³ M、[HI]₀ = 0。達平衡後測得 [HI] = 1.87 × 10⁻³ M，則平衡時 [H₂] 為何？',
          options: [
            { id: 'a', text: '0.065 × 10⁻³ M' },
            { id: 'b', text: '0.935 × 10⁻³ M' },
            { id: 'c', text: '1.065 × 10⁻³ M' },
            { id: 'd', text: '0.130 × 10⁻³ M' }
          ],
          correctId: 'a',
          explanation: 'HI 生成 1.87 × 10⁻³ M，依計量係數比 1:1:2，H₂ 消耗 ½ × 1.87 × 10⁻³ = 0.935 × 10⁻³ M，故 [H₂]eq = (1.000 − 0.935) × 10⁻³ = 0.065 × 10⁻³ M。'
        },
        {
          id: 'c7-q2',
          question: '以 ICE 表求解 H₂(g) + I₂(g) ⇌ 2 HI(g)（初始 [H₂]₀ = 1.00 M、[I₂]₀ = 2.00 M、[HI]₀ = 0）時，二次方程式算出 x = 2.323 M 與 x = 0.935 M 兩根，應如何選擇？',
          options: [
            { id: 'a', text: '取較大的根 2.323 M，代表產物生成較多' },
            { id: 'b', text: '取兩根的平均值 1.629 M' },
            { id: 'c', text: '捨棄 2.323 M，因為它會造成 [H₂] 與 [I₂] 變成負值' },
            { id: 'd', text: '兩個根都代表真實可同時觀測到的平衡態' }
          ],
          correctId: 'c',
          explanation: '物理可行區間為 0 ≤ x ≤ 1.00 M；x = 2.323 M 會得到 [H₂] = −1.323 M（無物理意義），故必須捨棄並採納 x = 0.935 M。'
        },
        {
          id: 'c7-q3',
          question: '對反應 N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)，若初始濃度為 [N₂]₀ = 0.50 M、[H₂]₀ = 0.90 M、[NH₃]₀ = 0，並設變化量為 −x、−3x、+2x，則 x 的最大上限為何？',
          options: [
            { id: 'a', text: '0.50 M' },
            { id: 'b', text: '0.30 M' },
            { id: 'c', text: '0.45 M' },
            { id: 'd', text: '0.90 M' }
          ],
          correctId: 'b',
          explanation: '必須同時滿足 0.50 − x ≥ 0（x ≤ 0.50）與 0.90 − 3x ≥ 0（x ≤ 0.30），故受限於限量試劑 H₂，x 最大不得超過 0.30 M。'
        }
      ],
      problems: [
        {
          id: 'p3',
          label: '題 3 · 由初始與單一平衡值求 Kc（ICE 表）',
          question: '在 448 °C 下，將 1.000 × 10⁻³ M 的 H₂(g) 與 2.000 × 10⁻³ M 的 I₂(g) 置入密閉容器進行 H₂(g) + I₂(g) ⇌ 2 HI(g)。達平衡後測得 [HI] = 1.87 × 10⁻³ M，請計算 Kc。',
          solution: [
            '計算 HI 的變化量：Δ[HI] = 1.87 × 10⁻³ M − 0 = +1.87 × 10⁻³ M。',
            '依化學計量比例（1:1:2），[H₂] 與 [I₂] 各消耗 ½ × 1.87 × 10⁻³ = 0.935 × 10⁻³ M。',
            '求平衡濃度：[H₂]eq = (1.000 − 0.935) × 10⁻³ = 0.065 × 10⁻³ M；[I₂]eq = (2.000 − 0.935) × 10⁻³ = 1.065 × 10⁻³ M。',
            '代入表達式：Kc = [HI]² / ([H₂][I₂]) = (1.87 × 10⁻³)² / [(0.065 × 10⁻³)(1.065 × 10⁻³)] = 50.5（四捨五入約 51）。'
          ]
        },
        {
          id: 'p4',
          label: '題 4 · 由 K 與初始濃度求解平衡（二次方程式）',
          question: '已知 448 °C 下 H₂(g) + I₂(g) ⇌ 2 HI(g) 的 Kc = 50.5。若在 1.000 L 燒瓶中充入 1.000 mol H₂ 與 2.000 mol I₂，求達平衡時三種氣體的濃度。',
          solution: [
            '初始濃度為 [H₂]₀ = 1.000 M、[I₂]₀ = 2.000 M、[HI]₀ = 0 M；設變化量為 −x、−x、+2x。',
            '代入平衡表達式：(2x)² / [(1.000 − x)(2.000 − x)] = 50.5，整理得 46.5x² − 151.5x + 101.0 = 0。',
            '利用一元二次公式解得 x = 2.323 或 x = 0.935。因 x = 2.323 會造成 [H₂] 與 [I₂] 為負值（無物理意義），故捨棄。',
            '採用 x = 0.935 M，得平衡濃度：[H₂] = 0.065 M、[I₂] = 1.065 M、[HI] = 1.87 M。',
            '驗算：(1.87)² / (0.065 × 1.065) ≈ 50.5，與題設吻合。'
          ]
        }
      ]
    },
    {
      slug: 'c8-le-chatelier',
      badge: '15-8',
      groupId: 'le-chatelier-apps',
      titleZh: '勒沙特列原理與動力學解密',
      titleEn: "Le Châtelier's Principle & Kinetic Insight",
      summaryZh: '分析濃度、體積壓力、惰性氣體與溫度對平衡的擾動，並從正逆活化能與阿瑞尼斯公式解讀為何只有溫度改變 K。',
      estimatedMinutes: 7,
      learnSectionId: 'ch15-c8-learn',
      practiceSectionId: 'ch15-c8-practice',
      flashcards: [
        {
          id: 'le-chatelier',
          termZh: '勒沙特列原理',
          termEn: "Le Châtelier's Principle",
          definition: '當平衡系統受到濃度、壓力（體積）或溫度的干擾時，系統會朝抵銷該干擾的方向偏移。其中只有「溫度」會真正改變 K 的數值。',
          example: '吸熱反應升溫會向右偏移並使 K 變大；定容下加入惰性氣體 Ar 則不會引起任何偏移。'
        },
        {
          id: 'c8-fc-2',
          termZh: '溫度改變 K 的動力學本質',
          termEn: 'Kinetic Basis of Temperature Effect on K',
          definition: '升溫同時使 kf 與 kr 增大，但活化能較大的一側增加幅度較大。吸熱反應因 Eₐ,f > Eₐ,r，升溫使 K = kf/kr 變大；放熱反應則因 Eₐ,r > Eₐ,f，升溫使 K 變小。',
          example: '氯化亞鈷錯合物平衡 Co(H₂O)₆²⁺(粉紅) + 4 Cl⁻ ⇌ CoCl₄²⁻(深藍) + 6 H₂O 為吸熱，加熱時 K 增大而轉為深藍色。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '對於平衡 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)，若維持溫度不變但將容器體積增大一倍（降壓），平衡會如何偏移？',
          options: [
            { id: 'a', text: '向左偏移，生成更多 SO₂ 與 O₂' },
            { id: 'b', text: '向右偏移，生成更多 SO₃' },
            { id: 'c', text: '不會發生偏移' },
            { id: 'd', text: 'Kp 會減半' }
          ],
          correctId: 'a',
          explanation: '左側有 3 mol 氣體，右側僅 2 mol 氣體；體積增大（壓力降低）時，系統會往氣體莫耳數較多的一側（左側）偏移，而定溫下 Kp 不變。'
        },
        {
          id: 'c8-q2',
          question: '在定溫定容的合成氨平衡容器中（N₂ + 3 H₂ ⇌ 2 NH₃），打入不參與反應的惰性氣體氬（Ar）使總壓加倍，平衡位置與 Kp 會如何變化？',
          options: [
            { id: 'a', text: '向右偏移，Kp 不變' },
            { id: 'b', text: '向左偏移，Kp 不變' },
            { id: 'c', text: '不發生偏移，Kp 也不變' },
            { id: 'd', text: '不發生偏移，但 Kp 增大' }
          ],
          correctId: 'c',
          explanation: '定容下加入惰性氣體並不會改變 N₂、H₂、NH₃ 的個別分壓或濃度，因此 Q 仍等於 K，平衡不移動。'
        },
        {
          id: 'c8-q3',
          question: '對於一個吸熱反應（ΔH° > 0），若升高溫度，平衡常數 K 為何會增大？從動力學與活化能來看，最正確的解釋是？',
          options: [
            { id: 'a', text: '正向活化能大於逆向活化能（Eₐ,f > Eₐ,r），升溫使 kf 增加幅度大於 kr' },
            { id: 'b', text: '升溫會使逆反應速率常數 kr 下降' },
            { id: 'c', text: '升溫只降低正向活化能，不影響逆向' },
            { id: 'd', text: '吸熱反應的 Eₐ,f 小於 Eₐ,r，導致逆反應被完全抑制' }
          ],
          correctId: 'a',
          explanation: '升溫會使 kf 與 kr 都變大，但因吸熱反應的 Eₐ,f > Eₐ,r，依阿瑞尼斯關係 kf 的上升倍數會大於 kr，故 K = kf / kr 增大。'
        }
      ],
      problems: [
        {
          id: 'p6',
          label: '題 6 · 實驗設計（光譜法測定高溫 Kc 與溫度效應預測）',
          question: '在 H₂(g) + I₂(g) ⇌ 2 HI(g) 中，僅 I₂(g) 呈現紫紅色，H₂ 與 HI 皆無色。已知 300 K 時 Kc = 794，且鍵能資料顯示 H–H = 436 kJ/mol、I–I = 151 kJ/mol、H–I = 299 kJ/mol。請說明如何利用可見光光譜儀測定 600 K 下的 Kc，並預測 600 K 的 Kc 會比 300 K 大還是小。',
          solution: [
            '可監測物種：選擇吸收紫紅色互補光波長的 I₂(g)，利用比爾定律 A = εlc 追蹤濃度變化。',
            '校正莫耳吸光係數 ε：在透明固定光徑容器內配製數個已知濃度的純 I₂ 樣品，測其吸收度並對濃度作圖，直線斜率即為 εl。',
            '測定 600 K 的 Kc：置入已知初始濃度的 H₂ 與 I₂（或純 HI）於溫控透明容器，加熱並恆溫於 600 K，待吸收度不再隨時間改變（達平衡）後，換算平衡 [I₂]，再透過 ICE 表推導 [H₂] 與 [HI] 算出 Kc。',
            '估算反應焓：ΔH ≈ D(H–H) + D(I–I) − 2 D(H–I) = 436 + 151 − 2(299) = −11 kJ/mol（微放熱）。',
            '趨勢預測：因反應為放熱，依據勒沙特列原理，從 300 K 升溫至 600 K 會使平衡向左移動，故預期 600 K 的 Kc 會小於 794。'
          ]
        }
      ]
    },
    {
      slug: 'c9-industrial-equilibrium',
      badge: '15-9',
      groupId: 'le-chatelier-apps',
      titleZh: '哈伯法與汽車廢氣 NO 控制',
      titleEn: 'Haber–Bosch & Automotive NO Control',
      summaryZh: '從工業與環境案例看熱力學產率與動力學速率的兩難，理解催化劑與連續移除產物的關鍵價值。',
      estimatedMinutes: 6,
      learnSectionId: 'ch15-c9-learn',
      practiceSectionId: 'ch15-c9-practice',
      flashcards: [
        {
          id: 'catalyst-equilibrium',
          termZh: '催化劑對平衡的影響',
          termEn: 'Effect of Catalysts on Equilibrium',
          definition: '催化劑等量降低正、逆反應的活化能，使兩方向速率同步加快，因而縮短達到平衡的時間，但完全不改變 K 值與最終產率。',
          example: '哈伯法使用鐵觸媒在 400–500 °C 下快速產氨；汽車觸媒轉化器則加速有害 NO 分解回 N₂ 與 O₂。'
        },
        {
          id: 'c9-fc-2',
          termZh: '哈伯法的工程最佳化策略',
          termEn: 'Haber–Bosch Optimization',
          definition: '放熱反應理論上愛低溫，但室溫速率極慢；工業上採高壓（20–60 MPa）、中溫（400–500 °C）配合鐵觸媒，並利用 NH₃ 較易液化（沸點 −33 °C）連續移除產物且循環未反應氣體。',
          example: '雖單次通過轉化率有限，但透過連續液化分離與回流，整體原料轉化率可逼近 100%。'
        },
        {
          id: 'c9-fc-3',
          termZh: '動力學鎖定與觸媒轉化器',
          termEn: 'Kinetic Trapping & Catalytic Converters',
          definition: '汽車汽缸高溫（2400 K）會使吸熱反應 ½ N₂ + ½ O₂ ⇌ NO 的 Kp 暴增而產生 NO；冷卻到排氣管（1200 K）時熱力學上雖有利於 NO 分解，但因無觸媒速率太慢而被鎖住。',
          example: '汽車觸媒轉化器提供低活化能路徑，讓 NO 得以在排出前快速分解回無害的 N₂ 與 O₂。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '如果在可逆反應中加入適當的催化劑，平衡時產物的莫耳數會如何變化？',
          options: [
            { id: 'a', text: '顯著增加' },
            { id: 'b', text: '略微減少' },
            { id: 'c', text: '保持不變，但更快達成平衡' },
            { id: 'd', text: '視反應是吸熱或放熱而定' }
          ],
          correctId: 'c',
          explanation: '催化劑同時等量降低正、逆反應的活化能，加快兩方向速率卻不改變 K = kf / kr，因此最終平衡產量完全不變。'
        },
        {
          id: 'c9-q2',
          question: '哈伯法合成氨（N₂ + 3 H₂ ⇌ 2 NH₃，放熱）理論上在低溫下的平衡產率最高，但工業上卻選擇 400–500 °C 操作，主要原因為何？',
          options: [
            { id: 'a', text: '升高溫度能提高此放熱反應的 Kp 值' },
            { id: 'b', text: '低溫下反應速率極慢無商業價值，須折衷取中溫配合鐵觸媒兼顧速率與產率' },
            { id: 'c', text: '因為 400–500 °C 時 NH₃ 會自動凝結成液體' },
            { id: 'd', text: '高溫可以完全消除使用高壓反應器的需求' }
          ],
          correctId: 'b',
          explanation: '升溫其實會降低放熱合成氨的 Kp，但低溫下反應太慢；因此工業界取折衷中溫並搭配鐵觸媒與高壓，再用冷卻液化持續移走 NH₃ 推動平衡向右。'
        },
        {
          id: 'c9-q3',
          question: '汽車汽缸高溫（2400 K）產生的有害一氧化氮 NO，在冷卻到 1200 K 排氣管時為何仍不會自行完全分解成 N₂ 與 O₂？',
          options: [
            { id: 'a', text: '因為 1200 K 時 NO 的平衡常數比 2400 K 更大' },
            { id: 'b', text: '因為在 1200 K 無觸媒時分解速率太慢，被「動力學鎖住」' },
            { id: 'c', text: '因為 NO 的分解反應是吸熱反應' },
            { id: 'd', text: '因為大氣壓力會阻止 NO 分解' }
          ],
          correctId: 'b',
          explanation: '對 ½ N₂ + ½ O₂ ⇌ NO（ΔH° > 0），降溫會使 Kp 大幅下降（1200 K 熱力學上應分解），但因缺乏催化劑、活化能高，分解速率過慢而需依靠觸媒轉化器。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '應用題 · 汽車廢氣 NO 生成平衡常數計算與觸媒角色',
          question: '針對汽車內燃機的空氣反應 ½ N₂(g) + ½ O₂(g) ⇌ NO(g)，已知 ΔH° = +90.4 kJ/mol、ΔS° = +12.37 J/(mol·K)、R = 8.314 J/(mol·K)。\n(a) 利用 ΔG° = ΔH° − TΔS° 與 Kp = exp(−ΔG° / RT)，分別計算常溫（300 K）、排氣管（1200 K）與汽缸燃燒（2400 K）時的 Kp；\n(b) 解釋為何排氣管需要加裝觸媒轉化器。',
          solution: [
            '1. 常溫 300 K：ΔG° = 90400 − 300 × 12.37 = 86689 J/mol ⇒ Kp = exp(−86689 / (8.314 × 300)) ≈ 8.0 × 10⁻¹⁶（幾乎不生成 NO）。',
            '2. 排氣管 1200 K：ΔG° = 90400 − 1200 × 12.37 = 75556 J/mol ⇒ Kp = exp(−75556 / (8.314 × 1200)) ≈ 5.1 × 10⁻⁴。',
            '3. 汽缸 2400 K：ΔG° = 90400 − 2400 × 12.37 = 60712 J/mol ⇒ Kp = exp(−60712 / (8.314 × 2400)) ≈ 4.8 × 10⁻²（比常溫大超過 10¹³ 倍，因此生成大量 NO）。',
            '4. 觸媒轉化器角色：氣體排出冷卻至 1200 K 時，Kp 已劇降約百倍，熱力學上傾向分解回 N₂ 與 O₂；但無觸媒時分解活化能高、速率極慢（動力學鎖定）。觸媒轉化器雖不改變 Kp，卻能降低活化能並大幅加速 NO 分解，減少空氣汙染。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch15-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '對於異相熱分解平衡 CaCO₃(s) ⇌ CaO(s) + CO₂(g)，在同一高溫 T 下 Kp 與 Kc 的關係為何？',
      options: [
        { id: 'a', text: 'Kp = Kc' },
        { id: 'b', text: 'Kp = Kc(RT)' },
        { id: 'c', text: 'Kp = Kc(RT)⁻¹' },
        { id: 'd', text: 'Kp = Kc(RT)²' }
      ],
      correctId: 'b',
      explanation: '計算 Δn 時只計入氣體物種，純固體 CaCO₃(s) 與 CaO(s) 皆忽略：Δn = 1 − 0 = +1，因此 Kp = Kc(RT)¹ = Kc(RT)。'
    },
    {
      id: 'rev-q2',
      question: '若基元可逆反應 N₂O₄(g) ⇌ 2 NO₂(g) 的 kf = 0.50 s⁻¹、kr = 1.0 M⁻¹s⁻¹，則同溫下逆反應 2 NO₂(g) ⇌ N₂O₄(g) 的 Kc 為何？',
      options: [
        { id: 'a', text: '0.50' },
        { id: 'b', text: '1.0' },
        { id: 'c', text: '2.0' },
        { id: 'd', text: '0.25' }
      ],
      correctId: 'c',
      explanation: '正反應 Kc = kf / kr = 0.50 / 1.0 = 0.50；逆反應的 Kc 為其倒數，故為 1 / 0.50 = 2.0。'
    },
    {
      id: 'rev-q3',
      question: '已知 100 °C 下光氣合成反應 CO(g) + Cl₂(g) ⇌ COCl₂(g) 的 Kc = 4.56 × 10⁹。則同溫下光氣分解反應 COCl₂(g) ⇌ CO(g) + Cl₂(g) 的 Kc 與平衡傾向為何？',
      options: [
        { id: 'a', text: 'Kc = 2.19 × 10⁻¹⁰，極度偏向反應物 COCl₂' },
        { id: 'b', text: 'Kc = 2.19 × 10⁻¹⁰，極度偏向產物 CO 與 Cl₂' },
        { id: 'c', text: 'Kc = −4.56 × 10⁹，幾乎完全分解' },
        { id: 'd', text: 'Kc = 4.56 × 10⁹，極度偏向產物 CO 與 Cl₂' }
      ],
      correctId: 'a',
      explanation: '逆反應 Kc′ = 1 / (4.56 × 10⁹) = 2.19 × 10⁻¹⁰。由於 Kc′ << 1，代表平衡極度偏向左側反應物 COCl₂，幾乎不會分解。'
    },
    {
      id: 'rev-q4',
      question: '水煤氣反應 C(s) + H₂O(g) ⇌ CO(g) + H₂(g) 在 800 °C 下已達平衡（系統中仍有過量固體碳）。若再投入 20 g 固體碳粉末並維持定溫定容，反應商 Q、平衡常數 K 與平衡位置會如何變化？',
      options: [
        { id: 'a', text: 'Q 變小，向右偏移，K 不變' },
        { id: 'b', text: 'Q 變大，向左偏移，K 不變' },
        { id: 'c', text: 'Q、K 與平衡位置皆不改變' },
        { id: 'd', text: 'Q 不變，但 K 變大' }
      ],
      correctId: 'c',
      explanation: '純固體 C(s) 的活性為 1，不出現在 Q 與 K 的表達式中；增加固體量不改變氣體分壓或濃度，因此 Q 仍等於 K，平衡不偏移。'
    },
    {
      id: 'rev-q5',
      question: '在定溫下，將已達平衡的 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) 容器體積突然放大為原來的 2 倍。瞬間各濃度減半後，Qc 與 Kc 的變化及後續偏移方向為何？',
      options: [
        { id: 'a', text: 'Qc 變為原來的 2 倍（Qc > Kc），向左偏移；Kc 不變' },
        { id: 'b', text: 'Qc 變為原來的 ½ 倍（Qc < Kc），向右偏移；Kc 不變' },
        { id: 'c', text: 'Qc 與 Kc 皆變為原來的 ½ 倍，無偏移' },
        { id: 'd', text: 'Qc 不變，因溫度未變' }
      ],
      correctId: 'a',
      explanation: 'Qc = [SO₃]² / ([SO₂]²[O₂])，所有濃度減半後新 Qc′ = (½)² / [(½)²(½)] × Kc = 2 Kc > Kc，因此系統向左（氣體莫耳數較多側）偏移，而定溫下 Kc 不變。'
    },
    {
      id: 'rev-q6',
      question: '已知 448 °C 下 H₂(g) + I₂(g) ⇌ 2 HI(g) 的 Kp = 50.5。若某平衡混合物中 [H₂] = [I₂] = 0.10 M，則平衡時 [HI] 約為何？',
      options: [
        { id: 'a', text: '0.50 M' },
        { id: 'b', text: '0.71 M' },
        { id: 'c', text: '2.25 M' },
        { id: 'd', text: '5.05 M' }
      ],
      correctId: 'b',
      explanation: '此反應 Δn = 0，故 Kc = Kp = 50.5。代入 [HI]² / (0.10 × 0.10) = 50.5 ⇒ [HI]² = 0.505 ⇒ [HI] = √0.505 ≈ 0.71 M。'
    },
    {
      id: 'rev-q7',
      question: '已知同溫下兩條異相平衡：\n(1) CaCO₃(s) ⇌ CaO(s) + CO₂(g)   Kp1 = 1.04\n(2) CO₂(g) + C(s) ⇌ 2 CO(g)   Kp2 = 10.0\n則淨反應 CaCO₃(s) + C(s) ⇌ CaO(s) + 2 CO(g) 的平衡常數表達式與數值為何？',
      options: [
        { id: 'a', text: 'Kp = P(CO)²，Kp = 11.04' },
        { id: 'b', text: 'Kp = P(CO)²，Kp = 10.4' },
        { id: 'c', text: 'Kp = P(CO)² / P(CO₂)，Kp = 10.4' },
        { id: 'd', text: 'Kp = P(CO)，Kp = 9.62' }
      ],
      correctId: 'b',
      explanation: '將 (1) 與 (2) 相加可消去中間氣體 CO₂(g)，固體全數省略，故淨反應表達式為 Kp = P(CO)²；數值為兩步乘積 Kp = 1.04 × 10.0 = 10.4。'
    },
    {
      id: 'rev-q8',
      question: '對於放熱的合成氨反應 N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)，若同時「補充更多 N₂」並「降低溫度」，兩項操作對平衡位置與平衡常數 K 的影響分別為何？',
      options: [
        { id: 'a', text: '兩者皆使平衡向右移，且兩者皆使 K 增大' },
        { id: 'b', text: '兩者皆使平衡向右移，但只有降低溫度會使 K 增大' },
        { id: 'c', text: '補充 N₂ 使平衡向右移，降低溫度使平衡向左移' },
        { id: 'd', text: '兩者皆不改變 K 值' }
      ],
      correctId: 'b',
      explanation: '補充反應物 N₂ 使 Q < K 而向右移，但 K 不變；放熱反應降溫有利於正向（放熱方向）而向右移，且只有溫度會真正使 K 值增大。'
    },
    {
      id: 'rev-q9',
      question: '在兩組完全相同的初始反應物條件下進行某可逆反應，A 組加入催化劑、B 組未加催化劑。待兩組都達平衡後，下列敘述何者正確？',
      options: [
        { id: 'a', text: 'A 組較快達平衡，且最終產物濃度與 K 皆高於 B 組' },
        { id: 'b', text: 'A 組較快達平衡，且最終產物濃度與 K 皆與 B 組完全相同' },
        { id: 'c', text: 'A 組正反應加快但逆反應變慢，導致平衡向右移動' },
        { id: 'd', text: '催化劑只降低正向活化能 Eₐ,f，不影響逆向 Eₐ,r' }
      ],
      correctId: 'b',
      explanation: '催化劑會將正、逆反應的活化能等量降低，讓 kf 與 kr 同比例增加，故大幅縮短達平衡時間，卻完全不改變 K = kf/kr 與最終平衡產率。'
    },
    {
      id: 'rev-q10',
      question: '已知 ½ N₂(g) + ½ O₂(g) ⇌ NO(g)（ΔH° = +90.4 kJ/mol）在 300 K 時 Kp ≈ 8 × 10⁻¹⁶，而在 2400 K 時 Kp ≈ 0.048。下列哪一敘述最完整解釋汽車廢氣的 NO 問題？',
      options: [
        { id: 'a', text: '高溫時因 Eₐ,f > Eₐ,r 使 Kp 暴增而產生 NO；冷卻排氣後 Kp 下降，但無觸媒時分解過慢，需觸媒轉化器加速分解' },
        { id: 'b', text: '高溫時 NO 會自發分解，因此真正的污染來自常溫空氣反應' },
        { id: 'c', text: '觸媒轉化器的作用是直接把 1200 K 的 NO 生成 Kp 變成負數' },
        { id: 'd', text: '提高汽缸壓力即可把 ½ N₂ + ½ O₂ ⇌ NO 的平衡向左推移' }
      ],
      correctId: 'a',
      explanation: '此吸熱反應 Δn = 0（改變總壓無效）；汽缸高溫因 Eₐ,f > Eₐ,r 使 Kp 大幅升高而產生 NO，排氣降溫後雖熱力學上傾向分解，卻受限於動力學速率緩慢，必須仰賴觸媒轉化器加速降解。'
    }
  ]
}
