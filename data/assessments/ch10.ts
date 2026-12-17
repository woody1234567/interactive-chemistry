import type { ChapterAssessmentData } from './types'

export const CH10_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch10',
  eyebrow: '章節複習 · 氣體定律與微觀模型',
  title: '重點字卡、隨堂測驗與計算應用題',
  flashcards: [
    {
      id: 'ch10-fc-1',
      termZh: '標準大氣壓與壓力單位',
      termEn: 'Standard Atmospheric Pressure',
      definition: '海平面處能支撐 760 mm 高水銀柱的壓力；SI 單位為帕斯卡（1 Pa = 1 N/m²）。',
      example: '1 atm = 760 mm Hg = 760 torr = 101.325 kPa = 1.01325 bar ≈ 14.7 psi。'
    },
    {
      id: 'ch10-fc-2',
      termZh: '波以耳定律',
      termEn: "Boyle's Law",
      definition: '定溫、定莫耳數下，氣體的體積與壓力成反比（PV = 定值，P₁V₁ = P₂V₂）。',
      example: '吸氣時橫膈膜下降使肺部體積變大、壓力降低，外界空氣便自然壓入肺中。'
    },
    {
      id: 'ch10-fc-3',
      termZh: '查理定律與絕對零度',
      termEn: "Charles's Law & Absolute Zero",
      definition: '定壓、定莫耳數下，氣體體積與絕對溫度（Kelvin）成正比（V₁/T₁ = V₂/T₂）；外推體積為零處即為 0 K（−273.15 °C）。',
      example: '加熱熱氣球內空氣使其膨脹、密度降低而獲得升力。'
    },
    {
      id: 'ch10-fc-4',
      termZh: '理想氣體方程式與 STP',
      termEn: 'Ideal Gas Equation & STP',
      definition: '結合波以耳、查理與亞佛加厥定律得 PV = nRT；標準溫壓（STP）指 0 °C（273.15 K）與 101.325 kPa（1 atm）。',
      example: '任何 1.00 mol 理想氣體在 STP 下皆佔有 22.41 L（莫耳體積）。'
    },
    {
      id: 'ch10-fc-5',
      termZh: '氣體密度與莫耳質量關係',
      termEn: 'Gas Density & Molar Mass',
      definition: '由 PV = nRT 推得 d = Pℳ/(RT) 與 ℳ = dRT/P，密度與壓力及莫耳質量成正比、與絕對溫度成反比。',
      example: 'CO₂（44 g/mol）比空氣（29 g/mol）重，故滅火器噴出的 CO₂ 會下沉覆蓋火源。'
    },
    {
      id: 'ch10-fc-6',
      termZh: '道耳頓分壓定律與莫耳分率',
      termEn: "Dalton's Law & Mole Fraction",
      definition: '混合氣體總壓等於各成分分壓之和（Pₜ = P₁ + P₂ + …），且每種氣體的分壓等於其莫耳分率乘以總壓（Pᵢ = XᵢPₜ）。',
      example: '乾燥空氣中 N₂ 莫耳分率為 0.78，故在 101.3 kPa 下 N₂ 分壓為 79.0 kPa。'
    },
    {
      id: 'ch10-fc-7',
      termZh: '方均根速率與氣體動力論',
      termEn: 'Root-Mean-Square Speed (u_rms)',
      definition: '具備整體平均動能之分子的速率 u_rms = √(3RT/ℳ)；同溫下所有氣體平均動能相同，但質量越輕跑得越快。',
      example: '25 °C 下 N₂ 的 u_rms 約為 515 m/s，而較輕的 He 則高達約 1363 m/s。'
    },
    {
      id: 'ch10-fc-8',
      termZh: '格雷姆逸散定律與平均自由徑',
      termEn: "Graham's Law & Mean Free Path",
      definition: '氣體經針孔逸散的速率與莫耳質量平方根成反比（r₁/r₂ = √(ℳ₂/ℳ₁)）；平均自由徑則是分子連續兩次碰撞間的平均直線距離。',
      example: '氦氣球比氬氣球更快消氣；海平面空氣平均自由徑僅約 60 nm，故擴散比分子速率慢得多。'
    },
    {
      id: 'ch10-fc-9',
      termZh: '凡得瓦方程式',
      termEn: 'van der Waals Equation',
      definition: '(P + n²a/V²)(V − nb) = nRT；常數 a 修正分子間吸引力造成的壓力下降，常數 b 修正分子自身佔有的有限體積。',
      example: '真實氣體在「高壓、低溫」下最容易偏離理想氣體行為；高溫低壓下則最接近理想。'
    }
  ],
  quizQuestions: [
    {
      id: 'ch10-q1',
      question: '關於氣體與液體的物理性質比較，下列哪一項敘述是「錯誤」的？',
      options: [
        { id: 'a', text: '氣體的密度遠低於液體' },
        { id: 'b', text: '氣體的可壓縮性遠高於液體' },
        { id: 'c', text: '因為液態水與液態四氯化碳互不相溶，所以它們的蒸氣也無法均勻混合' },
        { id: 'd', text: '氣體佔有的體積取決於其容器的體積' }
      ],
      correctId: 'c',
      explanation: '任何兩種以上的氣體或蒸氣，無論其液態是否互溶，因為氣態分子相距極遠，皆會自發形成均勻混合物。'
    },
    {
      id: 'ch10-q2',
      question: '若以開口式水銀 U 形管壓力計測量燒瓶內氣體壓力，已知當時大氣壓為 760 torr，且開口端水銀液面比燒瓶端高出 35 mm，則燒瓶內氣體壓力為何？',
      options: [
        { id: 'a', text: '725 torr' },
        { id: 'b', text: '760 torr' },
        { id: 'c', text: '795 torr' },
        { id: 'd', text: '35 torr' }
      ],
      correctId: 'c',
      explanation: '開口端液面較高代表燒瓶內氣體把水銀推向大氣端，因此氣體壓力大於大氣壓：P_gas = 760 + 35 = 795 torr。'
    },
    {
      id: 'ch10-q3',
      question: '密閉可動活塞氣缸中裝有 25 °C 的理想氣體，下列哪一種操作會使氣體壓力「恰好變為原來的 2 倍」？',
      options: [
        { id: 'a', text: '定溫下將活塞拉起使體積變為原來的 2 倍' },
        { id: 'b', text: '定容下將氣體由 25 °C 加熱至 50 °C' },
        { id: 'c', text: '定溫下將活塞壓下使體積減半' },
        { id: 'd', text: '定溫定容下抽出容器內一半的氣體' }
      ],
      correctId: 'c',
      explanation: '依波以耳定律，定溫下體積減半會使壓力變為 2 倍。注意選項 (b) 從 25 °C 升至 50 °C 是 298 K → 323 K，絕對溫度僅增加約 8.4%，並非 2 倍！'
    },
    {
      id: 'ch10-q4',
      question: '在 25 °C 時，兩個同體積鋼瓶分別裝有 1.0 mol 丙烷（C₃H₈, 44 g/mol）與 2.0 mol 甲烷（CH₄, 16 g/mol）。下列敘述何者正確？',
      options: [
        { id: 'a', text: '兩瓶氣體分子具有相同的方均根速率 u_rms' },
        { id: 'b', text: '兩瓶氣體分子具有相同的平均動能' },
        { id: 'c', text: '兩瓶內的氣體壓力完全相同' },
        { id: 'd', text: '丙烷分子比甲烷分子運動得更快' }
      ],
      correctId: 'b',
      explanation: '依氣體動力論，分子的平均動能只取決於絕對溫度；兩瓶同為 25 °C，因此平均動能相同。較輕的 CH₄ 速率較快，且莫耳數較多故壓力較大。'
    },
    {
      id: 'ch10-q5',
      question: '一支長 100 cm 的玻璃管兩端同時通入 HCl(g)（36.5 g/mol）與 NH₃(g)（17.0 g/mol），兩者相遇會生成白色 NH₄Cl(s) 煙環。請問白色煙環會出現在何處？',
      options: [
        { id: 'a', text: '剛好在玻璃管正中央（50 cm 處）' },
        { id: 'b', text: '靠近 HCl 端（約 41 cm 處）' },
        { id: 'c', text: '靠近 NH₃ 端（約 59 cm 處）' },
        { id: 'd', text: '整個玻璃管均勻同時出現' }
      ],
      correctId: 'b',
      explanation: '依格雷姆定律，較輕的 NH₃ 擴散速率約為 HCl 的 √(36.5/17.0) ≈ 1.46 倍，因此 NH₃ 走得更遠，煙環會偏向較重的 HCl 一側形成。'
    },
    {
      id: 'ch10-q6',
      question: '在下列哪一組溫度與壓力條件下，氫氣（H₂）最容易顯著偏離理想氣體行為？',
      options: [
        { id: 'a', text: '70 K、101.3 kPa' },
        { id: 'b', text: '70 K、506.6 kPa' },
        { id: 'c', text: '350 K、101.3 kPa' },
        { id: 'd', text: '350 K、202.7 kPa' }
      ],
      correctId: 'b',
      explanation: '真實氣體在「低溫、高壓」下偏離理想行為最劇烈：高壓使分子間距縮小（分子體積不可忽略），低溫使分子動能下降而更易受分子間吸引力牽制。'
    }
  ],
  problems: [
    {
      id: 'ch10-p1',
      label: '題目 1 · 理想氣體與汽車安全氣囊計量',
      question: '汽車安全氣囊依靠疊氮化鈉急速分解產生氮氣：2 NaN₃(s) → 2 Na(s) + 3 N₂(g)。若氣囊容積為 36.0 L，需充入 116.5 kPa、26 °C 的 N₂(g)，至少需要分解多少克 NaN₃（莫耳質量 65.0 g/mol）？',
      solution: [
        '1. 先將溫度換算為絕對溫度：T = 26 + 273.15 = 299.15 K。',
        '2. 由理想氣體方程式求所需 N₂ 莫耳數（使用 R = 8.314 L·kPa/mol·K）：n(N₂) = PV / RT = (116.5 × 36.0) / (8.314 × 299.15) = 1.69 mol N₂。',
        '3. 依平衡方程式係數比（2 mol NaN₃ : 3 mol N₂）：n(NaN₃) = 1.69 × (2 / 3) = 1.12 mol NaN₃。',
        '4. 換算成質量：m(NaN₃) = 1.12 mol × 65.0 g/mol ≈ 73 g NaN₃。'
      ]
    },
    {
      id: 'ch10-p2',
      label: '題目 2 · 道耳頓分壓定律與混合氣體',
      question: '將 6.00 g O₂（32.0 g/mol）與 9.00 g CH₄（16.0 g/mol）同時裝入 15.0 L、0 °C（273.15 K）的密閉容器中。請求出兩種氣體各自的分壓（kPa）與容器總壓。',
      solution: [
        '1. 分別求出兩氣體的莫耳數：n(O₂) = 6.00 / 32.0 = 0.1875 mol；n(CH₄) = 9.00 / 16.0 = 0.5625 mol。',
        '2. 計算 O₂ 分壓：P(O₂) = nRT / V = (0.1875 × 8.314 × 273.15) / 15.0 = 28.4 kPa。',
        '3. 計算 CH₄ 分壓：P(CH₄) = (0.5625 × 8.314 × 273.15) / 15.0 = 85.2 kPa。',
        '4. 依道耳頓分壓定律求總壓：P_total = 28.4 + 85.2 = 113.6 kPa。'
      ]
    },
    {
      id: 'ch10-p3',
      label: '題目 3 · 格雷姆定律反推未知氣體',
      question: '某種由同核雙原子分子構成的未知氣體，在相同溫度與壓力下透過針孔的逸散速率為 O₂（32.0 g/mol）的 0.355 倍。請求出此未知氣體的莫耳質量並鑑定其分子式。',
      solution: [
        '1. 套用格雷姆逸散定律：r_x / r(O₂) = √(ℳ(O₂) / ℳ_x) = 0.355。',
        '2. 兩邊平方：32.0 / ℳ_x = (0.355)² = 0.1260。',
        '3. 解出未知氣體莫耳質量：ℳ_x = 32.0 / 0.1260 = 254 g/mol。',
        '4. 因為該氣體為同核雙原子分子，單一原子量為 254 / 2 = 127 g/mol，查週期表可知該氣體為碘蒸氣 I₂(g)。'
      ]
    },
    {
      id: 'ch10-p4',
      label: '題目 4 · 凡得瓦方程式與真實氣體偏差',
      question: '將 10.00 mol Cl₂(g) 裝入 22.41 L、0.0 °C（273.15 K）的鋼瓶中。已知 Cl₂ 的凡得瓦常數 a = 658 L²·kPa/mol²、b = 0.0562 L/mol。請分別計算理想氣體預測壓力與凡得瓦修正壓力，並說明哪一項效應佔主導。',
      solution: [
        '1. 理想氣體預測壓力：P_ideal = nRT / V = (10.00 × 8.314 × 273.15) / 22.41 = 1013.4 kPa。',
        '2. 體積排除項：nRT / (V − nb) = (10.00 × 8.314 × 273.15) / (22.41 − 10.00 × 0.0562) = 1039.5 kPa（比理想值高 26.1 kPa）。',
        '3. 分子間引力減壓項：n²a / V² = (100 × 658) / (22.41)² = 131.0 kPa。',
        '4. 凡得瓦真實壓力：P_real = 1039.5 − 131.0 = 908.5 kPa。由於引力減壓項（−131.0 kPa）大於體積增壓項（+26.1 kPa），分子間吸引力佔主導，使真實壓力低於理想預測值約 10.4%。'
      ]
    }
  ]
}
