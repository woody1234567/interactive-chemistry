import type { ChapterAssessmentData } from './types'

export const CH14_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch14',
  eyebrow: '總結與評量 · Chapter 14',
  title: '化學動力學字卡、隨堂測驗與代表性習題',
  flashcards: [
    {
      id: 'reaction-rate-instant',
      termZh: '反應速率與瞬時速率',
      termEn: 'Reaction Rate & Instantaneous Rate',
      definition: '反應速率表示單位時間內反應物或產物濃度的變化量（通常單位為 M/s，並以正值表示）。瞬時速率是濃度–時間曲線在特定時刻的切線斜率量值。',
      example: '開車 160 km 花 2 小時，平均車速為 80 km/h；當下時速表上的數字則對應瞬時速率。'
    },
    {
      id: 'rate-law-order',
      termZh: '速率定律與反應級數',
      termEn: 'Rate Law & Reaction Order',
      definition: '速率定律（Rate = k[A]ᵐ[B]ⁿ）描述速率如何隨反應物濃度變化；指數 m、n 稱為反應級數，必須由實驗測定，不可直接從平衡方程式係數照抄。',
      example: '若對 A 為二級反應，將 [A] 加倍會使反應速率變為 4 倍；對零級反應物而言，改變濃度則速率不變。'
    },
    {
      id: 'rate-constant-units',
      termZh: '速率常數與單位',
      termEn: 'Rate Constant (k) & Units',
      definition: '速率常數 k 反映反應本身在特定溫度與催化條件下的快慢，不受濃度影響，但會隨溫度與催化劑改變。其單位隨總級數而定：0 級 M·s⁻¹、1 級 s⁻¹、2 級 M⁻¹·s⁻¹、3 級 M⁻²·s⁻¹。',
      example: '當反應速率的單位為 M/s 且為總二級反應時，k = Rate/[A]² 的單位為 M⁻¹·s⁻¹。'
    },
    {
      id: 'beers-law',
      termZh: '比爾定律光譜監測',
      termEn: "Beer's Law (A = εlc)",
      definition: '在特定波長下，溶液對光的吸收度 A 與有色物種的莫耳濃度 c、光徑 l 及莫耳吸光係數 ε 成正比，可用來即時追蹤反應濃度變化。',
      example: 'HI 分解生成紫紅色碘（I₂）時，溶液顏色越深、吸收度越高，代表 I₂ 濃度越大。'
    },
    {
      id: 'integrated-rate-laws',
      termZh: '零／一／二級積分速率定律',
      termEn: 'Integrated Rate Laws',
      definition: '連結濃度與時間的方程式：零級 [A]ₜ = −kt + [A]₀、一級 ln[A]ₜ = −kt + ln[A]₀、二級 1/[A]ₜ = kt + 1/[A]₀。將對應座標對時間作圖會呈直線。',
      example: '若實驗數據的 1/[NO₂] 對 t 圖呈現完美直線，表示該反應對 NO₂ 為二級，斜率即等於 +k。'
    },
    {
      id: 'half-life',
      termZh: '半衰期',
      termEn: 'Half-Life (t₁/₂)',
      definition: '反應物濃度降為初始值一半所需的時間。一級反應的 t₁/₂ = ln(2)/k ≈ 0.693/k，完全不受初始濃度影響；二級反應 t₁/₂ = 1/(k[A]₀)，越稀釋越長。',
      example: '大氣中溴甲烷（CH₃Br）降解半衰期約 0.8 年，每過 0.8 年剩餘量減半（50% → 25% → 12.5%）。'
    },
    {
      id: 'activation-energy-ts',
      termZh: '活化能與過渡態',
      termEn: 'Activation Energy (Ea) & Transition State',
      definition: '分子發生有效反應所必須克服的最低能量門檻稱為活化能 Eₐ；位於位能剖面圖最高峰、正在斷鍵與成鍵的極不穩定結構稱為過渡態（活化錯合物）。',
      example: '正反應快慢取決於 Eₐ 的高度，而非反應總吸放熱（ΔE）。'
    },
    {
      id: 'arrhenius-equation',
      termZh: '阿瑞尼斯方程式',
      termEn: 'Arrhenius Equation',
      definition: 'k = A·e^(−Eₐ/RT) 定量描述速率常數隨絕對溫度 T 的指數變化。取對數後得 ln k = −(Eₐ/R)(1/T) + ln A，斜率為 −Eₐ/R。',
      example: '生乳在 25 °C 下 6 小時變酸，在 5 °C 冰箱可撐 60 小時，顯示低溫顯著降低速率常數 k。'
    },
    {
      id: 'elementary-intermediate-rds',
      termZh: '基本反應、中間產物與速率決定步驟',
      termEn: 'Elementary Step, Intermediate & RDS',
      definition: '反應機構由數個基本反應組成，每步的分子數決定該步速率定律；中間產物在途中生成並隨後消耗。整體反應快慢受制於最慢的「速率決定步驟（RDS）」。',
      example: '就像兩座串聯的收費站，整體車流量取決於最塞車的那一座。'
    },
    {
      id: 'catalysis-enzyme',
      termZh: '催化劑、吸附與酵素活性位',
      termEn: 'Catalyst, Adsorption & Active Site',
      definition: '催化劑透過提供較低活化能的新機構加速反應，本身不消耗且不改變平衡產率。異相催化仰賴氣體/溶質分子在固體表面的吸附；酵素則利用高專一性的活性位進行催化。',
      example: '肝臟中的過氧化氫酶（Catalase）能瞬間將有毒的 H₂O₂ 分解為水與氧氣。'
    }
  ],
  quizQuestions: [
    {
      id: 'q1-stoich-rate',
      question: '在反應 N₂O₄(g) → 2 NO₂(g) 中，N₂O₄ 的消失速率與 NO₂ 的生成速率有何關係？',
      options: [
        { id: 'a', text: 'Rate = −Δ[N₂O₄]/Δt = Δ[NO₂]/Δt' },
        { id: 'b', text: 'Rate = −½ Δ[N₂O₄]/Δt = Δ[NO₂]/Δt' },
        { id: 'c', text: 'Rate = −Δ[N₂O₄]/Δt = ½ Δ[NO₂]/Δt' },
        { id: 'd', text: '兩者無法相互換算' }
      ],
      correctId: 'c',
      explanation: '每消耗 1 mol N₂O₄ 會生成 2 mol NO₂，因此 NO₂ 的生成速率是 N₂O₄ 消失速率的 2 倍；統一反應速率須除以各自係數：−Δ[N₂O₄]/Δt = (1/2)Δ[NO₂]/Δt。'
    },
    {
      id: 'q2-zero-order',
      question: '某取代反應的實驗速率定律為 Rate = k[(CH₃)₃CCl]。若將另一反應物 CH₃OH 的濃度加倍，反應速率會如何變化？',
      options: [
        { id: 'a', text: '維持不變' },
        { id: 'b', text: '變為原來的 2 倍' },
        { id: 'c', text: '變為原來的 4 倍' },
        { id: 'd', text: '減半' }
      ],
      correctId: 'a',
      explanation: 'CH₃OH 並未出現在速率定律中，表示對 CH₃OH 為零級反應，因此改變其濃度（只要仍足夠參與反應）不會改變反應速率。'
    },
    {
      id: 'q3-initial-rates',
      question: '反應 NO₂(g) + CO(g) → NO(g) + CO₂(g) 測得：[NO₂]=0.10, [CO]=0.10 時速率 0.0050 M/s；[NO₂]=0.40, [CO]=0.10 時速率 0.080 M/s；[NO₂]=0.10, [CO]=0.20 時速率 0.0050 M/s。其速率定律與 k 值為何？',
      options: [
        { id: 'a', text: 'Rate = k[NO₂][CO]，k = 0.50 M⁻¹·s⁻¹' },
        { id: 'b', text: 'Rate = k[NO₂]²，k = 0.50 M⁻¹·s⁻¹' },
        { id: 'c', text: 'Rate = k[CO]²，k = 0.50 M⁻¹·s⁻¹' },
        { id: 'd', text: 'Rate = k[NO₂]²[CO]，k = 5.0 M⁻²·s⁻¹' }
      ],
      correctId: 'b',
      explanation: '固定 [CO] 將 [NO₂] 放大 4 倍，速率放大 16 倍（4²），故對 NO₂ 為 2 級；[CO] 加倍速率不變，故對 CO 為 0 級。代入第一組得 k = 0.0050 / (0.10)² = 0.50 M⁻¹·s⁻¹。'
    },
    {
      id: 'q4-linear-plot',
      question: '某單一反應物分解反應 A → 產物，若以 ln[A] 對時間作圖得到一條斜率為 −3.0 × 10⁻² s⁻¹ 的直線，下列敘述何者正確？',
      options: [
        { id: 'a', text: '屬於二級反應，且 k = 3.0 × 10⁻² M⁻¹·s⁻¹' },
        { id: 'b', text: '屬於一級反應，且 k = 3.0 × 10⁻² s⁻¹' },
        { id: 'c', text: '屬於零級反應，且速率隨時間不變' },
        { id: 'd', text: '初始濃度 [A]₀ 一定等於 1.0 M' }
      ],
      correctId: 'b',
      explanation: 'ln[A] 對 t 呈直線代表一級反應，斜率為 −k，故 k = 3.0 × 10⁻² s⁻¹。截距是 ln[A]₀，題目未提供截距數值因此無法斷定 [A]₀ = 1.0 M。'
    },
    {
      id: 'q5-half-life',
      question: '某物質進行一級反應降解，經過 3 個半衰期後仍剩下 10.0 g。請問反應開始前原本有多少克？',
      options: [
        { id: 'a', text: '30.0 g' },
        { id: 'b', text: '40.0 g' },
        { id: 'c', text: '60.0 g' },
        { id: 'd', text: '80.0 g' }
      ],
      correctId: 'd',
      explanation: '每經過 1 個半衰期剩餘量減半，3 個半衰期後剩餘 (1/2)³ = 1/8。因此原量 = 10.0 g × 8 = 80.0 g。'
    },
    {
      id: 'q6-ea-vs-deltae',
      question: '下列哪一項改變「一定」會讓某個化學反應的速率常數 k 增大？',
      options: [
        { id: 'a', text: '降低反應溫度' },
        { id: 'b', text: '降低活化能 Eₐ' },
        { id: 'c', text: '讓反應能量變化 ΔE 變得更負（更放熱）' },
        { id: 'd', text: '增加反應物初始濃度' }
      ],
      correctId: 'b',
      explanation: '由阿瑞尼斯方程式 k = A·e^(−Eₐ/RT) 可知，降低活化能 Eₐ 或升高溫度都會使 k 增大。改變 ΔE 不會直接決定正反應 k 值；改變濃度則會加快速率但不會改變 k。'
    },
    {
      id: 'q7-mechanism-rds',
      question: '已知反應 2 NO₂(g) + F₂(g) → 2 NO₂F(g) 的機構為：步驟 1（慢）：NO₂ + F₂ → NO₂F + F；步驟 2（快）：NO₂ + F → NO₂F。此機構預測的速率定律為何？',
      options: [
        { id: 'a', text: 'Rate = k[NO₂][F₂]' },
        { id: 'b', text: 'Rate = k[NO₂][F]' },
        { id: 'c', text: 'Rate = k[NO₂]²[F₂]' },
        { id: 'd', text: 'Rate = k[NO₂F]²' }
      ],
      correctId: 'a',
      explanation: '步驟 1 是最慢的速率決定步驟，直接以其基本反應分子數寫出速率定律：Rate = k₁[NO₂][F₂]。'
    },
    {
      id: 'q8-catalyst-yield',
      question: '是非題：「加入催化劑除了能加快反應速度，也能提高反應的最終產率（Yield）。」',
      options: [
        { id: 'a', text: '正確，因為催化劑降低產物的能量' },
        { id: 'b', text: '錯誤，催化劑只提供較低活化能途徑，不改變總反應 ΔH 與平衡產率' }
      ],
      correctId: 'b',
      explanation: '催化劑同時等量降低正、逆反應的活化能，加速達到平衡，但完全不改變反應物與產物的位能差（ΔH）或平衡時的產物比例。'
    }
  ],
  problems: [
    {
      id: 'p1-no-o2-initial-rates',
      label: '初速率法 · 求速率定律與速率常數',
      question: '在固定溫度下研究反應 2 NO(g) + O₂(g) → 2 NO₂(g) 的 NO 消失初速率，得三組數據：(1) [NO]=0.0126 M, [O₂]=0.0125 M, 初速率=1.41×10⁻² M/s；(2) [NO]=0.0252 M, [O₂]=0.0125 M, 初速率=5.64×10⁻² M/s；(3) [NO]=0.0252 M, [O₂]=0.0250 M, 初速率=1.13×10⁻¹ M/s。請寫出速率定律、計算平均 k（含單位），並求 [NO]=0.0750 M、[O₂]=0.0100 M 時 O₂ 的消失速率。',
      solution: [
        '比較 (1) 與 (2)：[O₂] 固定，[NO] 加倍（2×），速率從 1.41×10⁻² 增為 5.64×10⁻²（4× = 2²），故對 NO 為二級反應。',
        '比較 (2) 與 (3)：[NO] 固定，[O₂] 加倍（2×），速率從 5.64×10⁻² 增為 1.13×10⁻¹（2× = 2¹），故對 O₂ 為一級反應。',
        '速率定律：Rate = −Δ[NO]/Δt = k[NO]²[O₂]（總級數為 3 級，k 單位為 M⁻²·s⁻¹）。',
        '代入三組計算並取平均：k ≈ 7.11 × 10³ M⁻²·s⁻¹。',
        '當 [NO]=0.0750 M、[O₂]=0.0100 M 時：−Δ[NO]/Δt = (7.11×10³)(0.0750)²(0.0100) = 0.400 M/s；依係數比 2:1，O₂ 消失速率為 0.400 / 2 = 0.200 M/s。'
      ]
    },
    {
      id: 'p2-first-order-insecticide',
      label: '一級積分速率與半衰期',
      question: '某殺蟲劑在 12 °C 湖水中的分解遵循一級動力學，k = 1.45 yr⁻¹。若意外排入使初始濃度達 5.0 × 10⁻⁷ g/cm³，請計算：(a) 1.00 年後的殘留濃度；(b) 濃度降至 3.0 × 10⁻⁷ g/cm³ 所需時間；(c) 此降解反應的半衰期。',
      solution: [
        '(a) 使用 ln[A]ₜ = −kt + ln[A]₀：ln[A]₁ = −(1.45)(1.00) + ln(5.0×10⁻⁷) = −1.45 − 14.51 = −15.96 ⇒ [A]₁ = e^(−15.96) ≈ 1.2 × 10⁻⁷ g/cm³。',
        '(b) t = −ln([A]ₜ / [A]₀) / k = −ln(3.0×10⁻⁷ / 5.0×10⁻⁷) / 1.45 = 0.5108 / 1.45 ≈ 0.35 yr。',
        '(c) 一級反應半衰期 t₁/₂ = ln(2) / k = 0.693 / 1.45 ≈ 0.48 yr（約 5.7 個月）。'
      ]
    },
    {
      id: 'p3-arrhenius-milk',
      label: '阿瑞尼斯兩點式估算活化能',
      question: '生乳在室溫 25 °C 下約 6.0 小時會變酸，但放在 5 °C 冰箱中可保存 60 小時才變酸。請估算導致牛奶變酸反應的活化能 Eₐ（單位：kJ/mol）。（已知 R = 8.314 J/(mol·K)）',
      solution: [
        '反應時間越短，反應速率常數越大，故速率常數比 k₂/k₁ = t₁/t₂ = 60 / 6.0 = 10。',
        '將溫度換算為絕對溫度：T₁ = 5 + 273.15 = 278.15 K；T₂ = 25 + 273.15 = 298.15 K。',
        '代入兩點式阿瑞尼斯方程式：ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)。',
        'ln(10) = 2.3026；(1/278.15 − 1/298.15) = 2.412 × 10⁻⁴ K⁻¹。',
        '解得 Eₐ = (8.314 × 2.3026) / (2.412 × 10⁻⁴) ≈ 7.94 × 10⁴ J/mol ≈ 79 kJ/mol。'
      ]
    },
    {
      id: 'p4-fast-eq-mechanism',
      label: '快平衡反應機構推導',
      question: '針對反應 2 NO(g) + Br₂(g) → 2 NOBr(g)，有學者提出替代兩步驟機構：步驟 1（快，平衡）：NO + NO ⇌ N₂O₂（k₁, k₋₁）；步驟 2（慢）：N₂O₂ + Br₂ → 2 NOBr（k₂）。請推導此機構預測的速率定律，並說明它是否能被視為「絕對正確的唯一機構」。',
      solution: [
        '由慢步驟（步驟 2）寫出速率定律：Rate = k₂[N₂O₂][Br₂]，但式子中含有不穩定的中間產物 N₂O₂。',
        '假設快步驟 1 達成動態平衡：k₁[NO]² = k₋₁[N₂O₂]。',
        '解出中間產物濃度：[N₂O₂] = (k₁ / k₋₁)[NO]²。',
        '代回慢步驟得：Rate = k₂(k₁ / k₋₁)[NO]²[Br₂] = k[NO]²[Br₂]，與實驗結果完全吻合。',
        '由於經由 NOBr₂ 中間產物的機構也能推得相同的速率定律，我們只能說此機構「與實驗一致」，無法單靠速率定律證明它是唯一正確的路徑。'
      ]
    },
    {
      id: 'p5-integrative-formic',
      label: '綜合應用 · 甲酸催化分解與熱化學',
      question: '氣態甲酸在 838 K 下依一級反應分解：HCOOH(g) → CO₂(g) + H₂(g)。已知起始分壓為 40 kPa，未催化時需 660 s 降至 20 kPa；加入固態 ZnO(s) 後分解大幅加速。若體積為 436 cm³ 且 ΔH°f(HCOOH) = −378.6 kJ/mol、ΔH°f(CO₂) = −393.5 kJ/mol，求：(a) k 值；(b) 催化類型；(c) 反應結束時總壓與總莫耳數；(d) 總反應 ΔH°。',
      solution: [
        '(a) 從 40 kPa 降至 20 kPa（一半）需 660 s，即半衰期 t₁/₂ = 660 s，故 k = 0.693 / 660 = 1.05 × 10⁻³ s⁻¹。',
        '(b) 固態 ZnO 與氣態甲酸處於不同相態，卻能加速反應，屬於「異相催化（Heterogeneous Catalysis）」。',
        '(c) 反應每消耗 1 mol 氣體就產生 2 mol 氣體，完全反應後總壓倍增為 80 kPa；n = PV/RT = (80 × 0.436) / (8.314 × 838) ≈ 5.00 × 10⁻³ mol。',
        '(d) ΔH° = [ΔH°f(CO₂) + ΔH°f(H₂)] − ΔH°f(HCOOH) = (−393.5 + 0) − (−378.6) = −14.9 kJ/mol（微幅放熱）。'
      ]
    }
  ]
}
