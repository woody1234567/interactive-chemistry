import type { ChapterConceptMap } from './types'

export const CH08_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 8,
  chapterKey: 'ch08',
  partLabel: 'Part II · Atomic Structure & Bonding · Chapter 8',
  titleZh: '化學鍵結的基本概念',
  subtitleEn: 'Basic Concepts of Chemical Bonding',
  introStory:
    '從廚房裡一把堅硬的不鏽鋼湯匙、舀起的食鹽結晶，到杯中自由流動的純水，日常物質的性質差異全來自原子外層價電子的鍵結方式。本章帶你掌握離子鍵、共價鍵與金屬鍵的核心機制，學會用路易斯結構、形式電荷與共振模型描繪分子，並透過波恩–哈伯循環與平均鍵能估算化學反應的能量變化。',
  groups: [
    {
      id: 'lewis-ionic',
      labelZh: '一、路易斯符號與離子鍵',
      labelEn: 'Lewis Symbols & Ionic Bonding',
      descriptionZh: '認識三大化學鍵、價電子與八隅體規則，理解離子晶格的庫侖穩定性與波恩–哈伯熱化學循環。',
      color: 'teal'
    },
    {
      id: 'covalent-resonance',
      labelZh: '二、共價鍵、極性與共振',
      labelEn: 'Covalent Bonding, Polarity & Resonance',
      descriptionZh: '探索共價單／雙／參鍵、電負度與偶極矩，熟練路易斯結構五步驟、形式電荷篩選與共振混成體。',
      color: 'amber'
    },
    {
      id: 'exceptions-bond-energy',
      labelZh: '三、八隅體例外與鍵能',
      labelEn: 'Octet Exceptions & Bond Energies',
      descriptionZh: '釐清自由基、缺電子與超價分子的適用邊界，並運用平均鍵能與鍵長關係估算氣相反應焓。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-lewis-symbols',
      badge: '8-1',
      groupId: 'lewis-ionic',
      titleZh: '三大化學鍵與路易斯點符號',
      titleEn: 'Chemical Bonds & Lewis Electron-Dot Symbols',
      summaryZh: '比較離子鍵、共價鍵與金屬鍵的微觀結構及巨觀性質，學會繪製主族元素的路易斯點符號與判斷八隅體傾向。',
      estimatedMinutes: 6,
      learnSectionId: 'ch08-c1-learn',
      practiceSectionId: 'ch08-c1-practice',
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
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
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
          id: 'c1-q2',
          question: '硫原子（S，第 16 族，電子組態 [Ne]3s²3p⁴）的路易斯電子點符號應如何排列？',
          options: [
            { id: 'a', text: '4 個未成對單點（共 4 個價電子）' },
            { id: 'b', text: '3 對成對圓點（共 6 個價電子）' },
            { id: 'c', text: '2 對成對圓點與 2 個單點（共 6 個價電子）' },
            { id: 'd', text: '4 對成對圓點（共 8 個價電子）' }
          ],
          correctId: 'c',
          explanation: '第 16 族主族元素有 6 個價電子；路易斯點符號先在四個方位各放 1 點（共 4 點），多出的 2 點再與原有單點成對，因此呈現 2 對成對點與 2 個單點。'
        },
        {
          id: 'c1-q3',
          question: '關於不鏽鋼湯匙中的鐵（金屬鍵）在日常表現出延展性、金屬光澤與良好導電性，最合理的微觀解釋為何？',
          options: [
            { id: 'a', text: '鐵原子彼此形成獨立的雙原子分子' },
            { id: 'b', text: '鐵原子將外層電子完全轉移給水分子形成離子晶格' },
            { id: 'c', text: '外層價電子離域形成可在整個晶體內自由流動的「電子海」' },
            { id: 'd', text: '鐵原子之間僅靠微弱的分子間偶極吸引力維持形狀' }
          ],
          correctId: 'c',
          explanation: '金屬鍵中金屬原子的外層電子脫離單一原子核束縛，形成可自由移動的「電子海（Sea of Electrons）」，因此具備導電、導熱、光澤與延展性。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '概念應用 · 路易斯點符號與八隅體趨勢比較',
          question: '請分別指出 Li（第 1 族）、C（第 14 族）、O（第 16 族）、S（第 16 族）與 Cl（第 17 族）的價電子數、路易斯點符號排布方式（成對點數與單點數），並預測它們達成八隅體（或 Li 的 He 組態）時最常見的離子或共價鍵數。',
          solution: [
            '1. Li：價電子 1 個 → 1 個單點；傾向失去 1 個電子形成 Li⁺（達 He 穩定組態，2e⁻）。',
            '2. C：價電子 4 個 → 四面各放 1 個單點（4 個單點、0 對）；傾向共用 4 對電子形成 4 個共價鍵以達八隅體。',
            '3. O 與 S：皆為第 16 族，價電子 6 個 → 2 對成對點與 2 個單點；傾向獲得 2 個電子形成 O²⁻、S²⁻，或在共價化合物中形成 2 個共價鍵（S 因屬第 3 週期亦可擴張至超價化合物）。',
            '4. Cl：價電子 7 個 → 3 對成對點與 1 個單點；傾向獲得 1 個電子形成 Cl⁻ 或形成 1 個共價單鍵以達 Ar 八隅體。'
          ]
        }
      ]
    },
    {
      slug: 'c2-ionic-lattice',
      badge: '8-2',
      groupId: 'lewis-ionic',
      titleZh: '離子鍵、晶格能與離子組態',
      titleEn: 'Ionic Bonding, Lattice Energy & Ion Configurations',
      summaryZh: '用庫侖定律定量理解離子電荷與核間距如何主導晶格能，並掌握過渡金屬「先失 ns」的離子電子組態規則。',
      estimatedMinutes: 7,
      learnSectionId: 'ch08-c2-learn',
      practiceSectionId: 'ch08-c2-practice',
      flashcards: [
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
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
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
          id: 'c2-q2',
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
          id: 'c2-q3',
          question: '比較 NaF、NaCl、NaBr 與 NaI 四種鈉的鹵化物，隨著陰離子半徑由 F⁻ 增大至 I⁻，其晶格能會如何變化？原因為何？',
          options: [
            { id: 'a', text: '逐漸增大，因為離子質量愈大吸引力愈強' },
            { id: 'b', text: '逐漸減小，因為離子電荷相同但核間距 d 增大使靜電引力減弱' },
            { id: 'c', text: '完全相同，因為所有化合物都是 1+/1− 電荷' },
            { id: 'd', text: '先增後減，因為 Br⁻ 半徑最接近 Na⁺' }
          ],
          correctId: 'b',
          explanation: '由庫侖定律 Eₑₗ = κQ₁Q₂ / d，電荷乘積同為 1 時，距離 d 愈大吸引力愈弱。從 NaF（231 pm, 910 kJ/mol）到 NaI（324 pm, 682 kJ/mol），晶格能依序遞減。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '定量與趨勢分析 · 晶格能排序與離子電子組態',
          question: '(a) 運用庫侖定律，將 MgO、CaO、LiF、NaCl、CsCl 五種固體依晶格能由大到小排列（已知正負離子電荷乘積與週期表位置）。(b) 寫出 Fe³⁺（中性 Fe 為 [Ar]3d⁶4s²）、Ag⁺（中性 Ag 為 [Kr]4d¹⁰5s¹）與 Al³⁺（中性 Al 為 [Ne]3s²3p¹）的離子電子組態，並說明何者具備鈍氣八隅體組態。',
          solution: [
            '(a) 先比較電荷乘積 |Q₁Q₂|：MgO 與 CaO 皆為 2+/2−（|Q₁Q₂| = 4），遠高於 LiF、NaCl、CsCl 的 1+/1−（|Q₁Q₂| = 1）。',
            '電荷相同時比離子半徑（距離 d 愈短，晶格能愈大）：Mg²⁺ < Ca²⁺，故 MgO（3795 kJ/mol）> CaO（3414 kJ/mol）；單價鹵化物中半徑 Li⁺ < Na⁺ < Cs⁺ 且 F⁻ < Cl⁻，故 LiF（1030 kJ/mol）> NaCl（788 kJ/mol）> CsCl（657 kJ/mol）。',
            '綜合排序（由大到小）：MgO > CaO > LiF > NaCl > CsCl。',
            '(b) Fe³⁺：先移去 4s² 再移去 1 個 3d 電子，得 [Ar]3d⁵（非鈍氣組態，具半填滿 d 副殼層）。',
            'Ag⁺：先移去外層 5s¹，得 [Kr]4d¹⁰（非鈍氣組態，保留全填滿 4d¹⁰）。',
            'Al³⁺：移去 3s²3p¹ 三個價電子，得 [Ne]（唯一具備鈍氣八隅體組態的離子）。'
          ]
        }
      ]
    },
    {
      slug: 'c3-born-haber',
      badge: '8-3',
      groupId: 'lewis-ionic',
      titleZh: '波恩–哈伯循環',
      titleEn: 'Born–Haber Cycle',
      summaryZh: '運用黑斯定律將離子固體生成拆解為昇華、解離、游離、電子親和力與晶格形成等步驟，間接推算晶格能與預測化合物穩定性。',
      estimatedMinutes: 7,
      learnSectionId: 'ch08-c3-learn',
      practiceSectionId: 'ch08-c3-practice',
      flashcards: [
        {
          id: 'fc-born-haber',
          termZh: '波恩–哈伯循環',
          termEn: 'Born–Haber Cycle',
          definition: '運用黑斯定律將離子固體的生成拆解為昇華、解離、游離、電子親和力與晶格形成等步驟的熱化學循環，用來間接推算晶格能。',
          example: '透過 NaCl 的波恩–哈伯循環可知，巨大的晶格放熱（−788 kJ/mol）是彌補鈉游離能吸熱的關鍵。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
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
          id: 'c3-q2',
          question: '已知固態氯化鉀 KCl(s) 的數據：昇華焓 ΔH°f[K(g)] = +89 kJ/mol、解離焓 ΔH°f[Cl(g)] = +122 kJ/mol、第一游離能 I₁(K) = +419 kJ/mol、電子親和力 EA(Cl) = −349 kJ/mol、標準生成焓 ΔH°f[KCl(s)] = −420 kJ/mol。試求 KCl(s) 的晶格能 ΔH_lattice 為何？',
          options: [
            { id: 'a', text: '+139 kJ/mol' },
            { id: 'b', text: '+701 kJ/mol' },
            { id: 'c', text: '+840 kJ/mol' },
            { id: 'd', text: '+1050 kJ/mol' }
          ],
          correctId: 'b',
          explanation: '依波恩–哈伯循環：ΔH_lattice = ΔH_sub + ΔH_diss + I₁(K) + EA(Cl) − ΔH°f[KCl(s)] = 89 + 122 + 419 + (−349) − (−420) = 281 + 420 = +701 kJ/mol。'
        },
        {
          id: 'c3-q3',
          question: '即使假想化合物 NaCl₂(s) 擁有比照 MgCl₂ 的高晶格能（釋放 −2526 kJ/mol），自然界依然絕不形成 NaCl₂(s)，根本原因為何？',
          options: [
            { id: 'a', text: '氯原子無法接受兩個電子' },
            { id: 'b', text: 'Na⁺ 已具穩定 [Ne] 內層組態，拔出第二個電子的第二游離能 I₂ 高達 +4562 kJ/mol，遠超晶格放熱所能彌補' },
            { id: 'c', text: '金屬鈉無法昇華成氣態原子' },
            { id: 'd', text: 'Na²⁺ 的離子半徑比 Cl⁻ 大得多，無法排成晶格' }
          ],
          correctId: 'b',
          explanation: '破壞 Na⁺ 的內層 [Ne] 殼層需要 I₁ + I₂ = +5058 kJ/mol 的巨額能量（光 I₂ 就達 +4562 kJ/mol），使整體 ΔH°f 高達 +2186 kJ/mol（極度吸熱），故熱力學禁止形成 NaCl₂。'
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
        }
      ]
    },
    {
      slug: 'c4-covalent-bonds',
      badge: '8-4',
      groupId: 'covalent-resonance',
      titleZh: '共價鍵與單／雙／參鍵',
      titleEn: 'Covalent Bonding & Multiple Bonds',
      summaryZh: '理解電子雲集中於兩核之間的共價吸引機制，區分鍵結電子對與孤對電子，並掌握多重鍵如何縮短鍵長。',
      estimatedMinutes: 6,
      learnSectionId: 'ch08-c4-learn',
      practiceSectionId: 'ch08-c4-practice',
      flashcards: [
        {
          id: 'fc-covalent',
          termZh: '共價鍵與孤對電子',
          termEn: 'Covalent Bond & Lone Pair',
          definition: '兩個原子藉由共用一對或多對電子使電子密度集中在兩核之間而形成的化學鍵；未參與成鍵的價電子對稱為孤對電子（非鍵結電子對）。',
          example: 'NH₃ 分子中氮原子形成 3 根 N–H 單鍵（3 對鍵結對），並保有 1 對孤對電子。'
        },
        {
          id: 'fc-multiple-bonds',
          termZh: '單鍵、雙鍵與參鍵',
          termEn: 'Single, Double & Triple Bonds',
          definition: '兩原子間共用 1 對、2 對或 3 對電子所形成的共價鍵，分別對應鍵級 1、2、3；共用電子對愈多，原子核被拉得愈近，鍵長愈短且鍵能愈強。',
          example: '氮–氮鍵長由單鍵 N–N（147 pm）→ 雙鍵 N=N（124 pm）→ 參鍵 N≡N（110 pm）顯著縮短。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '兩顆氫原子（H）形成穩定共價分子 H₂ 時，其平衡核間距約為 74 pm。若將兩核硬擠到 45 pm，系統能量為何急劇升高？',
          options: [
            { id: 'a', text: '電子全部逃逸變成游離態' },
            { id: 'b', text: '兩個帶正電的原子核距離過近，核–核靜電排斥力壓過電子雲吸引力' },
            { id: 'c', text: '氫原子間形成了過多的孤對電子' },
            { id: 'd', text: '共用電子對質量突然增加' }
          ],
          correctId: 'b',
          explanation: '最佳鍵長（74 pm）是核–電子吸引與核–核（及電子–電子）排斥達成平衡的能量最低點；距離過近時，正電原子核之間的排斥力急劇飆升，使分子不穩定。'
        },
        {
          id: 'c4-q2',
          question: '在符合八隅體規則的二氧化碳（CO₂，::O=C=O::）分子中，總共含有幾對「鍵結電子對」與幾對「孤對電子」？',
          options: [
            { id: 'a', text: '2 對鍵結電子對、6 對孤對電子' },
            { id: 'b', text: '4 對鍵結電子對、4 對孤對電子' },
            { id: 'c', text: '4 對鍵結電子對、2 對孤對電子' },
            { id: 'd', text: '3 對鍵結電子對、5 對孤對電子' }
          ],
          correctId: 'b',
          explanation: 'CO₂ 有兩根 C=O 雙鍵（每根雙鍵含 2 對鍵結對），共 4 對鍵結電子對（8e⁻）；兩顆氧原子各保有 2 對孤對電子，共 4 對孤對電子（8e⁻），合計 16 個價電子。'
        },
        {
          id: 'c4-q3',
          question: '關於 N–N 單鍵（147 pm）、N=N 雙鍵（124 pm）與 N≡N 參鍵（110 pm）的比較，下列敘述何者正確？',
          options: [
            { id: 'a', text: '共用電子對愈多，鍵長愈短且打斷所需能量愈大' },
            { id: 'b', text: '雙鍵比單鍵多共用電子，因此兩原子核會被推得更遠' },
            { id: 'c', text: 'N≡N 參鍵是空氣中氮氣極度活潑、易於燃燒的主要原因' },
            { id: 'd', text: '三種氮–氮鍵的鍵級完全相同' }
          ],
          correctId: 'a',
          explanation: '鍵級由 1 → 2 → 3 增加時，核間電子雲密度升高，把兩顆氮核拉得更近（147 → 124 → 110 pm），也使鍵能大幅提升（N≡N 高達 941 kJ/mol），故氮氣極不活潑。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '結構盤點 · 共價多重鍵與孤對電子分析',
          question: '請針對 Cl₂、NH₃、CO₂、N₂ 與 C₂H₂（乙炔）五種分子：(a) 列出各分子的總價電子數、鍵結電子對數與孤對電子對數；(b) 解釋為何 N₂ 僅有 10 個價電子卻能達成兩原子皆滿足八隅體，且鍵長（110 pm）遠短於一般 N–N 單鍵（147 pm）。',
          solution: [
            '(a) 總價電子與電子對分配（1 對 = 2e⁻）：',
            '• Cl₂（14e⁻）：1 根單鍵 → 鍵結對 1 對，孤對 6 對（每顆 Cl 各 3 對）。',
            '• NH₃（8e⁻）：3 根 N–H 單鍵 → 鍵結對 3 對，孤對 1 對（位於 N 上）。',
            '• CO₂（16e⁻）：2 根 C=O 雙鍵 → 鍵結對 4 對，孤對 4 對（每顆 O 各 2 對）。',
            '• N₂（10e⁻）：1 根 N≡N 參鍵 → 鍵結對 3 對，孤對 2 對（每顆 N 各 1 對）。',
            '• C₂H₂（10e⁻）：2 根 C–H 單鍵 + 1 根 C≡C 參鍵 → 鍵結對 5 對，孤對 0 對。',
            '(b) 每顆 N 原有 5 個價電子（缺 3 個達八隅體），兩顆 N 各拿出 3 個電子共用形成參鍵（鍵級 3，6 個共用電子），同時各自保留 1 對孤對（2e⁻），使兩者皆擁有 6 + 2 = 8 個電子。三對共用電子使核間負電密度大增，將兩顆氮核緊密拉近至 110 pm（遠短於單鍵的 147 pm）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-polarity-dipole',
      badge: '8-5',
      groupId: 'covalent-resonance',
      titleZh: '電負度、鍵極性與偶極矩',
      titleEn: 'Electronegativity, Bond Polarity & Dipole Moments',
      summaryZh: '掌握鮑林電負度趨勢與鍵極性光譜，學會以 μ = Qr 換算偶極矩與有效部分電荷，並辨識高氧化態金屬的共價性。',
      estimatedMinutes: 7,
      learnSectionId: 'ch08-c5-learn',
      practiceSectionId: 'ch08-c5-practice',
      flashcards: [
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
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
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
          id: 'c5-q2',
          question: '已知電負度：C = 2.5、O = 3.5、F = 4.0、H = 2.1。在 C–O 鍵中，偶極箭頭應指向何方？該鍵屬於何種類型？',
          options: [
            { id: 'a', text: '指向 C，非極性共價鍵（ΔEN = 1.0）' },
            { id: 'b', text: '指向 O，極性共價鍵（ΔEN = 1.0）' },
            { id: 'c', text: '指向 O，純離子鍵（ΔEN = 1.0）' },
            { id: 'd', text: '無方向性，因為兩者皆為第 2 週期非金屬' }
          ],
          correctId: 'b',
          explanation: 'ΔEN = 3.5 − 2.5 = 1.0，落在極性共價鍵範圍（0.4 < ΔEN ≤ 2.0）；偶極箭頭由較正的 δ+（C）指向電負度較高的 δ−（O）。'
        },
        {
          id: 'c5-q3',
          question: '氧化錳(II) MnO（熔點 1842 °C）是綠色離子固體，但七氧化二錳 Mn₂O₇（凝固點 5.9 °C）卻是綠色分子液體；室溫下 SnCl₄ 亦為液體。這說明什麼原則？',
          options: [
            { id: 'a', text: '所有含有氧或氯的化合物在室溫下必為液體' },
            { id: 'b', text: '只要包含金屬與非金屬，就一定是典型的離子固體' },
            { id: 'c', text: '金屬處於高氧化態（約 +4 以上）時極化力增強，共價鍵成分會顯著主導' },
            { id: 'd', text: '錳屬於非金屬元素，因此 Mn₂O₇ 是純共價液體' }
          ],
          correctId: 'c',
          explanation: '化學鍵是一個連續光譜；高氧化態金屬離子電荷高、半徑小，強烈拉扯周圍陰離子的電子雲，使鍵結高度極化並轉呈明顯的共價分子特性。'
        }
      ],
      problems: [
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
        }
      ]
    },
    {
      slug: 'c6-lewis-formal-charge',
      badge: '8-6',
      groupId: 'covalent-resonance',
      titleZh: '路易斯結構與形式電荷',
      titleEn: 'Lewis Structures & Formal Charge',
      summaryZh: '熟練五步驟繪製分子與離子的路易斯結構，並以形式電荷規則篩選出最合理的主導結構，釐清形式電荷、氧化數與實際部分電荷的差異。',
      estimatedMinutes: 8,
      learnSectionId: 'ch08-c6-learn',
      practiceSectionId: 'ch08-c6-practice',
      flashcards: [
        {
          id: 'fc-formal-charge',
          termZh: '形式電荷',
          termEn: 'Formal Charge (FC)',
          definition: '假設共價鍵電子完全平分時，原子在路易斯結構中呈現的帳面電荷：FC = 價電子數 − ½(鍵結電子數) − 非鍵結電子數。用於篩選主導路易斯結構。',
          example: '在 CO₂ 中，O=C=O 的三原子形式電荷皆為 0，明顯優於形式電荷為 −1, 0, +1 的單參鍵畫法。'
        },
        {
          id: 'fc-fc-vs-ox',
          termZh: '形式電荷 vs. 氧化數 vs. 實際部分電荷',
          termEn: 'Formal Charge vs. Oxidation Number vs. Partial Charge',
          definition: '氧化數假設共用電子全歸高電負度原子（極端離子）；形式電荷假設共用電子完全平分（極端共價）；實際部分電荷則來自偶極矩實測，真實介於兩者之間。',
          example: '在 HCl 中：氧化數為 H +1、Cl −1；形式電荷為 H 0、Cl 0；實際部分電荷約為 H +0.178、Cl −0.178。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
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
          id: 'c6-q2',
          question: '依照五步驟繪製溴酸根離子（BrO₃⁻）的路易斯結構時，應計入的總價電子數為何？且中心 Br 原子最終帶有幾對孤對電子？',
          options: [
            { id: 'a', text: '24 個價電子；中心 Br 無孤對電子' },
            { id: 'b', text: '26 個價電子；中心 Br 有 1 對孤對電子' },
            { id: 'c', text: '25 個價電子；中心 Br 有 1 個未成對電子' },
            { id: 'd', text: '28 個價電子；中心 Br 有 2 對孤對電子' }
          ],
          correctId: 'b',
          explanation: 'Br（7）+ 3×O（18）+ 1（陰離子額外 1e⁻）= 26 個價電子；3 根單鍵用 6e⁻，3 顆 O 補滿八隅體用 18e⁻，剩下 2e⁻（1 對孤對）放上中心 Br。'
        },
        {
          id: 'c6-q3',
          question: '比較 HCl 分子中「氧化數」、「形式電荷」與「由偶極矩推得的實際部分電荷」，下列敘述何者正確？',
          options: [
            { id: 'a', text: '三者在數值上完全相同，皆為 H = +1、Cl = −1' },
            { id: 'b', text: '氧化數忽略電負度差異，形式電荷則假設完全離子轉移' },
            { id: 'c', text: '形式電荷皆為 0，氧化數為 ±1，而實際部分電荷（±0.178e）介於兩者之間' },
            { id: 'd', text: '形式電荷可以直接當作實驗量測到的真實電荷大小' }
          ],
          correctId: 'c',
          explanation: '形式電荷假設 100% 平分（H = 0, Cl = 0），氧化數假設 100% 歸屬高電負度的 Cl（H = +1, Cl = −1）；實測偶極矩 1.08 D 顯示真實部分電荷約 ±0.178e，介於兩極端之間。'
        }
      ],
      problems: [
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
        }
      ]
    },
    {
      slug: 'c7-resonance',
      badge: '8-7',
      groupId: 'covalent-resonance',
      titleZh: '共振結構與苯環穩定性',
      titleEn: 'Resonance Structures & Aromatic Stability',
      summaryZh: '理解電子離域化與共振混成體的真正意義，計算平均鍵級與等長鍵預測，並認識苯環的共振穩定能。',
      estimatedMinutes: 6,
      learnSectionId: 'ch08-c7-learn',
      practiceSectionId: 'ch08-c7-practice',
      flashcards: [
        {
          id: 'fc-resonance',
          termZh: '共振結構',
          termEn: 'Resonance Structures',
          definition: '當單一路易斯結構無法完整描述分子真實的電子離域分布時，使用兩個以上原子位置完全相同、僅電子排布不同的路易斯結構混合表示。',
          example: '臭氧 O₃ 的兩根 O–O 鍵實測完全等長（127.8 pm），是兩個共振式的平均混成體，而非快速來回切換。'
        },
        {
          id: 'fc-resonance-energy',
          termZh: '共振穩定能',
          termEn: 'Resonance Stabilization Energy',
          definition: '電子離域分散於多個原子之間所帶來的額外熱力學穩定化能量，使真實分子的能量低於單一局部化路易斯結構的預期值。',
          example: '苯（C₆H₆）完全氫化僅放熱 208 kJ/mol，較假想 3 個孤立 C=C 雙鍵的 360 kJ/mol 少了 152 kJ/mol，即為苯環的共振穩定能。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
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
          id: 'c7-q2',
          question: '判斷下列兩組表示法，哪一組屬於真正的「共振結構」？',
          options: [
            { id: 'a', text: 'H₂C=O 與 H–C(=O)–H（其中一個 H 原子從 C 搬到 O 上）' },
            { id: 'b', text: '甲酸根離子 [H–C(=O)–O]⁻ ↔ [H–C(–O)=O]⁻（原子位置不變，僅雙鍵與孤對轉移）' },
            { id: 'c', text: '乙醇 CH₃CH₂OH 與二甲醚 CH₃OCH₃' },
            { id: 'd', text: 'O₂ 與 O₃' }
          ],
          correctId: 'b',
          explanation: '共振結構的必要條件是「原子骨架位置完全不變，只改變電子對排列」。若原子位置改變則屬於不同異構物（如乙醇與二甲醚），若化學式不同則根本是不同物質。'
        },
        {
          id: 'c7-q3',
          question: '比較三氧化硫（SO₃，24 價電子，3 個共振式）與亞硫酸根（SO₃²⁻，26 價電子，全為 S–O 單鍵），兩者的 S–O 鍵級與鍵長關係為何？',
          options: [
            { id: 'a', text: 'SO₃ 鍵級 1.33，S–O 鍵長比 SO₃²⁻（鍵級 1.0）更短' },
            { id: 'b', text: 'SO₃ 鍵級 1.0，S–O 鍵長比 SO₃²⁻ 更長' },
            { id: 'c', text: '兩者 S–O 鍵級皆為 1.5，鍵長相等' },
            { id: 'd', text: 'SO₃²⁻ 因多帶 2 個電子，故 S–O 鍵短於 SO₃' }
          ],
          correctId: 'a',
          explanation: 'SO₃ 將 1 根雙鍵的 π 電子均分給 3 根 S–O 鍵，平均鍵級 = 4/3 ≈ 1.33（實測 142 pm），明顯短於全單鍵的 SO₃²⁻（鍵級 1.0，實測 151 pm）。'
        }
      ],
      problems: [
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
        }
      ]
    },
    {
      slug: 'c8-octet-exceptions',
      badge: '8-8',
      groupId: 'exceptions-bond-energy',
      titleZh: '八隅體規則的三大例外',
      titleEn: 'Exceptions to the Octet Rule',
      summaryZh: '辨識奇數電子自由基、缺電子路易斯酸與超價分子三類八隅體例外，並從形式電荷與原子尺寸理解其成因。',
      estimatedMinutes: 6,
      learnSectionId: 'ch08-c8-learn',
      practiceSectionId: 'ch08-c8-practice',
      flashcards: [
        {
          id: 'fc-hypervalent',
          termZh: '超價分子',
          termEn: 'Hypervalent Molecule',
          definition: '中心原子周圍容納超過 8 個價電子的分子或離子，通常僅見於第 3 週期以下尺寸較大的中心原子與小型高電負度原子（F、Cl、O）鍵結時。',
          example: 'PF₅ 中心磷周圍有 10 個電子，SF₆ 與 ICl₄⁻ 中心原子周圍則有 12 個電子。'
        },
        {
          id: 'fc-free-radical',
          termZh: '奇數電子自由基',
          termEn: 'Odd-Electron Free Radical',
          definition: '總價電子數為奇數、無法使所有電子完全成對的分子或離子；由於存在未成對電子，通常具有高度化學反應活性。',
          example: 'NO（11 e⁻）、NO₂（17 e⁻）與破壞臭氧層的 ClO（13 e⁻）皆屬自由基。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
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
          id: 'c8-q2',
          question: '下列哪一組分子全部屬於「奇數電子自由基」？',
          options: [
            { id: 'a', text: 'NO、NO₂、ClO' },
            { id: 'b', text: 'CO₂、N₂O、O₃' },
            { id: 'c', text: 'BF₃、NH₃、PF₅' },
            { id: 'd', text: 'SF₄、SF₆、ICl₄⁻' }
          ],
          correctId: 'a',
          explanation: '計算價電子總數：NO = 5 + 6 = 11、NO₂ = 5 + 12 = 17、ClO = 7 + 6 = 13，三者皆為奇數，必然含有未成對電子。'
        },
        {
          id: 'c8-q3',
          question: '為什麼第 3 週期的磷可形成 PF₅，而同族第 2 週期的氮卻無法形成 NF₅ 或 NCl₅？',
          options: [
            { id: 'a', text: '氮原子沒有價電子可參與共價鍵' },
            { id: 'b', text: '第 2 週期氮原子的原子體積太小，周圍無法容納 5 顆配體原子而不致過度擁擠' },
            { id: 'c', text: '磷的電負度高於氟，因此能吸引 5 顆氟原子' },
            { id: 'd', text: 'NF₅ 的總價電子數為奇數，違反成對原則' }
          ],
          correctId: 'b',
          explanation: '現代化學指出，超價分子能否穩定存在主要取決於「中心原子尺寸夠大」：第 3 週期以下元素（P、S、I 等）空間足夠拉住 5–6 顆小型高電負度原子，第 2 週期的 N、O、F 則體積過小。'
        }
      ],
      problems: [
        {
          id: 'p5',
          label: '八隅體例外與路易斯酸鹼反應',
          question: '三氟化硼（BF₃）與氨（NH₃）混合時會迅速發生反應生成穩定加合物 H₃N–BF₃。(a) 為何 BF₃ 的主導路易斯結構中硼周圍只有 6 個電子而不形成 B=F 雙鍵？(b) 在產物 H₃N–BF₃ 中，硼是否已滿足八隅體規則？',
          solution: [
            '(a) 若 BF₃ 維持三根 B–F 單鍵，B（3 − 3 − 0 = 0）與三個 F（7 − 1 − 6 = 0）的形式電荷全為 0；若強行畫出 B=F 雙鍵，則電負度最高的氟會帶 +1 形式電荷、電負度低的硼反而帶 −1，在能量與電負度上皆極不利。',
            '(b) NH₃ 的氮原子擁有一對未共用的孤對電子，可完整提供給缺電子的硼原子形成新的 B–N 共價鍵。',
            '形成 H₃N–BF₃ 後，硼與三個 F 及一個 N 共形成 4 根單鍵（8 個價電子），成功達成完整八隅體並大幅降低能量。'
          ]
        }
      ]
    },
    {
      slug: 'c9-bond-strength-length',
      badge: '8-9',
      groupId: 'exceptions-bond-energy',
      titleZh: '鍵能、鍵長與反應焓估算',
      titleEn: 'Bond Enthalpies, Lengths & Reaction ΔH',
      summaryZh: '連結鍵級、鍵長與平均鍵能的反比規律，並熟練運用 ΔH ≈ ΣD(斷裂鍵) − ΣD(生成鍵) 估算氣相反應熱。',
      estimatedMinutes: 7,
      learnSectionId: 'ch08-c9-learn',
      practiceSectionId: 'ch08-c9-practice',
      flashcards: [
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
          id: 'c9-q1',
          question: '比較單鍵 O–O（148 pm, 146 kJ/mol）、雙鍵 O=O（121 pm, 495 kJ/mol）與臭氧 O₃（實測鍵長 127.8 pm），下列對臭氧平均鍵能的預測何者最合理？',
          options: [
            { id: 'a', text: '約 146 kJ/mol（與單鍵相同）' },
            { id: 'b', text: '約 364 kJ/mol（介於單鍵與雙鍵之間）' },
            { id: 'c', text: '約 495 kJ/mol（與雙鍵相同）' },
            { id: 'd', text: '約 641 kJ/mol（單鍵與雙鍵相加）' }
          ],
          correctId: 'b',
          explanation: '臭氧鍵級為 1.5、鍵長 127.8 pm 介於單鍵與雙鍵之間，因此其鍵能亦必介於 146 與 495 kJ/mol 之間（約 364 kJ/mol）。'
        },
        {
          id: 'c9-q2',
          question: '已知平均鍵能（kJ/mol）：C–H = 413、C–C = 348、H–H = 436。請估算氣相反應 2 CH₄(g) → C₂H₆(g) + H₂(g) 的反應焓 ΔH 為何？',
          options: [
            { id: 'a', text: '−42 kJ（放熱）' },
            { id: 'b', text: '+42 kJ（吸熱）' },
            { id: 'c', text: '+826 kJ（吸熱）' },
            { id: 'd', text: '−784 kJ（放熱）' }
          ],
          correctId: 'b',
          explanation: '淨斷裂 2 根 C–H 鍵（2 × 413 = 826 kJ），淨生成 1 根 C–C 與 1 根 H–H 鍵（348 + 436 = 784 kJ），故 ΔH ≈ 826 − 784 = +42 kJ（吸熱，熱力學不利）。'
        },
        {
          id: 'c9-q3',
          question: '三氯化氮分解反應 2 NCl₃(g) → N₂(g) + 3 Cl₂(g) 會猛烈放熱（ΔH ≈ −467 kJ），最關鍵的鍵能原因為何？（D(N–Cl) = 200, D(Cl–Cl) = 242, D(N≡N) = 941 kJ/mol）',
          options: [
            { id: 'a', text: 'N–Cl 鍵極強，斷裂時會釋放大量熱量' },
            { id: 'b', text: '打斷較弱的 6 根 N–Cl 鍵吸熱 1200 kJ，但生成極強的 N≡N 參鍵與 3 根 Cl–Cl 鍵共放熱 1667 kJ' },
            { id: 'c', text: '生成氣體分子會自動吸收熱量並使 ΔH 為負' },
            { id: 'd', text: '反應物 Cl–Cl 鍵比產物 N≡N 鍵還要強' }
          ],
          correctId: 'b',
          explanation: '斷鍵必吸熱（6 × 200 = +1200 kJ）、成鍵必放熱（941 + 3 × 242 = −1667 kJ），淨反應焓 ΔH = 1200 − 1667 = −467 kJ；產物擁有超強 N≡N 參鍵是含氮炸藥強烈釋能的典型機制。'
        }
      ],
      problems: [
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
  ],
  reviewSectionId: 'ch08-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '鎂（Mg，第 2 族）與氮（N，第 15 族）在高溫反應時，透過電子轉移達到鈍氣組態所形成的離子化合物化學式為何？',
      options: [
        { id: 'a', text: 'MgN' },
        { id: 'b', text: 'Mg₂N₃' },
        { id: 'c', text: 'Mg₃N₂' },
        { id: 'd', text: 'MgN₂' }
      ],
      correctId: 'c',
      explanation: 'Mg 失 2 個價電子形成 Mg²⁺（[Ne]），N 得 3 個價電子形成 N³⁻（[Ne]）；電中性最小整數比為 3 個 Mg²⁺ 配 2 個 N³⁻，即 Mg₃N₂。'
    },
    {
      id: 'rev-q2',
      question: '綜合晶格能與波恩–哈伯循環概念，下列何者對 LiF（Li⁺/F⁻）與 KCl（K⁺/Cl⁻）的比較最正確？',
      options: [
        { id: 'a', text: 'LiF 因離子半徑較小，晶格能（1030 kJ/mol）顯著高於 KCl（701 kJ/mol）' },
        { id: 'b', text: 'KCl 的游離能較低，故 KCl 的晶格能遠高於 LiF' },
        { id: 'c', text: '兩者皆為 1+/1− 離子固體，因此晶格能完全相等' },
        { id: 'd', text: 'LiF 的昇華熱與游離能較高，代表 LiF 不會放熱生成' }
      ],
      correctId: 'a',
      explanation: '同為 1+/1− 離子晶體時，核間距 d 愈短靜電引力愈強；LiF（201 pm）晶格能 1030 kJ/mol 明顯高於 KCl（315 pm，701 kJ/mol），使 LiF 的整體生成焓（−600 kJ/mol）也更負。'
    },
    {
      id: 'rev-q3',
      question: '下列哪組陽離子皆「不具備」鈍氣八隅體電子組態，但仍能穩定存在於離子化合物中？',
      options: [
        { id: 'a', text: 'Na⁺ 與 Al³⁺' },
        { id: 'b', text: 'Sr²⁺ 與 Cl⁻' },
        { id: 'c', text: 'Fe³⁺ 與 Ag⁺' },
        { id: 'd', text: 'Li⁺ 與 Mg²⁺' }
      ],
      correctId: 'c',
      explanation: 'Fe³⁺ 為 [Ar]3d⁵（保留半填滿 d 副殼層），Ag⁺ 為 [Kr]4d¹⁰（保留全填滿 d 副殼層），兩者皆非鈍氣八隅體組態；其餘主族離子皆符合鈍氣組態。'
    },
    {
      id: 'rev-q4',
      question: '關於碳–碳鍵家族 C–C（154 pm, 348 kJ/mol）、C=C（134 pm, 614 kJ/mol）、C≡C（120 pm, 839 kJ/mol）與苯環 C₆H₆（140 pm）的綜合敘述，何者正確？',
      options: [
        { id: 'a', text: '鍵級愈高，鍵長愈短且鍵能愈小' },
        { id: 'b', text: '苯環因鍵級為 1.5，鍵長 140 pm 精準落在 C–C 單鍵與 C=C 雙鍵之間' },
        { id: 'c', text: 'C≡C 參鍵的鍵能正好等於 C–C 單鍵的三倍（1044 kJ/mol）' },
        { id: 'd', text: '苯環應具有 3 根 154 pm 單鍵與 3 根 134 pm 雙鍵交替出現' }
      ],
      correctId: 'b',
      explanation: '苯環兩個等價凱庫勒共振式混成後，6 根 C–C 鍵完全等長為 140 pm（鍵級 1.5），介於 154 pm 與 134 pm 之間；且多重鍵的鍵能並非單鍵的整數倍。'
    },
    {
      id: 'rev-q5',
      question: '高溫氣化的氟化鋰分子 LiF(g) 實測偶極矩 μ = 6.28 D，鍵長 r = 153 pm。利用 μ = Qr 換算其有效部分電荷大小約為何？（1 D = 3.34 × 10⁻³⁰ C·m，e = 1.60 × 10⁻¹⁹ C）',
      options: [
        { id: 'a', text: '約 0.11e' },
        { id: 'b', text: '約 0.41e' },
        { id: 'c', text: '約 0.86e' },
        { id: 'd', text: '恰好 1.00e' }
      ],
      correctId: 'c',
      explanation: 'Q = μ / r = (6.28 × 3.34×10⁻³⁰) / (153 × 10⁻¹²) = 1.371×10⁻¹⁹ C；再除以 e（1.60×10⁻¹⁹ C）得 0.857e ≈ 0.86e，顯示極強離子性中仍含些微共價成分。'
    },
    {
      id: 'rev-q6',
      question: '在同一分子中，若同時分析形式電荷、氧化數與電負度，下列哪一項敘述「錯誤」？',
      options: [
        { id: 'a', text: '形式電荷假設共價鍵電子完全平均分配給成鍵兩原子' },
        { id: 'b', text: '主導路易斯結構應盡量讓負形式電荷落在電負度較高的原子上' },
        { id: 'c', text: '在極性分子中，高電負度的一端通常帶部分負電荷 δ−' },
        { id: 'd', text: '對所有分子而言，中心原子的氧化數與形式電荷數值一定相等' }
      ],
      correctId: 'd',
      explanation: '氧化數將共用電子全歸高電負度原子，形式電荷則假設完全平分，因此兩者在異核共價鍵中通常不相等（如 HCl 中 H 的氧化數為 +1，形式電荷卻為 0）。'
    },
    {
      id: 'rev-q7',
      question: '實驗測得笑氣 N₂O（連接順序 N–N–O）的 N–N 鍵長為 112 pm（非常接近 N≡N 參鍵的 110 pm），下列哪一項形式電荷判斷最能解釋此實驗結果？',
      options: [
        { id: 'a', text: '主導結構為 :N≡N–O:::，因負形式電荷位於電負度較高的 O 上' },
        { id: 'b', text: '主導結構為 :::N–N≡O:，因端 N 帶 −2 電荷最穩定' },
        { id: 'c', text: 'N₂O 中沒有任何原子符合八隅體規則' },
        { id: 'd', text: '因為 O 的電負度低於 N，所以會排斥負形式電荷' }
      ],
      correctId: 'a',
      explanation: '比較 ::N=N=O::（FC: −1, +1, 0）與 :N≡N–O:::（FC: 0, +1, −1），因 O（3.5）比 N（3.0）更電負，後者為主導結構，故實測 N–N 鍵長極接近參鍵。'
    },
    {
      id: 'rev-q8',
      question: '環己烯（含 1 根 C=C 雙鍵）氫化放熱 120 kJ/mol，而苯（C₆H₆）完全氫化為環己烷僅放熱 208 kJ/mol。此數據證明苯環具備約多少的共振穩定能？',
      options: [
        { id: 'a', text: '88 kJ/mol' },
        { id: 'b', text: '120 kJ/mol' },
        { id: 'c', text: '152 kJ/mol' },
        { id: 'd', text: '360 kJ/mol' }
      ],
      correctId: 'c',
      explanation: '若無共振離域，3 根孤立 C=C 雙鍵氫化應放熱 3 × 120 = 360 kJ/mol；實際僅放熱 208 kJ/mol，差值 360 − 208 = 152 kJ/mol 即為苯環的共振穩定能。'
    },
    {
      id: 'rev-q9',
      question: '將 NO₂、BF₃、SF₄ 三種分子依其所屬的「八隅體規則例外類型」配對，下列何者完全正確？',
      options: [
        { id: 'a', text: 'NO₂：缺電子；BF₃：奇數電子；SF₄：超價' },
        { id: 'b', text: 'NO₂：奇數電子自由基；BF₃：少於八隅體；SF₄：超過八隅體（超價）' },
        { id: 'c', text: 'NO₂：超價；BF₃：少於八隅體；SF₄：奇數電子' },
        { id: 'd', text: '三者皆嚴格遵守八隅體，不屬於任何例外' }
      ],
      correctId: 'b',
      explanation: 'NO₂ 總價電子 17（奇數自由基）；BF₃ 硼周圍僅 6e⁻（少於八隅體）；SF₄ 硫周圍有 4 鍵 + 1 孤對 = 10e⁻（超過八隅體之超價分子）。'
    },
    {
      id: 'rev-q10',
      question: '將天然氣轉為乙烷若改在氧氣輔助下進行：2 CH₄(g) + ½ O₂(g) → C₂H₆(g) + H₂O(g)，已知平均鍵能（kJ/mol）：C–H = 413、O=O = 495、C–C = 348、O–H = 463。此反應的估算反應焓 ΔH 為何？',
      options: [
        { id: 'a', text: '+42 kJ（吸熱）' },
        { id: 'b', text: '−200.5 kJ（放熱）' },
        { id: 'c', text: '−467 kJ（放熱）' },
        { id: 'd', text: '+200.5 kJ（吸熱）' }
      ],
      correctId: 'b',
      explanation: '淨斷鍵吸熱 = 2×D(C–H) + 0.5×D(O=O) = 826 + 247.5 = 1073.5 kJ；淨成鍵放熱 = D(C–C) + 2×D(O–H) = 348 + 926 = 1274 kJ。ΔH ≈ 1073.5 − 1274 = −200.5 kJ，由無氧偶聯的吸熱逆轉為強烈放熱！'
    }
  ]
}
