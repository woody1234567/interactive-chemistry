import type { ChapterConceptMap } from './types'

export const CH19_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 19,
  chapterKey: 'ch19',
  partLabel: 'Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 19',
  titleZh: '化學熱力學',
  subtitleEn: 'Chemical Thermodynamics',
  introStory:
    '摔破的雞蛋不會自己拼回去、熱茶放在桌上終究會變涼、鐵釘淋雨會慢慢生鏽——大自然中許多變化都沿著明確的「單行道」方向進行。熱力學第一定律告訴我們總能量守恆，卻無法解釋為什麼方向不能倒轉。本章將從自發過程與可逆路徑出發，認識衡量能量分散程度的「熵」與微觀狀態波茲曼公式，建立熱力學第二與第三定律，最後運用吉布斯自由能 ΔG 串聯溫度、平衡常數 K 與偶合反應，解開生命代謝與工業冶煉的能量密碼。',
  groups: [
    {
      id: 'spontaneity-entropy-microstates',
      labelZh: '一、自發性、熵與微觀狀態',
      labelEn: 'Spontaneity, Entropy & Microstates',
      descriptionZh: '分辨自發與速率、可逆與不可逆路徑，理解熱力學第二定律，並從微觀狀態數 W 與分子運動自由度詮釋熵。',
      color: 'teal'
    },
    {
      id: 'third-law-reaction-entropy',
      labelZh: '二、第三定律與反應標準熵',
      labelEn: 'Third Law & Standard Reaction Entropy',
      descriptionZh: '學會不查表定性預測 ΔS 正負號，掌握熱力學第三定律與 S–T 相變跳升曲線，並運用標準莫耳熵 S° 計算反應與宇宙總熵變。',
      color: 'amber'
    },
    {
      id: 'gibbs-equilibrium-coupling',
      labelZh: '三、吉布斯自由能、平衡與偶合反應',
      labelEn: 'Gibbs Free Energy, Equilibrium & Coupling',
      descriptionZh: '掌握 ΔG = ΔH − TΔS 四象限判準與自由能谷底圖，串聯非標準 ΔG、反應商 Q 與平衡常數 K，並運用偶合反應驅動非自發變化。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-spontaneity-paths',
      badge: '19-1',
      groupId: 'spontaneity-entropy-microstates',
      titleZh: '自發過程與可逆路徑',
      titleEn: 'Spontaneous Processes & Reversible Paths',
      summaryZh: '釐清自發與速率、放熱之間的常見迷思，並比較理想可逆過程與真實不可逆過程對環境留下的淨改變。',
      estimatedMinutes: 6,
      learnSectionId: 'ch19-c1-learn',
      practiceSectionId: 'ch19-c1-practice',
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
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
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
          id: 'c1-q2',
          question: '將氣缸中隔板抽離，讓理想氣體向真空區域自由膨脹，再以活塞將氣體推回原體積。下列關於此過程的敘述何者正確？',
          options: [
            { id: 'a', text: '氣體向真空膨脹時會對外做出最大功' },
            { id: 'b', text: '向真空自由膨脹屬於不可逆過程，復原時環境必須對系統做功並留下淨改變' },
            { id: 'c', text: '只要環境溫度夠低，氣體就會自動縮回原半部空間' },
            { id: 'd', text: '此過程屬於理想可逆過程，復原後系統與環境皆毫無改變' }
          ],
          correctId: 'b',
          explanation: '向真空自由膨脹時沒有外壓抵抗，w = 0；若要壓回原體積，環境必須對氣體做正功（w > 0），導致環境消耗功並散失熱能，留下永久改變，故為不可逆過程。'
        },
        {
          id: 'c1-q3',
          question: '在 101.3 kPa 下觀察「冰 ⇌ 液態水」的轉變，下列哪一項結論最能說明「放熱不是自發性的唯一判準」？',
          options: [
            { id: 'a', text: '−10 °C 下液態水會自發放熱結冰' },
            { id: 'b', text: '0 °C 下冰與水處於固液動態平衡' },
            { id: 'c', text: '只要加大外力攪拌，冰就不會融化' },
            { id: 'd', text: '20 °C 下冰塊會自發「吸熱」融化成液態水' }
          ],
          correctId: 'd',
          explanation: '在 20 °C 下，冰塊融化是吸熱過程卻能不靠外力自行發生，直接證明除了能量（焓）之外，還有另一股驅動力（熵）決定方向性。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '概念分析 · 不可逆自由膨脹與可逆等溫膨脹',
          question: '某理想氣體置於保溫良好的雙室氣缸右半部，左半部為真空，兩室體積相等。（a）抽離隔板後氣體瞬間充滿兩室，此過程系統做的功 w 為何？是否自發？（b）若以活塞將氣體緩慢等溫壓回右半部，為什麼我們說此一「膨脹→壓回」循環證明了自由膨脹是不可逆的？（c）比較「無限小壓差緩慢膨脹」與「自由膨脹」，哪一種路徑可讓系統輸出較多功？',
          solution: [
            '(a) 左半部為真空，外壓 P_ext = 0，氣體未抵抗任何阻力，因此做功 w = −P_extΔV = 0。不需外界協助即可自行充滿全缸，屬於正向自發過程。',
            '(b) 雖然氣體系統最終回到原本的體積與溫度（狀態函數復原），但在壓縮過程中環境必須對氣體做正功（w > 0），且系統為了維持定溫必須把這份能量以熱的形式排入環境。系統復原了，但環境留下了「付出功、多出熱」的永久淨改變，故自由膨脹必為不可逆。',
            '(c) 以無限小壓差緩慢進行的理想可逆膨脹路徑，系統時時刻刻都在抵抗幾乎等於自身壓強的外壓，因此能對外界輸出最大功（|w_rev| > |w_irrev| = 0）。'
          ]
        }
      ]
    },
    {
      slug: 'c2-entropy-second-law',
      badge: '19-2',
      groupId: 'spontaneity-entropy-microstates',
      titleZh: '熵與熱力學第二定律',
      titleEn: 'Entropy & the Second Law of Thermodynamics',
      summaryZh: '學習定溫可逆熵變 ΔS = q_rev/T、等溫理想氣體膨脹 ΔS = nR ln(V₂/V₁)，以及宇宙總熵 ΔS_univ > 0 判準。',
      estimatedMinutes: 7,
      learnSectionId: 'ch19-c2-learn',
      practiceSectionId: 'ch19-c2-practice',
      flashcards: [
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
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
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
          id: 'c2-q2',
          question: '將 1.00 mol 冰塊（0 °C，ΔH_fus = +6.01 kJ/mol）置於 37 °C（310.15 K）的手心上融化。為什麼「同一個 6.01 kJ 熱量轉移」會讓宇宙總熵增加？',
          options: [
            { id: 'a', text: '因為冰塊吸收的熱量大於手心放出的熱量' },
            { id: 'b', text: '因為相同熱量流入低溫處（273 K）帶來的熵增，大於從高溫處（310 K）失去的熵減' },
            { id: 'c', text: '因為液態水的溫度遠高於 37 °C' },
            { id: 'd', text: '因為熱力學第一定律在此過程不適用' }
          ],
          correctId: 'b',
          explanation: '依 ΔS = q_rev/T，分母溫度愈低、熵變幅度愈大：ΔS_sys = +6010 / 273.15 = +22.0 J/K，ΔS_surr = −6010 / 310.15 = −19.4 J/K，因此 ΔS_univ = +2.6 J/K > 0。'
        },
        {
          id: 'c2-q3',
          question: '將 1.00 mol 理想氣體在定溫下由 2.00 L 可逆膨脹至 4.00 L，其系統熵變 ΔS_sys 約為何？（R = 8.314 J/mol·K，ln 2 ≈ 0.693）',
          options: [
            { id: 'a', text: '−5.76 J/K' },
            { id: 'b', text: '0 J/K' },
            { id: 'c', text: '+5.76 J/K' },
            { id: 'd', text: '+16.6 J/K' }
          ],
          correctId: 'c',
          explanation: '等溫理想氣體膨脹 ΔS_sys = nR ln(V₂/V₁) = (1.00)(8.314) ln(4.00/2.00) = 8.314 × 0.693 ≈ +5.76 J/K（膨脹使分子活動空間變大，熵為正值）。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '計算題 · 相變熵與等溫理想氣體膨脹',
          question: '（a）元素鈉（Na）的熔點為 97.8°C，莫耳熔化焓 ΔH_fus = 2.60 kJ/mol。計算 50.0 g 液態鈉（莫耳質量 22.99 g/mol）於 97.8°C 凝固成固態鈉時的系統熵變 ΔS。（b）將 0.200 mol 理想氣體於 27°C 定溫下，由體積 10.0 L 膨脹至 18.5 L，求 ΔS_sys（R = 8.314 J/mol·K）。',
          solution: [
            '(a) 先將質量換算為莫耳數：n = 50.0 g / 22.99 g·mol⁻¹ = 2.175 mol。',
            '凝固為放熱過程，q_rev = n × (−ΔH_fus) = 2.175 mol × (−2600 J/mol) = −5655 J。',
            '將溫度轉為絕對溫度：T = 97.8 + 273.15 = 370.95 K。',
            '系統熵變：ΔS = q_rev / T = −5655 J / 370.95 K ≈ −15.2 J/K（凝固使秩序提高，熵為負值）。',
            '(b) 等溫理想氣體膨脹：ΔS_sys = nR ln(V₂/V₁) = (0.200)(8.314) ln(18.5 / 10.0) = 1.663 × 0.6152 ≈ +1.02 J/K（體積增大，微觀狀態增加；此結果與溫度無關）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-microstates-boltzmann',
      badge: '19-3',
      groupId: 'spontaneity-entropy-microstates',
      titleZh: '微觀狀態與分子運動',
      titleEn: 'Microstates & Molecular Motion',
      summaryZh: '用雙燒瓶機率模型與波茲曼公式 S = k ln W 理解熵的統計本質，並認識平動、轉動與振動自由度。',
      estimatedMinutes: 6,
      learnSectionId: 'ch19-c3-learn',
      practiceSectionId: 'ch19-c3-practice',
      flashcards: [
        {
          id: 'fc-microstate',
          termZh: '微觀狀態與波茲曼公式',
          termEn: 'Microstate (W) & Boltzmann Equation',
          definition: '微觀狀態是特定瞬間所有分子的位置與動能快照；熵與微觀狀態總數 W 滿足 S = k ln W（k = 1.38 × 10⁻²³ J/K）。',
          example: '體積增大、溫度升高或分子數增加時，W 急遽上升，系統熵隨之增加。'
        },
        {
          id: 'c3-fc-2',
          termZh: '分子的三種運動自由度',
          termEn: 'Translational, Rotational & Vibrational Motion',
          definition: '分子儲存熱能的方式包含平動（整體移動）、轉動（繞軸旋轉）與振動（化學鍵伸縮彎曲）；運動模式愈多，W 與熵愈大。',
          example: '單原子 Ar(g) 只有平動；H₂O(g) 同時具有平動、轉動與振動，因此 S° 顯著高於單原子氣體。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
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
          id: 'c3-q2',
          question: '將 6 個可分辨氣體分子放入兩個體積相同且連通的燒瓶中，所有可能的微觀狀態總數為 2⁶ = 64。其中出現機率最高的巨觀分布「左 3、右 3」共有幾種微觀狀態？',
          options: [
            { id: 'a', text: '20 種（機率 31.25%）' },
            { id: 'b', text: '6 種（機率 9.38%）' },
            { id: 'c', text: '15 種（機率 23.4%）' },
            { id: 'd', text: '1 種（機率 1.56%）' }
          ],
          correctId: 'a',
          explanation: '由組合數 C(6, 3) = 6! / (3! × 3!) = 20 種微觀狀態，出現機率為 20 / 64 = 31.25%，遠高於「全擠在左瓶」的 1 / 64（1.56%）。'
        },
        {
          id: 'c3-q3',
          question: '下列關於氣體分子儲存熱能的運動方式（平動、轉動、振動）之敘述，何者正確？',
          options: [
            { id: 'a', text: '單原子氣體 Ar(g) 同時具有豐富的轉動與振動模式' },
            { id: 'b', text: '分子內的化學鍵愈多，振動自由度愈少' },
            { id: 'c', text: '固體晶格中的粒子無法進行任何振動運動' },
            { id: 'd', text: '多原子氣體分子因同時具備平動、轉動與振動，擁有較多微觀狀態 W' }
          ],
          correctId: 'd',
          explanation: '單原子 Ar(g) 不具鍵結軸，只考慮平動；多原子氣體（如 H₂O、CH₄）分子原子數愈多、振動模式愈豐富，能分配動能的微觀狀態 W 也愈龐大。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '計算題 · 雙燒瓶微觀狀態數與波茲曼熵',
          question: '已知波茲曼常數 k = 1.38 × 10⁻²³ J/K。（a）將 4 個氣體分子置於等體積的雙連通燒瓶中，計算總微觀狀態數、全部集中於左瓶的機率，以及最可能狀態（左 2、右 2）的微觀狀態數 W 與對應熵 S。（b）若分子數增加為 8 個，全部集中於左瓶的機率降為多少？（c）單一分子從單瓶（W = 1）自由膨脹到雙瓶（W = 2）時，熵變 ΔS 為何？',
          solution: [
            '(a) 每個分子都有左、右 2 種選擇，故總微觀狀態數 W_total = 2⁴ = 16。',
            '全部在左瓶只有 1 種排列（W = 1），機率 = 1 / 16 = 6.25%。',
            '「左 2、右 2」的微觀狀態數 W = C(4, 2) = 4! / (2!2!) = 6，機率 = 6 / 16 = 37.5%。',
            '對應熵：S = k ln W = (1.38 × 10⁻²³ J/K) × ln(6) = (1.38 × 10⁻²³) × 1.792 ≈ 2.47 × 10⁻²³ J/K。',
            '(b) 當 N = 8 時，全在左瓶的機率為 (1/2)⁸ = 1 / 256 ≈ 0.391%（粒子數愈多，自發不均勻的機率呈指數暴跌）。',
            '(c) ΔS = k ln(W₂ / W₁) = (1.38 × 10⁻²³) × ln(2 / 1) = (1.38 × 10⁻²³) × 0.6931 ≈ +9.57 × 10⁻²⁴ J/K。'
          ]
        }
      ]
    },
    {
      slug: 'c4-predict-entropy-third-law',
      badge: '19-4',
      groupId: 'third-law-reaction-entropy',
      titleZh: '定性預測 ΔS 與第三定律',
      titleEn: 'Predicting ΔS Sign & the Third Law',
      summaryZh: '不查表即可依據相變、溶解與氣體莫耳數變化判斷 ΔS 正負號，並認識絕對零度零點 S(0 K) = 0。',
      estimatedMinutes: 5,
      learnSectionId: 'ch19-c4-learn',
      practiceSectionId: 'ch19-c4-practice',
      flashcards: [
        {
          id: 'fc-third-law',
          termZh: '熱力學第三定律',
          termEn: 'Third Law of Thermodynamics',
          definition: '純物質的完美晶體在絕對零度（0 K）時僅有單一微觀狀態（W = 1），故其絕對熵為零：S(0 K) = 0。',
          example: '因為有明確零點，化學家得以測定所有物質在 298 K 下的絕對標準莫耳熵 S°（且純元素 S° ≠ 0）。'
        },
        {
          id: 'c4-fc-2',
          termZh: '定性預測 ΔS 正負號的三大線索',
          termEn: 'Qualitative Rules for Predicting ΔS',
          definition: '下列變化通常使 ΔS > 0：(1) 固態／液態轉變為氣態；(2) 固體熔化或溶質溶解（通常離子散開效應勝過水合層有序化）；(3) 反應後氣體莫耳數增加（Δn_gas > 0）。',
          example: 'CO₂(s) → CO₂(g) 為 ΔS > 0；Ag⁺(aq) + Cl⁻(aq) → AgCl(s) 與 4 Fe(s) + 3 O₂(g) → 2 Fe₂O₃(s) 皆為 ΔS < 0。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '不查閱熱力學表格，下列哪一個化學反應可以最明確地預測系統熵變 ΔS < 0？',
          options: [
            { id: 'a', text: 'CO₂(s) → CO₂(g)' },
            { id: 'b', text: '2 NO(g) + O₂(g) → 2 NO₂(g)' },
            { id: 'c', text: 'H₂O(l) → H₂O(g)' },
            { id: 'd', text: 'N₂(g) + O₂(g) → 2 NO(g)' }
          ],
          correctId: 'b',
          explanation: '在 2 NO(g) + O₂(g) → 2 NO₂(g) 中，氣體分子數由 3 mol 減為 2 mol（Δn_gas = −1），獨立移動自由度減少，故 ΔS < 0。選項 (d) 前後氣體莫耳數相同，ΔS 接近 0。'
        },
        {
          id: 'c4-q2',
          question: '根據熱力學第三定律，下列關於「熵的零點」與「標準莫耳熵 S°」之敘述何者正確？',
          options: [
            { id: 'a', text: '純元素在 298 K、1 atm 下的標準莫耳熵 S° 定義為 0' },
            { id: 'b', text: '任何物質在 0 °C 冰點時的絕對熵皆等於 0' },
            { id: 'c', text: '純物質的完美晶體在 0 K 時僅有一種排列方式（W = 1），故 S(0 K) = 0' },
            { id: 'd', text: '由於第三定律存在，因此所有物質的 ΔG°_f 都大於 0' }
          ],
          correctId: 'c',
          explanation: '熱力學第三定律確立了絕對零度完美晶體的零點 S(0 K) = k ln 1 = 0。因此室溫（298 K）下的純元素（如 O₂(g)、Fe(s)）具有大於 0 的絕對標準莫耳熵 S°。'
        },
        {
          id: 'c4-q3',
          question: '生物體內的細胞能將胺基酸、核苷酸組裝成高度有序的蛋白質與 DNA，使局部熵降低。此現象是否違反熱力學第二定律？',
          options: [
            { id: 'a', text: '沒有違反，因為代謝過程同時向環境釋放熱量與 CO₂、H₂O，使宇宙總熵增加' },
            { id: 'b', text: '有違反，因為生命系統不受物理熱力學定律約束' },
            { id: 'c', text: '沒有違反，因為 DNA 本身的熵其實比自由核苷酸高很多' },
            { id: 'd', text: '只有在植物行光合作用時不違反，動物細胞會違反' }
          ],
          correctId: 'a',
          explanation: '第二定律要求的是「宇宙總熵」ΔS_univ = ΔS_sys + ΔS_surr > 0，而非單一局部系統。生命體屬於開放系統，透過呼吸與代謝增加環境熵，淨結果仍滿足 ΔS_univ > 0。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '概念應用 · 定性預測 ΔS 符號與第三定律辨析',
          question: '（a）請預測下列四個過程的 ΔS 為大於 0、小於 0，或接近 0，並分別說明理由：① CO₂(s) → CO₂(g)；② Ag⁺(aq) + Cl⁻(aq) → AgCl(s)；③ N₂(g) + O₂(g) → 2 NO(g)；④ 4 Fe(s) + 3 O₂(g) → 2 Fe₂O₃(s)。（b）說明為什麼熱力學表中氧氣 O₂(g) 在 298 K 的 ΔH°_f 與 ΔG°_f 皆為 0，但 S° 卻是 +205.0 J/(mol·K) 而非 0。',
          solution: [
            '(a) ① ΔS > 0：乾冰固體直接昇華為氣體，分子體積與運動自由度劇增。',
            '② ΔS < 0：原本在溶液中自由游走的離子被鎖進整齊的 AgCl 固體晶格中，自由度下降。',
            '③ ΔS 接近 0：反應前後皆為 2 mol 雙原子氣體（Δn_gas = 0），僅微幅差異（實際值約 +24.7 J/K）。',
            '④ ΔS < 0：消耗了 3 mol 氣體分子並全部固定進固體鐵鏽中，氣體分子數大幅減少。',
            '(b) ΔH°_f 與 ΔG°_f 衡量的是「由標準狀態元素形成該物質」的相對差值，因此元素自身定義為 0；但熵有熱力學第三定律給定的絕對零點 S(0 K) = 0，O₂(g) 在 298 K 時已累積了升溫、相變與氣體運動的熵，因此 S° = 205.0 J/(mol·K) ≠ 0。'
          ]
        }
      ]
    },
    {
      slug: 'c5-reaction-entropy',
      badge: '19-5',
      groupId: 'third-law-reaction-entropy',
      titleZh: 'S–T 曲線與反應標準熵',
      titleEn: 'S–T Curves & Standard Reaction Entropy',
      summaryZh: '解讀純物質 S–T 相變垂直跳升曲線、標準莫耳熵 S° 的分子規律，並計算 ΔS°、ΔS°_surr 與 ΔS°_univ。',
      estimatedMinutes: 7,
      learnSectionId: 'ch19-c5-learn',
      practiceSectionId: 'ch19-c5-practice',
      flashcards: [
        {
          id: 'c5-fc-1',
          termZh: '標準莫耳熵 S° 的規律',
          termEn: 'Trends in Standard Molar Entropy (S°)',
          definition: '298 K、100 kPa（1 bar）下 1 mol 物質的絕對熵（單位 J/mol·K）：同物質 S°(g) > S°(l) > S°(s)；同類物質莫耳質量愈大、原子數愈多結構愈複雜，S° 愈大。',
          example: '氣態烷類系列：CH₄ (186.3) < C₂H₆ (229.6) < C₃H₈ (270.3) < C₄H₁₀ (310.1 J/mol·K)。'
        },
        {
          id: 'c5-fc-2',
          termZh: '反應標準熵與環境熵變',
          termEn: 'ΔS°_rxn and ΔS°_surr',
          definition: '反應系統熵變 ΔS° = ΣnS°(產物) − ΣmS°(反應物)；定壓下環境熵變 ΔS°_surr = −ΔH°_sys / T，放熱反應會提升環境熵。',
          example: '哈伯法合成氨 ΔS°_sys = −198.3 J/K，但因 ΔH° = −92.38 kJ，298 K 時 ΔS°_surr = +310.0 J/K，淨 ΔS°_univ = +111.7 J/K。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '觀察水在 101.3 kPa 下從 0 K 加熱至 450 K 的莫耳熵曲線（S–T 曲線），下列敘述何者正確？',
          options: [
            { id: 'a', text: '在 0 K 至 450 K 之間，熵會隨溫度平滑線性上升而無任何跳升' },
            { id: 'b', text: '273 K 熔化時的垂直跳升幅度遠大於 373 K 沸騰時的跳升幅度' },
            { id: 'c', text: '373 K 沸騰時的垂直跳升（約 +109 J/mol·K）遠大於熔化（約 +22 J/mol·K）' },
            { id: 'd', text: '液態水的斜率代表水的沸點' }
          ],
          correctId: 'c',
          explanation: '熔化只是破壞剛性晶格讓分子滑動，體積變化小（+22 J/mol·K）；沸騰時液體轉為氣體，體積暴增逾千倍、自由度劇增，因此垂直跳升幅度遠大（+109 J/mol·K）。'
        },
        {
          id: 'c5-q2',
          question: '比較 298 K 下氣態烷類 CH₄、C₂H₆、C₃H₈、C₄H₁₀ 的標準莫耳熵 S°（單位 J/mol·K），其排序與主要原因為何？',
          options: [
            { id: 'a', text: 'CH₄ > C₂H₆ > C₃H₈ > C₄H₁₀，因為分子量愈小飛得愈快' },
            { id: 'b', text: 'CH₄ < C₂H₆ < C₃H₈ < C₄H₁₀，因為原子數愈多、結構愈複雜，振動模式愈多' },
            { id: 'c', text: '四者完全相同，因為在 298 K 皆為理想氣體' },
            { id: 'd', text: '無法比較，必須先知道它們的燃燒熱' }
          ],
          correctId: 'b',
          explanation: '氣態烷類從 CH₄（5 原子，186.3）到 C₄H₁₀（14 原子，310.1 J/mol·K），分子愈複雜，鍵結伸縮與彎曲的振動模式愈多，微觀狀態數 W 隨之增大。'
        },
        {
          id: 'c5-q3',
          question: '已知 298 K 下標準莫耳熵 S°：H₂O(l) = 69.9、H₂(g) = 130.6、O₂(g) = 205.0 J/(mol·K)。計算反應 2 H₂O(l) → 2 H₂(g) + O₂(g) 的 ΔS° 為何？',
          options: [
            { id: 'a', text: '−326.4 J/K' },
            { id: 'b', text: '+139.8 J/K' },
            { id: 'c', text: '+265.7 J/K' },
            { id: 'd', text: '+326.4 J/K' }
          ],
          correctId: 'd',
          explanation: 'ΔS° = [2(130.6) + 1(205.0)] − [2(69.9)] = (261.2 + 205.0) − 139.8 = 466.2 − 139.8 = +326.4 J/K（2 mol 液體變成 3 mol 氣體，系統熵大幅增加）。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '計算題 · 哈伯法合成氨的 ΔS°、ΔS°_surr 與 ΔS°_univ',
          question: '考量哈伯法合成氨反應 N₂(g) + 3 H₂(g) → 2 NH₃(g)（298 K）。已知標準熱力學數據如下：N₂(g)（S° = 191.5 J/mol·K, ΔH°_f = 0）、H₂(g)（S° = 130.6 J/mol·K, ΔH°_f = 0）、NH₃(g)（S° = 192.5 J/mol·K, ΔH°_f = −46.19 kJ/mol）。請計算：（a）ΔH°（b）ΔS°_sys（c）ΔS°_surr（d）ΔS°_univ，並判定 298 K 下是否自發。',
          solution: [
            '(a) 反應焓：ΔH° = 2 × (−46.19) − [1(0) + 3(0)] = −92.38 kJ（放熱反應）。',
            '(b) 系統熵變：ΔS°_sys = 2(192.5) − [1(191.5) + 3(130.6)] = 385.0 − (191.5 + 391.8) = 385.0 − 583.3 = −198.3 J/K。',
            '(c) 環境熵變：ΔS°_surr = −ΔH° / T = −(−92,380 J) / 298 K = +310.0 J/K。',
            '(d) 宇宙總熵變：ΔS°_univ = ΔS°_sys + ΔS°_surr = −198.3 + 310.0 = +111.7 J/K > 0。雖然氣體莫耳數從 4 減到 2 使系統熵減，但強放熱帶來的環境熵增占了上風，因此在 298 K 時正向自發。'
          ]
        }
      ]
    },
    {
      slug: 'c6-gibbs-free-energy',
      badge: '19-6',
      groupId: 'gibbs-equilibrium-coupling',
      titleZh: '吉布斯自由能與平衡谷底',
      titleEn: 'Gibbs Free Energy & Equilibrium Minimum',
      summaryZh: '理解 G = H − TS 與最大有用功 ΔG = −w_max，從自由能谷底曲線判讀反應方向，並掌握 ΔG°_f 計算法。',
      estimatedMinutes: 6,
      learnSectionId: 'ch19-c6-learn',
      practiceSectionId: 'ch19-c6-practice',
      flashcards: [
        {
          id: 'fc-gibbs',
          termZh: '吉布斯自由能',
          termEn: 'Gibbs Free Energy (G)',
          definition: '結合焓與熵的狀態函數 G = H − TS；定溫定壓下 ΔG = ΔH − TΔS = −TΔS_univ，ΔG < 0 代表正向自發，亦等於系統可做的最大有用功（ΔG = −w_max）。',
          example: '哈伯法合成氨在 298 K 時 ΔG° = −33.3 kJ < 0，屬於正向自發。'
        },
        {
          id: 'c6-fc-2',
          termZh: '標準生成自由能 ΔG°_f 與方向規則',
          termEn: 'Standard Free Energy of Formation (ΔG°_f)',
          definition: 'ΔG° = ΣnΔG°_f(產物) − ΣmΔG°_f(反應物)；純元素在標準狀態（298 K、100 kPa）下最穩定形態的 ΔG°_f = 0。方程式逆寫 ΔG° 變號，係數乘 k 倍則 ΔG° 乘 k 倍。',
          example: '白磷最穩定標準狀態是固態，因此氣態 P₄(g) 的 ΔG°_f = +24.4 kJ/mol（不為零）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '在定溫定壓下，吉布斯自由能變 ΔG 與宇宙總熵變 ΔS_univ 之間的數學關係為何？',
          options: [
            { id: 'a', text: 'ΔG = −TΔS_univ，因此 ΔG < 0 等價於 ΔS_univ > 0（正向自發）' },
            { id: 'b', text: 'ΔG = +TΔS_univ，因此 ΔG > 0 代表正向自發' },
            { id: 'c', text: 'ΔG = ΔS_univ / T，與 ΔH 無關' },
            { id: 'd', text: '兩者互不相關，必須各自獨立測量環境熵' }
          ],
          correctId: 'a',
          explanation: '由 ΔS_univ = ΔS_sys − ΔH_sys/T 兩邊同乘 −T，即得 ΔG = ΔH − TΔS = −TΔS_univ。因為絕對溫度 T > 0，ΔG 與 ΔS_univ 正負號恰好相反。'
        },
        {
          id: 'c6-q2',
          question: '觀察化學反應「自由能 G 對反應進度」的谷底曲線圖，當系統位於平衡谷底「右側」（產物比例高於平衡比例，Q > K）時，系統會如何變化？',
          options: [
            { id: 'a', text: '正向自發生成更多產物（ΔG < 0）' },
            { id: 'b', text: '永遠卡在該位置不動，因為產物很穩定' },
            { id: 'c', text: '正向非自發（ΔG > 0），逆反應會沿斜坡自發滑回谷底' },
            { id: 'd', text: '自由能 G 會自發向上攀升直到變成純產物' }
          ],
          correctId: 'c',
          explanation: '任何系統皆自發朝自由能最低的谷底（Q = K, ΔG = 0）演化；位於右側時產物過多，故逆向分解使 G 下降才是自發方向。'
        },
        {
          id: 'c6-q3',
          question: '已知 298 K 時 N₂(g) + 3 H₂(g) → 2 NH₃(g) 的 ΔG° = −33.3 kJ。則反應 4 NH₃(g) → 2 N₂(g) + 6 H₂(g) 的 ΔG° 為何？',
          options: [
            { id: 'a', text: '−66.6 kJ' },
            { id: 'b', text: '+66.6 kJ' },
            { id: 'c', text: '+33.3 kJ' },
            { id: 'd', text: '+16.7 kJ' }
          ],
          correctId: 'b',
          explanation: '將原方程式逆寫會使 ΔG° 變號為 +33.3 kJ，再將全部係數乘以 2 倍，故 ΔG° = 2 × (+33.3) = +66.6 kJ。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '計算題 · 標準生成自由能 ΔG° 與理論最大有用功',
          question: '白磷氣體與氯氣反應合成三氯化磷：P₄(g) + 6 Cl₂(g) → 4 PCl₃(g)。已知 298 K 下 ΔG°_f：P₄(g) = +24.4 kJ/mol、Cl₂(g) = 0 kJ/mol、PCl₃(g) = −269.6 kJ/mol。（a）計算該反應在 298 K 的標準自由能變 ΔG°。（b）為什麼同為元素的 P₄(g) 之 ΔG°_f 不是 0？（c）若反應依化學計量係數完成，系統最多能對外界輸出多少有用功？',
          solution: [
            '(a) ΔG° = 4 × ΔG°_f(PCl₃(g)) − [1 × ΔG°_f(P₄(g)) + 6 × ΔG°_f(Cl₂(g))]',
            'ΔG° = 4(−269.6) − [24.4 + 0] = −1078.4 − 24.4 = −1102.8 kJ。',
            '(b) 只有元素在標準狀態（298 K、100 kPa）下「最穩定形態」的 ΔG°_f 才定義為 0。磷在室溫下最穩定形態是固態白磷，因此氣態 P₄(g) 必須加上相變所需的自由能，故 ΔG°_f = +24.4 kJ/mol ≠ 0。',
            '(c) 由 ΔG° = −w_max 可知，理論最大有用功上限為 |w_max| = 1102.8 kJ（實際裝置因摩擦與廢熱損耗，可獲得的功必然小於此上限）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-free-energy-temp',
      badge: '19-7',
      groupId: 'gibbs-equilibrium-coupling',
      titleZh: '溫度對自由能的影響',
      titleEn: 'Temperature Dependence of Free Energy',
      summaryZh: '掌握 ΔG = ΔH − TΔS 的四象限溫度判準、ΔG–T 直線斜率（−ΔS），並估算相變點與自發性轉折溫度 T = ΔH/ΔS。',
      estimatedMinutes: 7,
      learnSectionId: 'ch19-c7-learn',
      practiceSectionId: 'ch19-c7-practice',
      flashcards: [
        {
          id: 'c7-fc-1',
          termZh: 'ΔG = ΔH − TΔS 四象限判準',
          termEn: 'Four-Quadrant Spontaneity Rules',
          definition: 'ΔH < 0, ΔS > 0 → 恆自發；ΔH > 0, ΔS < 0 → 恆非自發；ΔH < 0, ΔS < 0 → 低溫自發、高溫逆轉；ΔH > 0, ΔS > 0 → 高溫自發、低溫非自發。',
          example: '臭氧分解 2 O₃ → 3 O₂ 屬於恆自發；冰熔化屬於高溫自發；哈伯法合成氨屬於低溫自發。'
        },
        {
          id: 'c7-fc-2',
          termZh: '轉折平衡溫度 T* = ΔH / ΔS',
          termEn: 'Crossover Temperature',
          definition: '當 ΔH 與 ΔS 同號時，兩股力量會隨溫度拔河；令 ΔG = 0 可求得自發性翻轉的臨界溫度 T* = ΔH / ΔS（記得將 kJ 與 J 統一單位）。',
          example: '正常沸點時 ΔG° = 0，因此可利用 T_b ≈ ΔH_vap / ΔS_vap 估算液體沸點。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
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
          id: 'c7-q2',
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
          id: 'c7-q3',
          question: '哈伯法合成氨的 ΔH° = −92.38 kJ、ΔS° = −198.3 J/K。假設兩者隨溫度變化不大，該反應在約高於哪一個溫度時會轉變為「正向非自發」（ΔG° > 0）？',
          options: [
            { id: 'a', text: '約 298 K（25 °C）' },
            { id: 'b', text: '約 373 K（100 °C）' },
            { id: 'c', text: '任何溫度下都不會逆轉' },
            { id: 'd', text: '約 466 K（193 °C）' }
          ],
          correctId: 'd',
          explanation: '令 ΔG° = 0 得 T* = ΔH° / ΔS° = (−92,380 J) / (−198.3 J/K) ≈ 466 K（約 193 °C）。因 ΔS° < 0，高於 466 K 後正值的 −TΔS° 項會勝出，使反應轉為逆向自發。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '計算題 · 溫度對自發性的轉折與沸點估算',
          question: '某定壓化學反應的 ΔH = +30.0 kJ、ΔS = +90.0 J/K（假設不隨溫度改變）。（a）在 298 K 時該反應是否自發？（b）在什麼溫度以上，該反應會轉為自發？（c）已知許多液體在正常沸點時的莫耳汽化熵皆約為 88 J/(mol·K)（特魯頓規則 Trouton’s rule）；若氯苯（C₆H₅Cl）的正常沸點為 131.8°C，請估算其 ΔH_vap。',
          solution: [
            '(a) 於 298 K 時：ΔG = ΔH − TΔS = 30.0 kJ − (298 K)(0.0900 kJ/K) = 30.0 − 26.82 = +3.18 kJ > 0，故 298 K 時為非自發。',
            '(b) 令 ΔG = 0 求平衡轉折溫度：T = ΔH / ΔS = 30,000 J / (90.0 J/K) = 333.3 K（約 60.2°C）。因 ΔS > 0，溫度高於 333.3 K 時 −TΔS 勝出，反應轉為自發。',
            '(c) 氯苯正常沸點 T_b = 131.8 + 273.15 = 404.95 K。由正常沸點 ΔG° = 0 得 ΔH_vap ≈ T_b × ΔS_vap = (404.95 K)(88 J/mol·K) ≈ 35,600 J/mol = 35.6 kJ/mol。'
          ]
        }
      ]
    },
    {
      slug: 'c8-free-energy-equilibrium',
      badge: '19-8',
      groupId: 'gibbs-equilibrium-coupling',
      titleZh: '非標準 ΔG 與平衡常數 K',
      titleEn: 'Nonstandard ΔG & Equilibrium Constant K',
      summaryZh: '連結 ΔG = ΔG° + RT ln Q 與 ΔG° = −RT ln K，比較溶解度 K_sp，並學會利用凡特荷夫作圖求 ΔH° 與 ΔS°。',
      estimatedMinutes: 8,
      learnSectionId: 'ch19-c8-learn',
      practiceSectionId: 'ch19-c8-practice',
      flashcards: [
        {
          id: 'fc-nonstandard-k',
          termZh: '非標準 ΔG 與平衡常數 K',
          termEn: 'Nonstandard ΔG & Equilibrium Constant',
          definition: '非標準條件下 ΔG = ΔG° + RT ln Q；達成平衡時（ΔG = 0, Q = K）可推得 ΔG° = −RT ln K 與 K = e^(−ΔG°/RT)。',
          example: 'ΔG° 愈負，平衡常數 K 愈大（K ≫ 1），平衡混合物越偏向產物端。'
        },
        {
          id: 'c8-fc-2',
          termZh: 'Q 與 K 的熱力學判準與 298 K 經驗法則',
          termEn: 'Q vs. K and the 5.7 kJ/mol Rule',
          definition: '將 ΔG° = −RT ln K 代入非標準式可得 ΔG = RT ln(Q/K)；298 K 下 ΔG° 每降低約 5.7 kJ/mol，平衡常數 K 就放大 10 倍。',
          example: 'Q < K 時 ln(Q/K) < 0（ΔG < 0 正向自發）；Q > K 時 ΔG > 0（逆向自發）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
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
          id: 'c8-q2',
          question: '關於非標準自由能方程式 ΔG = ΔG° + RT ln Q，下列敘述何者正確？',
          options: [
            { id: 'a', text: '當 Q = 0 時，系統處於化學平衡' },
            { id: 'b', text: '只要 ΔG° < 0，該反應在任何濃度與壓力條件下皆會正向自發' },
            { id: 'c', text: '當 Q > 1 時，ln Q > 0，因此 ΔG > ΔG°' },
            { id: 'd', text: '反應商 Q 愈大，標準自由能變 ΔG° 也跟著變大' }
          ],
          correctId: 'c',
          explanation: 'ΔG° 是定溫下的固定常數，不隨 Q 改變；平衡發生於 Q = K（ΔG = 0）。當 Q > 1 時 ln Q > 0，故 RT ln Q > 0，使 ΔG 大於 ΔG°。'
        },
        {
          id: 'c8-q3',
          question: '298 K 時，氯化鈉溶解（ΔH° = +3.6 kJ、ΔS° = +43.2 J/K、ΔG° = −9.1 kJ）與氯化銀溶解（ΔH° = +65.7 kJ、ΔS° = +34.3 J/K、ΔG° = +55.6 kJ）相比，為什麼 NaCl 易溶而 AgCl 極難溶？',
          options: [
            { id: 'a', text: '兩者熵增幅度相近，但 AgCl 拆散晶格吸熱遠大於 NaCl，熵項無法抵銷' },
            { id: 'b', text: '因為 AgCl 溶解時系統熵會大幅下降（ΔS° < 0）' },
            { id: 'c', text: '因為 NaCl 溶解是強烈放熱反應' },
            { id: 'd', text: '因為溶解度只取決於離子分子量，與 ΔG° 無關' }
          ],
          correctId: 'a',
          explanation: 'NaCl 與 AgCl 溶解的 ΔS° 皆為正且數值接近，關鍵差異在於 AgCl 的吸熱溶解焓（+65.7 kJ）遠高於 NaCl（+3.6 kJ），導致 ΔG° = +55.6 kJ > 0、K_sp ≈ 1.8 × 10⁻¹⁰。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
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
          id: 'c8-p2',
          label: '實驗設計 · 用不同溫度下的 K 剖析藥物與 DNA 結合的 ΔH° 與 ΔS°',
          question: '你在緩衝溶液中量測候選藥物與 DNA 標靶結合的平衡常數 K 隨溫度 T 的變化。（a）請從 ΔG° = −RT ln K 與 ΔG° = ΔH° − TΔS° 推導 ln K 與 1/T 的線性關係式（凡特荷夫方程式），並說明如何作圖求出 ΔH° 與 ΔS°。（b）實驗意外測得此藥物結合時 ΔH° ≈ 0，但 ΔS° 為很大的正值！請從分子層次解釋為什麼兩個大分子結合反而會「增加系統熵」。',
          solution: [
            '(a) 聯立 −RT ln K = ΔH° − TΔS°，兩邊同除以 −RT 得：ln K = (−ΔH°/R)(1/T) + (ΔS°/R)。',
            '以 ln K 為縱軸、1/T 為橫軸作圖可得直線：斜率 = −ΔH°/R（故 ΔH° = −R × 斜率），縱軸截距 = ΔS°/R（故 ΔS° = R × 截距）。',
            '(b) 雖然藥物與 DNA 結合本身看似讓兩者變整齊，但原本緊密包裹在 DNA 與藥物表面的「有序水合層水分子」與「反離子（counterions）」會在結合介面被釋放回本體溶液中，獲得大量自由移動的微觀狀態，因此整體系統熵反而大幅增加（屬於熵驅動結合，Entropy-driven binding）！'
          ]
        }
      ]
    },
    {
      slug: 'c9-coupled-reactions',
      badge: '19-9',
      groupId: 'gibbs-equilibrium-coupling',
      titleZh: '偶合反應與能量貨幣',
      titleEn: 'Coupled Reactions & Energy Currency',
      summaryZh: '運用自由能加成性將非自發反應與強自發反應偶合，解析輝銅礦煉銅、甲烷轉化與細胞 ATP 能量轉換效率。',
      estimatedMinutes: 5,
      learnSectionId: 'ch19-c9-learn',
      practiceSectionId: 'ch19-c9-practice',
      flashcards: [
        {
          id: 'fc-coupling',
          termZh: '偶合反應',
          termEn: 'Coupling Reactions',
          definition: '將非自發反應（ΔG° > 0）與強烈自發反應（ΔG° < 0）相結合，利用自由能加成性使總 ΔG° < 0，進而驅動原本無法自發的變化。',
          example: '細胞藉 ATP 水解（−30.5 kJ/mol）驅動生物分子合成；工業藉硫燃燒驅動 Cu₂S 煉銅。'
        },
        {
          id: 'c9-fc-2',
          termZh: 'ATP／ADP 細胞能量貨幣',
          termEn: 'ATP/ADP Energy Currency',
          definition: '細胞先藉葡萄糖完全氧化（ΔG° = −2880 kJ/mol）將 ADP 磷酸化為 ATP（每次 +30.5 kJ/mol），再藉 ATP 水解釋出 −30.5 kJ/mol 驅動吸能的生物合成；真實效率約 34%（約 30–32 mol ATP）。',
          example: '未轉化成 ATP 的其餘自由能會以熱能散失，幫助恆溫動物維持體溫。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '工業冶煉輝銅礦時，將非自發反應 Cu₂S(s) → 2 Cu(s) + S(s)（ΔG° = +86.2 kJ）與硫燃燒 S(s) + O₂(g) → SO₂(g)（ΔG° = −300.4 kJ）相偶合。淨反應的 ΔG° 為何？',
          options: [
            { id: 'a', text: '+386.6 kJ' },
            { id: 'b', text: '−214.2 kJ' },
            { id: 'c', text: '−300.4 kJ' },
            { id: 'd', text: '+86.2 kJ' }
          ],
          correctId: 'b',
          explanation: '自由能為狀態函數具加成性，淨反應 Cu₂S(s) + O₂(g) → 2 Cu(s) + SO₂(g) 的 ΔG°_net = +86.2 + (−300.4) = −214.2 kJ < 0，成為強烈自發反應。'
        },
        {
          id: 'c9-q2',
          question: '細胞內某個生物合成步驟的 ΔG° = +45.0 kJ/mol。若要與 ATP 水解（ATP + H₂O → ADP + Pᵢ，ΔG° = −30.5 kJ/mol）偶合使其成為自發反應，至少需要水解幾莫耳 ATP？',
          options: [
            { id: 'a', text: '0.5 mol ATP' },
            { id: 'b', text: '1 mol ATP' },
            { id: 'c', text: '2 mol ATP' },
            { id: 'd', text: '3 mol ATP 仍不足夠' }
          ],
          correctId: 'c',
          explanation: '1 mol ATP 時淨 ΔG° = +45.0 − 30.5 = +14.5 kJ > 0（仍非自發）；2 mol ATP 時淨 ΔG° = +45.0 + 2(−30.5) = −16.0 kJ < 0，即可順利驅動。'
        },
        {
          id: 'c9-q3',
          question: '石化工業中將甲烷脫氫轉為乙烷 2 CH₄(g) → C₂H₆(g) + H₂(g)（ΔG° = +68.7 kJ）導入適量氧氣，與 H₂(g) + ½ O₂(g) → H₂O(g)（ΔG° = −228.6 kJ）偶合。關於淨反應的敘述何者正確？',
          options: [
            { id: 'a', text: '淨反應為 2 CH₄(g) + ½ O₂(g) → C₂H₆(g) + H₂O(g)，ΔG° = −159.9 kJ' },
            { id: 'b', text: '淨反應仍為非自發，ΔG° = +159.9 kJ' },
            { id: 'c', text: '反應前後不需共用任何中間物（如 H₂）即可直接相抵' },
            { id: 'd', text: '導入氧氣僅提高反應速率，不改變整體反應的 ΔG°' }
          ],
          correctId: 'a',
          explanation: '兩式相加消去中間產物 H₂(g)，得淨反應 2 CH₄(g) + ½ O₂(g) → C₂H₆(g) + H₂O(g)，其 ΔG° = +68.7 + (−228.6) = −159.9 kJ < 0，改變了熱力學自發性。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '計算題 · 細胞能量貨幣 ATP 效率與偶合驅動',
          question: '已知完全氧化 1 mol 葡萄糖（C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O）的 ΔG° = −2880 kJ；將 1 mol ADP 合成為 ATP 需 ΔG° = +30.5 kJ（水解為 −30.5 kJ/mol）。（a）若轉換效率為 100%，理論上最多可完整合成幾莫耳 ATP？（b）真實細胞的能量捕獲效率約為 34%，大約產生幾莫耳 ATP？其餘能量去哪裡了？（c）若某前驅物合成麩醯胺酸的步驟 ΔG° = +14.2 kJ/mol，驗證偶合 1 mol ATP 水解後的淨 ΔG° 與自發性。',
          solution: [
            '(a) 理論比值 = |−2880 kJ| / 30.5 kJ·mol⁻¹ = 94.43 mol，因此理論上限最多可完整合成 94 mol ATP。',
            '(b) 真實細胞產量 ≈ 94.43 × 0.34 ≈ 32 mol ATP（文獻典型值約 30–32 mol ATP）。其餘未被化學鍵捕獲的能量以熱能形式釋放至環境，維持恆溫動物的體溫並增加宇宙總熵。',
            '(c) 偶合 1 mol ATP 水解：ΔG°_net = +14.2 + (−30.5) = −16.3 kJ/mol < 0，淨反應轉為自發，得以驅動生物合成進行。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch19-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '關於熱力學自發過程的敘述，下列哪一項最正確？',
      options: [
        { id: 'a', text: '所有自發化學反應都必然迅速進行且伴隨放熱' },
        { id: 'b', text: '任何真實自發過程皆為不可逆，若要讓系統復原必會在環境留下淨改變' },
        { id: 'c', text: '只要外加催化劑，就能讓非自發反應（ΔG > 0）變成自發反應' },
        { id: 'd', text: '自發過程的逆反應在完全相同的條件下也一定自發' }
      ],
      correctId: 'b',
      explanation: '自發性與速率無關，也未必放熱（如室溫冰塊吸熱融化）；催化劑不改變 ΔG；逆過程必為非自發。所有真實自發過程皆不可逆。'
    },
    {
      id: 'rev-q2',
      question: '某化學反應在 298 K、定壓下的 ΔH° = −119.2 kJ、ΔS°_sys = −200.0 J/K。則該反應的環境熵變 ΔS°_surr 與宇宙總熵變 ΔS°_univ 分別為何？',
      options: [
        { id: 'a', text: 'ΔS°_surr = −400.0 J/K、ΔS°_univ = −600.0 J/K（非自發）' },
        { id: 'b', text: 'ΔS°_surr = +200.0 J/K、ΔS°_univ = 0 J/K（平衡）' },
        { id: 'c', text: 'ΔS°_surr = +400.0 J/K、ΔS°_univ = +200.0 J/K（自發）' },
        { id: 'd', text: 'ΔS°_surr = +119.2 J/K、ΔS°_univ = −80.8 J/K（非自發）' }
      ],
      correctId: 'c',
      explanation: 'ΔS°_surr = −ΔH° / T = −(−119,200 J) / 298 K = +400.0 J/K；宇宙總熵 ΔS°_univ = −200.0 + 400.0 = +200.0 J/K > 0，故在 298 K 下正向自發。'
    },
    {
      id: 'rev-q3',
      question: '根據波茲曼公式 S = k ln W，若某孤立系統的微觀狀態數由 W₁ 增加為 W₂ = e² W₁（e 為自然對數底數），系統熵變 ΔS 為何？',
      options: [
        { id: 'a', text: 'ΔS = 2k' },
        { id: 'b', text: 'ΔS = e²k' },
        { id: 'c', text: 'ΔS = −2k' },
        { id: 'd', text: 'ΔS = k ln 2' }
      ],
      correctId: 'a',
      explanation: 'ΔS = k ln(W₂ / W₁) = k ln(e²) = 2k。'
    },
    {
      id: 'rev-q4',
      question: '在 298 K、標準狀態下，將下列四種物質的標準莫耳熵 S°（每莫耳）由「小到大」排列，何者正確？',
      options: [
        { id: 'a', text: 'C₄H₁₀(g) < Ar(g) < H₂O(l) < NaCl(s)' },
        { id: 'b', text: 'NaCl(s) < H₂O(l) < Ar(g) < C₄H₁₀(g)' },
        { id: 'c', text: 'H₂O(l) < NaCl(s) < C₄H₁₀(g) < Ar(g)' },
        { id: 'd', text: 'Ar(g) < NaCl(s) < H₂O(l) < C₄H₁₀(g)' }
      ],
      correctId: 'b',
      explanation: '通常 S°(s) < S°(l) < S°(g)；同為氣體時，複雜的多原子分子 C₄H₁₀（14 原子，具備大量轉動與振動模式）的 S° 遠大於單原子 Ar。'
    },
    {
      id: 'rev-q5',
      question: '氮氣與氧氣生成一氧化氮：N₂(g) + O₂(g) → 2 NO(g)。已知 ΔH° = +180.7 kJ、ΔS° = +24.7 J/K，則在 298 K 下 ΔG° 約為何？',
      options: [
        { id: 'a', text: '+173.3 kJ（非自發）' },
        { id: 'b', text: '+188.1 kJ（非自發）' },
        { id: 'c', text: '−173.3 kJ（自發）' },
        { id: 'd', text: '−7.4 kJ（自發）' }
      ],
      correctId: 'a',
      explanation: 'ΔG° = ΔH° − TΔS° = 180.7 kJ − (298 K)(0.0247 kJ/K) = 180.7 − 7.36 ≈ +173.3 kJ > 0，故室溫空氣中不會自發大量生成 NO。'
    },
    {
      id: 'rev-q6',
      question: '某吸熱反應伴隨系統熵增加（ΔH > 0、ΔS > 0）。若以 ΔG 為縱軸、絕對溫度 T 為橫軸作圖，這條直線具有什麼特徵？',
      options: [
        { id: 'a', text: '斜率為正（+ΔS），低溫自發、高溫非自發' },
        { id: 'b', text: '斜率為負（−ΔS），低溫非自發、高溫自發' },
        { id: 'c', text: '為一條水平直線，永遠位於 ΔG < 0 區域' },
        { id: 'd', text: '斜率為負，但永遠不會穿過 ΔG = 0 的橫軸' }
      ],
      correctId: 'b',
      explanation: '將 ΔG = (−ΔS)T + ΔH 視為直線 y = mx + b，斜率為 −ΔS < 0，截距 ΔH > 0，因此低溫時 ΔG > 0，溫度超過 T* = ΔH/ΔS 後穿過零點轉為自發（ΔG < 0）。'
    },
    {
      id: 'rev-q7',
      question: '四氯化碳（CCl₄）的莫耳汽化焓 ΔH°_vap = +32.6 kJ/mol、莫耳汽化熵 ΔS°_vap = +95.0 J/(mol·K)。利用正常沸點 ΔG° = 0 的條件，估算其正常沸點約為何？',
      options: [
        { id: 'a', text: '約 298 K（25 °C）' },
        { id: 'b', text: '約 343 K（70 °C）' },
        { id: 'c', text: '約 373 K（100 °C）' },
        { id: 'd', text: '約 450 K（177 °C）' }
      ],
      correctId: 'b',
      explanation: 'T_b ≈ ΔH°_vap / ΔS°_vap = 32,600 J·mol⁻¹ / 95.0 J·mol⁻¹·K⁻¹ ≈ 343 K（約 70 °C，接近實驗正常沸點 76.5 °C）。'
    },
    {
      id: 'rev-q8',
      question: '在 298 K 下，ΔG° 每改變約 5.70 kJ/mol，平衡常數 K 就相差 10 倍。若某反應於 298 K 時 ΔG° = −11.4 kJ/mol，則其平衡常數 K 最接近下列何者？',
      options: [
        { id: 'a', text: 'K ≈ 0.01' },
        { id: 'b', text: 'K ≈ 2.0' },
        { id: 'c', text: 'K ≈ 100' },
        { id: 'd', text: 'K ≈ 10⁴' }
      ],
      correctId: 'c',
      explanation: 'log₁₀(K) = −ΔG° / (2.303 RT) ≈ −(−11.4) / 5.70 = +2.00，因此 K ≈ 10² = 100（產物占優）。'
    },
    {
      id: 'rev-q9',
      question: '將凡特荷夫方程式寫成 ln K = (−ΔH°/R)(1/T) + (ΔS°/R)，針對一個「吸熱反應（ΔH° > 0）」，以 ln K 對 1/T 作圖並升高溫度時，會觀察到什麼趨勢？',
      options: [
        { id: 'a', text: '直線斜率為負；溫度升高時 K 變大' },
        { id: 'b', text: '直線斜率為正；溫度升高時 K 變小' },
        { id: 'c', text: '直線斜率為負；溫度升高時 K 變小' },
        { id: 'd', text: '直線斜率為正；溫度升高時 K 變大' }
      ],
      correctId: 'a',
      explanation: 'ΔH° > 0 時，斜率 −ΔH°/R < 0。當溫度 T 升高，1/T 變小，負斜率直線上的 ln K 隨之上升，故平衡常數 K 變大（與勒沙特列原理完全一致）。'
    },
    {
      id: 'rev-q10',
      question: '在定溫定壓下，已知目標反應 A → B 的 ΔG° = +40.0 kJ，另一個可與之偶合的驅動反應 C → D 的 ΔG° = −25.0 kJ。為了讓整體偶合反應變成自發，最少需要將幾莫耳的 C → D 與 1 mol 的 A → B 偶合？',
      options: [
        { id: 'a', text: '1 mol（淨 ΔG° = +15.0 kJ）' },
        { id: 'b', text: '2 mol（淨 ΔG° = −10.0 kJ）' },
        { id: 'c', text: '3 mol（淨 ΔG° = −35.0 kJ）' },
        { id: 'd', text: '無論幾莫耳都無法使 A → B 變成自發' }
      ],
      correctId: 'b',
      explanation: '利用自由能的加成性與係數倍數規則：1 mol 時為 +40.0 − 25.0 = +15.0 kJ > 0；2 mol 時為 +40.0 + 2(−25.0) = −10.0 kJ < 0，即可使淨反應轉為自發。'
    }
  ]
}
