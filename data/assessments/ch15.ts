import type { ChapterAssessmentData } from './types'

export const CH15_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch15',
  eyebrow: '總結與評量 · Chapter 15',
  title: '化學平衡字卡、隨堂測驗與代表性習題',
  flashcards: [
    {
      id: 'dynamic-equilibrium',
      termZh: '動態平衡',
      termEn: 'Dynamic Equilibrium',
      definition: '在密閉系統與固定溫度下，正反應速率等於逆反應速率的狀態。巨觀上各物種濃度維持不變，但微觀上正逆反應仍不停等速發生。',
      example: '密封玻璃管中的無色 N₂O₄(g) 與紅棕色 NO₂(g) 顏色停止變深，但分子仍在持續互變。'
    },
    {
      id: 'law-of-mass-action',
      termZh: '質量作用定律',
      termEn: 'Law of Mass Action',
      definition: '對於一般平衡式 aA + bB ⇌ dD + eE，達平衡時產物濃度（係數次方）乘積除以反應物濃度（係數次方）乘積等於常數 K_c，僅與方程式寫法及溫度有關。',
      example: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) 的平衡表達式為 K_c = [NH₃]² / ([N₂][H₂]³)。'
    },
    {
      id: 'kc-kp-relation',
      termZh: 'Kc 與 Kp 的換算',
      termEn: 'Relationship Between Kc and Kp',
      definition: '氣相反應可用平衡分壓表達 K_p，兩者關係為 K_p = K_c(RT)^Δn，其中 Δn = 氣態產物總係數 − 氣態反應物總係數。當 Δn = 0 時 K_p = K_c。',
      example: '合成氨氣體莫耳數從 4 減為 2（Δn = −2），在 1 bar 標準下使用 R = 0.08314 L·bar/(mol·K) 換算。'
    },
    {
      id: 'activity-dimensionless',
      termZh: '活性與無單位平衡常數',
      termEn: 'Activity & Dimensionless K',
      definition: '熱力學上代入 K 的是物質相對於標準狀態（1 M 或 1 bar）的無單位比值「活性」，因此 K_c 與 K_p 皆不附單位；純固體與純液體活性恆等於 1。',
      example: '0.010 M 的溶液其理想活性為 0.010 M / 1 M = 0.010。'
    },
    {
      id: 'magnitude-of-k',
      termZh: '平衡常數 K 的數量級',
      termEn: 'Magnitude of K',
      definition: 'K >> 1 表示平衡向右偏移、產物占壓倒性多數；K << 1 表示平衡向左偏移、反應物占多數；K ≈ 1 則兩者數量相當。',
      example: '光氣合成 CO + Cl₂ ⇌ COCl₂ 在 100 °C 下 K_c = 4.56 × 10⁹，幾乎完全偏向產物。'
    },
    {
      id: 'manipulating-k',
      termZh: '平衡方程式的代數操作',
      termEn: 'Manipulating Equilibrium Constants',
      definition: '逆寫方程式時 K 取倒數（1/K）；方程式係數乘上 n 倍時 K 變為 n 次方（Kⁿ）；將多條反應相加成淨反應時，總 K 等於各步 K 的乘積。',
      example: 'N₂O₄ ⇌ 2 NO₂ 的 K_c = 0.212，則逆反應 2 NO₂ ⇌ N₂O₄ 的 K_c = 1/0.212 = 4.72。'
    },
    {
      id: 'heterogeneous-equilibria',
      termZh: '異相平衡',
      termEn: 'Heterogeneous Equilibrium',
      definition: '牽涉兩種以上相態的平衡系統。因純固體、純液體及稀溶液溶劑的濃度（密度）固定且活性為 1，均不列入平衡常數表達式。',
      example: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g) 的平衡表達式僅為 K_p = P_CO₂，與固體多寡無關。'
    },
    {
      id: 'reaction-quotient',
      termZh: '反應商 Q',
      termEn: 'Reaction Quotient (Q)',
      definition: '把反應進行中「任意時刻」的濃度或分壓代入平衡式得到的比值。Q < K 時反應向右；Q = K 時已達平衡；Q > K 時反應向左。',
      example: '抽樣測得尚未平衡的氣體混合物，即可用 Q 與 K 的大小比較立刻判斷後續反應方向。'
    },
    {
      id: 'ice-table',
      termZh: 'ICE 表法',
      termEn: 'ICE Chart (Initial–Change–Equilibrium)',
      definition: '依序列出各物種的初始量（I）、由係數決定的變化量（C）與平衡量（E），再代入 K 表達式求解未知數的標準定量工具。',
      example: '解出一元二次方程式若得到兩個數學根，必須捨棄會造成負濃度（不具化學意義）的那一組。'
    },
    {
      id: 'le-chatelier',
      termZh: '勒沙特列原理',
      termEn: "Le Châtelier's Principle",
      definition: '當平衡系統受到濃度、壓力（體積）或溫度的干擾時，系統會朝抵銷該干擾的方向偏移。其中只有「溫度」會真正改變 K 的數值。',
      example: '吸熱反應升溫會向右偏移並使 K 變大；定容下加入惰性氣體 Ar 則不會引起任何偏移。'
    },
    {
      id: 'catalyst-equilibrium',
      termZh: '催化劑對平衡的影響',
      termEn: 'Effect of Catalysts on Equilibrium',
      definition: '催化劑等量降低正、逆反應的活化能，使兩方向速率同步加快，因而縮短達到平衡的時間，但完全不改變 K 值與最終產率。',
      example: '哈伯法使用鐵觸媒在 400–500 °C 下快速產氨；汽車觸媒轉化器則加速有害 NO 分解回 N₂ 與 O₂。'
    }
  ],
  quizQuestions: [
    {
      id: 'q1',
      question: '當可逆反應 N₂O₄(g) ⇌ 2 NO₂(g) 在密閉容器中達到動態平衡時，下列何者必定成立？',
      options: [
        { id: 'a', text: '正反應與逆反應的速率常數相等（k_f = k_r）' },
        { id: 'b', text: '正反應速率等於逆反應速率（Rate_f = Rate_r）' },
        { id: 'c', text: 'N₂O₄ 與 NO₂ 的莫耳濃度相等（[N₂O₄] = [NO₂]）' },
        { id: 'd', text: '所有分子碰撞與化學轉換都已完全停止' }
      ],
      correctId: 'b',
      explanation: '動態平衡的唯一必要條件是正、逆反應速率相等（Rate_f = Rate_r），濃度只需維持定值，不一定要彼此相等。'
    },
    {
      id: 'q2',
      question: '對於反應 2 HI(g) ⇌ H₂(g) + I₂(g)，已知在 490 °C 下 K_c = 0.022，則同一溫度下的 K_p 為何？',
      options: [
        { id: 'a', text: '0.022' },
        { id: 'b', text: '0.14' },
        { id: 'c', text: '1.40' },
        { id: 'd', text: '無法計算，必須知道容器體積' }
      ],
      correctId: 'a',
      explanation: '氣態產物係數總和（1 + 1 = 2）等於氣態反應物係數（2），故 Δn = 0，K_p = K_c(RT)⁰ = K_c = 0.022。'
    },
    {
      id: 'q3',
      question: '若反應 N₂O₄(g) ⇌ 2 NO₂(g) 在 300 K 時 K_c = 0.0059，則反應 2 NO₂(g) ⇌ N₂O₄(g) 在 300 K 時的 K_c 為何？',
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
      id: 'q4',
      question: '對於異相平衡 AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)，下列何者為正確的平衡常數表達式？',
      options: [
        { id: 'a', text: 'K_c = [Ag⁺][Cl⁻] / [AgCl]' },
        { id: 'b', text: 'K_c = [Ag⁺][Cl⁻]' },
        { id: 'c', text: 'K_c = [AgCl] / ([Ag⁺][Cl⁻])' },
        { id: 'd', text: 'K_c = 1 / [AgCl]' }
      ],
      correctId: 'b',
      explanation: '純固體 AgCl(s) 的活性為 1，必須從平衡表達式中省略，因此僅剩 K_c = [Ag⁺][Cl⁻]。'
    },
    {
      id: 'q5',
      question: '已知一個裝有過量 CaCO₃(s)、CaO(s) 與 CO₂(g) 的密閉鐘罩在 900 °C 下已達平衡。若再額外投入 50 g 的 CaO(s) 固體並保持溫度不變，CO₂ 的平衡壓力會如何變化？',
      options: [
        { id: 'a', text: '大幅上升' },
        { id: 'b', text: '大幅下降' },
        { id: 'c', text: '先升後降' },
        { id: 'd', text: '完全不變' }
      ],
      correctId: 'd',
      explanation: 'K_p = P_CO₂，純固體 CaO(s) 不出現在平衡表達式中，增加固體質量完全不影響平衡分壓。'
    },
    {
      id: 'q6',
      question: '某反應在某時刻測得的反應商 Q_c 大於平衡常數 K_c（Q_c > K_c），系統將如何變化以達成平衡？',
      options: [
        { id: 'a', text: '向右進行，消耗反應物並產生更多產物' },
        { id: 'b', text: '向左進行，消耗產物並再生更多反應物' },
        { id: 'c', text: '已經處於平衡狀態，無淨變化' },
        { id: 'd', text: '平衡常數 K_c 會自動增大直到等於 Q_c' }
      ],
      correctId: 'b',
      explanation: 'Q_c > K_c 代表分子（產物）相對於分母（反應物）過高，因此逆反應占優勢，反應會向左移動直到 Q_c 降至等於 K_c。'
    },
    {
      id: 'q7',
      question: '對於平衡 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)，若維持溫度不變但將容器體積增大一倍（降壓），平衡會如何偏移？',
      options: [
        { id: 'a', text: '向左偏移，生成更多 SO₂ 與 O₂' },
        { id: 'b', text: '向右偏移，生成更多 SO₃' },
        { id: 'c', text: '不會發生偏移' },
        { id: 'd', text: 'K_p 會減半' }
      ],
      correctId: 'a',
      explanation: '左側有 3 mol 氣體，右側僅 2 mol 氣體；體積增大（壓力降低）時，系統會往氣體莫耳數較多的一側（左側）偏移，而定溫下 K_p 不變。'
    },
    {
      id: 'q8',
      question: '在定溫定容的合成氨平衡容器中（N₂ + 3 H₂ ⇌ 2 NH₃），打入不參與反應的惰性氣體氬（Ar）使總壓加倍，平衡位置與 K_p 會如何變化？',
      options: [
        { id: 'a', text: '向右偏移，K_p 不變' },
        { id: 'b', text: '向左偏移，K_p 不變' },
        { id: 'c', text: '不發生偏移，K_p 也不變' },
        { id: 'd', text: '不發生偏移，但 K_p 增大' }
      ],
      correctId: 'c',
      explanation: '定容下加入惰性氣體並不會改變 N₂、H₂、NH₃ 的個別分壓或濃度，因此 Q 仍等於 K，平衡不移動。'
    },
    {
      id: 'q9',
      question: '對於一個吸熱反應（ΔH° > 0），若升高溫度，平衡常數 K 為何會增大？從動力學與活化能來看，最正確的解釋是？',
      options: [
        { id: 'a', text: '正向活化能大於逆向活化能（E_a,f > E_a,r），升溫使 k_f 增加幅度大於 k_r' },
        { id: 'b', text: '升溫會使逆反應速率常數 k_r 下降' },
        { id: 'c', text: '升溫只降低正向活化能，不影響逆向' },
        { id: 'd', text: '吸熱反應的 E_a,f 小於 E_a,r，導致逆反應被完全抑制' }
      ],
      correctId: 'a',
      explanation: '升溫會使 k_f 與 k_r 都變大，但因吸熱反應的 E_a,f > E_a,r，依阿瑞尼斯關係 k_f 的上升倍數會大於 k_r，故 K = k_f / k_r 增大。'
    },
    {
      id: 'q10',
      question: '如果在可逆反應中加入適當的催化劑，平衡時產物的莫耳數會如何變化？',
      options: [
        { id: 'a', text: '顯著增加' },
        { id: 'b', text: '略微減少' },
        { id: 'c', text: '保持不變，但更快達成平衡' },
        { id: 'd', text: '視反應是吸熱或放熱而定' }
      ],
      correctId: 'c',
      explanation: '催化劑同時等量降低正、逆反應的活化能，加快兩方向速率卻不改變 K = k_f / k_r，因此最終平衡產量完全不變。'
    }
  ],
  problems: [
    {
      id: 'p1',
      label: '題 1 · Kc 與 Kp 換算（哈伯法合成氨）',
      question: '哈伯法反應 N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) 在 300 °C（573 K）時測得 K_c = 9.60。請以 IUPAC 標準壓力 1 bar（R = 0.08314 L·bar/(mol·K)）計算此溫度下的無單位平衡常數 K_p。',
      solution: [
        '計算氣體莫耳數變化量：Δn = (氣態產物係數) − (氣態反應物係數) = 2 − (1 + 3) = −2。',
        '將溫度換算為絕對溫度：T = 300 + 273 = 573 K。',
        '代入 K_p = K_c (RT)^Δn = (9.60) × (0.08314 × 573)^(−2) = 9.60 / (47.64)² = 4.23 × 10⁻³。',
        '（若以 atm 為標準則使用 R = 0.08206 L·atm/(mol·K)，得出 K_p ≈ 4.34 × 10⁻³。）'
      ]
    },
    {
      id: 'p2',
      label: '題 2 · 多步平衡組合計算（類黑斯定律）',
      question: '已知 25 °C 水溶液中兩條解離平衡：\n(1) HF(aq) ⇌ H⁺(aq) + F⁻(aq)   K_c1 = 6.8 × 10⁻⁴\n(2) H₂C₂O₄(aq) ⇌ 2 H⁺(aq) + C₂O₄²⁻(aq)   K_c2 = 3.8 × 10⁻⁶\n請計算反應 2 HF(aq) + C₂O₄²⁻(aq) ⇌ 2 F⁻(aq) + H₂C₂O₄(aq) 的平衡常數 K_c。',
      solution: [
        '將方程式 (1) 乘以 2，對應的平衡常數取平方：2 HF(aq) ⇌ 2 H⁺(aq) + 2 F⁻(aq)，K′₁ = (6.8 × 10⁻⁴)² = 4.62 × 10⁻⁷。',
        '將方程式 (2) 反轉方向，對應的平衡常數取倒數：2 H⁺(aq) + C₂O₄²⁻(aq) ⇌ H₂C₂O₄(aq)，K′₂ = 1 / (3.8 × 10⁻⁶) = 2.63 × 10⁵。',
        '將兩式相加消去 2 H⁺(aq)，淨反應的平衡常數為兩者乘積：K_c = K′₁ × K′₂ = (4.62 × 10⁻⁷) × (2.63 × 10⁵) = 0.12。'
      ]
    },
    {
      id: 'p3',
      label: '題 3 · 由初始與單一平衡值求 Kc（ICE 表）',
      question: '在 448 °C 下，將 1.000 × 10⁻³ M 的 H₂(g) 與 2.000 × 10⁻³ M 的 I₂(g) 置入密閉容器進行 H₂(g) + I₂(g) ⇌ 2 HI(g)。達平衡後測得 [HI] = 1.87 × 10⁻³ M，請計算 K_c。',
      solution: [
        '計算 HI 的變化量：Δ[HI] = 1.87 × 10⁻³ M − 0 = +1.87 × 10⁻³ M。',
        '依化學計量比例（1:1:2），[H₂] 與 [I₂] 各消耗 ½ × 1.87 × 10⁻³ = 0.935 × 10⁻³ M。',
        '求平衡濃度：[H₂]_eq = (1.000 − 0.935) × 10⁻³ = 0.065 × 10⁻³ M；[I₂]_eq = (2.000 − 0.935) × 10⁻³ = 1.065 × 10⁻³ M。',
        '代入表達式：K_c = [HI]² / ([H₂][I₂]) = (1.87 × 10⁻³)² / [(0.065 × 10⁻³)(1.065 × 10⁻³)] = 50.5（四捨五入約 51）。'
      ]
    },
    {
      id: 'p4',
      label: '題 4 · 由 K 與初始濃度求解平衡（二次方程式）',
      question: '已知 448 °C 下 H₂(g) + I₂(g) ⇌ 2 HI(g) 的 K_c = 50.5。若在 1.000 L 燒瓶中充入 1.000 mol H₂ 與 2.000 mol I₂，求達平衡時三種氣體的濃度。',
      solution: [
        '初始濃度為 [H₂]₀ = 1.000 M、[I₂]₀ = 2.000 M、[HI]₀ = 0 M；設變化量為 −x、−x、+2x。',
        '代入平衡表達式：(2x)² / [(1.000 − x)(2.000 − x)] = 50.5，整理得 46.5x² − 151.5x + 101.0 = 0。',
        '利用一元二次公式解得 x = 2.323 或 x = 0.935。因 x = 2.323 會造成 [H₂] 與 [I₂] 為負值（無物理意義），故捨棄。',
        '採用 x = 0.935 M，得平衡濃度：[H₂] = 0.065 M、[I₂] = 1.065 M、[HI] = 1.87 M。',
        '驗算：(1.87)² / (0.065 × 1.065) ≈ 50.5，與題設吻合。'
      ]
    },
    {
      id: 'p5',
      label: '題 5 · 異相平衡綜合題（水煤氣反應）',
      question: '800 °C（1073 K）時，水蒸氣通過灼熱焦炭發生 C(s) + H₂O(g) ⇌ CO(g) + H₂(g)，已知 K_p = 14.3。若在 1.00 L 容器中放入固體碳與 0.100 mol H₂O(g)，求：(a) 各氣體平衡分壓與總壓；(b) 達成平衡至少需要多少公克的固體碳（C 原子量 = 12.01 g/mol）？',
      solution: [
        '先由理想氣體方程式求水蒸氣初始分壓：P(H₂O)₀ = nRT/V = (0.100)(0.08314)(1073)/1.00 = 8.92 bar。',
        '固體 C(s) 不寫入 K_p 式，列出氣體 ICE 表得 (x)(x) / (8.92 − x) = 14.3 ⇒ x² + 14.3x − 127.6 = 0。',
        '取正根得 x = 6.22 bar。故平衡分壓為 P(CO) = 6.22 bar、P(H₂) = 6.22 bar、P(H₂O) = 8.92 − 6.22 = 2.70 bar。',
        '平衡總壓：P_total = 2.70 + 6.22 + 6.22 = 15.14 bar。',
        '反應消耗 6.22 bar 的 H₂O，對應莫耳數 n = PV/RT = (6.22)(1.00)/(0.08314 × 1073) = 0.0697 mol，因此至少需 0.0697 mol C = 0.0697 × 12.01 = 0.837 g 固體碳。'
      ]
    },
    {
      id: 'p6',
      label: '題 6 · 實驗設計（光譜法測定高溫 Kc）',
      question: '在 H₂(g) + I₂(g) ⇌ 2 HI(g) 中，僅 I₂(g) 呈現紫紅色，H₂ 與 HI 皆無色。已知 300 K 時 K_c = 794，且鍵能資料顯示 H–H = 436 kJ/mol、I–I = 151 kJ/mol、H–I = 299 kJ/mol。請說明如何利用可見光光譜儀測定 600 K 下的 K_c，並預測 600 K 的 K_c 會比 300 K 大還是小。',
      solution: [
        '可監測物種：選擇吸收紫紅色互補光波長的 I₂(g)，利用比爾定律 A = εlc 追蹤濃度變化。',
        '校正莫耳吸光係數 ε：在透明固定光徑容器內配製數個已知濃度的純 I₂ 樣品，測其吸收度並對濃度作圖，直線斜率即為 εl。',
        '測定 600 K 的 K_c：置入已知初始濃度的 H₂ 與 I₂（或純 HI）於溫控透明容器，加熱並恆溫於 600 K，待吸收度不再隨時間改變（達平衡）後，換算平衡 [I₂]，再透過 ICE 表推導 [H₂] 與 [HI] 算出 K_c。',
        '估算反應焓：ΔH ≈ D(H–H) + D(I–I) − 2 D(H–I) = 436 + 151 − 2(299) = −11 kJ/mol（微放熱）。',
        '趨勢預測：因反應為放熱，依據勒沙特列原理，從 300 K 升溫至 600 K 會使平衡向左移動，故預期 600 K 的 K_c 會小於 794。'
      ]
    }
  ]
}
