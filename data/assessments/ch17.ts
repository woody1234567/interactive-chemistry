import type { ChapterAssessmentData } from './types'

export const CH17_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch17',
  eyebrow: '總複習與評量 · 水溶液平衡的進階主題',
  title: '核心字卡、隨堂測驗與計算應用題',
  flashcards: [
    {
      id: 'ch17-fc-1',
      termZh: '同離子效應',
      termEn: 'Common-Ion Effect',
      definition: '當弱電解質（弱酸、弱鹼或難溶鹽）與含有相同離子的強電解質共存於溶液時，弱電解質的解離或溶解程度會受到壓抑，而平衡常數 K 本身維持不變。',
      example: '在 0.30 M 醋酸中加入 0.30 M 醋酸鈉，CH₃COO⁻ 推動平衡左移，使 pH 從 2.64 升至 4.74。'
    },
    {
      id: 'ch17-fc-2',
      termZh: '緩衝溶液',
      termEn: 'Buffered Solution (Buffer)',
      definition: '含有高濃度（通常 ≥ 10⁻³ M）且比例相當的弱共軛酸鹼對之溶液，能在加入少量強酸或強鹼時抵抗 pH 的劇烈變化。',
      example: '人體血液依靠 H₂CO₃ / HCO₃⁻ 緩衝系統，將血液 pH 穩定維持在 7.35–7.45 之間。'
    },
    {
      id: 'ch17-fc-3',
      termZh: '亨德森–哈塞爾巴赫方程式',
      termEn: 'Henderson–Hasselbalch Equation',
      definition: '用來快速估算緩衝溶液 pH 的公式：pH = pKa + log([base]/[acid])。當酸鹼濃度相等時 pH = pKa；但若溶液過稀（濃度未遠大於 Ka），則必須改解精確二次方程式。',
      example: '0.12 M 乳酸（pKa = 3.85）與 0.10 M 乳酸鈉混合液，pH = 3.85 + log(0.10/0.12) = 3.77。'
    },
    {
      id: 'ch17-fc-4',
      termZh: '緩衝容量與有效範圍',
      termEn: 'Buffer Capacity & pH Range',
      definition: '緩衝容量是指 pH 開始明顯變化前，緩衝液所能中和的強酸或強鹼總量（濃度越高容量越大）；有效緩衝範圍通常在 pKa ± 1（即 [base]/[acid] 介於 0.1 到 10 之間）。',
      example: '1.0 M 與 0.1 M 的等比例醋酸緩衝液 pH 皆為 4.74，但前者的緩衝容量是後者的 10 倍。'
    },
    {
      id: 'ch17-fc-5',
      termZh: '當量點與終點',
      termEn: 'Equivalence Point vs. End Point',
      definition: '當量點是酸與鹼在化學計量上完全相等的理論點；終點則是酸鹼指示劑在實驗中實際發生變色的點。選對指示劑才能讓終點精準逼近當量點。',
      example: '弱酸以強鹼滴定時當量點 pH > 7（約 8.7），應選擇酚酞（變色區 8.3–10.0）而非甲基紅（4.2–6.0）。'
    },
    {
      id: 'ch17-fc-6',
      termZh: '半當量點',
      termEn: 'Half-Equivalence Point',
      definition: '在弱酸（或弱鹼）滴定中，加入當量點一半體積滴定劑的位置。此時 [HA] = [A⁻]，因此溶液 pH 直接等於該弱酸的 pKa。',
      example: '50 mL 弱酸需 50 mL NaOH 達當量點，則在加入 25 mL NaOH 時測得的 pH 即為 pKa。'
    },
    {
      id: 'ch17-fc-7',
      termZh: '溶度積常數',
      termEn: 'Solubility-Product Constant (Ksp)',
      definition: '難溶離子固體與其飽和溶液中離子之間的異相平衡常數，等於各離子濃度以其計量係數為次方的乘積（固體本身不列入）。只隨溫度改變。',
      example: 'CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)，Ksp = [Ca²⁺][F⁻]² = 3.9 × 10⁻¹¹（25 °C）。'
    },
    {
      id: 'ch17-fc-8',
      termZh: '錯離子與形成常數',
      termEn: 'Complex Ion & Formation Constant (Kf)',
      definition: '由中心金屬離子（路易斯酸）與配體（路易斯鹼，如 NH₃、CN⁻、OH⁻）鍵結形成的水溶性離子；其形成平衡常數 Kf 越大代表錯離子越穩定，越能顯著提高難溶金屬鹽的溶解度。',
      example: 'AgCl 在水中極難溶，但加入濃氨水形成 Ag(NH₃)₂⁺（Kf = 1.7 × 10⁷）後會迅速溶解。'
    },
    {
      id: 'ch17-fc-9',
      termZh: '兩性氫氧化物',
      termEn: 'Amphoteric Hydroxide',
      definition: '在純水中難溶，但同時能溶於強酸（酸鹼中和）與強鹼（形成羥基錯離子）的金屬氧化物或氫氧化物，如 Al(OH)₃、Zn(OH)₂、Cr(OH)₃。',
      example: 'Al(OH)₃ 加酸生成 Al³⁺，加過量 NaOH 生成可溶的 Al(OH)₄⁻，呈現 U 型溶解度曲線。'
    },
    {
      id: 'ch17-fc-10',
      termZh: '選擇性沉澱',
      termEn: 'Selective Precipitation',
      definition: '利用不同難溶鹽 Ksp 的巨大差異，控制沉澱劑濃度或溶液 pH，使混合液中的某一種離子先沉澱析出，而另一種離子仍留在溶液中達成有效分離。',
      example: '在含 Ag⁺ 與 Pb²⁺ 的溶液中緩慢加入 Cl⁻，AgCl 會在 [Cl⁻] = 1.8 × 10⁻⁸ M 就先沉澱，遠早於 PbCl₂。'
    }
  ],
  quizQuestions: [
    {
      id: 'ch17-q1',
      question: '在已達平衡的弱酸溶液 HA(aq) ⇌ H⁺(aq) + A⁻(aq) 中加入可溶性鹽 KA(s)，下列哪項敘述正確？',
      options: [
        { id: 'a', text: '平衡常數 Ka 會隨 pH 改變而變小' },
        { id: 'b', text: '未解離的 [HA] 濃度會下降' },
        { id: 'c', text: '溶液中的 [A⁻] 總濃度會下降' },
        { id: 'd', text: '平衡向左移動，[H⁺] 下降，溶液 pH 上升' }
      ],
      correctId: 'd',
      explanation: '加入 KA 提供同離子 A⁻，根據勒沙特列原理平衡向左移動，消耗 H⁺ 使 pH 上升；平衡常數 Ka 只與溫度有關，不會改變。'
    },
    {
      id: 'ch17-q2',
      question: '下列哪一組水溶液混合後可以發揮「緩衝溶液（Buffer）」的功能？',
      options: [
        { id: 'a', text: '0.20 M HBr 與 0.20 M NaBr' },
        { id: 'b', text: '0.20 M CH₃COOH 與 0.20 M NaNO₃' },
        { id: 'c', text: '0.20 M CH₃NH₂（甲胺，弱鹼）與 0.20 M CH₃NH₃Cl' },
        { id: 'd', text: '0.20 M HNO₃ 與 0.20 M NaNO₃' }
      ],
      correctId: 'c',
      explanation: '緩衝溶液必須由「弱酸或其弱鹼」搭配「其共軛夥伴」組成。HBr 與 HNO₃ 皆為強酸無法緩衝；CH₃NH₂ 與 CH₃NH₃⁺ 是弱鹼共軛酸對，可形成良好緩衝液。'
    },
    {
      id: 'ch17-q3',
      question: '以 0.100 M NaOH 滴定 50.0 mL 0.100 M 醋酸（CH₃COOH），為何當量點時的 pH 會大於 7？',
      options: [
        { id: 'a', text: '因為當量點時有過量的 NaOH 尚未反應' },
        { id: 'b', text: '因為中和生成的共軛鹼 CH₃COO⁻ 會與水發生水解產生 OH⁻' },
        { id: 'c', text: '因為當量點時仍有未反應的弱酸' },
        { id: 'd', text: '因為所有酸鹼滴定的當量點 pH 都大於 7' }
      ],
      correctId: 'b',
      explanation: '當量點時酸鹼莫耳數相等，只剩下 CH₃COONa 溶液；共軛鹼 CH₃COO⁻ 與水反應生成 CH₃COOH 與 OH⁻，使當量點呈弱鹼性（pH = 8.72）。'
    },
    {
      id: 'ch17-q4',
      question: '若想直接從「弱酸以強鹼滴定」的 pH 曲線讀出未知弱酸的 pKa，應該查看哪一個位置？',
      options: [
        { id: 'a', text: '加入 0 mL 強鹼的起始點' },
        { id: 'b', text: '半當量點（加入當量點一半體積的強鹼處）' },
        { id: 'c', text: '當量點正中央' },
        { id: 'd', text: '過量強鹼的平坦高原區' }
      ],
      correctId: 'b',
      explanation: '在半當量點時，恰好有一半的弱酸 HA 轉變為共軛鹼 A⁻，[A⁻]/[HA] = 1，代入 Henderson–Hasselbalch 方程式得 pH = pKa + log(1) = pKa。'
    },
    {
      id: 'ch17-q5',
      question: '磷酸銀 Ag₃PO₄(s) 在水中的溶度積常數（Ksp）正確表達式為何？',
      options: [
        { id: 'a', text: 'Ksp = [Ag⁺][PO₄³⁻]' },
        { id: 'b', text: 'Ksp = [Ag⁺]³[PO₄³⁻]' },
        { id: 'c', text: 'Ksp = 3[Ag⁺][PO₄³⁻]' },
        { id: 'd', text: 'Ksp = [Ag⁺]³[PO₄³⁻]³' }
      ],
      correctId: 'b',
      explanation: 'Ag₃PO₄(s) ⇌ 3 Ag⁺(aq) + PO₄³⁻(aq)，各離子濃度須以其化學計量係數作為次方，且固體不列入分母，故 Ksp = [Ag⁺]³[PO₄³⁻]。'
    },
    {
      id: 'ch17-q6',
      question: '下列哪一種難溶鹽在「酸性溶液（低 pH）」中的溶解度不會顯著高於純水？',
      options: [
        { id: 'a', text: 'CaCO₃（碳酸鈣）' },
        { id: 'b', text: 'Mg(OH)₂（氫氧化鎂）' },
        { id: 'c', text: 'BaF₂（氟化鋇）' },
        { id: 'd', text: 'AgCl（氯化銀）' }
      ],
      correctId: 'd',
      explanation: 'CO₃²⁻、OH⁻、F⁻ 皆為鹼性陰離子，加酸會質子化消耗陰離子而提高溶解度；但 Cl⁻ 是強酸 HCl 的共軛鹼，幾乎不具鹼性，因此 AgCl 的溶解度不受 pH 影響。'
    },
    {
      id: 'ch17-q7',
      question: '在硝酸鉻(III)水溶液中逐滴加入 NaOH，先出現灰綠色沉澱，繼續加入過量 NaOH 後沉澱竟然完全消失變回澄清溶液，原因是什麼？',
      options: [
        { id: 'a', text: '沉澱是 NaOH，後來因體積變大而溶解' },
        { id: 'b', text: 'Cr(OH)₃ 是兩性氫氧化物，與過量 OH⁻ 反應形成可溶性錯離子 Cr(OH)₄⁻' },
        { id: 'c', text: '溶液升溫導致 Ksp 暴增' },
        { id: 'd', text: 'Cr³⁺ 被還原成金屬鉻消失' }
      ],
      correctId: 'b',
      explanation: 'Cr(OH)₃、Al(OH)₃、Zn(OH)₂ 皆具兩性，在過量強鹼中會與 OH⁻ 結合形成穩定的水溶性羥基錯離子 Cr(OH)₄⁻（Kf = 8 × 10²⁹）。'
    },
    {
      id: 'ch17-q8',
      question: '在陽離子定性分析中，為何必須先在酸性條件（pH ≈ 1–2）通入 H₂S，濾除沉澱後才調成鹼性（pH ≈ 8）再通入硫化物？',
      options: [
        { id: 'a', text: '因為把 pH 調高比調低更省試劑' },
        { id: 'b', text: '若一開始就用 pH 8，[S²⁻] 過高會讓第 2 群與第 3 群金屬硫化物一起沉澱，無法分群' },
        { id: 'c', text: '因為 H₂S 在鹼性下不會溶解' },
        { id: 'd', text: '因為第 2 群金屬在鹼性下完全不會沉澱' }
      ],
      correctId: 'b',
      explanation: '酸性環境會壓抑 H₂S 解離，使 [S²⁻] 極低，只讓 Ksp 極小的第 2 群（如 CuS）沉澱；濾除後再調至 pH 8 提高 [S²⁻]，才能選擇性沉澱第 3 群（如 ZnS）。'
    }
  ],
  problems: [
    {
      id: 'ch17-p1',
      label: '題目 1 · 緩衝溶液配製計算',
      question: '實驗室有 2.00 L、0.10 M 的氨水（NH₃，Kb = 1.8 × 10⁻⁵）。若想配製一個 pH = 9.00 的緩衝溶液，需要加入多少莫耳的固體氯化銨（NH₄Cl）？（假設加入固體不改變溶液體積）',
      solution: [
        '1. 由目標 pH = 9.00 算出 pOH = 14.00 − 9.00 = 5.00，因此 [OH⁻] = 1.0 × 10⁻⁵ M。',
        '2. 寫出氨水的鹼解離平衡式：Kb = [NH₄⁺][OH⁻] / [NH₃] = 1.8 × 10⁻⁵。',
        '3. 因同離子壓抑解離，平衡 [NH₃] ≈ 0.10 M，代入解出 [NH₄⁺] = (1.8 × 10⁻⁵)(0.10) / (1.0 × 10⁻⁵) = 0.18 M。',
        '4. 所需 NH₄Cl 莫耳數 = 0.18 mol/L × 2.00 L = 0.36 mol。'
      ]
    },
    {
      id: 'ch17-p2',
      label: '題目 2 · 未知單質子弱酸的滴定鑑定',
      question: '秤取 0.2140 g 未知單質子弱酸溶於 25.0 mL 水中，以 0.0950 M NaOH 滴定，需 30.0 mL 達到當量點；且在加入 15.0 mL NaOH 時測得溶液 pH 為 6.50。請計算該未知酸的（a）莫耳質量與（b）解離常數 Ka。',
      solution: [
        '1. (a) 當量點時，弱酸莫耳數 = NaOH 莫耳數 = 0.0950 mol/L × 0.0300 L = 2.85 × 10⁻³ mol。',
        '2. 莫耳質量 = 0.2140 g / (2.85 × 10⁻³ mol) = 75.1 g/mol。',
        '3. (b) 加入 15.0 mL NaOH 恰好是當量點體積（30.0 mL）的一半，即「半當量點」。',
        '4. 在半當量點 pH = pKa = 6.50，因此 Ka = 10⁻⁶·⁵⁰ = 3.2 × 10⁻⁷。'
      ]
    },
    {
      id: 'ch17-p3',
      label: '題目 3 · 由溶解度反推 Ksp 與比較',
      question: '25 °C 下，將過量固體鉻酸銀（Ag₂CrO₄）加入純水中充分攪拌至飽和，測得平衡時 [Ag⁺] = 1.3 × 10⁻⁴ M。請計算 Ag₂CrO₄ 的溶度積常數 Ksp。',
      solution: [
        '1. 寫出溶解平衡式：Ag₂CrO₄(s) ⇌ 2 Ag⁺(aq) + CrO₄²⁻(aq)，Ksp = [Ag⁺]²[CrO₄²⁻]。',
        '2. 依化學計量比 2:1，[CrO₄²⁻] = (1/2)[Ag⁺] = (1/2)(1.3 × 10⁻⁴ M) = 6.5 × 10⁻⁵ M。',
        '3. 代入 Ksp = (1.3 × 10⁻⁴)² × (6.5 × 10⁻⁵) = 1.1 × 10⁻¹²。'
      ]
    },
    {
      id: 'ch17-p4',
      label: '題目 4 · 緩衝 pH 下氫氧化物的溶解度',
      question: '已知氫氧化鎂 Mg(OH)₂ 的 Ksp = 1.8 × 10⁻¹¹。若將過量 Mg(OH)₂(s) 放入維持在 pH = 9.00 的緩衝溶液中，平衡時 [Mg²⁺] 的莫耳溶解度為何？',
      solution: [
        '1. 由緩衝液 pH = 9.00 得 pOH = 14.00 − 9.00 = 5.00，故 [OH⁻] = 1.0 × 10⁻⁵ M（由緩衝液固定）。',
        '2. 代入 Ksp = [Mg²⁺][OH⁻]² = 1.8 × 10⁻¹¹。',
        '3. [Mg²⁺] = (1.8 × 10⁻¹¹) / (1.0 × 10⁻⁵)² = 0.18 M（比純水中的 1.7 × 10⁻⁴ M 高出超過一千倍！）。'
      ]
    },
    {
      id: 'ch17-p5',
      label: '題目 5 · 選擇性沉澱視窗計算',
      question: '一杯混合液含 1.0 × 10⁻² M Ag⁺ 與 2.0 × 10⁻² M Pb²⁺。緩慢加入 Cl⁻ 時，已知 AgCl 的 Ksp = 1.8 × 10⁻¹⁰、PbCl₂ 的 Ksp = 1.7 × 10⁻⁵。哪一種鹽先沉澱？[Cl⁻] 控制在什麼範圍內可只讓第一種鹽沉澱？',
      solution: [
        '1. 使 AgCl 開始沉澱所需 [Cl⁻] = Ksp / [Ag⁺] = (1.8 × 10⁻¹⁰) / (1.0 × 10⁻²) = 1.8 × 10⁻⁸ M。',
        '2. 使 PbCl₂ 開始沉澱所需 [Cl⁻] = √(Ksp / [Pb²⁺]) = √(1.7 × 10⁻⁵ / 2.0 × 10⁻²) = 2.9 × 10⁻² M。',
        '3. AgCl 所需 [Cl⁻] 遠小於 PbCl₂，因此 AgCl 最先沉澱。',
        '4. 只要將 [Cl⁻] 維持在 1.8 × 10⁻⁸ M 到 2.9 × 10⁻² M 之間，即可把 Ag⁺ 幾乎完全沉澱分離而 Pb²⁺ 仍留在溶液中。'
      ]
    },
    {
      id: 'ch17-p6',
      label: '題目 6 · 實驗設計：檢驗陳年 6.00 M NaOH 試劑瓶的真實濃度',
      question: '你在整理舊實驗室時發現一瓶標示「6.00 M NaOH」的玻璃瓶，只剩約 5 mL（可能因吸收空氣 CO₂、與玻璃 SiO₂ 反應或水分蒸發而濃度跑掉）。手邊只有無限純水、2.00 M HCl 儲備液、各式指示劑，以及最小刻度為 1 mL 的量測器材。請設計一個只消耗不到 1 mL 樣品、又能盡量準確測出 NaOH 真實濃度的滴定實驗。',
      solution: [
        '1. 精度痛點：量具最小刻度是 1 mL，若直接用 2.00 M HCl 滴定不到 1 mL 的 6 M NaOH，只花 2–3 mL 就會到終點，相對誤差高達 30%–50%！',
        '2. 關鍵解法（稀釋標準滴定劑）：先將 2.00 M HCl 精準稀釋 20 倍（例如取 10 mL 2.00 M HCl 加水定容至 200 mL），配成 0.100 M HCl。',
        '3. 取固定小量樣品（例如以精確 0.50 mL 或透過稀釋 1 mL 樣品後取部分），加入足量純水稀釋至約 50 mL 方便觀察，並滴入 2–3 滴酚酞或溴瑞香草酚藍指示劑。',
        '4. 以 0.100 M HCl 緩慢滴定至變色終點：若真實濃度接近 6 M，0.50 mL 樣品需消耗約 30 mL 的 0.100 M HCl，將體積讀取的相對誤差大幅壓低至約 3% 以內，再由 M₁V₁ = M₂V₂ 算出真實濃度！'
      ]
    }
  ]
}
