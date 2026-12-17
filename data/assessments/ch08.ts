import type { ChapterAssessmentData } from './types'

export const CH08_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch08',
  eyebrow: '核心複習 · 隨堂測驗與綜合演練',
  title: '關鍵詞字卡、觀念測驗與計算應用',
  flashcards: [
    {
      id: 'fc-valence',
      termZh: '價電子',
      termEn: 'Valence Electrons',
      definition: '位於原子最外層已填入電子殼層、直接參與化學鍵結的電子。主族元素的價電子數可由週期表的族數推得。',
      example: '硫（S，第 16 族）的電子組態為 [Ne]3s²3p⁴，擁有 6 個價電子。'
    },
    {
      id: 'fc-lewis-symbol',
      termZh: '路易斯點符號',
      termEn: 'Lewis Electron-Dot Symbol',
      definition: '以元素符號代表原子核與內層電子，並在四個方位以圓點標示價電子的簡明記法；通常先在四面各放 1 點，超過 4 點再成對排列。',
      example: '氧（O）有 6 個價電子，符號周圍排布為兩對成對點與兩個單點。'
    },
    {
      id: 'fc-octet',
      termZh: '八隅體規則',
      termEn: 'Octet Rule',
      definition: '原子傾向透過得、失或共用電子，使自身周圍擁有 8 個價電子（填滿 s 與 p 副殼層，達到類似鈍氣的穩定組態；氫與氦則為 2 個電子）。',
      example: 'Na 失去 1 個電子成為 Na⁺（[Ne]），Cl 獲得 1 個電子成為 Cl⁻（[Ar]）。'
    },
    {
      id: 'fc-ionic-bond',
      termZh: '離子鍵',
      termEn: 'Ionic Bond',
      definition: '由電子從低游離能金屬轉移至高電子親和力非金屬後，正負離子之間產生的強烈靜電吸引力所形成，常構成三維規則晶格。',
      example: '食鹽 NaCl(s) 中每個 Na⁺ 被 6 個 Cl⁻ 環繞，熔點高達 801 °C 且質地脆硬。'
    },
    {
      id: 'fc-lattice-energy',
      termZh: '晶格能',
      termEn: 'Lattice Energy (ΔH_lattice)',
      definition: '將 1 莫耳固態離子化合物完全拆解成彼此無限遠離的氣態正、負離子所需的能量（吸熱，為正值）；電荷愈高、離子半徑愈小，晶格能愈大。',
      example: 'NaCl(s) → Na⁺(g) + Cl⁻(g)，ΔH_lattice = +788 kJ/mol；而雙電荷的 MgO 高達 +3795 kJ/mol。'
    },
    {
      id: 'fc-born-haber',
      termZh: '波恩–哈伯循環',
      termEn: 'Born–Haber Cycle',
      definition: '運用黑斯定律將離子固體的生成拆解為昇華、解離、游離、電子親和力與晶格形成等步驟的熱化學循環，用來間接推算晶格能。',
      example: '透過 NaCl 的波恩–哈伯循環可知，巨大的晶格放熱（−788 kJ/mol）是彌補鈉游離能吸熱的關鍵。'
    },
    {
      id: 'fc-covalent',
      termZh: '共價鍵與孤對電子',
      termEn: 'Covalent Bond & Lone Pair',
      definition: '兩個原子藉由共用一對或多對電子使電子密度集中在兩核之間而形成的化學鍵；未參與成鍵的價電子對稱為孤對電子（非鍵結電子對）。',
      example: 'NH₃ 分子中氮原子形成 3 根 N–H 單鍵（3 對鍵結對），並保有 1 對孤對電子。'
    },
    {
      id: 'fc-electronegativity',
      termZh: '電負度',
      termEn: 'Electronegativity',
      definition: '分子中的原子吸引共用電子的相對能力（無單位）。在週期表中由左至右遞增、由上至下遞減，氟（4.0）最高，銫（0.7）最低。',
      example: 'HF 的 ΔEN = 4.0 − 2.1 = 1.9，屬高度極性共價鍵，電子雲明顯偏向氟原子。'
    },
    {
      id: 'fc-dipole',
      termZh: '偶極矩',
      termEn: 'Dipole Moment (μ = Qr)',
      definition: '量化分子中正負電荷分離程度的物理量，等於有效電荷量 Q 乘以電荷間距 r，常用單位為德拜（Debye, 1 D = 3.34 × 10⁻³⁰ C·m）。',
      example: 'HCl 鍵長 127 pm、實測偶極矩 1.08 D，推算 H 與 Cl 上帶有的部分電荷約為 ±0.178e。'
    },
    {
      id: 'fc-formal-charge',
      termZh: '形式電荷',
      termEn: 'Formal Charge (FC)',
      definition: '假設共價鍵電子完全平分時，原子在路易斯結構中呈現的帳面電荷：FC = 價電子數 − ½(鍵結電子數) − 非鍵結電子數。用於篩選主導路易斯結構。',
      example: '在 CO₂ 中，O=C=O 的三原子形式電荷皆為 0，明顯優於形式電荷為 −1, 0, +1 的單參鍵畫法。'
    },
    {
      id: 'fc-resonance',
      termZh: '共振結構',
      termEn: 'Resonance Structures',
      definition: '當單一路易斯結構無法完整描述分子真實的電子離域分布時，使用兩個以上原子位置完全相同、僅電子排布不同的路易斯結構混合表示。',
      example: '臭氧 O₃ 的兩根 O–O 鍵實測完全等長（127.8 pm），是兩個共振式的平均混成體，而非快速來回切換。'
    },
    {
      id: 'fc-hypervalent',
      termZh: '超價分子',
      termEn: 'Hypervalent Molecule',
      definition: '中心原子周圍容納超過 8 個價電子的分子或離子，通常僅見於第 3 週期以下尺寸較大的中心原子與小型高電負度原子（F、Cl、O）鍵結時。',
      example: 'PF₅ 中心磷周圍有 10 個電子，SF₆ 與 ICl₄⁻ 中心原子周圍則有 12 個電子。'
    },
    {
      id: 'fc-bond-enthalpy',
      termZh: '平均鍵能',
      termEn: 'Average Bond Enthalpy',
      definition: '在氣態下打斷 1 莫耳特定共價鍵所需的平均能量（恆為正值，單位 kJ/mol）；可用 ΔH ≈ ΣD(斷裂鍵) − ΣD(生成鍵) 估算氣相反應焓。',
      example: 'N≡N 參鍵鍵能高達 941 kJ/mol，遠大於 N–N 單鍵的 163 kJ/mol，使氮氣極不活潑。'
    },
    {
      id: 'fc-bond-length',
      termZh: '鍵長與鍵級關係',
      termEn: 'Bond Length vs. Bond Order',
      definition: '兩原子間共用的電子對（鍵級）愈多，原子核被拉得愈近，因此鍵長愈短且鍵能愈強。',
      example: '碳–碳鍵由單鍵（154 pm）→ 雙鍵（134 pm）→ 參鍵（120 pm）逐步縮短並增強。'
    }
  ],
  quizQuestions: [
    {
      id: 'q1',
      question: '下列哪一組元素最容易透過電子轉移形成典型的離子化合物？',
      options: [
        { id: 'a', text: 'H 與 Cl' },
        { id: 'b', text: 'Ca 與 Br' },
        { id: 'c', text: 'S 與 F' },
        { id: 'd', text: 'C 與 O' }
      ],
      correctId: 'b',
      explanation: 'Ca 為第 2 族金屬（低游離能），Br 為第 17 族非金屬（高電子親和力），兩者電負度差大，最容易透過電子轉移形成離子固體 CaBr₂；其餘皆為非金屬間的共價鍵。'
    },
    {
      id: 'q2',
      question: '依庫侖定律判斷，下列哪一組離子化合物的晶格能由小到大排列完全正確？',
      options: [
        { id: 'a', text: 'CaO < NaF < CsI' },
        { id: 'b', text: 'NaF < CsI < CaO' },
        { id: 'c', text: 'CsI < NaF < CaO' },
        { id: 'd', text: 'CsI < CaO < NaF' }
      ],
      correctId: 'c',
      explanation: 'CaO 為 2+/2− 雙電荷離子，乘積 |Q₁Q₂| = 4，晶格能遠大於 1+/1− 的 NaF 與 CsI；而 Na⁺、F⁻ 半徑均小於 Cs⁺、I⁻，故距離較短的 NaF 晶格能（910 kJ/mol）大於 CsI（600 kJ/mol）。'
    },
    {
      id: 'q3',
      question: '鐵原子（[Ar]3d⁶4s²）失去 2 個電子形成 Fe²⁺ 時，正確的電子組態為何？',
      options: [
        { id: 'a', text: '[Ar]3d⁴4s²' },
        { id: 'b', text: '[Ar]3d⁶' },
        { id: 'c', text: '[Ar]3d⁵4s¹' },
        { id: 'd', text: '[Ar]4s²' }
      ],
      correctId: 'b',
      explanation: '過渡金屬形成陽離子時，永遠優先移除主量子數 n 最大的外層 s 電子（4s²），故 Fe²⁺ 的組態為 [Ar]3d⁶。'
    },
    {
      id: 'q4',
      question: '在波恩–哈伯循環中，單獨將電子從氣態 Na 移到氣態 Cl 是吸熱（+147 kJ/mol），但 Na(s) 與 Cl₂(g) 形成 NaCl(s) 卻強烈放熱，最主要的原因是什麼？',
      options: [
        { id: 'a', text: '固態鈉昇華成氣態鈉會釋放大量熱量' },
        { id: 'b', text: 'Cl₂ 鍵解離過程非常放熱' },
        { id: 'c', text: '氣態 Na⁺ 與 Cl⁻ 聚集成三維離子晶格時釋放極大晶格能（−788 kJ/mol）' },
        { id: 'd', text: 'NaCl 分子間形成強烈的共價參鍵' }
      ],
      correctId: 'c',
      explanation: '昇華、解離與游離皆為吸熱過程；真正讓整體反應大幅放熱並穩定存在的原因，是正負離子組裝成固態晶格時釋放的巨大靜電穩定能（−788 kJ/mol）。'
    },
    {
      id: 'q5',
      question: '鹵化氫由 HF → HCl → HBr → HI，雖然鍵長 r 逐漸增加，但實測偶極矩 μ 卻一路減小（1.82 D → 0.44 D），原因為何？',
      options: [
        { id: 'a', text: '電負度差 ΔEN 急劇下降使有效電荷 Q 大幅減小，其影響大於鍵長增加' },
        { id: 'b', text: '碘原子體積太大導致偶極矩無法測量' },
        { id: 'c', text: 'HI 是完全離子鍵，故偶極矩趨近於零' },
        { id: 'd', text: '偶極矩公式為 μ = Q / r，鍵長愈長偶極矩愈小' }
      ],
      correctId: 'a',
      explanation: '偶極矩公式為 μ = Qr；雖然從 HF（92 pm）到 HI（161 pm）鍵長變長，但 ΔEN 由 1.9 降至 0.4，使有效部分電荷由 0.41e 銳減至 0.057e，故乘積 μ 顯著下降。'
    },
    {
      id: 'q6',
      question: '硫氰酸根離子（NCS⁻）有三種滿足八隅體的路易斯結構，依據形式電荷規則，哪一種為主導結構？（電負度：N = 3.0, C = 2.5, S = 2.5）',
      options: [
        { id: 'a', text: '[N–C≡S]⁻（形式電荷：N = −2, C = 0, S = +1）' },
        { id: 'b', text: '[N=C=S]⁻（形式電荷：N = −1, C = 0, S = 0）' },
        { id: 'c', text: '[N≡C–S]⁻（形式電荷：N = 0, C = 0, S = −1）' },
        { id: 'd', text: '三種結構貢獻完全相同' }
      ],
      correctId: 'b',
      explanation: '先排除出現 −2 與 +1 的 (a)；在 (b) 與 (c) 之間，兩者皆只有一個 −1，由於 N 的電負度（3.0）高於 S（2.5），將負形式電荷放在 N 上的 [N=C=S]⁻ 為主導結構。'
    },
    {
      id: 'q7',
      question: '關於共振結構（Resonance Structures），下列敘述何者正確？',
      options: [
        { id: 'a', text: '臭氧分子在兩個共振結構之間以極高頻率快速來回震盪' },
        { id: 'b', text: '繪製共振結構時，可以重新移動原子的連接順序' },
        { id: 'c', text: '硝酸根（NO₃⁻）具有一根較短的 N=O 雙鍵與兩根較長的 N–O 單鍵' },
        { id: 'd', text: '真實分子是所有等價共振式的均勻混成體，如苯環的六根 C–C 鍵完全等長（140 pm）' }
      ],
      correctId: 'd',
      explanation: '共振式僅能移動電子而不可移動原子位置，且真實分子是單一的混成狀態（如同藍與黃混出的綠色），不會在各結構間閃爍切換；NO₃⁻ 與苯環的對應鍵長皆完全相等。'
    },
    {
      id: 'q8',
      question: '下列哪一個分子或離子屬於「超過八隅體（超價）」的例外，且中心原子周圍共有 12 個價電子？',
      options: [
        { id: 'a', text: 'BF₃' },
        { id: 'b', text: 'NO' },
        { id: 'c', text: 'ICl₄⁻' },
        { id: 'd', text: 'PCl₃' }
      ],
      correctId: 'c',
      explanation: 'ICl₄⁻ 總價電子數為 7 + 4×7 + 1 = 36；4 個 Cl 各補滿八隅體用掉 32 個電子，剩下 4 個電子（2 對孤對）放在中心碘上，使 I 周圍有 4 根單鍵（8e⁻）+ 2 對孤對（4e⁻）= 12 個價電子。'
    },
    {
      id: 'q9',
      question: '比較單鍵 O–O（148 pm, 146 kJ/mol）、雙鍵 O=O（121 pm, 495 kJ/mol）與臭氧 O₃（實測鍵長 127.8 pm），下列對臭氧平均鍵能的預測何者最合理？',
      options: [
        { id: 'a', text: '約 146 kJ/mol（與單鍵相同）' },
        { id: 'b', text: '約 364 kJ/mol（介於單鍵與雙鍵之間）' },
        { id: 'c', text: '約 495 kJ/mol（與雙鍵相同）' },
        { id: 'd', text: '約 641 kJ/mol（單鍵與雙鍵相加）' }
      ],
      correctId: 'b',
      explanation: '臭氧鍵級為 1.5、鍵長 127.8 pm 介於單鍵與雙鍵之間，因此其鍵能亦必介於 146 與 495 kJ/mol 之間（約 364 kJ/mol）。'
    }
  ],
  problems: [
    {
      id: 'p1',
      label: '晶格能與波恩–哈伯循環',
      question: '已知固態氯化鈉的各項熱化學數據：金屬鈉昇華焓 ΔH°f[Na(g)] = +108 kJ/mol、氯氣鍵解離焓 ΔH°f[Cl(g)] = +122 kJ/mol、鈉第一游離能 I₁(Na) = +496 kJ/mol、氯電子親和力 EA(Cl) = −349 kJ/mol，以及標準生成焓 ΔH°f[NaCl(s)] = −411 kJ/mol。請利用波恩–哈伯循環計算 NaCl(s) 的晶格能 ΔH_lattice，並說明為何無法透過類似循環穩定生成 NaCl₂(s)。',
      solution: [
        '依黑斯定律，生成焓等於各步驟能量總和：ΔH°f[NaCl(s)] = ΔH_sub + ΔH_diss + I₁(Na) + EA(Cl) − ΔH_lattice。',
        '移項整理得：ΔH_lattice = ΔH_sub + ΔH_diss + I₁(Na) + EA(Cl) − ΔH°f[NaCl(s)]。',
        '代入數值：ΔH_lattice = 108 + 122 + 496 + (−349) − (−411) = 377 + 411 = +788 kJ/mol。',
        '若要形成假想的 NaCl₂(s)，必須從 Na⁺ 的穩定內層 [Ne] 再拔出第 2 個電子，其第二游離能高達 +4562 kJ/mol；即使 Na²⁺ 帶來更大的晶格放熱（約 −2500 kJ/mol），仍遠不足以彌補游離能的巨額吸熱，因此自然界不存在 NaCl₂。'
      ]
    },
    {
      id: 'p2',
      label: '偶極矩與部分電荷計算',
      question: '氣態一氟化氯 ClF(g) 的實測偶極矩為 0.88 D，鍵長為 163 pm（已知 1 D = 3.34 × 10⁻³⁰ C·m，基本電荷 e = 1.60 × 10⁻¹⁹ C，電負度 F = 4.0、Cl = 3.0）。(a) 哪一個原子帶有部分負電荷？(b) 計算兩原子上的有效電荷大小（以 e 為單位）。',
      solution: [
        '(a) 由於氟的電負度（4.0）大於氯（3.0），電子雲偏向氟原子，因此 F 帶部分負電荷（δ−），Cl 帶部分正電荷（δ+）。',
        '(b) 由偶極矩公式 μ = Qr 移項得 Q = μ / r。',
        '先轉換單位：μ = 0.88 × (3.34 × 10⁻³⁰ C·m) = 2.939 × 10⁻³⁰ C·m；r = 163 × 10⁻¹² m = 1.63 × 10⁻¹⁰ m。',
        '計算庫侖電荷：Q = (2.939 × 10⁻³⁰) / (1.63 × 10⁻¹⁰) = 1.803 × 10⁻²⁰ C。',
        '換算為基本電荷 e：Q / e = (1.803 × 10⁻²⁰) / (1.60 × 10⁻¹⁹) ≈ 0.113e，即 Cl 為 +0.113e、F 為 −0.113e，屬於極性共價鍵。'
      ]
    },
    {
      id: 'p3',
      label: '形式電荷與主導結構判定',
      question: '一氧化二氮（N₂O，原子連接順序為 N–N–O）可畫出三種符合八隅體的路易斯結構：(I) ::N=N=O::、(II) :N≡N–O:::、(III) :::N–N≡O:。請計算三種結構中每個原子的形式電荷，並指出哪一種為主導結構。',
      solution: [
        '使用公式 FC = 價電子數 − ½(鍵結電子數) − 非鍵結電子數（N 價電子 5，O 價電子 6）：',
        '結構 (I) ::N=N=O:: → 端 N：5 − 2 − 4 = −1；中 N：5 − 4 − 0 = +1；O：6 − 2 − 4 = 0。',
        '結構 (II) :N≡N–O::: → 端 N：5 − 3 − 2 = 0；中 N：5 − 4 − 0 = +1；O：6 − 1 − 6 = −1。',
        '結構 (III) :::N–N≡O: → 端 N：5 − 1 − 6 = −2；中 N：5 − 4 − 0 = +1；O：6 − 3 − 2 = +1（出現 −2 過大電荷，優先淘汰）。',
        '比較 (I) 與 (II)：兩者形式電荷大小均為 ±1，但因氧的電負度（3.5）高於氮（3.0），負電荷落在 O 上的結構 (II) :N≡N–O::: 為主導結構。'
      ]
    },
    {
      id: 'p4',
      label: '共振結構與鍵長排序',
      question: '請畫出 NO⁺、NO₂⁻ 與 NO₃⁻ 的路易斯結構（含等價共振式），計算各自的 N–O 平均鍵級，並將三者的 N–O 鍵長由「最短」排至「最長」。',
      solution: [
        'NO⁺（總價電子 5 + 6 − 1 = 10）：為 [:N≡O:]⁺ 參鍵，N–O 鍵級 = 3.0。',
        'NO₂⁻（總價電子 5 + 12 + 1 = 18）：具 2 個等價共振式（1 單鍵 + 1 雙鍵），平均 N–O 鍵級 = (1 + 2) / 2 = 1.5。',
        'NO₃⁻（總價電子 5 + 18 + 1 = 24）：具 3 個等價共振式（2 單鍵 + 1 雙鍵），平均 N–O 鍵級 = (1 + 1 + 2) / 3 ≈ 1.33。',
        '鍵級愈高、兩核拉得愈近、鍵長愈短，因此 N–O 鍵長由短到長為：NO⁺（最短）< NO₂⁻ < NO₃⁻（最長）。'
      ]
    },
    {
      id: 'p5',
      label: '八隅體例外與路易斯酸鹼反應',
      question: '三氟化硼（BF₃）與氨（NH₃）混合時會迅速發生反應生成穩定加合物 H₃N–BF₃。(a) 為何 BF₃ 的主導路易斯結構中硼周圍只有 6 個電子而不形成 B=F 雙鍵？(b) 在產物 H₃N–BF₃ 中，硼是否已滿足八隅體規則？',
      solution: [
        '(a) 若 BF₃ 維持三根 B–F 單鍵，B（3 − 3 − 0 = 0）與三個 F（7 − 1 − 6 = 0）的形式電荷全為 0；若強行畫出 B=F 雙鍵，則電負度最高的氟會帶 +1 形式電荷、電負度低的硼反而帶 −1，在能量與電負度上皆極不利。',
        '(b) NH₃ 的氮原子擁有一對未共用的孤對電子，可完整提供給缺電子的硼原子形成新的 B–N 共價鍵。',
        '形成 H₃N–BF₃ 後，硼與三個 F 及一個 N 共形成 4 根單鍵（8 個價電子），成功達成完整八隅體並大幅降低能量。'
      ]
    },
    {
      id: 'p6',
      label: '平均鍵能估算反應焓與苯的共振穩定能',
      question: '(a) 利用平均鍵能估算光氣合成反應 CO(g) + Cl₂(g) → COCl₂(g) 的反應焓 ΔH（已知鍵能 kJ/mol：C≡O = 1072、Cl–Cl = 242、C=O = 799、C–Cl = 328）。(b) 環己烯（含 1 根 C=C 雙鍵）氫化放熱 120 kJ/mol，而苯（C₆H₆，單一共振式形式上含 3 根 C=C 雙鍵）完全氫化為環己烷實際僅放熱 208 kJ/mol，請推估苯的共振穩定能。',
      solution: [
        '(a) 斷裂鍵總吸熱 = D(C≡O) + D(Cl–Cl) = 1072 + 242 = 1314 kJ。',
        '生成鍵總放熱 = D(C=O) + 2 × D(C–Cl) = 799 + 2(328) = 1455 kJ。',
        '估算反應焓 ΔH ≈ 1314 − 1455 = −141 kJ（放熱反應）。',
        '(b) 若苯僅是 3 根孤立雙鍵而無共振穩定，氫化預期放熱約 3 × 120 = 360 kJ/mol。',
        '實際放熱僅 208 kJ/mol，代表苯本身的能量比假想無共振環低了 360 − 208 = 152 kJ/mol，這 152 kJ/mol 即為苯環的共振穩定能（Resonance Stabilization Energy）。'
      ]
    }
  ]
}
