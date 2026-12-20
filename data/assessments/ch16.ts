import type { ChapterAssessmentData } from './types'

export const CH16_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch16',
  eyebrow: '總複習與評量 · Chapter 16',
  title: '關鍵字卡、隨堂測驗與綜合應用習題',
  flashcards: [
    {
      id: 'fc-bronsted',
      termZh: '布忍斯特–羅瑞酸與鹼',
      termEn: 'Brønsted–Lowry Acid & Base',
      definition: '酸是質子（H⁺）捐贈者，鹼是質子（H⁺）接受者。此定義不限於水溶液，只要發生質子轉移（甚至在氣相中）即屬酸鹼反應。',
      example: 'HCl(g) 捐出 H⁺ 給 NH₃(g) 形成白色固體 NH₄Cl(s)。'
    },
    {
      id: 'fc-hydronium',
      termZh: '水合氫離子',
      termEn: 'Hydronium Ion (H₃O⁺)',
      definition: '裸露質子 H⁺ 在水中無法單獨存在，會立刻與水分子氧原子的孤對電子結合形成 H₃O⁺，並透過氫鍵進一步水合。',
      example: 'HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)。'
    },
    {
      id: 'fc-conjugate',
      termZh: '共軛酸鹼對',
      termEn: 'Conjugate Acid–Base Pair',
      definition: '分子式僅相差一個質子（H⁺）的一組酸與鹼。酸越強，其共軛鹼越弱；鹼越強，其共軛酸越弱。',
      example: 'CH₃COOH / CH₃COO⁻ 與 NH₄⁺ / NH₃ 皆為共軛酸鹼對。'
    },
    {
      id: 'fc-amphiprotic',
      termZh: '兩性物質',
      termEn: 'Amphiprotic Substance',
      definition: '既能捐出質子當酸、又能接受質子當鹼的分子或離子，端視其反應對象的相對酸鹼強弱而定。',
      example: 'H₂O、HCO₃⁻、HSO₃⁻ 與 H₂PO₄⁻ 都是常見的兩性物質。'
    },
    {
      id: 'fc-leveling',
      termZh: '平整效應',
      termEn: 'Leveling Effect',
      definition: '在水溶液中，H₃O⁺ 是能穩定存在的最強酸，OH⁻ 是最強鹼；任何更強的酸或鹼都會與水完全反應轉化為 H₃O⁺ 或 OH⁻。',
      example: 'HCl 與 HClO₄ 在水中皆完全解離成 H₃O⁺，無法單靠純水區分兩者強弱。'
    },
    {
      id: 'fc-kw',
      termZh: '水的離子積常數',
      termEn: 'Ion-Product Constant for Water (Kw)',
      definition: '水自解離平衡 2 H₂O ⇌ H₃O⁺ + OH⁻ 的平衡常數 Kw = [H⁺][OH⁻]。在 25 °C 時等於 1.0 × 10⁻¹⁴，且隨溫度升高而增大。',
      example: '100 °C 純水 Kw = 5.6 × 10⁻¹³，中性 pH 降至 6.13，但 [H⁺] 仍等於 [OH⁻]。'
    },
    {
      id: 'fc-ph',
      termZh: 'pH 與 pOH 尺度',
      termEn: 'pH and pOH Scales',
      definition: '以負對數壓縮極小濃度的表示法：pH = −log[H⁺]、pOH = −log[OH⁻]，在 25 °C 下恆滿足 pH + pOH = 14.00。',
      example: 'pH 每降低 1 單位，代表 [H⁺] 增加 10 倍。'
    },
    {
      id: 'fc-indicator',
      termZh: '酸鹼指示劑',
      termEn: 'Acid–Base Indicator',
      definition: '酸性型與鹼性型呈現不同顏色的有色物質，通常在約 2 個 pH 單位的區間內完成變色。',
      example: '酚酞在 pH ≤ 8.2 無色、pH ≥ 10.0 呈桃紅；溴瑞香草酚藍在中性附近呈綠色。'
    },
    {
      id: 'fc-strong',
      termZh: '強酸與強鹼',
      termEn: 'Strong Acids & Strong Bases',
      definition: '在水中幾乎 100% 完全解離的強電解質。七大強酸為 HCl、HBr、HI、HNO₃、HClO₃、HClO₄、H₂SO₄；強鹼多為第 1 族與重第 2 族氫氧化物。',
      example: '0.0011 M Ca(OH)₂ 完全解離產生 0.0022 M OH⁻，pH = 11.34。'
    },
    {
      id: 'fc-ka',
      termZh: '酸解離常數',
      termEn: 'Acid-Dissociation Constant (Ka)',
      definition: '弱酸解離平衡 HA ⇌ H⁺ + A⁻ 的平衡常數 Ka = [H⁺][A⁻]/[HA]。Ka 越大（pKa 越小），弱酸酸性越強。',
      example: '醋酸 Ka = 1.8 × 10⁻⁵（pKa = 4.74），氫氟酸 Ka = 6.8 × 10⁻⁴（較強）。'
    },
    {
      id: 'fc-pct-ion',
      termZh: '解離百分率',
      termEn: 'Percent Ionization',
      definition: '已解離酸濃度佔原始濃度的百分比：([H⁺]eq / [HA]0) × 100%。弱酸越稀釋，解離百分率反而越高。',
      example: '若 5% 近似法算出的解離率超過 5%，就應改用一元二次方程式精確求解。'
    },
    {
      id: 'fc-polyprotic',
      termZh: '多元酸',
      termEn: 'Polyprotic Acid',
      definition: '每個分子含有兩個以上可解離質子的酸，其連續解離常數恆滿足 Ka1 > Ka2 > Ka3。當 Ka1 / Ka2 ≥ 10³ 時，溶液 pH 主要由 Ka1 決定。',
      example: '磷酸（H₃PO₄）、碳酸（H₂CO₃）與檸檬酸皆為常見多元酸。'
    },
    {
      id: 'fc-kb-rel',
      termZh: '弱鹼常數與共軛乘積',
      termEn: 'Kb & Ka × Kb = Kw',
      definition: '弱鹼與水反應 B + H₂O ⇌ BH⁺ + OH⁻ 的平衡常數為 Kb。任一組共軛酸鹼對必滿足 Ka × Kb = Kw（25 °C 下 pKa + pKb = 14.00）。',
      example: '已知 NH₃ 的 Kb = 1.8 × 10⁻⁵，即可推得 NH₄⁺ 的 Ka = 5.6 × 10⁻¹⁰。'
    },
    {
      id: 'fc-hydrolysis',
      termZh: '鹽類水解',
      termEn: 'Salt Hydrolysis',
      definition: '鹽類溶於水後，其陽離子或陰離子與水反應產生 H₃O⁺ 或 OH⁻ 而改變溶液 pH 的現象。高價小金屬離子（如 Fe³⁺、Al³⁺）因水合極化呈酸性。',
      example: '硫酸鋁使土壤酸化讓繡球花變藍；醋酸鈉水解使溶液呈鹼性。'
    },
    {
      id: 'fc-lewis',
      termZh: '路易斯酸與鹼',
      termEn: 'Lewis Acid & Base',
      definition: '最廣義的酸鹼定義：路易斯酸是電子對接受者（具空軌域），路易斯鹼是電子對捐贈者（具孤對電子），可涵蓋無 H⁺ 參與的反應。',
      example: 'BF₃（路易斯酸）接受 NH₃（路易斯鹼）的孤對電子形成 H₃N–BF₃。'
    }
  ],
  quizQuestions: [
    {
      id: 'q1',
      question: '在平衡反應 HSO₄⁻(aq) + CO₃²⁻(aq) ⇌ SO₄²⁻(aq) + HCO₃⁻(aq) 中，已知 HSO₄⁻ 是比 HCO₃⁻ 更強的酸，則平衡偏向哪一側？',
      options: [
        { id: 'a', text: '偏向右側生成物（Kc > 1），質子由較強酸轉移給較強鹼' },
        { id: 'b', text: '偏向左側反應物（Kc < 1），因為 CO₃²⁻ 帶負電排斥質子' },
        { id: 'c', text: '完全居於正中央（Kc = 1）' },
        { id: 'd', text: '此反應沒有發生質子轉移' }
      ],
      correctId: 'a',
      explanation: '任何質子轉移平衡皆傾向由「較強酸 + 較強鹼」生成「較弱酸 + 較弱鹼」。因 HSO₄⁻ 酸性強於 HCO₃⁻（且 CO₃²⁻ 鹼性強於 SO₄²⁻），故平衡偏向右側（Kc > 1）。'
    },
    {
      id: 'q2',
      question: '將純水加熱至 50 °C 時，其離子積常數升為 Kw = 5.48 × 10⁻¹⁴，測得純水 pH = 6.63。關於此 50 °C 純水的敘述何者正確？',
      options: [
        { id: 'a', text: '溶液已變成酸性，因為 pH < 7.00' },
        { id: 'b', text: '溶液依然是中性，因為 [H⁺] 仍等於 [OH⁻]' },
        { id: 'c', text: '溶液中 [H⁺] > [OH⁻]' },
        { id: 'd', text: '水的自解離必定為放熱反應' }
      ],
      correctId: 'b',
      explanation: '中性的嚴格定義是 [H⁺] = [OH⁻]，並非「pH 永遠等於 7.00」。溫度升高使吸熱的水自解離程度增加，[H⁺] 與 [OH⁻] 同步增大，故 50 °C 純水 pH = 6.63 仍為中性。'
    },
    {
      id: 'q3',
      question: '在 25 °C 下，某未知水溶液的 pOH = 10.24，請問其 [H⁺] 約為多少？',
      options: [
        { id: 'a', text: '5.8 × 10⁻¹¹ M' },
        { id: 'b', text: '1.7 × 10⁻⁴ M' },
        { id: 'c', text: '3.8 × 10⁻⁴ M' },
        { id: 'd', text: '1.0 × 10⁻¹⁰ M' }
      ],
      correctId: 'b',
      explanation: 'pH = 14.00 − pOH = 14.00 − 10.24 = 3.76，故 [H⁺] = 10⁻³·⁷⁶ = 1.7 × 10⁻⁴ M。'
    },
    {
      id: 'q4',
      question: '在 25 °C 下，0.0011 M 氫氧化鈣 Ca(OH)₂ 強鹼水溶液的 pH 最接近下列何者？',
      options: [
        { id: 'a', text: '2.66' },
        { id: 'b', text: '11.04' },
        { id: 'c', text: '11.34' },
        { id: 'd', text: '12.20' }
      ],
      correctId: 'c',
      explanation: '每莫耳 Ca(OH)₂ 完全解離釋放 2 莫耳 OH⁻，故 [OH⁻] = 2 × 0.0011 = 0.0022 M，pOH = −log(0.0022) = 2.66，pH = 14.00 − 2.66 = 11.34。'
    },
    {
      id: 'q5',
      question: '若將一杯 0.20 M 醋酸溶液加水稀釋為 0.020 M（溫度維持 25 °C），下列哪一項變化是正確的？',
      options: [
        { id: 'a', text: '[H⁺] 下降，但醋酸的解離百分率上升' },
        { id: 'b', text: '[H⁺] 下降，且醋酸的解離百分率也下降' },
        { id: 'c', text: '解離百分率固定不變，因為 Ka 只取決於溫度' },
        { id: 'd', text: 'Ka 數值隨稀釋而變大' }
      ],
      correctId: 'a',
      explanation: '稀釋後總酸濃度下降使 [H⁺] 降低（pH 上升），但依勒沙特列原理，稀釋會讓解離平衡向右移動，因此弱酸的「解離百分率」反而上升；而 Ka 只受溫度影響，維持不變。'
    },
    {
      id: 'q6',
      question: '對於磷酸（H₃PO₄，pKa1 = 2.12、pKa2 = 7.21、pKa3 = 12.67）的水溶液，當溶液 pH 剛好調整至 7.21 時，哪兩種物種的濃度必然相等？',
      options: [
        { id: 'a', text: '[H₃PO₄] = [H₂PO₄⁻]' },
        { id: 'b', text: '[H₂PO₄⁻] = [HPO₄²⁻]' },
        { id: 'c', text: '[HPO₄²⁻] = [PO₄³⁻]' },
        { id: 'd', text: '[H₃PO₄] = [PO₄³⁻]' }
      ],
      correctId: 'b',
      explanation: '由 Ka2 = [H⁺][HPO₄²⁻]/[H₂PO₄⁻] 取負對數可得 pH = pKa2 + log([HPO₄²⁻]/[H₂PO₄⁻])。當 pH = pKa2 = 7.21 時，兩者比值必為 1，即 [H₂PO₄⁻] = [HPO₄²⁻]。'
    },
    {
      id: 'q7',
      question: '已知氫氟酸（HF）在 25 °C 的 Ka = 6.8 × 10⁻⁴，則其共軛鹼氟離子（F⁻）的 Kb 為何？',
      options: [
        { id: 'a', text: '6.8 × 10⁻¹⁸' },
        { id: 'b', text: '1.5 × 10⁻¹¹' },
        { id: 'c', text: '1.5 × 10⁻⁴' },
        { id: 'd', text: '6.8 × 10¹⁰' }
      ],
      correctId: 'b',
      explanation: '共軛酸鹼對滿足 Ka × Kb = Kw = 1.0 × 10⁻¹⁴，故 Kb(F⁻) = (1.0 × 10⁻¹⁴) / (6.8 × 10⁻⁴) = 1.5 × 10⁻¹¹。'
    },
    {
      id: 'q8',
      question: '下列 0.10 M 鹽類水溶液中，何者在 25 °C 下呈現「鹼性」（pH > 7）？',
      options: [
        { id: 'a', text: 'Al(NO₃)₃' },
        { id: 'b', text: 'NH₄Cl' },
        { id: 'c', text: 'KBr' },
        { id: 'd', text: 'Na₂HPO₄（已知 HPO₄²⁻ 的 Ka = 4.2 × 10⁻¹³、Kb = 1.6 × 10⁻⁷）' }
      ],
      correctId: 'd',
      explanation: 'Al³⁺ 與 NH₄⁺ 水解呈酸性；KBr 兩離子皆不水解呈中性；Na₂HPO₄ 中的兩性陰離子 HPO₄²⁻ 因 Kb 遠大於 Ka，水解產生 OH⁻ 占優勢，故溶液呈鹼性。'
    },
    {
      id: 'q9',
      question: '下列含氧酸依酸性由弱到強排列，何者正確？',
      options: [
        { id: 'a', text: 'HOI < HOBr < HOCl < HClO₂ < HClO₃' },
        { id: 'b', text: 'HClO₃ < HClO₂ < HOCl < HOBr < HOI' },
        { id: 'c', text: 'HOCl < HOBr < HOI < HClO₂ < HClO₃' },
        { id: 'd', text: 'HClO₂ < HOCl < HOI < HOBr < HClO₃' }
      ],
      correctId: 'a',
      explanation: '含氧酸強度隨「中心原子電負度增加（I < Br < Cl）」與「端基氧原子數／氧化數增加（HOCl < HClO₂ < HClO₃）」而穩定遞增。'
    },
    {
      id: 'q10',
      question: '在反應 Fe³⁺(aq) + 6 CN⁻(aq) → [Fe(CN)₆]³⁻(aq) 與 BF₃ + NH₃ → H₃NBF₃ 中，Fe³⁺ 與 BF₃ 共同扮演什麼角色？',
      options: [
        { id: 'a', text: '阿瑞尼士酸' },
        { id: 'b', text: '布忍斯特–羅瑞酸' },
        { id: 'c', text: '路易斯酸（電子對接受者）' },
        { id: 'd', text: '路易斯鹼（電子對捐贈者）' }
      ],
      correctId: 'c',
      explanation: '兩者皆不具可捐出的質子，但都擁有可接受孤對電子的空軌域，因此皆為「路易斯酸（Lewis Acids）」。'
    }
  ],
  problems: [
    {
      id: 'p1',
      label: '題目 1 · 弱酸 Ka 與解離百分率',
      question: '實驗室配製了一杯 0.10 M 的甲酸（HCOOH）水溶液，在 25 °C 下以 pH 計測得其 pH = 2.38。請計算甲酸的酸解離常數 Ka 與解離百分率。',
      solution: [
        '第一步：由測得 pH 算出平衡時的 [H⁺] = 10⁻²·³⁸ = 4.2 × 10⁻³ M。',
        '第二步：依解離式 HCOOH ⇌ H⁺ + HCOO⁻，平衡時 [HCOO⁻] = [H⁺] = 4.2 × 10⁻³ M，而 [HCOOH] = 0.10 − 0.0042 = 0.0958 M（取兩位有效數字約為 0.10 M）。',
        '第三步：代入平衡常數式 Ka = (4.2 × 10⁻³)² / 0.0958 = 1.8 × 10⁻⁴。',
        '第四步：解離百分率 = (4.2 × 10⁻³ / 0.10) × 100% = 4.2%。'
      ]
    },
    {
      id: 'p2',
      label: '題目 2 · 5% 近似失效與二次方程式求解',
      question: '計算 0.10 M 氫氟酸（HF，Ka = 6.8 × 10⁻⁴）水溶液在 25 °C 下的精確 pH 與解離百分率。',
      solution: [
        '先嘗試 5% 近似法：x ≈ √(6.8 × 10⁻⁴ × 0.10) = 8.2 × 10⁻³ M，佔初始濃度 8.2%（超過 5% 門檻，近似法不適用！）。',
        '改寫為標準一元二次方程式：x² / (0.10 − x) = 6.8 × 10⁻⁴ → x² + (6.8 × 10⁻⁴)x − 6.8 × 10⁻⁵ = 0。',
        '套用求根公式取正根：x = [−6.8 × 10⁻⁴ + √((6.8 × 10⁻⁴)² + 4 × 6.8 × 10⁻⁵)] / 2 = 7.9 × 10⁻³ M。',
        '因此 pH = −log(7.9 × 10⁻³) = 2.10，精確解離百分率 = (7.9 × 10⁻³ / 0.10) × 100% = 7.9%。'
      ]
    },
    {
      id: 'p3',
      label: '題目 3 · 多元酸（碳酸）溶液的 pH 與 [CO₃²⁻]',
      question: '在 25 °C 下，飽和溶入水中的二氧化碳形成約 0.0037 M 的碳酸（H₂CO₃；Ka1 = 4.3 × 10⁻⁷，Ka2 = 5.6 × 10⁻¹¹）。請計算此溶液的 pH 與碳酸根濃度 [CO₃²⁻]。',
      solution: [
        '比較兩步常數：Ka1 / Ka2 ≈ 7.7 × 10³（遠大於 10³），故 pH 幾乎完全由第一步解離 H₂CO₃ ⇌ H⁺ + HCO₃⁻ 決定。',
        '由 x² / 0.0037 = 4.3 × 10⁻⁷ 解得 x = [H⁺] = [HCO₃⁻] = 4.0 × 10⁻⁵ M（僅約 1.1%，近似成立）。',
        '計算 pH = −log(4.0 × 10⁻⁵) = 4.40。',
        '再寫出第二步平衡 Ka2 = [H⁺][CO₃²⁻] / [HCO₃⁻] = (4.0 × 10⁻⁵)y / (4.0 × 10⁻⁵) = 5.6 × 10⁻¹¹，直接得出 [CO₃²⁻] = y = 5.6 × 10⁻¹¹ M（數值上剛好等於 Ka2！）。'
      ]
    },
    {
      id: 'p4',
      label: '題目 4 · 由漂白水 pH 反推次氯酸鈉莫耳數',
      question: '將固體次氯酸鈉（NaClO）溶於水配成 2.00 L 溶液，測得 25 °C 下 pH = 10.50。已知 ClO⁻ 的 Kb = 3.3 × 10⁻⁷，請問加入多少莫耳的 NaClO？',
      solution: [
        '由 pH = 10.50 得 pOH = 14.00 − 10.50 = 3.50，故 [OH⁻] = 10⁻³·⁵⁰ = 3.2 × 10⁻⁴ M。',
        '依水解式 ClO⁻ + H₂O ⇌ HClO + OH⁻，設初始 [ClO⁻] = C，則平衡時 [HClO] = [OH⁻] = 3.2 × 10⁻⁴ M，[ClO⁻] = C − 3.2 × 10⁻⁴ M。',
        '代入 Kb = (3.2 × 10⁻⁴)² / (C − 3.2 × 10⁻⁴) = 3.3 × 10⁻⁷，解得 C = 0.31 M。',
        '2.00 L 溶液中含有的 NaClO 莫耳數 = 0.31 mol/L × 2.00 L = 0.62 mol。'
      ]
    },
    {
      id: 'p5',
      label: '題目 5 · 極稀強鹼與胃酸中和綜合題',
      question: '(a) 為什麼 1.2 × 10⁻⁸ M KOH 溶液的真實 pH 不是 6.08？(b) 若成人胃液體積為 400 mL、pH = 2.00（視為 HCl），需多少克小蘇打（NaHCO₃，莫耳質量 84.01 g/mol）才能完全中和？',
      solution: [
        '(a) 若直接算 pOH = −log(1.2 × 10⁻⁸) = 7.92 會得出 pH = 6.08（竟把強鹼算成酸性！）。因濃度低於 10⁻⁶ M，必須計入純水自解離，解 [OH⁻]² − (1.2 × 10⁻⁸)[OH⁻] − 1.0 × 10⁻¹⁴ = 0 得 [OH⁻] = 1.06 × 10⁻⁷ M，真實 pH = 7.03（微鹼性）。',
        '(b) pH = 2.00 代表 [H⁺] = 1.0 × 10⁻² M；400 mL（0.400 L）胃液含 H⁺ 莫耳數 = 0.010 × 0.400 = 4.0 × 10⁻³ mol。',
        '中和反應為 H⁺ + HCO₃⁻ → H₂O + CO₂（1:1 莫耳比），故需 NaHCO₃ 質量 = 4.0 × 10⁻³ mol × 84.01 g/mol = 0.34 g。'
      ]
    },
    {
      id: 'p6',
      label: '題目 6 · 實驗設計：鑑定未知透明揮發性液體',
      question: '教授給你一瓶無色透明、可溶於水的純液體，提示它可能是某種強酸、弱酸、強鹼或弱鹼。請設計一套完整的實驗步驟來：(a) 判斷它是酸或鹼；(b) 區分它是強或弱；(c) 若為弱酸，如何測出其 Ka 值？',
      solution: [
        '(a) 酸鹼判定：取少量液體溶於純水，用校準過的 pH 計（或廣用試紙／石蕊試紙）測定 25 °C 下的 pH。若 pH < 7 為酸，pH > 7 為鹼。',
        '(b) 強弱判定：精密配製已知濃度（例如 0.100 M）的水溶液，測量其 pH。若為一元強酸，pH 應等於 −log(0.100) = 1.00（且導電度極高）；若實測 pH 顯著高於 1.00（如 2.5–3.5），則為部分解離的弱酸。',
        '(c) 測定 Ka：使用精準已知濃度的 NaOH 標準液滴定一定體積的該弱酸溶液至當量點，反推出精確初始莫耳濃度 C；接著量測該初始溶液的 pH 得出 [H⁺] = 10⁻ᵖᴴ，最後代入 Ka = [H⁺]² / (C − [H⁺]) 即可求得 Ka。'
      ]
    }
  ]
}
