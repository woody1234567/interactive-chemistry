import type { ChapterAssessmentData } from './types'

export const CH19_ASSESSMENT: ChapterAssessmentData = {
  chapterKey: 'ch19',
  eyebrow: '總複習與評量 · 化學熱力學',
  title: '核心字卡、隨堂測驗與計算應用題',
  flashcards: [
    {
      id: 'fc-spontaneous',
      termZh: '自發過程',
      termEn: 'Spontaneous Process',
      definition: '不需要外界持續提供能量或協助，就能朝單一方向自行發生的物理或化學變化；其逆過程必為非自發。',
      example: '鐵釘在潮濕空氣中生鏽、室溫下冰塊融化、熱茶自然冷卻至室溫。'
    },
    {
      id: 'fc-reversible',
      termZh: '可逆與不可逆過程',
      termEn: 'Reversible vs. Irreversible Process',
      definition: '可逆過程可在不改變環境的前提下讓系統與環境同時復原（理想極限）；所有真實自發過程皆為不可逆，復原系統必會在環境留下淨改變。',
      example: '氣體向真空自由膨脹為不可逆；以無限小壓差緩慢膨脹則逼近可逆過程。'
    },
    {
      id: 'fc-entropy',
      termZh: '熵',
      termEn: 'Entropy (S)',
      definition: '衡量能量分散程度與系統微觀混亂度的狀態函數；定溫可逆過程的熵變定義為 ΔS = q_rev / T（單位 J/K）。',
      example: '1 mol 冰於 273 K 熔化吸熱 6.01 kJ，其系統熵變為 +22.0 J/K。'
    },
    {
      id: 'fc-second-law',
      termZh: '熱力學第二定律',
      termEn: 'Second Law of Thermodynamics',
      definition: '任何自發（不可逆）過程皆使宇宙總熵增加（ΔS_univ = ΔS_sys + ΔS_surr > 0）；可逆平衡過程則 ΔS_univ = 0。',
      example: '1 mol 冰在 310 K 手心融化時，ΔS_sys = +22.0 J/K、ΔS_surr = −19.4 J/K，淨 ΔS_univ = +2.6 J/K > 0。'
    },
    {
      id: 'fc-microstate',
      termZh: '微觀狀態與波茲曼公式',
      termEn: 'Microstate (W) & Boltzmann Equation',
      definition: '微觀狀態是特定瞬間所有分子的位置與動能快照；熵與微觀狀態總數 W 滿足 S = k ln W（k = 1.38 × 10⁻²³ J/K）。',
      example: '體積增大、溫度升高或分子數增加時，W 急遽上升，系統熵隨之增加。'
    },
    {
      id: 'fc-third-law',
      termZh: '熱力學第三定律',
      termEn: 'Third Law of Thermodynamics',
      definition: '純物質的完美晶體在絕對零度（0 K）時僅有單一微觀狀態（W = 1），故其絕對熵為零：S(0 K) = 0。',
      example: '因為有明確零點，化學家得以測定所有物質在 298 K 下的絕對標準莫耳熵 S°（且純元素 S° ≠ 0）。'
    },
    {
      id: 'fc-gibbs',
      termZh: '吉布斯自由能',
      termEn: 'Gibbs Free Energy (G)',
      definition: '結合焓與熵的狀態函數 G = H − TS；定溫定壓下 ΔG = ΔH − TΔS = −TΔS_univ，ΔG < 0 代表正向自發，亦等於系統可做的最大有用功（ΔG = −w_max）。',
      example: '哈伯法合成氨在 298 K 時 ΔG° = −33.3 kJ < 0，屬於正向自發。'
    },
    {
      id: 'fc-nonstandard-k',
      termZh: '非標準 ΔG 與平衡常數 K',
      termEn: 'Nonstandard ΔG & Equilibrium Constant',
      definition: '非標準條件下 ΔG = ΔG° + RT ln Q；達成平衡時（ΔG = 0, Q = K）可推得 ΔG° = −RT ln K 與 K = e^(−ΔG°/RT)。',
      example: 'ΔG° 愈負，平衡常數 K 愈大（K ≫ 1），平衡混合物越偏向產物端。'
    },
    {
      id: 'fc-coupling',
      termZh: '偶合反應',
      termEn: 'Coupling Reactions',
      definition: '將非自發反應（ΔG° > 0）與強烈自發反應（ΔG° < 0）相結合，利用自由能加成性使總 ΔG° < 0，進而驅動原本無法自發的變化。',
      example: '細胞藉 ATP 水解（−30.5 kJ/mol）驅動生物分子合成；工業藉硫燃燒驅動 Cu₂S 煉銅。'
    }
  ],
  quizQuestions: [
    {
      id: 'q19-1',
      question: '關於鐵在潮濕空氣中自發氧化生鏽的敘述，何者正確？',
      options: [
        { id: 'a', text: '因為反應是自發的，所以鐵生鏽的速率一定非常快' },
        { id: 'b', text: '鐵鏽（氧化鐵）還原回純鐵在相同條件下也是自發的' },
        { id: 'c', text: '密閉系統中當鐵氧化速率等於氧化鐵還原速率時，系統達成平衡' },
        { id: 'd', text: '鐵生鏽會使整個宇宙的總能量減少' }
      ],
      correctId: 'c',
      explanation: '自發性屬於熱力學範疇，與反應速率快慢無關；正向自發則逆向必非自發；總能量依第一定律守恆。只有 (c) 正確描述了動態平衡。'
    },
    {
      id: 'q19-2',
      question: '金屬鈉與氯氣自發反應生成固體氯化鈉（2 Na(s) + Cl₂(g) → 2 NaCl(s)），過程中系統熵明顯減少（ΔS_sys < 0）。我們可據此推論環境熵變 ΔS_surr 為何？',
      options: [
        { id: 'a', text: 'ΔS_surr 增加，且增幅大於 |ΔS_sys|' },
        { id: 'b', text: 'ΔS_surr 維持不變（等於 0）' },
        { id: 'c', text: 'ΔS_surr 減少，使宇宙總熵變負' },
        { id: 'd', text: '無法判斷，因為系統熵變與環境毫無關聯' }
      ],
      correctId: 'a',
      explanation: '依熱力學第二定律，任何自發過程必滿足 ΔS_univ = ΔS_sys + ΔS_surr > 0。既然 ΔS_sys < 0，反應必大量放熱使環境熵增加且 ΔS_surr > |ΔS_sys|。'
    },
    {
      id: 'q19-3',
      question: '在相同溫度（298 K）與 1 mol 條件下，下列哪一個系統具有最大的熵？',
      options: [
        { id: 'a', text: '1 mol 固態 NaCl(s)' },
        { id: 'b', text: '1 mol 單原子氣體 Ar(g)' },
        { id: 'c', text: '1 mol 雙原子氣體 HCl(g)' },
        { id: 'd', text: '1 mol 液態水 H₂O(l)' }
      ],
      correctId: 'c',
      explanation: '氣體熵遠大於固體與液體；在同為氣體的 Ar 與 HCl 中，HCl 分子除了平動之外還能進行轉動與振動儲能，微觀狀態數 W 更多，因此熵大於單原子 Ar。'
    },
    {
      id: 'q19-4',
      question: '若某反應在定溫定壓下為放熱反應（ΔH < 0）且伴隨系統熵增加（ΔS > 0），下列敘述何者正確？',
      options: [
        { id: 'a', text: '僅在低溫下為自發反應' },
        { id: 'b', text: '僅在高溫下為自發反應' },
        { id: 'c', text: '在所有溫度下皆為自發反應' },
        { id: 'd', text: '在所有溫度下皆為非自發反應' }
      ],
      correctId: 'c',
      explanation: '在 ΔG = ΔH − TΔS 中，ΔH < 0 且 −TΔS < 0，兩項皆為負值，因此無論溫度高低，ΔG 恆小於零（恆自發）。'
    },
    {
      id: 'q19-5',
      question: '甲苯（Toluene）的正常沸點為 110°C。在 100°C、101.3 kPa 下考量液態甲苯汽化的過程，ΔH_vap 與 TΔS_vap 兩者數值大小關係為何？',
      options: [
        { id: 'a', text: 'ΔH_vap > TΔS_vap（因此 ΔG > 0，沸騰尚未自發）' },
        { id: 'b', text: 'TΔS_vap > ΔH_vap（因此 ΔG < 0，會自發沸騰）' },
        { id: 'c', text: 'ΔH_vap = TΔS_vap（兩者完全相等）' },
        { id: 'd', text: '無法比較，因未提供壓力數值' }
      ],
      correctId: 'a',
      explanation: '100°C 低於正常沸點 110°C，甲苯不會自發沸騰，故 ΔG = ΔH_vap − TΔS_vap > 0，亦即 ΔH_vap > TΔS_vap。'
    },
    {
      id: 'q19-6',
      question: '若某化學反應具有很大的正標準自由能變（ΔG° ≫ 0），則其平衡常數 K 的數值範圍應為何？',
      options: [
        { id: 'a', text: 'K ≫ 1' },
        { id: 'b', text: '0 < K < 1（且非常接近 0）' },
        { id: 'c', text: 'K < 0' },
        { id: 'd', text: 'K = 1' }
      ],
      correctId: 'b',
      explanation: '由 K = e^(−ΔG°/RT) 可知，指數函數永遠大於 0；當 ΔG° 為很大的正數時，指數為很大的負數，因此 0 < K ≪ 1。'
    },
    {
      id: 'q19-7',
      question: '關於非標準自由能方程式 ΔG = ΔG° + RT ln Q，下列敘述何者正確？',
      options: [
        { id: 'a', text: '當 Q = 0 時，系統處於化學平衡' },
        { id: 'b', text: '只要 ΔG° < 0，該反應在任何濃度與壓力條件下皆會正向自發' },
        { id: 'c', text: '當 Q > 1 時，ln Q > 0，因此 ΔG > ΔG°' },
        { id: 'd', text: '反應商 Q 愈大，標準自由能變 ΔG° 也跟著變大' }
      ],
      correctId: 'c',
      explanation: 'ΔG° 是定溫下的固定常數，不隨 Q 改變；平衡發生於 Q = K（ΔG = 0）。當 Q > 1 時 ln Q > 0，故 RT ln Q > 0，使 ΔG 大於 ΔG°。'
    }
  ],
  problems: [
    {
      id: 'p19-1',
      label: '計算題 · 相變熵與等溫理想氣體膨脹',
      question: '（a）元素鈉（Na）的熔點為 97.8°C，莫耳熔化焓 ΔH_fus = 2.60 kJ/mol。計算 50.0 g 液態鈉（莫耳質量 22.99 g/mol）於 97.8°C 凝固成固態鈉時的系統熵變 ΔS。（b）將 0.200 mol 理想氣體於 27°C 定溫下，由體積 10.0 L 膨脹至 18.5 L，求 ΔS_sys（R = 8.314 J/mol·K）。',
      solution: [
        '(a) 先將質量換算為莫耳數：n = 50.0 g / 22.99 g·mol⁻¹ = 2.175 mol。',
        '凝固為放熱過程，q_rev = n × (−ΔH_fus) = 2.175 mol × (−2600 J/mol) = −5655 J。',
        '將溫度轉為絕對溫度：T = 97.8 + 273.15 = 370.95 K。',
        '系統熵變：ΔS = q_rev / T = −5655 J / 370.95 K ≈ −15.2 J/K（凝固使秩序提高，熵為負值）。',
        '(b) 等溫理想氣體膨脹：ΔS_sys = nR ln(V₂/V₁) = (0.200)(8.314) ln(18.5 / 10.0) = 1.663 × 0.6152 ≈ +1.02 J/K（體積增大，微觀狀態增加；此結果與溫度無關）。'
      ]
    },
    {
      id: 'p19-2',
      label: '計算題 · 溫度對自發性的轉折與沸點估算',
      question: '某定壓化學反應的 ΔH = +30.0 kJ、ΔS = +90.0 J/K（假設不隨溫度改變）。（a）在 298 K 時該反應是否自發？（b）在什麼溫度以上，該反應會轉為自發？（c）已知許多液體在正常沸點時的莫耳汽化熵皆約為 88 J/(mol·K)（特魯頓規則 Trouton’s rule）；若氯苯（C₆H₅Cl）的正常沸點為 131.8°C，請估算其 ΔH_vap。',
      solution: [
        '(a) 於 298 K 時：ΔG = ΔH − TΔS = 30.0 kJ − (298 K)(0.0900 kJ/K) = 30.0 − 26.82 = +3.18 kJ > 0，故 298 K 時為非自發。',
        '(b) 令 ΔG = 0 求平衡轉折溫度：T = ΔH / ΔS = 30,000 J / (90.0 J/K) = 333.3 K（約 60.2°C）。因 ΔS > 0，溫度高於 333.3 K 時 −TΔS 勝出，反應轉為自發。',
        '(c) 氯苯正常沸點 T_b = 131.8 + 273.15 = 404.95 K。由正常沸點 ΔG° = 0 得 ΔH_vap ≈ T_b × ΔS_vap = (404.95 K)(88 J/mol·K) ≈ 35,600 J/mol = 35.6 kJ/mol。'
      ]
    },
    {
      id: 'p19-3',
      label: '計算題 · 由 ΔG° 求平衡常數與非標準 ΔG',
      question: '某難溶鹽在 298 K 水中的溶度積常數 K_sp = 4.2 × 10⁻⁴⁷。（a）求該鹽溶解反應的標準自由能變 ΔG°（kJ/mol）。（b）若另一氣相反應 N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) 在 298 K 的 ΔG° = −33.3 kJ/mol，當反應槽內分壓為 P(N₂) = 1.00 atm、P(H₂) = 3.00 atm、P(NH₃) = 0.500 atm 時，求此非標準條件下的 ΔG。',
      solution: [
        '(a) 利用 ΔG° = −RT ln K_sp：ln(4.2 × 10⁻⁴⁷) = −106.79。',
        'ΔG° = −(8.314 J/mol·K)(298 K)(−106.79) = +264,580 J/mol ≈ +265 kJ/mol（極正的 ΔG° 反映極難溶解）。',
        '(b) 先求反應商 Q = P(NH₃)² / [P(N₂) · P(H₂)³] = (0.500)² / [(1.00)(3.00)³] = 0.250 / 27.0 = 9.26 × 10⁻³。',
        '代入 ΔG = ΔG° + RT ln Q = −33.3 kJ/mol + (8.314 × 298 / 1000) × ln(9.26 × 10⁻³) = −33.3 + (−11.6) = −44.9 kJ/mol（較標準狀態更具正向驅動力）。'
      ]
    },
    {
      id: 'p19-4',
      label: '實驗設計 · 用不同溫度下的 K 剖析藥物與 DNA 結合的 ΔH° 與 ΔS°',
      question: '你在緩衝溶液中量測候選藥物與 DNA 標靶結合的平衡常數 K 隨溫度 T 的變化。（a）請從 ΔG° = −RT ln K 與 ΔG° = ΔH° − TΔS° 推導 ln K 與 1/T 的線性關係式（凡特荷夫方程式），並說明如何作圖求出 ΔH° 與 ΔS°。（b）實驗意外測得此藥物結合時 ΔH° ≈ 0，但 ΔS° 為很大的正值！請從分子層次解釋為什麼兩個大分子結合反而會「增加系統熵」。',
      solution: [
        '(a) 聯立 −RT ln K = ΔH° − TΔS°，兩邊同除以 −RT 得：ln K = (−ΔH°/R)(1/T) + (ΔS°/R)。',
        '以 ln K 為縱軸、1/T 為橫軸作圖可得直線：斜率 = −ΔH°/R（故 ΔH° = −R × 斜率），縱軸截距 = ΔS°/R（故 ΔS° = R × 截距）。',
        '(b) 雖然藥物與 DNA 結合本身看似讓兩者變整齊，但原本緊密包裹在 DNA 與藥物表面的「有序水合層水分子」與「反離子（counterions）」會在結合介面被釋放回本體溶液中，獲得大量自由移動的微觀狀態，因此整體系統熵反而大幅增加（屬於熵驅動結合，Entropy-driven binding）！'
      ]
    }
  ]
}
