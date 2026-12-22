import type { ChapterConceptMap } from './types'

export const CH21_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 21,
  chapterKey: 'ch21',
  partLabel: 'Part V · Nuclear, Descriptive & Biological · Chapter 21',
  titleZh: '核化學',
  subtitleEn: 'Nuclear Chemistry',
  introStory:
    '從點亮地球生命的太陽光芒、醫院裡透視大腦代謝的正子斷層掃描（PET），到考古學家測定古木年代的碳-14 時鐘，這些現象背後都源自原子核內部的轉變。本章將帶你從零認識放射性衰變、核穩定性規律、半衰期動力學、質能互換與核分裂／核融合，並學會科學評估游離輻射對人體與環境的影響。',
  groups: [
    {
      id: 'g1-radioactivity-stability',
      labelZh: '放射性衰變與原子核穩定性',
      labelEn: 'Radioactivity & Nuclear Stability',
      descriptionZh: '掌握核方程式守恆、中子質子比穩定帶、魔數、衰變鏈與人工核蛻變。',
      color: 'teal'
    },
    {
      id: 'g2-kinetics-energy',
      labelZh: '衰變動力學、偵測與核能釋放',
      labelEn: 'Decay Kinetics, Detection & Nuclear Energy',
      descriptionZh: '結合一級半衰期定年法、輻射偵測與醫用示蹤劑，深入質能互換與核束縛能。',
      color: 'amber'
    },
    {
      id: 'g3-power-biology',
      labelZh: '核分裂、核融合與輻射防護',
      labelEn: 'Fission, Fusion & Radiation Biology',
      descriptionZh: '探索核反應爐控制、恆星核合成與托卡馬克融合，以及游離輻射劑量與醫療應用。',
      color: 'emerald'
    }
  ],
  concepts: [
    // =========================================================================
    // 21-1
    // =========================================================================
    {
      slug: 'c1-nuclear-equations',
      badge: '21-1',
      groupId: 'g1-radioactivity-stability',
      titleZh: '放射性衰變與核方程式平衡',
      titleEn: 'Radioactivity & Nuclear Equations',
      summaryZh: '認識核子、同位素與五大衰變模式（α、β⁻、γ、正子發射、電子捕獲），並依質量數與原子序守恆平衡核方程式。',
      estimatedMinutes: 7,
      learnSectionId: 'ch21-c1-learn',
      practiceSectionId: 'ch21-c1-practice',
      flashcards: [
        {
          id: 'ch21-fc-1',
          termZh: '核種與放射性同位素',
          termEn: 'Nuclide & Radioisotope',
          definition: '具有特定質子數（Z）與中子數（N）的原子核稱為核種；能自發釋出粒子或高能電磁輻射的核種稱為放射性核種，含此原子核的原子即放射性同位素。',
          example: '天然鈾包含 ²³⁴₉₂U、²³⁵₉₂U 與 ²³⁸₉₂U 三種同位素，其中 ²³⁸U 佔 99.3%。'
        },
        {
          id: 'ch21-fc-2',
          termZh: 'α、β⁻ 與 γ 輻射',
          termEn: 'Alpha, Beta, and Gamma Radiation',
          definition: 'α 粒子為 ⁴₂He 核（穿透力 1）；β⁻ 為核內中子轉質子時釋出的高速電子 ⁰₋₁e（穿透力 100）；γ 射線為高能光子 ⁰₀γ（穿透力 10,000），不改變 Z 與 A。',
          example: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He 為 α 衰變；¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e 為 β⁻ 衰變。'
        },
        {
          id: 'ch21-fc-3',
          termZh: '正子發射與電子捕獲',
          termEn: 'Positron Emission & Electron Capture',
          definition: '兩者皆將核內 1 個質子轉變為中子（Z 減 1、A 不變）：正子發射釋出 ⁰₊₁e（β⁺），電子捕獲則是原子核吸收內層軌域電子 ⁰₋₁e。',
          example: '¹¹₆C → ¹¹₅B + ⁰₊₁e（PET 造影）；²⁰¹₈₀Hg + ⁰₋₁e → ²⁰¹₇₉Au。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '鐳-226（²²⁶₈₈Ra）發生 α 衰變（釋出 ⁴₂He）後，會生成哪一個原子核？',
          options: [
            { id: 'a', text: '²²²₈₆Rn（氡-222）' },
            { id: 'b', text: '²²⁶₈₉Ac（錒-226）' },
            { id: 'c', text: '²²²₈₈Ra（鐳-222）' },
            { id: 'd', text: '²²⁴₈₆Rn（氡-224）' }
          ],
          correctId: 'a',
          explanation: 'α 衰變使質量數 A 減少 4（226 − 4 = 222）、原子序 Z 減少 2（88 − 2 = 86），原子序 86 為氡（Rn），故為 ²²²₈₆Rn。'
        },
        {
          id: 'c1-q2',
          question: '醫療用碳-11（¹¹₆C）進行正子發射（β⁺ 衰變）時，下列哪一個核方程式是正確且平衡的？',
          options: [
            { id: 'a', text: '¹¹₆C → ¹¹₇N + ⁰₊₁e' },
            { id: 'b', text: '¹¹₆C → ¹¹₅B + ⁰₊₁e' },
            { id: 'c', text: '¹¹₆C → ¹¹₅C + ⁰₊₁e' },
            { id: 'd', text: '¹¹₆C → ¹⁰₅B + ⁰₊₁e' }
          ],
          correctId: 'b',
          explanation: '正子（⁰₊₁e）質量數為 0、電荷為 +1；守恆計算得產物 A = 11、Z = 6 − 1 = 5（硼 B），即 ¹¹₆C → ¹¹₅B + ⁰₊₁e。'
        },
        {
          id: 'c1-q3',
          question: '當釷-231（²³¹₉₀Th）衰變為鏷-231（²³¹₉₁Pa）時，原子核釋出哪一種粒子？',
          options: [
            { id: 'a', text: 'α 粒子（⁴₂He）' },
            { id: 'b', text: '正子（⁰₊₁e）' },
            { id: 'c', text: 'β⁻ 粒子（⁰₋₁e）' },
            { id: 'd', text: '中子（¹₀n）' }
          ],
          correctId: 'c',
          explanation: '質量數維持 231 不變（ΔA = 0），原子序由 90 增加至 91（ΔZ = +1），代表 1 個中子轉變為質子並釋出 β⁻ 粒子（⁰₋₁e）。'
        }
      ],
      problems: [
        {
          id: 'ch21-p1',
          label: '應用題 21-1：平衡多種放射性衰變核方程式',
          question: '請分別寫出下列核轉變的完整平衡核方程式：(a) 鈽-238（Z = 94）發生 α 衰變；(b) 汞-201（Z = 80）進行電子捕獲；(c) 碘-131（Z = 53）發生 β⁻ 衰變。',
          solution: [
            '核方程式左右兩側的質量數總和（A）與原子序／電荷總和（Z）必須各自相等。',
            '(a) 鈽-238 釋出 ⁴₂He：A = 238 − 4 = 234，Z = 94 − 2 = 92（鈾 U）→ ²³⁸₉₄Pu → ²³⁴₉₂U + ⁴₂He。',
            '(b) 汞-201 捕獲軌域電子 ⁰₋₁e（寫在反應物側）：A = 201 + 0 = 201，Z = 80 − 1 = 79（金 Au）→ ²⁰¹₈₀Hg + ⁰₋₁e → ²⁰¹₇₉Au。',
            '(c) 碘-131 釋出 β⁻（⁰₋₁e）：A = 131 − 0 = 131，Z = 53 − (−1) = 54（氙 Xe）→ ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e。'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-2
    // =========================================================================
    {
      slug: 'c2-belt-of-stability',
      badge: '21-2',
      groupId: 'g1-radioactivity-stability',
      titleZh: '核穩定帶、魔數與放射性衰變鏈',
      titleEn: 'Patterns of Nuclear Stability & Decay Chains',
      summaryZh: '利用中子質子比（n/p）穩定帶、核殼層魔數與偶偶核配對規律預測衰變模式，並追蹤鈾-238 至鉛-206 衰變鏈。',
      estimatedMinutes: 8,
      learnSectionId: 'ch21-c2-learn',
      practiceSectionId: 'ch21-c2-practice',
      flashcards: [
        {
          id: 'ch21-fc-4',
          termZh: '核穩定帶與強力',
          termEn: 'Belt of Stability & Strong Nuclear Force',
          definition: '短距離的強核力克服質子間靜電斥力；Z ≤ 20 的穩定核 n/p ≈ 1，隨 Z 增加需更多中子穩定原子核（至 ²⁰⁹₈₃Bi 時 n/p ≈ 1.52），Z ≥ 84 則全具放射性。',
          example: '位於穩定帶上方（中子過多）傾向 β⁻ 衰變；位於下方（質子過多）傾向正子發射或電子捕獲。'
        },
        {
          id: 'ch21-fc-5',
          termZh: '核魔數與偶偶核優勢',
          termEn: 'Magic Numbers & Even–Even Stability',
          definition: '質子數為 2, 8, 20, 28, 50, 82 或中子數為 2, 8, 20, 28, 50, 82, 126 的核對應填滿的核子殼層而格外穩定；且約 60% 穩定核同時具偶數質子與偶數中子。',
          example: '錫（Z = 50，魔數）擁有高達 10 種穩定同位素；奇質子奇中子穩定核在自然界僅有 5 種。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '碳-14（¹⁴₆C）有 6 個質子與 8 個中子（n/p = 1.33），位於輕元素穩定帶上方。它最可能透過何種模式衰變以趨近穩定？',
          options: [
            { id: 'a', text: 'α 衰變' },
            { id: 'b', text: 'β⁻ 衰變（中子轉為質子）' },
            { id: 'c', text: '正子發射（質子轉為中子）' },
            { id: 'd', text: '電子捕獲' }
          ],
          correctId: 'b',
          explanation: '碳-14 中子偏多，位於穩定帶上方；進行 β⁻ 衰變（¹⁴₆C → ¹⁴₇N + ⁰₋₁e）可減少 1 個中子並增加 1 個質子，使 n/p 降至 1.00。'
        },
        {
          id: 'c2-q2',
          question: '下列哪一個原子核同時擁有「質子魔數」與「中子魔數」（雙魔數核）？',
          options: [
            { id: 'a', text: '⁵⁶₂₈Ni（28 質子、28 中子）' },
            { id: 'b', text: '²⁸₁₄Si（14 質子、14 中子）' },
            { id: 'c', text: '⁵²₂₄Cr（24 質子、28 中子）' },
            { id: 'd', text: '⁸⁴₃₆Kr（36 質子、48 中子）' }
          ],
          correctId: 'a',
          explanation: '魔數包含 2, 8, 20, 28, 50, 82（中子另含 126）。⁵⁶₂₈Ni 的質子數 28 與中子數 28 皆為魔數，屬於雙魔數核。'
        },
        {
          id: 'c2-q3',
          question: '天然鈾-238（²³⁸₉₂U）經一系列 α 與 β⁻ 衰變最終停在穩定的鉛-206（²⁰⁶₈₂Pb）。整條衰變鏈共釋出幾個 α 粒子與幾個 β⁻ 粒子？',
          options: [
            { id: 'a', text: '6 個 α、8 個 β⁻' },
            { id: 'b', text: '8 個 α、6 個 β⁻' },
            { id: 'c', text: '8 個 α、4 個 β⁻' },
            { id: 'd', text: '7 個 α、4 個 β⁻' }
          ],
          correctId: 'b',
          explanation: '質量數共減少 238 − 206 = 32，只有 α 衰變會使 A 減 4，故 α 數 = 32 / 4 = 8；8 次 α 使 Z 降至 92 − 16 = 76，需再經 82 − 76 = 6 次 β⁻ 衰變（每次 Z + 1）才到達 82Pb。'
        }
      ],
      problems: [
        {
          id: 'ch21-p2',
          label: '應用題 21-2：推算釷-232 放射性衰變鏈的 α 與 β⁻ 總次數',
          question: '自然界另一條主要衰變鏈始於 ²³²₉₀Th，最終終止於穩定的 ²⁰⁸₈₂Pb。請計算此過程共經歷幾次 α 衰變與幾次 β⁻ 衰變，並說明為何最終產物 ²⁰⁸₈₂Pb 格外穩定。',
          solution: [
            '步驟 1：僅 α 衰變會改變質量數（每次 ΔA = −4），β⁻ 衰變不改變質量數（ΔA = 0）。',
            'α 衰變次數 = (232 − 208) ÷ 4 = 24 ÷ 4 = 6 次。',
            '步驟 2：6 次 α 衰變會使原子序減少 6 × 2 = 12，暫時來到 Z = 90 − 12 = 78。',
            '步驟 3：為了回到鉛的原子序 Z = 82，需要進行 β⁻ 衰變（每次 ΔZ = +1）共 82 − 78 = 4 次。',
            '步驟 4：²⁰⁸₈₂Pb 具有 82 個質子與 126 個中子，兩者皆為核殼層魔數（雙魔數偶偶核），因此高度穩定。'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-3
    // =========================================================================
    {
      slug: 'c3-transmutations',
      badge: '21-3',
      groupId: 'g1-radioactivity-stability',
      titleZh: '核蛻變、粒子加速器與超鈾元素',
      titleEn: 'Nuclear Transmutations & Accelerators',
      summaryZh: '理解粒子轟擊引發的人工核蛻變與簡寫標記，比較帶電粒子加速器與中子捕獲在合成超鈾元素中的差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch21-c3-learn',
      practiceSectionId: 'ch21-c3-practice',
      flashcards: [
        {
          id: 'ch21-fc-6',
          termZh: '核蛻變與簡寫標記',
          termEn: 'Nuclear Transmutation',
          definition: '以中子或其他原子核撞擊靶核，誘發原子核轉變為另一種元素的反應；常簡寫為「靶核(轟擊粒子, 釋出粒子)產物核」。',
          example: '¹⁴₇N(α, p)¹⁷₈O 代表 ¹⁴₇N + ⁴₂He → ¹⁷₈O + ¹₁H。'
        },
        {
          id: 'ch21-fc-7',
          termZh: '超鈾元素與粒子加速器',
          termEn: 'Transuranium Elements & Particle Accelerators',
          definition: '原子序大於 92（鈾）的人造元素稱為超鈾元素；合成極重元素常需利用線性加速器、迴旋加速器或同步加速器克服帶正電原子核間的庫侖斥力。',
          example: '²⁰⁸₈₂Pb + ⁷⁰₃₀Zn → ²⁷⁷₁₁₂Cn + ¹₀n（以加速鋅束撞擊鉛靶合成 112 號元素鎶）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '核蛻變簡寫 ²⁷₁₃Al(n, α)²⁴₁₁Na 對應的完整平衡核方程式為何？',
          options: [
            { id: 'a', text: '²⁷₁₃Al + ¹₀n → ²⁴₁₁Na + ⁴₂He' },
            { id: 'b', text: '²⁷₁₃Al + ⁴₂He → ²⁴₁₁Na + ¹₀n' },
            { id: 'c', text: '²⁴₁₁Na + ¹₀n → ²⁷₁₃Al + ⁴₂He' },
            { id: 'd', text: '²⁷₁₃Al + ¹₁H → ²⁴₁₁Na + ⁴₂He' }
          ],
          correctId: 'a',
          explanation: '括號內左側為轟擊粒子（n = ¹₀n），右側為釋出粒子（α = ⁴₂He）。驗證守恆：A 為 27 + 1 = 24 + 4，Z 為 13 + 0 = 11 + 2。'
        },
        {
          id: 'c3-q2',
          question: '為何在醫療與科研中合成人工同位素時，以「中子」轟擊通常比以「質子或 α 粒子」轟擊更容易進行？',
          options: [
            { id: 'a', text: '中子質量比質子小很多' },
            { id: 'b', text: '中子不帶電荷，不會受到帶正電靶核的靜電排斥' },
            { id: 'c', text: '中子屬於魔數粒子' },
            { id: 'd', text: '中子在遠距離就會強烈吸引原子核' }
          ],
          correctId: 'b',
          explanation: '質子與 α 粒子皆帶正電，須靠粒子加速器提供極高動能才能克服與靶核的靜電斥力；中子呈電中性，可直接進入原子核。'
        },
        {
          id: 'c3-q3',
          question: '在核蛻變 ²³⁸₉₂U(n, β⁻)X 中，產物核 X 為何？',
          options: [
            { id: 'a', text: '²³⁸₉₃Np' },
            { id: 'b', text: '²³⁹₉₂U' },
            { id: 'c', text: '²³⁹₉₃Np' },
            { id: 'd', text: '²³⁵₉₀Th' }
          ],
          correctId: 'c',
          explanation: '反應式為 ²³⁸₉₂U + ¹₀n → X + ⁰₋₁e；由守恆得 A = 238 + 1 − 0 = 239，Z = 92 + 0 − (−1) = 93，即錼-239（²³⁹₉₃Np）。'
        }
      ],
      problems: [
        {
          id: 'ch21-p3',
          label: '應用題 21-3：解碼超重元素 118 號（Og）的加速器合成反應',
          question: '科學家以加速離子 X 撞擊鉲-249（²⁴⁹₉₈Cf）靶核，成功合成第 118 號元素鿫-294（²⁹⁴₁₁₈Og）並同時釋出 3 個中子：²⁴⁹₉₈Cf + X → ²⁹⁴₁₁₈Og + 3 ¹₀n。(a) 請推算轟擊核種 X 的符號、質量數與原子序；(b) 為何 X 雖具有極高的中子質子比卻異常長壽？',
          solution: [
            '(a) 依質量數守恆：249 + A_X = 294 + 3(1) = 297 → A_X = 48。',
            '依原子序守恆：98 + Z_X = 118 + 3(0) → Z_X = 20，對應元素為鈣（Ca），故 X 為 ⁴⁸₂₀Ca。',
            '(b) ⁴⁸₂₀Ca 具有 20 個質子與 28 個中子，20 與 28 兩者皆為核魔數（雙魔數偶偶核），因此展現異常高的核穩定性。'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-4
    // =========================================================================
    {
      slug: 'c4-decay-kinetics-dating',
      badge: '21-4',
      groupId: 'g2-kinetics-energy',
      titleZh: '放射性衰變速率、半衰期與定年法',
      titleEn: 'Rates of Decay & Radiometric Dating',
      summaryZh: '應用一級動力學公式（k = 0.693/t₁/₂、ln(Nₜ/N₀) = −kt）、活度單位（Bq 與 Ci）進行碳-14 考古與鈾鉛岩石定年。',
      estimatedMinutes: 8,
      learnSectionId: 'ch21-c4-learn',
      practiceSectionId: 'ch21-c4-practice',
      flashcards: [
        {
          id: 'ch21-fc-8',
          termZh: '半衰期與衰變常數',
          termEn: 'Half-Life (t₁/₂) & Decay Constant (k)',
          definition: '放射性衰變屬於一級反應（Rate = kN），半衰期 t₁/₂ = 0.693 / k 為樣品量減半所需時間，且完全不受溫度、壓力或化學鍵結狀態影響。',
          example: '⁹⁰Sr 半衰期為 28.8 年：10.0 g 經 28.8 年剩 5.0 g，再經 28.8 年剩 2.5 g。'
        },
        {
          id: 'ch21-fc-9',
          termZh: '活度單位：貝克（Bq）與居禮（Ci）',
          termEn: 'Activity Units: Becquerel & Curie',
          definition: '活度代表單位時間內的核蛻變次數。SI 單位為貝克（1 Bq = 1 次蛻變/秒）；傳統常用單位為居禮（1 Ci = 3.7 × 10¹⁰ Bq）。',
          example: '4.0 mCi 的 ⁶⁰Co 樣品相當於 4.0 × 10⁻³ × 3.7 × 10¹⁰ = 1.5 × 10⁸ Bq。'
        },
        {
          id: 'ch21-fc-10',
          termZh: '放射性定年法',
          termEn: 'Radiometric Dating',
          definition: '利用固定半衰期當作「原子核時鐘」推算物體年代：¹⁴C（t₁/₂ = 5700 年）適用於 50,000 年內有機物；²³⁸U/²⁰⁶Pb（t₁/₂ = 4.5 × 10⁹ 年）適用於古老岩石。',
          example: '生物死亡後不再攝取大氣 ¹⁴CO₂，體內 ¹⁴C/¹²C 比值即隨時間指數衰減。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '醫療造影用鎝同位素樣品初始質量為 80.0 mg，經過 24.0 小時後僅剩 5.0 mg。此同位素的半衰期為何？',
          options: [
            { id: 'a', text: '3.0 小時' },
            { id: 'b', text: '6.0 小時' },
            { id: 'c', text: '12.0 小時' },
            { id: 'd', text: '16.0 小時' }
          ],
          correctId: 'b',
          explanation: '80.0 → 40.0 → 20.0 → 10.0 → 5.0 mg 共減半 4 次（(1/2)⁴ = 1/16），故 24.0 小時為 4 個半衰期，t₁/₂ = 24.0 / 4 = 6.0 小時。'
        },
        {
          id: 'c4-q2',
          question: '某泥炭苔碳樣品的 ¹⁴C 活度為 0.350 mCi，現代標準樣品為 0.446 mCi。已知 ¹⁴C 半衰期為 5700 年，此樣品的碳定年約為多少年？',
          options: [
            { id: 'a', text: '約 880 年' },
            { id: 'b', text: '約 1400 年' },
            { id: 'c', text: '約 2000 年' },
            { id: 'd', text: '約 5700 年' }
          ],
          correctId: 'c',
          explanation: 'k = 0.693 / 5700 = 1.216 × 10⁻⁴ yr⁻¹；t = −(1/k) ln(0.350 / 0.446) = −(−0.2424) / (1.216 × 10⁻⁴) ≈ 1994 年 ≈ 2000 年。'
        },
        {
          id: 'c4-q3',
          question: '若將放射性廢料 ⁹⁰Sr 埋藏在極高溫沙漠中，其半衰期會如何變化？',
          options: [
            { id: 'a', text: '變短，因溫度升高加快所有反應速率' },
            { id: 'b', text: '變長，因高溫抑制電子釋放' },
            { id: 'c', text: '完全不變，核衰變半衰期不受溫度、壓力與化學環境影響' },
            { id: 'd', text: '視是否與氧氣反應生成氧化物而定' }
          ],
          correctId: 'c',
          explanation: '放射性衰變源自原子核內部過程，不具傳統化學反應的阿瑞尼斯活化能溫度效應，因此無法靠加熱或化學反應加速其衰變。'
        }
      ],
      problems: [
        {
          id: 'ch21-p4',
          label: '應用題 21-4：利用 ²³⁸U / ²⁰⁶Pb 質量比計算古老岩石年代',
          question: '某塊火成岩中每 1.000 mg 的 ²³⁸U 伴隨 0.257 mg 的 ²⁰⁶Pb，假設所有 ²⁰⁶Pb 皆由 ²³⁸U 衰變生成。已知 ²³⁸U 的半衰期為 4.5 × 10⁹ 年，請計算這塊岩石的年齡。',
          solution: [
            '步驟 1：因 1 個 ²³⁸U 原子衰變生成 1 個較輕的 ²⁰⁶Pb 原子，需按質量數比換算最初的 ²³⁸U 質量：',
            '原始 ²³⁸U 質量 N₀ = 1.000 mg + (238 / 206) × 0.257 mg = 1.000 + 0.297 = 1.297 mg。',
            '步驟 2：計算衰變常數 k = 0.693 / (4.5 × 10⁹ yr) = 1.54 × 10⁻¹⁰ yr⁻¹。',
            '步驟 3：代入一級動力學公式 t = −(1 / k) ln(Nₜ / N₀) = −[1 / (1.54 × 10⁻¹⁰ yr⁻¹)] × ln(1.000 / 1.297) ≈ 1.7 × 10⁹ 年（約 17 億年）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-5
    // =========================================================================
    {
      slug: 'c5-detection-radiotracers',
      badge: '21-5',
      groupId: 'g2-kinetics-energy',
      titleZh: '輻射偵測儀器與醫用放射性示蹤劑',
      titleEn: 'Detection of Radioactivity & Radiotracers',
      summaryZh: '比較底片佩章、蓋革計數器與閃爍計數器的偵測機制，並探索放射性示蹤劑在化學反應機構與 PET 醫學造影的應用。',
      estimatedMinutes: 7,
      learnSectionId: 'ch21-c5-learn',
      practiceSectionId: 'ch21-c5-practice',
      flashcards: [
        {
          id: 'ch21-fc-11',
          termZh: '蓋革計數器與閃爍計數器',
          termEn: 'Geiger Counter & Scintillation Counter',
          definition: '蓋革計數器利用輻射游離管內氬氣產生電流脈衝計數；閃爍計數器則利用磷光體（如 ZnS）受輻射激發發出微弱閃光，經電子放大計數。',
          example: '老式夜光錶盤與現代 PET 掃描儀外圍環狀偵測器皆運用磷光體發光的閃爍原理。'
        },
        {
          id: 'ch21-fc-12',
          termZh: '放射性示蹤劑與 PET 掃描',
          termEn: 'Radiotracer & Positron Emission Tomography',
          definition: '同一元素的不同同位素化學性質幾乎相同，故可混入微量放射性同位素追蹤反應或器官代謝；PET 利用正子與電子湮滅產生兩道相反方向（180°）的 γ 射線精準定位。',
          example: '以 ¹⁴CO₂ 證實植物光合作用將 CO₂ 碳原子轉化為葡萄糖；以 ¹⁸F 或 ¹¹C 標記葡萄糖觀察大腦活動。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '蓋革計數器（Geiger counter）能夠偵測輻射的核心物理機制為何？',
          options: [
            { id: 'a', text: '輻射使管內氣體（如 Ar）游離產生離子與電子，進而導通並形成電流脈衝' },
            { id: 'b', text: '輻射使管內金屬加熱膨脹並推動指針' },
            { id: 'c', text: '輻射與管內氣體發生核融合釋出熱量' },
            { id: 'd', text: '輻射使感光底片變黑後再讀取灰階' }
          ],
          correctId: 'a',
          explanation: '游離輻射穿過薄窗進入充有氬氣或氦氣的金屬圓筒，將氣體原子游離成陽離子與自由電子，在高電壓下移動形成可計數的電流脈衝。'
        },
        {
          id: 'c5-q2',
          question: '為何用於體內醫學診斷造影的放射性同位素（如 ⁹⁹ᵐTc）通常需要釋放 γ 射線，而不選用純 α 射線源？',
          options: [
            { id: 'a', text: 'α 粒子穿透力極弱，無法穿出人體到達體外偵測器，且在體內會造成嚴重局部組織傷害' },
            { id: 'b', text: 'γ 射線的質量最大，最容易被骨骼吸收' },
            { id: 'c', text: 'α 粒子無法讓閃爍計數器發光' },
            { id: 'd', text: 'γ 射線的半衰期永遠比 α 射線長' }
          ],
          correctId: 'a',
          explanation: '診斷造影必須讓訊號穿透人體被外部儀器接收並將輻射傷害降到最低；α 粒子能量全數沉積在局部組織且無法穿出體外，故不適合診斷造影。'
        },
        {
          id: 'c5-q3',
          question: '正子斷層掃描（PET）為何能精準重建立體影像並鎖定正子衰變發生的位置？',
          options: [
            { id: 'a', text: '正子直接飛出人體並擊中底片' },
            { id: 'b', text: '正子與電子湮滅同時產生兩道朝完全相反方向（180°）飛行的 γ 射線，由環狀閃爍計數器同步偵測' },
            { id: 'c', text: '正子會與體內水分產生藍色螢光' },
            { id: 'd', text: '正子發射後會在體內停留數週便於長時間曝光' }
          ],
          correctId: 'b',
          explanation: '⁰₊₁e + ⁰₋₁e → 2 ⁰₀γ：兩道同時產生且反向飛行的 γ 射線被外圈偵測器同時捕捉，電腦即可沿兩點連線反推湮滅發生的精確座標。'
        }
      ],
      problems: [
        {
          id: 'ch21-p5',
          label: '應用題 21-5：以同位素標記法解析酯化反應鍵結斷裂機制',
          question: '乙酸（CH₃COOH）與甲醇（CH₃OH）反應生成乙酸甲酯（CH₃COOCH₃）與水。實驗將甲醇中的氧標記為氧-18（H¹⁸OCH₃），結果發現 ¹⁸O 全部出現在乙酸甲酯中，水中不含 ¹⁸O。(a) 請推論反應時是酸的 C—OH 鍵還是 O—H 鍵斷裂？(b) 若改用放射性氚（³H，記作 T）標記甲醇（TOCH₃），能否同樣有效判斷上述斷鍵位置？請說明理由。',
          solution: [
            '(a) 因甲醇的 —¹⁸OCH₃ 完整進入酯類產物 CH₃C(=O)—¹⁸OCH₃ 中，顯示甲醇斷裂的是 O—H 鍵，而乙酸斷裂的是 C—OH 鍵（兩者脫去 H 與 OH 形成 H₂O）。',
            '(b) 改用 TOCH₃ 無法可靠判斷：因為無論哪一邊的 O—H 鍵斷裂，H⁺（或 T⁺）都會進入生成的水中，且羧酸與醇的羥基氫在溶液中極易快速互換質子（H⁺ 交換），無法追蹤鍵結來源。'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-6
    // =========================================================================
    {
      slug: 'c6-mass-defect-binding',
      badge: '21-6',
      groupId: 'g2-kinetics-energy',
      titleZh: '質能互換、質量虧損與核束縛能',
      titleEn: 'Mass–Energy Equivalence & Binding Energy',
      summaryZh: '運用愛因斯坦方程式 ΔE = c²Δm 計算核反應能量與核子質量虧損，並從每核子束縛能曲線理解核融合與核分裂釋能的根源。',
      estimatedMinutes: 8,
      learnSectionId: 'ch21-c6-learn',
      practiceSectionId: 'ch21-c6-practice',
      flashcards: [
        {
          id: 'ch21-fc-13',
          termZh: '質能互換公式',
          termEn: 'Mass–Energy Equivalence (ΔE = c²Δm)',
          definition: '質量與能量等價且可互相轉換（c = 2.9979 × 10⁸ m/s）。核反應因質量變化比化學反應大數萬倍，即使減少幾毫克質量也能釋放出數千億焦耳能量。',
          example: '1 mol ²³⁸U α 衰變損失 0.0046 g，釋放 ΔE = −4.1 × 10¹¹ J，約為燃燒 1 mol 甲烷的 50 萬倍。'
        },
        {
          id: 'ch21-fc-14',
          termZh: '質量虧損與核束縛能',
          termEn: 'Mass Defect & Nuclear Binding Energy',
          definition: '原子核實際質量永遠小於其組成質子與中子分開時的總質量，其差值稱為質量虧損；將原子核拆散成單獨核子所需的能量稱為核束縛能。',
          example: '每核子束縛能在 ⁵⁶Fe / ⁶²Ni 附近達最高峰（約 1.41 × 10⁻¹² J），故輕核融合與重核分裂皆往更穩定方向移動並放熱。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '一個 ⁴₂He 原子核質量為 4.00150 u，而 2 個質子（1.00728 u）加 2 個中子（1.00866 u）總質量為 4.03188 u。此 0.03038 u 的質量差稱為？',
          options: [
            { id: 'a', text: '測量誤差' },
            { id: 'b', text: '質量虧損（Mass defect），對應形成原子核時釋放的核束縛能' },
            { id: 'c', text: '核外電子的總質量' },
            { id: 'd', text: '臨界質量' }
          ],
          correctId: 'b',
          explanation: '單獨核子聚合成原子核時會釋放龐大束縛能，依 E = mc² 系統質量相應減少，這段差值即稱為質量虧損。'
        },
        {
          id: 'c6-q2',
          question: '根據每核子束縛能對質量數曲線，將兩個質量數約為 100 的穩定原子核強行融合成質量數 200 的重核，此過程是放熱還是吸熱？',
          options: [
            { id: 'a', text: '放熱，因為所有核融合一律放熱' },
            { id: 'b', text: '吸熱，因為質量數 200 的每核子束縛能低於質量數 100（產物較不穩定）' },
            { id: 'c', text: '能量變化為零' },
            { id: 'd', text: '無法由束縛能曲線判斷' }
          ],
          correctId: 'b',
          explanation: '每核子束縛能在 A ≈ 56–62 達頂峰後緩慢下降；從 A ≈ 100 融合至 A ≈ 200 會使每核子束縛能降低，因此需吸收能量而非釋放能量。'
        },
        {
          id: 'c6-q3',
          question: '若給定的是中性原子的「原子質量」而非「原子核質量」，計算核束縛能前應先做何處理？',
          options: [
            { id: 'a', text: '加上 Z 個電子的質量' },
            { id: 'b', text: '扣除 Z 個電子的質量（m_e = 5.4858 × 10⁻⁴ u）以取得純原子核質量' },
            { id: 'c', text: '扣除中子數乘以電子質量' },
            { id: 'd', text: '直接乘以亞佛加厥數即可' }
          ],
          correctId: 'b',
          explanation: '中性原子質量包含原子核與 Z 個核外電子，因此需先減去 Z × 5.4858 × 10⁻⁴ u，才能得到單純原子核的質量來與質子、中子總質量比較。'
        }
      ],
      problems: [
        {
          id: 'ch21-p6',
          label: '應用題 21-6：計算 ⁶⁰Co β⁻ 衰變的質量變化與每莫耳釋放能量',
          question: '已知 ⁶⁰₂₇Co 的原子質量為 59.933819 u，⁶⁰₂₈Ni 的原子質量為 59.930788 u，電子質量為 5.4858 × 10⁻⁴ u，光速 c = 2.9979 × 10⁸ m/s。請計算 1 mol ⁶⁰₂₇Co 進行 β⁻ 衰變（⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e）時的質量變化 Δm 與能量變化 ΔE（單位：J/mol）。',
          solution: [
            '步驟 1：扣除核外電子質量求純核質量：',
            'm(⁶⁰Co 核) = 59.933819 − 27(5.4858 × 10⁻⁴) = 59.919007 u。',
            'm(⁶⁰Ni 核) = 59.930788 − 28(5.4858 × 10⁻⁴) = 59.915428 u。',
            '步驟 2：計算核反應質量變化 Δm = m(產物) − m(反應物) = (59.915428 + 0.00054858) − 59.919007 = −0.003030 u（即每莫耳 −0.003030 g = −3.030 × 10⁻⁶ kg）。',
            '步驟 3：代入 ΔE = c²Δm = (2.9979 × 10⁸ m/s)² × (−3.030 × 10⁻⁶ kg) = −2.723 × 10¹¹ J/mol（負號表示釋放 2.723 × 10¹¹ J 能量）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-7
    // =========================================================================
    {
      slug: 'c7-nuclear-fission-reactors',
      badge: '21-7',
      groupId: 'g3-power-biology',
      titleZh: '核分裂鏈鎖反應與核反應爐運作',
      titleEn: 'Nuclear Fission & Power Reactors',
      summaryZh: '了解慢中子誘發 ²³⁵U 核分裂、臨界質量與鏈鎖反應控制，掌握壓水式反應爐四大核心組件與核廢料處置挑戰。',
      estimatedMinutes: 8,
      learnSectionId: 'ch21-c7-learn',
      practiceSectionId: 'ch21-c7-practice',
      flashcards: [
        {
          id: 'ch21-fc-15',
          termZh: '臨界質量與鏈鎖反應',
          termEn: 'Critical Mass & Chain Reaction',
          definition: '每次 ²³⁵U 分裂平均釋出 2.4 顆中子；當每次分裂恰有 1 顆中子繼續引發下一次分裂時即達「臨界狀態」，維持穩定鏈鎖反應所需的最小質量稱為臨界質量。',
          example: '裸球形純 ²³⁵U 的臨界質量約為 50 kg；低於此為次臨界，高於此為超臨界。'
        },
        {
          id: 'ch21-fc-16',
          termZh: '減速劑與控制棒',
          termEn: 'Moderator & Control Rods',
          definition: '減速劑（水、重水 D₂O 或石墨）將高速分裂中子減速為慢中子以提高 ²³⁵U 捕獲率；控制棒（含 ¹⁰B 或 Ag-In-Cd 合金）吸收多餘中子以調節功率與防止過熱。',
          example: '壓水式反應爐（PWR）中，高壓普通水同時兼任減速劑與一次冷卻劑。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '在商業發電用的核反應爐中，減速劑（Moderator，如 H₂O、D₂O 或石墨）的主要功能是什麼？',
          options: [
            { id: 'a', text: '將所有中子完全吸收以停止反應' },
            { id: 'b', text: '將核分裂產生的高速中子減速成慢中子，使其更容易被 ²³⁵U 捕獲並引發分裂' },
            { id: 'c', text: '將 ²³⁸U 直接氧化為 UO₂ 燃料丸' },
            { id: 'd', text: '阻擋核電廠外部的宇宙射線' }
          ],
          correctId: 'b',
          explanation: '高速中子（> 10,000 km/s）容易從 ²³⁵U 原子核表面彈開；經減速劑碰撞降速至每秒數公里後，才能有效被 ²³⁵U 吸收而發生核分裂。'
        },
        {
          id: 'c7-q2',
          question: '核電廠發電運轉時，反應爐核心必須維持在哪一種臨界狀態？',
          options: [
            { id: 'a', text: '次臨界（中子逸散率 > 產生率）' },
            { id: 'b', text: '臨界（中子損失率 = 產生率，每次分裂平均維持 1 顆有效中子）' },
            { id: 'c', text: '超臨界（中子數每代持續倍增）' },
            { id: 'd', text: '無中子狀態' }
          ],
          correctId: 'b',
          explanation: '商業發電需穩定輸出恆定熱功率，因此透過控制棒精準維持在「臨界」狀態；次臨界會熄滅，超臨界則會導致功率急遽失控。'
        },
        {
          id: 'c7-q3',
          question: '壓水式反應爐（PWR）採用封閉的「一次冷卻迴路」與「二次冷卻迴路」透過熱交換器傳熱，此設計最重要的安全優點為何？',
          options: [
            { id: 'a', text: '可讓反應爐不需使用任何控制棒' },
            { id: 'b', text: '降低流經核心的放射性物質隨蒸氣外洩至渦輪機與外部環境的風險' },
            { id: 'c', text: '能直接把 ²³⁵U 濃縮度提升到 90%' },
            { id: 'd', text: '完全消除核廢料的放射性' }
          ],
          correctId: 'b',
          explanation: '一次冷卻水在圍阻體內封閉循環，僅透過熱交換器將熱能傳給二次側乾淨水產生蒸氣推動渦輪，大幅減少放射性物質外洩機會。'
        }
      ],
      problems: [
        {
          id: 'ch21-p7',
          label: '應用題 21-7：核分裂方程式平衡與 1000 MW 核電廠年耗 ²³⁵U 估算',
          question: '(a) 請補齊核分裂反應的缺漏中子數：²³⁵₉₂U + ¹₀n → ¹⁴²₅₆Ba + ⁹¹₃₆Kr + ___ ¹₀n。(b) 已知每次 ²³⁵U 分裂平均釋放 3.0 × 10⁻¹¹ J 能量，若核電廠發電效率為 40%，發電功率為 1000 MW（1.0 × 10⁹ J/s），請問運轉 1 年（3.156 × 10⁷ s）約需消耗多少公斤的 ²³⁵U？（亞佛加厥數 6.022 × 10²³ mol⁻¹，²³⁵U 莫耳質量 235 g/mol）',
          solution: [
            '(a) 反應物總質量數 = 235 + 1 = 236；產物已知 142 + 91 = 233，差值為 3，且原子序 56 + 36 = 92 已平衡，故釋出 3 個中子（3 ¹₀n）。',
            '(b) 一年輸出總電能 = 1.0 × 10⁹ J/s × 3.156 × 10⁷ s = 3.156 × 10¹⁶ J。',
            '因熱電轉換效率為 40%，所需總核熱能 = 3.156 × 10¹⁶ J / 0.40 = 7.89 × 10¹⁶ J。',
            '所需分裂的 ²³⁵U 核數 = (7.89 × 10¹⁶ J) / (3.0 × 10⁻¹¹ J/核) = 2.63 × 10²⁷ 個原子核。',
            '換算質量 = (2.63 × 10²⁷ / 6.022 × 10²³ mol⁻¹) × 0.235 kg/mol ≈ 1.03 × 10³ kg（約 1 公噸 ²³⁵U 即可供應 1000 MW 電廠一整年！）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-8
    // =========================================================================
    {
      slug: 'c8-nuclear-fusion-stars',
      badge: '21-8',
      groupId: 'g3-power-biology',
      titleZh: '核融合、托卡馬克與恆星元素合成',
      titleEn: 'Nuclear Fusion & Stellar Nucleosynthesis',
      summaryZh: '探究熱核融合為何需數千萬度高溫與磁場約束，並沿恆星演化歷程揭開宇宙中碳、氧、鐵與超重元素的起源。',
      estimatedMinutes: 7,
      learnSectionId: 'ch21-c8-learn',
      practiceSectionId: 'ch21-c8-practice',
      flashcards: [
        {
          id: 'ch21-fc-17',
          termZh: '熱核融合與托卡馬克',
          termEn: 'Thermonuclear Fusion & Tokamak',
          definition: '輕核結合為較重核並釋放龐大能量的過程；因原子核帶正電互斥，需極高溫度（氘–氚融合最低約 4,000 萬 K），常以托卡馬克強力磁場約束高溫電漿。',
          example: '²₁H + ³₁H → ⁴₂He + ¹₀n，產物氦-4 不具放射性，燃料來源豐富。'
        },
        {
          id: 'ch21-fc-18',
          termZh: '恆星核合成與超新星爆發',
          termEn: 'Stellar Nucleosynthesis & Supernova',
          definition: '恆星依序進行氫燃燒（H → He）、氦燃燒（3 ⁴He → ¹²C → ¹⁶O）與進階燃燒直到形成 ⁵⁶Fe 核心；比鐵更重的元素則在超新星爆發的劇烈中子捕獲中誕生。',
          example: '體內的碳與氧源自古老紅巨星核心，而金、銀、碘、鈾則來自超新星爆發。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '氘（²₁H）與氚（³₁H）的核融合反應為何必須在至少約 4,000 萬 K 的極端高溫下才能發生？',
          options: [
            { id: 'a', text: '為了讓中子加速撞擊原子核' },
            { id: 'b', text: '原子核需具備極高動能，才能克服彼此帶正電之間的強烈靜電斥力' },
            { id: 'c', text: '低溫下氘與氚會變成固體無法混合' },
            { id: 'd', text: '高溫能增加原子核的質量虧損' }
          ],
          correctId: 'b',
          explanation: '氘核與氚核皆帶 +1 電荷，在極近距離下靜電排斥力極強，唯有極高溫度賦予足夠動能才能讓兩核靠近至強核力作用範圍內發生融合。'
        },
        {
          id: 'c8-q2',
          question: '大質量恆星核心演化至以鐵-56（⁵⁶₂₆Fe）為主時，為何無法再透過核融合繼續維持恆星穩定並最終引發超新星塌縮？',
          options: [
            { id: 'a', text: '鐵-56 已經具有最高的每核子束縛能之一，繼續融合成更重核會「吸收」能量而非釋放能量' },
            { id: 'b', text: '鐵-56 不帶電荷無法參與核反應' },
            { id: 'c', text: '鐵-56 的半衰期只有幾秒鐘' },
            { id: 'd', text: '鐵-56 會在低溫下蒸發離開恆星' }
          ],
          correctId: 'a',
          explanation: '⁵⁶Fe 位於每核子束縛能曲線上端頂峰，融合比鐵更重的原子核屬吸熱反應，核心失去向外輻射壓支撐後便在巨大重力下崩塌並引發超新星爆發。'
        },
        {
          id: 'c8-q3',
          question: '在太陽系元素豐度中，碳（Z = 6）與氧（Z = 8）的含量比鋰（Z = 3）、鈹（Z = 4）、硼（Z = 5）高出百萬倍以上，最主要的核化學原因為何？',
          options: [
            { id: 'a', text: '鋰、鈹、硼在大霹靂後全數蒸發' },
            { id: 'b', text: '紅巨星氦燃燒直接由三個 ⁴He 結合生成 ¹²C（再捕獲 ⁴He 成 ¹⁶O），跳過了原子序 3、4、5 的元素' },
            { id: 'c', text: '碳與氧都是超新星爆發後才生成的' },
            { id: 'd', text: '碳與氧的半衰期比鋰長很多' }
          ],
          correctId: 'b',
          explanation: '氦燃燒透過兩顆 α 粒子形成短命 ⁸Be 後迅速捕獲第三顆 α 粒子直接跳到 ¹²C，再捕獲 α 粒子生成 ¹⁶O，因此繞過了 Li、Be、B。'
        }
      ],
      problems: [
        {
          id: 'ch21-p8',
          label: '應用題 21-8：計算氘–氚（D–T）核融合每莫耳釋放的能量',
          question: '受控核融合最受矚目的反應為 ²₁H + ³₁H → ⁴₂He + ¹₀n。已知原子質量：²H = 2.01410 u，³H = 3.01605 u，⁴He = 4.00260 u，中子質量 = 1.00866 u，光速 c = 2.9979 × 10⁸ m/s。請計算每莫耳反應釋放的能量（J/mol），並與燃燒 1 mol 甲烷（ΔH° = −890 kJ/mol）比較。',
          solution: [
            '步驟 1：兩側中性原子核外電子總數皆為 2 個（1 + 1 = 2），電子質量完全抵銷，可直接以原子質量計算 Δm：',
            'Δm = (4.00260 + 1.00866) − (2.01410 + 3.01605) = 5.01126 − 5.03015 = −0.01889 u。',
            '步驟 2：每莫耳質量變化 Δm = −0.01889 g = −1.889 × 10⁻⁵ kg/mol。',
            '步驟 3：ΔE = c²Δm = (2.9979 × 10⁸ m/s)² × (−1.889 × 10⁻⁵ kg/mol) = −1.698 × 10¹² J/mol ≈ −1.70 × 10⁹ kJ/mol。',
            '步驟 4：釋放能量約為燃燒 1 mol 甲烷（890 kJ/mol）的 190 萬倍！'
          ]
        }
      ]
    },

    // =========================================================================
    // 21-9
    // =========================================================================
    {
      slug: 'c9-radiation-living-systems',
      badge: '21-9',
      groupId: 'g3-power-biology',
      titleZh: '游離輻射、劑量換算與生物醫學應用',
      titleEn: 'Radiation Doses & Biological Effects',
      summaryZh: '理解游離輻射誘發水分子自由基傷害的機制，熟練 Gy/rad 與 Sv/rem（含 RBE）劑量換算，並認識背景輻射與癌症放射治療。',
      estimatedMinutes: 8,
      learnSectionId: 'ch21-c9-learn',
      practiceSectionId: 'ch21-c9-practice',
      flashcards: [
        {
          id: 'ch21-fc-19',
          termZh: '游離輻射與羥基自由基（·OH）',
          termEn: 'Ionizing Radiation & Hydroxyl Radical',
          definition: '能量高於水游離門檻（1216 kJ/mol）的輻射（α、β、γ、X 光）可從體內水分子奪走電子，經 H₂O⁺ + H₂O → H₃O⁺ + ·OH 產生具未成對電子的高活性自由基，破壞 DNA 與細胞調控。',
          example: '骨髓、造血組織等快速分裂的細胞對游離輻射傷害最為敏感。'
        },
        {
          id: 'ch21-fc-20',
          termZh: '吸收劑量（Gy/rad）與有效劑量（Sv/rem）',
          termEn: 'Absorbed Dose & Effective Dose (RBE)',
          definition: '1 Gy = 1 J/kg = 100 rad 衡量能量沉積；乘上相對生物效應 RBE（β、γ 約 1，α 約 10）即得衡量生物傷害的有效劑量：Sv = Gy × RBE，1 Sv = 100 rem。',
          example: '一般人每年平均背景輻射約 3.6 mSv（自然來源佔 82%，其中氡氣約 2 mSv）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '若人體均勻吸收了 0.010 J/kg（0.010 Gy）的 α 射線（RBE = 10），其有效劑量相當於多少 rem？',
          options: [
            { id: 'a', text: '0.010 rem' },
            { id: 'b', text: '1.0 rem' },
            { id: 'c', text: '10 rem' },
            { id: 'd', text: '100 rem' }
          ],
          correctId: 'c',
          explanation: '0.010 Gy = 1.0 rad；有效劑量 rem = rad × RBE = 1.0 × 10 = 10 rem（亦即 0.010 Gy × 10 = 0.10 Sv = 10 rem）。'
        },
        {
          id: 'c9-q2',
          question: '為何 α 射線源在體外時相對容易防護，一旦被吸入或誤食進入體內卻極度危險？',
          options: [
            { id: 'a', text: 'α 粒子進入體內後會變成 γ 射線' },
            { id: 'b', text: '體外可被皮膚角質層擋住；但在體內短距離內會將全部能量高密度釋放給周圍活細胞（RBE ≈ 10），造成劇烈局部傷害' },
            { id: 'c', text: 'α 粒子在體內不會游離水分子' },
            { id: 'd', text: '皮膚會反射 α 粒子但內臟會加速它' }
          ],
          correctId: 'b',
          explanation: 'α 粒子質量大且帶 2+ 電荷，在極短射程內產生極高密度游離，體外僅停在表皮死細胞層，進入體內則直接猛烈破壞鄰近活細胞與 DNA。'
        },
        {
          id: 'c9-q3',
          question: '硼中子捕獲治療（BNCT）先讓非放射性的 ¹⁰₅B 濃縮在腫瘤細胞內，再以中子照射引發 ¹⁰₅B + ¹₀n → ⁷₃Li + ⁴₂He。此療法能精準殺傷腫瘤並保護遠處健康組織的關鍵為何？',
          options: [
            { id: 'a', text: '產生的 α 粒子穿透距離極短，僅摧毀含硼的腫瘤細胞而不波及遠處正常組織' },
            { id: 'b', text: '產生的鋰-7 會直接修復健康細胞' },
            { id: 'c', text: '中子只會照射到腫瘤而完全不經過皮膚' },
            { id: 'd', text: '硼-10 本身具有強烈 γ 射線' }
          ],
          correctId: 'a',
          explanation: 'BNCT 巧妙利用 α 粒子極短的射程（約單一細胞尺度）與高生物破壞力（RBE ≈ 10），將殺傷範圍精準侷限在富集 ¹⁰B 的癌細胞內。'
        }
      ],
      problems: [
        {
          id: 'ch21-p9',
          label: '應用題 21-9：意外暴露於 ⁹⁰Sr β 射線源的劑量風險評估',
          question: '一名體重 65 kg 的工作人員不慎暴露於活度 15 mCi 的 ⁹⁰Sr β 射線源下 240 秒。已知每個 β 粒子能量為 8.75 × 10⁻¹⁴ J，人體吸收其中 7.5% 的輻射並均勻分布全身，β 射線的 RBE = 1.0（1 Ci = 3.7 × 10¹⁰ Bq）。(a) 求輻射源活度（Bq）；(b) 求吸收劑量（Gy 與 rad）；(c) 求有效劑量（Sv 與 mSv），並與單次乳房 X 光攝影（3 mSv）比較。',
          solution: [
            '(a) 活度 = 15 × 10⁻³ Ci × 3.7 × 10¹⁰ Bq/Ci = 5.55 × 10⁸ Bq（每秒 5.55 × 10⁸ 次蛻變）。',
            '(b) 240 秒內釋出粒子總數 = 5.55 × 10⁸ s⁻¹ × 240 s = 1.332 × 10¹¹ 個。',
            '人體吸收總能量 = 1.332 × 10¹¹ × 0.075 × 8.75 × 10⁻¹⁴ J = 8.74 × 10⁻⁴ J。',
            '吸收劑量 = (8.74 × 10⁻⁴ J) / 65 kg = 1.34 × 10⁻⁵ Gy = 1.34 × 10⁻³ rad。',
            '(c) 有效劑量 = 1.34 × 10⁻⁵ Gy × 1.0 = 1.34 × 10⁻⁵ Sv = 0.0134 mSv，遠低於單次乳房 X 光攝影的 3 mSv。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch21-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列哪一種衰變過程會使原子核的原子序（Z）減少 1，但質量數（A）保持不變？',
      options: [
        { id: 'a', text: 'α 衰變' },
        { id: 'b', text: 'β⁻ 衰變' },
        { id: 'c', text: '正子發射（β⁺）或電子捕獲' },
        { id: 'd', text: 'γ 射線釋放' }
      ],
      correctId: 'c',
      explanation: '正子發射（p → n + β⁺）與電子捕獲（p + e⁻ → n）皆將 1 個質子轉為 1 個中子，因此 Z 減 1 且總核子數 A 不變。'
    },
    {
      id: 'rev-q2',
      question: '原子序 Z = 54、質量數 A = 118 的氙-118（¹¹⁸₅₄Xe）具有 64 個中子（n/p = 1.19），明顯低於該區間穩定核的 n/p 比（約 1.40）。預測其主要衰變方向為？',
      options: [
        { id: 'a', text: 'β⁻ 衰變以降低 n/p 比' },
        { id: 'b', text: '電子捕獲或正子發射以提高 n/p 比' },
        { id: 'c', text: '因 Z < 84 故必定完全穩定' },
        { id: 'd', text: '立即發生自發核融合' }
      ],
      correctId: 'b',
      explanation: '¹¹⁸₅₄Xe 位於核穩定帶下方（質子過多），需透過電子捕獲或正子發射將質子轉為中子，藉此提高 n/p 比靠近穩定帶。'
    },
    {
      id: 'rev-q3',
      question: '在簡寫核蛻變 ¹⁶₈O(p, α)X 中，產物核種 X 應為下列何者？',
      options: [
        { id: 'a', text: '¹³₇N' },
        { id: 'b', text: '¹³₆C' },
        { id: 'c', text: '¹⁴₇N' },
        { id: 'd', text: '¹⁵₈O' }
      ],
      correctId: 'a',
      explanation: '¹⁶₈O + ¹₁H → X + ⁴₂He：由守恆得 A = 16 + 1 − 4 = 13，Z = 8 + 1 − 2 = 7，原子序 7 為氮（N），故為 ¹³₇N。'
    },
    {
      id: 'rev-q4',
      question: '放射性核廢料 ¹³⁷Cs 的半衰期為 30.2 年。若某樣品的活度已下降至初始值的 35.2%，該樣品大約存放了多少年？',
      options: [
        { id: 'a', text: '約 15.4 年' },
        { id: 'b', text: '約 31.5 年' },
        { id: 'c', text: '約 45.5 年' },
        { id: 'd', text: '約 90.6 年' }
      ],
      correctId: 'c',
      explanation: 'k = 0.693 / 30.2 = 0.02295 yr⁻¹；t = −(1 / 0.02295) ln(0.352) ≈ 45.5 年（介於 1 個與 2 個半衰期之間）。'
    },
    {
      id: 'rev-q5',
      question: '在核醫學 PET 掃描中，為何 ¹¹C（t₁/₂ = 20.4 min）與 ¹⁵O（t₁/₂ = 2 min）等正子發射體必須在醫院現場以迴旋加速器製造並立即注射？',
      options: [
        { id: 'a', text: '因為它們在運送途中會與氧氣爆炸' },
        { id: 'b', text: '因為半衰期極短，長途運輸尚未抵達醫院前就會衰變殆盡' },
        { id: 'c', text: '因為它們只有在磁場中才具放射性' },
        { id: 'd', text: '因為必須在 4,000 萬 K 下保存' }
      ],
      correctId: 'b',
      explanation: '數分鐘至數十分鐘的短半衰期雖可降低病患後續輻射暴露，但也意味著無法遠距配送，必須在院內加速器即時製備。'
    },
    {
      id: 'rev-q6',
      question: '下列關於每核子束縛能（Binding Energy per Nucleon）與核反應能量的敘述，何者正確？',
      options: [
        { id: 'a', text: '鈾-238 的每核子束縛能高於鐵-56' },
        { id: 'b', text: '每核子束縛能愈高代表原子核愈穩定，因此輕核融合與重核分裂皆朝向鐵-56 方向移動而釋放能量' },
        { id: 'c', text: '氦-4 的每核子束縛能極低，因此氫融合不會放熱' },
        { id: 'd', text: '核反應的能量變化與質量變化無關' }
      ],
      correctId: 'b',
      explanation: '中等質量核（⁵⁶Fe、⁶²Ni 附近）每核子束縛能最高、最穩定；輕核融合往右上升、重核分裂往左上升，兩者都伴隨質量虧損增加並釋放巨量能量。'
    },
    {
      id: 'rev-q7',
      question: '比較壓水式反應爐（PWR）、重水式反應爐與快中子滋生反應爐（Fast Breeder Reactor），下列敘述何者正確？',
      options: [
        { id: 'a', text: '快中子滋生反應爐不使用減速劑，並以液態金屬（如鈉）作冷卻劑，可將 ²³⁸U 轉化為可分裂的 ²³⁹Pu' },
        { id: 'b', text: '壓水式反應爐可以直接使用未濃縮的天然鈾（0.7% ²³⁵U）發電' },
        { id: 'c', text: '重水（D₂O）比普通水（H₂O）吸收更多中子' },
        { id: 'd', text: '核反應爐核心可能像原子彈一樣發生超臨界核爆' }
      ],
      correctId: 'a',
      explanation: '快中子滋生爐不用減速劑且以液態鈉冷卻，利用快中子讓外圍 ²³⁸U 轉化為 ²³⁹Pu；PWR 燃料僅濃縮 3–5%，不可能像原子彈般核爆。'
    },
    {
      id: 'rev-q8',
      question: '估計核廢料需存放至生物安全水準通常需經歷約 10 個半衰期。對於半衰期 28.8 年的 ⁹⁰Sr 與半衰期 24,000 年的 ²³⁹Pu，分別約需存放多久？',
      options: [
        { id: 'a', text: '約 29 年與 24,000 年' },
        { id: 'b', text: '約 288 年與 240,000 年' },
        { id: 'c', text: '約 58 年與 48,000 年' },
        { id: 'd', text: '約 100 年與 1,000 年' }
      ],
      correctId: 'b',
      explanation: '經歷 10 個半衰期後殘留量降至 (1/2)¹⁰ ≈ 0.098%（約千分之一）：⁹⁰Sr 需約 288 年（近 300 年），²³⁹Pu 則需高達 240,000 年。'
    },
    {
      id: 'rev-q9',
      question: '游離輻射穿透富含水分的人體組織時，為何會引發連鎖生化傷害？',
      options: [
        { id: 'a', text: '使水分子直接沸騰蒸發' },
        { id: 'b', text: '將水分子游離並生成具未成對電子的羥基自由基（·OH），進而連續攻擊 DNA 與生物大分子' },
        { id: 'c', text: '將體內水分轉化為重水' },
        { id: 'd', text: '使水分子結冰破壞細胞膜' }
      ],
      correctId: 'b',
      explanation: '人體組織含水率逾 70%，游離輻射使水失去電子形成 H₂O⁺，隨即與另一水分子反應生成高活性自由基 ·OH，引發自由基連鎖反應傷害細胞。'
    },
    {
      id: 'rev-q10',
      question: '一般民眾每年承受的總背景輻射（約 3.6 mSv）中，佔比最高（超過一半）的單一來源為何？',
      options: [
        { id: 'a', text: '核能發電廠運轉排放' },
        { id: 'b', text: '地底岩石鈾衰變滲出並累積於室內通風不良處的天然氡氣（Radon，約 2.0 mSv）' },
        { id: 'c', text: '微波爐與手機無線電波' },
        { id: 'd', text: '牙科 X 光攝影' }
      ],
      correctId: 'b',
      explanation: '自然背景輻射佔年總暴露量的 82%，其中從地底滲出的重鈍氣氡（Rn-222）約佔 2.0 mSv，是單一最大來源；微波與無線電波屬非游離輻射。'
    }
  ]
}
