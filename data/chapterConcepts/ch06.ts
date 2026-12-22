import type { ChapterConceptMap } from './types'

export const CH06_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 6,
  chapterKey: 'ch06',
  partLabel: 'Part II · Atomic Structure & Bonding · Chapter 6',
  titleZh: '原子的電子結構',
  subtitleEn: 'Electronic Structure of Atoms',
  introStory:
    '從跨年煙火的絢麗色光、防曬乳阻擋紫外線的原理，到醫院裡無輻射傷害的 MRI 核磁共振影像，背後的答案全都藏在「原子裡的電子如何排列」。本章將帶你從光的波動性與光子能量出發，走過線狀光譜與波耳模型，進入物質波、量子數與軌域形狀的現代量子圖像，最後學會用週期表直接讀出任何元素的電子組態。',
  groups: [
    {
      id: 'light-quantization',
      labelZh: '一、光與量子化起源',
      labelEn: 'Light & Quantization',
      descriptionZh: '認識電磁輻射的波長與頻率關係，理解光子能量量子化、光電效應，以及氫原子線狀光譜與波耳能階模型。',
      color: 'teal'
    },
    {
      id: 'quantum-orbitals',
      labelZh: '二、量子力學與原子軌域',
      labelEn: 'Quantum Mechanics & Orbitals',
      descriptionZh: '透過德布羅意物質波與海森堡測不準原理理解電子雲概念，並掌握三大空間量子數、徑向機率與軌域節面。',
      color: 'amber'
    },
    {
      id: 'electron-configurations',
      labelZh: '三、多電子組態與週期表',
      labelEn: 'Electron Configurations & Periodic Table',
      descriptionZh: '學習多電子能階分裂、電子自旋與包立不相容原理，運用洪德定則繪製軌域圖，並從週期表區塊掌握反常組態。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-wave-spectrum',
      badge: '6-1',
      groupId: 'light-quantization',
      titleZh: '光的波動性與電磁光譜',
      titleEn: 'Wave Nature of Light & Electromagnetic Spectrum',
      summaryZh: '掌握真空中光速關係 λν = c，區分伽馬射線、X 光、紫外線、可見光、紅外線、微波與無線電波的波長與頻率排序。',
      estimatedMinutes: 5,
      learnSectionId: 'ch06-c1-learn',
      practiceSectionId: 'ch06-c1-practice',
      flashcards: [
        {
          id: 'ch06-fc-1',
          termZh: '電磁輻射與光速關係',
          termEn: 'Electromagnetic Radiation (λν = c)',
          definition: '在真空中以固定光速 c = 2.998 × 10⁸ m/s 傳播的週期性電場與磁場振盪，其波長 λ 與頻率 ν 成反比。',
          example: '鈉氣路燈的黃光波長 589 nm，對應頻率為 5.09 × 10¹⁴ s⁻¹；FM 廣播 106.5 MHz 則對應波長 2.82 m。'
        },
        {
          id: 'ch06-fc-13',
          termZh: '電磁光譜區段排列',
          termEn: 'Electromagnetic Spectrum Regions',
          definition: '依波長由短到長（頻率由高到低）依序為：伽馬射線、X 射線、紫外線（UV）、可見光（400–750 nm）、紅外線（IR）、微波與無線電波。',
          example: '人眼可見光僅佔整個電磁光譜極窄的區段，藍紫光（~400 nm）頻率高於紅光（~700 nm）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '某地方 FM 廣播電台的發射頻率為 106.5 MHz（1 MHz = 10⁶ s⁻¹），已知光速 c = 2.998 × 10⁸ m/s，該無線電波的波長最接近何者？',
          options: [
            { id: 'a', text: '0.355 m' },
            { id: 'b', text: '2.82 m' },
            { id: 'c', text: '2.82 × 10⁶ m' },
            { id: 'd', text: '3.19 × 10¹⁶ m' }
          ],
          correctId: 'b',
          explanation: '利用 λ = c / ν = (2.998 × 10⁸ m/s) / (1.065 × 10⁸ s⁻¹) ≈ 2.82 m。'
        },
        {
          id: 'c1-q2',
          question: '下列電磁輻射若依照「頻率由低到高（波長由長到短）」排列，何者完全正確？',
          options: [
            { id: 'a', text: '紫外線 ＜ 可見光 ＜ 紅外線 ＜ 微波' },
            { id: 'b', text: '微波 ＜ 紅外線 ＜ 可見光 ＜ 紫外線' },
            { id: 'c', text: 'X 射線 ＜ 紫外線 ＜ 微波 ＜ 無線電波' },
            { id: 'd', text: '紅外線 ＜ 微波 ＜ 可見光 ＜ 伽馬射線' }
          ],
          correctId: 'b',
          explanation: '真空中 λν = c，波長越長頻率越低。由低頻到高頻依序為無線電波 ＜ 微波 ＜ 紅外線 ＜ 可見光 ＜ 紫外線 ＜ X 射線 ＜ 伽馬射線。'
        },
        {
          id: 'c1-q3',
          question: '一支天文指星用綠光雷射筆的波長為 532 nm（1 nm = 10⁻⁹ m），已知真空中光速 c = 2.998 × 10⁸ m/s，其頻率最接近何者？',
          options: [
            { id: 'a', text: '1.77 × 10⁻¹⁵ s⁻¹' },
            { id: 'b', text: '5.64 × 10⁵ s⁻¹' },
            { id: 'c', text: '5.64 × 10¹⁴ s⁻¹' },
            { id: 'd', text: '1.59 × 10² s⁻¹' }
          ],
          correctId: 'c',
          explanation: '先換算 λ = 532 nm = 5.32 × 10⁻⁷ m，代入 ν = c / λ = (2.998 × 10⁸ m/s) / (5.32 × 10⁻⁷ m) ≈ 5.64 × 10¹⁴ s⁻¹。'
        }
      ],
      problems: [
        {
          id: 'ch06-p5',
          label: '應用題 · 鈉氣路燈黃光與家用微波爐的波長頻率換算',
          question: '已知真空中光速 c = 2.998 × 10⁸ m/s。(a) 傳統鈉氣路燈發出的特徵黃光波長為 589 nm，計算其頻率 ν（s⁻¹）；(b) 家用微波爐的操作頻率為 2450 MHz（1 MHz = 10⁶ s⁻¹），計算其波長 λ（cm）；(c) 比較兩者頻率相差約幾倍。',
          solution: [
            '(a) 將波長換算為公尺：λ = 589 nm = 5.89 × 10⁻⁷ m。代入 ν = c / λ = (2.998 × 10⁸ m/s) / (5.89 × 10⁻⁷ m) ≈ 5.09 × 10¹⁴ s⁻¹。',
            '(b) 將頻率換算為 Hz：ν = 2450 MHz = 2.450 × 10⁹ s⁻¹。代入 λ = c / ν = (2.998 × 10⁸ m/s) / (2.450 × 10⁹ s⁻¹) ≈ 0.1224 m = 12.2 cm。',
            '(c) 頻率比值 = (5.09 × 10¹⁴) / (2.45 × 10⁹) ≈ 2.08 × 10⁵，可見光黃光的頻率約為家用微波的二十萬倍。'
          ]
        }
      ]
    },
    {
      slug: 'c2-photoelectric',
      badge: '6-2',
      groupId: 'light-quantization',
      titleZh: '光子能量與光電效應',
      titleEn: 'Quantized Energy & Photoelectric Effect',
      summaryZh: '理解能量量子化與光子概念 E = hν = hc/λ，並解釋金屬功函數 Φ、門檻頻率 ν₀ 與光強度的角色差異。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c2-learn',
      practiceSectionId: 'ch06-c2-practice',
      flashcards: [
        {
          id: 'ch06-fc-2',
          termZh: '光子與能量量子化',
          termEn: 'Photon & Quantized Energy (E = hν)',
          definition: '輻射能量並非連續流體，而是以最小能量包裹「光子」傳遞，單顆光子能量為 E = hν = hc/λ（h = 6.626 × 10⁻³⁴ J·s）。',
          example: '紫外線波長較短、單顆光子能量足以打斷皮膚化學鍵造成曬傷；微波爐波長較長，光子能量遠低於斷鍵能量。'
        },
        {
          id: 'ch06-fc-3',
          termZh: '光電效應與功函數',
          termEn: 'Photoelectric Effect & Work Function (Φ)',
          definition: '當入射光單顆光子能量大於或等於金屬表面束縛電子的最低能量（功函數 Φ）時，電子會立即從金屬表面逸出；多餘能量轉為電子動能。',
          example: '若入射光頻率低於金屬門檻頻率 ν₀，無論把光強度調得多亮，都不會有光電子逸出。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '在光電效應實驗中，若照射金屬的紅光頻率低於該金屬的門檻頻率 ν₀，下列哪種做法能讓金屬表面成功逸出電子？',
          options: [
            { id: 'a', text: '將同一支紅光雷射的亮度（光強度）調高 10 倍' },
            { id: 'b', text: '延長紅光照射金屬的時間至一小時' },
            { id: 'c', text: '改用波長更短（頻率高於 ν₀）的藍紫光或紫外線照射' },
            { id: 'd', text: '將金屬板面積擴大為原來的兩倍' }
          ],
          correctId: 'c',
          explanation: '光強度只增加每秒光子數，不改變單顆光子能量 hν。必須縮短波長、提高頻率使 hν ≥ Φ，才能打出光電子。'
        },
        {
          id: 'c2-q2',
          question: '比較波長 400 nm 的紫光與波長 650 nm 的紅光，下列關於單顆光子能量的敘述何者正確？',
          options: [
            { id: 'a', text: '紅光光子能量約為紫光的 1.63 倍' },
            { id: 'b', text: '紫光光子能量約為紅光的 1.63 倍' },
            { id: 'c', text: '兩者同屬可見光，因此單顆光子能量完全相同' },
            { id: 'd', text: '紫光與紅光能量只取決於燈泡功率，與波長無關' }
          ],
          correctId: 'b',
          explanation: '單顆光子能量 E = hc / λ 與波長成反比，因此 E(紫) / E(紅) = λ(紅) / λ(紫) = 650 / 400 = 1.625 ≈ 1.63 倍。'
        },
        {
          id: 'c2-q3',
          question: '已知金屬鈉（Na）的功函數 Φ = 3.65 × 10⁻¹⁹ J。若以波長 400 nm 的紫光照射鈉金屬表面（h = 6.626 × 10⁻³⁴ J·s，c = 2.998 × 10⁸ m/s），逸出光電子的最大動能 Eₖ 最接近何者？',
          options: [
            { id: 'a', text: '0 J（無法打出電子）' },
            { id: 'b', text: '1.32 × 10⁻¹⁹ J' },
            { id: 'c', text: '3.65 × 10⁻¹⁹ J' },
            { id: 'd', text: '4.97 × 10⁻¹⁹ J' }
          ],
          correctId: 'b',
          explanation: '單顆 400 nm 光子能量 E = hc / λ = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (4.00 × 10⁻⁷) ≈ 4.97 × 10⁻¹⁹ J。由於 E ＞ Φ，最大動能 Eₖ = E − Φ = 4.97 × 10⁻¹⁹ − 3.65 × 10⁻¹⁹ = 1.32 × 10⁻¹⁹ J。'
        }
      ],
      problems: [
        {
          id: 'ch06-p1',
          label: '應用題 · 紫外線曬傷能量與化學鍵斷裂',
          question: '波長為 325 nm 的紫外線（UV）照射皮膚時容易造成曬傷。已知 c = 2.998 × 10⁸ m/s、h = 6.626 × 10⁻³⁴ J·s、亞佛加厥常數 N_A = 6.022 × 10²³ mol⁻¹。請計算：(a) 單顆 325 nm 光子的能量（J）；(b) 1.00 mol 此波長光子的總能量（kJ/mol）；(c) 若此能量恰足以打斷皮膚分子中的平均化學鍵，估計其鍵能大小。',
          solution: [
            '(a) 先將波長換算為公尺：λ = 325 nm = 3.25 × 10⁻⁷ m。',
            '代入 E = hc / λ = (6.626 × 10⁻³⁴ J·s × 2.998 × 10⁸ m/s) / (3.25 × 10⁻⁷ m) = 6.11 × 10⁻¹⁹ J/光子。',
            '(b) 計算每莫耳光子能量：E_mol = (6.11 × 10⁻¹⁹ J) × (6.022 × 10²³ mol⁻¹) = 3.68 × 10⁵ J/mol = 368 kJ/mol。',
            '(c) 許多有機分子單鍵（如 C–C、C–N、C–O）的鍵能落在 300–400 kJ/mol 之間，因此 325 nm 紫外線光子足以直接打斷化學鍵並造成細胞損傷。'
          ]
        }
      ]
    },
    {
      slug: 'c3-bohr-model',
      badge: '6-3',
      groupId: 'light-quantization',
      titleZh: '線狀光譜與波耳模型',
      titleEn: 'Line Spectra & Bohr Model',
      summaryZh: '了解氣體線狀光譜與連續光譜的差異，利用波耳能階公式計算氫原子躍遷的 ΔE、放吸光波長與光譜系列。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c3-learn',
      practiceSectionId: 'ch06-c3-practice',
      flashcards: [
        {
          id: 'ch06-fc-4',
          termZh: '線狀光譜與波耳模型',
          termEn: 'Line Spectrum & Bohr Model',
          definition: '受激氣體原子只放出特定波長的離散光譜線，因為電子只能在量子化能階（氫原子 Eₙ = −2.18 × 10⁻¹⁸ J / n²）間躍遷並放出或吸收對應能階差的光子。',
          example: '氫原子電子從 n = 3, 4, 5, 6 降回 n = 2 時，會放出 656、486、434、410 nm 四條巴耳末可見光譜線。'
        },
        {
          id: 'ch06-fc-14',
          termZh: '氫原子三大光譜系列',
          termEn: 'Lyman, Balmer & Paschen Series',
          definition: '以終點（較低）能階區分：降回 n = 1 為萊曼系列（紫外線）；降回 n = 2 為巴耳末系列（可見光）；降回 n = 3 為帕申系列（紅外線）。',
          example: '能階越低（n 越小）間距越大，因此萊曼系列的躍遷能量遠大於巴耳末與帕申系列。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '下列哪一個氫原子電子躍遷所放出的光子「波長最短」？',
          options: [
            { id: 'a', text: 'n = 4 → n = 2' },
            { id: 'b', text: 'n = 6 → n = 4' },
            { id: 'c', text: 'n = 10 → n = 6' },
            { id: 'd', text: 'n = 4 → n = 3' }
          ],
          correctId: 'a',
          explanation: '波長最短對應能量差 ΔE 最大。由於能階隨 n 增加而迅速變密，n = 4 → n = 2 跨越的能量差（1/4 − 1/16 = 3/16）遠大於其餘選項。'
        },
        {
          id: 'c3-q2',
          question: '氫原子電子由 n = 3 激發態降回 n = 2 能階時（Eₙ = −2.18 × 10⁻¹⁸ J / n²，h = 6.626 × 10⁻³⁴ J·s，c = 2.998 × 10⁸ m/s），所放出的巴耳末紅光波長約為何者？',
          options: [
            { id: 'a', text: '122 nm（紫外線）' },
            { id: 'b', text: '486 nm（藍綠光）' },
            { id: 'c', text: '656 nm（紅光）' },
            { id: 'd', text: '1875 nm（紅外線）' }
          ],
          correctId: 'c',
          explanation: 'ΔE = (−2.18 × 10⁻¹⁸ J)(1/2² − 1/3²) = (−2.18 × 10⁻¹⁸ J)(5/36) ≈ −3.03 × 10⁻¹⁹ J。放出光子波長 λ = hc / |ΔE| = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (3.03 × 10⁻¹⁹) ≈ 6.56 × 10⁻⁷ m = 656 nm。'
        },
        {
          id: 'c3-q3',
          question: '當一顆處於基態（n = 1）的氫原子電子躍遷至激發態（n = 3）時，關於能量的敘述何者正確？',
          options: [
            { id: 'a', text: '原子放出一個能量為 1.94 × 10⁻¹⁸ J 的光子' },
            { id: 'b', text: '原子吸收一個能量為 1.94 × 10⁻¹⁸ J 的光子' },
            { id: 'c', text: '原子放出連續光譜，因為電子遠離原子核' },
            { id: 'd', text: 'ΔE 為負值，表示電子變得更穩定' }
          ],
          correctId: 'b',
          explanation: '從低能階 n = 1 跳至高能階 n = 3 需要吸收能量：ΔE = (−2.18 × 10⁻¹⁸ J)(1/3² − 1/1²) = +1.94 × 10⁻¹⁸ J，正號代表吸收光子。'
        }
      ],
      problems: [
        {
          id: 'ch06-p2',
          label: '應用題 · 氫原子波耳能階躍遷與光譜區域判斷',
          question: '一顆處於 n = 4 激發態的氫原子電子躍遷回基態 n = 1。已知氫原子能階公式為 Eₙ = (−2.18 × 10⁻¹⁸ J)(1/n²)、h = 6.626 × 10⁻³⁴ J·s、c = 2.998 × 10⁸ m/s。請計算：(a) 此次躍遷的能量變化 ΔE；(b) 放出光子的波長（nm）；(c) 該光子屬於電磁光譜的哪個區域？',
          solution: [
            '(a) 代入 ΔE = E_f − E_i = (−2.18 × 10⁻¹⁸ J)(1/1² − 1/4²) = (−2.18 × 10⁻¹⁸ J)(15/16) = −2.04 × 10⁻¹⁸ J。負號代表原子放出能量。',
            '(b) 放出光子能量 E_photon = −ΔE = +2.04 × 10⁻¹⁸ J。由 λ = hc / E_photon = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (2.04 × 10⁻¹⁸) = 9.74 × 10⁻⁸ m = 97.4 nm。',
            '(c) 97.4 nm 遠短於可見光下限（400 nm），屬於紫外線區域（萊曼系列 Lyman Series）。'
          ]
        }
      ]
    },
    {
      slug: 'c4-matter-wave',
      badge: '6-4',
      groupId: 'quantum-orbitals',
      titleZh: '物質波與測不準原理',
      titleEn: 'Matter Waves & Uncertainty Principle',
      summaryZh: '透過 λ = h/mv 比較微觀電子與巨觀物體的波動性，並理解海森堡測不準原理為何讓我們改用電子雲描述原子。',
      estimatedMinutes: 5,
      learnSectionId: 'ch06-c4-learn',
      practiceSectionId: 'ch06-c4-practice',
      flashcards: [
        {
          id: 'ch06-fc-5',
          termZh: '德布羅意物質波',
          termEn: 'de Broglie Matter Wave (λ = h / mv)',
          definition: '所有移動中的物質都具有波動性，其物質波波長與動量 mv 成反比。僅在質量極小的微觀粒子（如電子、中子）上波動性才會顯著。',
          example: '高速電子的物質波波長約 0.1 nm，與原子間距相當，讓電子顯微鏡能解析石墨烯的單顆碳原子。'
        },
        {
          id: 'ch06-fc-6',
          termZh: '海森堡測不準原理',
          termEn: 'Heisenberg Uncertainty Principle',
          definition: '無法同時精確測定微觀粒子的位置與動量，兩者不確定度乘積必滿足 Δx · Δ(mv) ≥ h / (4π)。',
          example: '若將氫原子中電子速度誤差限制在 ±1%，位置不確定度 Δx 會大於 1 nm，超過原子直徑十倍，因此改以機率雲描述電子。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '若電子、質子與一隻飛行中的蚊子恰好以「完全相同的速度 v」移動，下列何者的德布羅意物質波波長 λ 最長？',
          options: [
            { id: 'a', text: '電子（m ≈ 9.11 × 10⁻³¹ kg）' },
            { id: 'b', text: '質子（m ≈ 1.67 × 10⁻²⁷ kg）' },
            { id: 'c', text: '蚊子（m ≈ 1.5 × 10⁻⁶ kg）' },
            { id: 'd', text: '三者速度相同，因此波長完全相等' }
          ],
          correctId: 'a',
          explanation: '由 λ = h / (mv) 可知，速度相同時質量越小，物質波波長越長。電子質量最小，因此波動性最為顯著。'
        },
        {
          id: 'c4-q2',
          question: '原子中一顆電子（m_e = 9.11 × 10⁻³¹ kg）以速度 v = 5.97 × 10⁶ m/s 移動，已知 h = 6.626 × 10⁻³⁴ J·s，其德布羅意波長最接近何者？',
          options: [
            { id: 'a', text: '1.22 × 10⁻¹³ m' },
            { id: 'b', text: '1.22 × 10⁻¹⁰ m（0.122 nm）' },
            { id: 'c', text: '1.22 × 10⁻⁷ m（122 nm）' },
            { id: 'd', text: '8.21 × 10⁹ m' }
          ],
          correctId: 'b',
          explanation: 'λ = h / (mv) = (6.626 × 10⁻³⁴ kg·m²/s) / (9.11 × 10⁻³¹ kg × 5.97 × 10⁶ m/s) ≈ 1.22 × 10⁻¹⁰ m = 0.122 nm，恰好與原子直徑相當。'
        },
        {
          id: 'c4-q3',
          question: '依據海森堡測不準原理 Δx · Δ(mv) ≥ h / (4π)，若實驗者想把微觀電子速度的不確定度 Δv 縮小為原來的一半（測得更精準），則其位置不確定度 Δx 的最小值會如何變化？',
          options: [
            { id: 'a', text: '縮小為原來的一半' },
            { id: 'b', text: '維持不變' },
            { id: 'c', text: '放大為原來的兩倍' },
            { id: 'd', text: '放大為原來的四倍' }
          ],
          correctId: 'c',
          explanation: '最小位置不確定度 Δx_min = h / (4πmΔv) 與 Δv 成反比。將 Δv 減半，Δx_min 就會變為原來的 2 倍，反映位置與動量無法同時精確測定。'
        }
      ],
      problems: [
        {
          id: 'ch06-p3',
          label: '應用題 · 電子顯微鏡物質波與中子繞射計算',
          question: '(a) 電子顯微鏡中，電子經電場加速至速度 v = 9.47 × 10⁶ m/s（電子質量 m_e = 9.11 × 10⁻³¹ kg，h = 6.626 × 10⁻³⁴ J·s），求其德布羅意物質波波長（pm）並比較其與原子尺寸（~100 pm）的關係。(b) 若希望一束中子（m_n = 1.675 × 10⁻²⁷ kg）具有 125 pm 的波長以進行晶體繞射，中子需以多快的速度移動？',
          solution: [
            '(a) 由 λ = h / (mv) = (6.626 × 10⁻³⁴ kg·m²/s) / (9.11 × 10⁻³¹ kg × 9.47 × 10⁶ m/s) = 7.68 × 10⁻¹¹ m = 76.8 pm。此波長略小於原子直徑（~100 pm），因此能用來分辨原子級結構！',
            '(b) 將公式改寫為 v = h / (mλ)，代入 λ = 125 × 10⁻¹² m：',
            'v = (6.626 × 10⁻³⁴) / (1.675 × 10⁻²⁷ × 1.25 × 10⁻¹⁰) ≈ 3.16 × 10³ m/s。'
          ]
        }
      ]
    },
    {
      slug: 'c5-quantum-numbers',
      badge: '6-5',
      groupId: 'quantum-orbitals',
      titleZh: '駐波與三大空間量子數',
      titleEn: 'Standing Waves & Quantum Numbers (n, l, mₗ)',
      summaryZh: '從吉他弦駐波類比理解量子化波函數 ψ 與 ψ²，熟練驗證量子數 (n, l, mₗ) 的合法性與各殼層軌域總數 n²。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c5-learn',
      practiceSectionId: 'ch06-c5-practice',
      flashcards: [
        {
          id: 'ch06-fc-7',
          termZh: '軌域與三大空間量子數',
          termEn: 'Atomic Orbital (n, l, mₗ)',
          definition: '薛丁格方程式解出的波函數 ψ 稱為軌域，ψ² 代表電子機率密度。n 決定殼層大小與能量，l（0..n−1）決定形狀（s, p, d, f），mₗ（−l..+l）決定空間方位。',
          example: 'n = 3 殼層共有 3s (1 個)、3p (3 個)、3d (5 個)，總計 n² = 9 個軌域，最多容納 18 顆電子。'
        },
        {
          id: 'ch06-fc-15',
          termZh: '駐波節點與殼層容量公式',
          termEn: 'Standing Wave Nodes & Shell Capacity (2n²)',
          definition: '兩端固定的駐波在兩端點之間恰有 n − 1 個靜止的節點（Node）。在原子中，第 n 殼層共有 n 種副殼層、n² 個軌域，最多容納 2n² 顆電子。',
          example: 'n = 1, 2, 3, 4 殼層的最大電子數依序為 2, 8, 18, 32，對應週期表各列寬度。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '下列哪一組量子數 (n, l, mₗ) 能夠合法描述一個原子軌域？',
          options: [
            { id: 'a', text: 'n = 2, l = 2, mₗ = 0' },
            { id: 'b', text: 'n = 0, l = 0, mₗ = 0' },
            { id: 'c', text: 'n = 3, l = 2, mₗ = 1' },
            { id: 'd', text: 'n = 2, l = 0, mₗ = 1' }
          ],
          correctId: 'c',
          explanation: '合法條件為 n ≥ 1、0 ≤ l ≤ n−1、−l ≤ mₗ ≤ +l。僅 (3, 2, 1) 符合所有條件（代表一個 3d 軌域）。'
        },
        {
          id: 'c5-q2',
          question: '一個 3d 副殼層（Subshell）最多可以容納多少顆電子？',
          options: [
            { id: 'a', text: '3 顆' },
            { id: 'b', text: '5 顆' },
            { id: 'c', text: '10 顆' },
            { id: 'd', text: '14 顆' }
          ],
          correctId: 'c',
          explanation: 'd 副殼層對應 l = 2，有 2l + 1 = 5 個軌域（mₗ = −2, −1, 0, +1, +2），每軌域最多 2 顆自旋相反電子，共 10 顆。'
        },
        {
          id: 'c5-q3',
          question: '第 n = 4 殼層總共包含多少個原子軌域？最多可容納多少顆電子？',
          options: [
            { id: 'a', text: '4 個軌域；8 顆電子' },
            { id: 'b', text: '9 個軌域；18 顆電子' },
            { id: 'c', text: '16 個軌域；32 顆電子' },
            { id: 'd', text: '32 個軌域；64 顆電子' }
          ],
          correctId: 'c',
          explanation: 'n = 4 包含 4s (1)、4p (3)、4d (5)、4f (7) 四種副殼層，軌域總數 = 1 + 3 + 5 + 7 = 4² = 16 個；每軌域最多 2 顆電子，共 2n² = 32 顆。'
        }
      ],
      problems: [
        {
          id: 'ch06-p6',
          label: '應用題 · 量子數合法性檢查與 n = 4 殼層展開',
          question: '(a) 逐一判斷下列四組空間量子數 (n, l, mₗ) 是否合法；若合法請寫出對應的副殼層名稱（如 3p），若不合法請指出違反的規則：(i) (4, 3, −2)、(ii) (2, 2, 0)、(iii) (3, 1, +1)、(iv) (2, 0, −1)。(b) 列出 n = 4 殼層的所有副殼層、允許的 mₗ 值、軌域數與殼層最大電子容量。',
          solution: [
            '(a) 合法條件為 n ≥ 1、0 ≤ l ≤ n − 1、−l ≤ mₗ ≤ +l：',
            '• (i) (4, 3, −2)：合法，l = 3 對應 f 副殼層，即 4f 軌域。',
            '• (ii) (2, 2, 0)：不合法，當 n = 2 時 l 最大只能為 1（不存在 2d 軌域）。',
            '• (iii) (3, 1, +1)：合法，l = 1 對應 p 副殼層，即 3p 軌域。',
            '• (iv) (2, 0, −1)：不合法，當 l = 0 時 mₗ 只能為 0，不能為 −1。',
            '(b) n = 4 殼層展開：4s（l=0, mₗ=0, 1 軌域）、4p（l=1, mₗ=−1,0,+1, 3 軌域）、4d（l=2, mₗ=−2..+2, 5 軌域）、4f（l=3, mₗ=−3..+3, 7 軌域）。總軌域數 = 1+3+5+7 = 16（= n²），最大電子數 = 32（= 2n²）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-orbital-shapes',
      badge: '6-6',
      groupId: 'quantum-orbitals',
      titleZh: '軌域形狀與徑向機率',
      titleEn: 'Orbital Shapes, Radial Probability & Nodes',
      summaryZh: '比較 [ψ(r)]² 與徑向機率函數 4πr²[ψ(r)]²，辨識 s、p、d 軌域的 90% 輪廓幾何以及徑向與角節面數量。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c6-learn',
      practiceSectionId: 'ch06-c6-practice',
      flashcards: [
        {
          id: 'ch06-fc-8',
          termZh: '徑向機率函數與節面',
          termEn: 'Radial Probability Function & Nodes',
          definition: '4πr²[ψ(r)]² 代表在距原子核半徑 r 的整個球殼上找到電子的總機率；機率為零的點或平面稱為節點／節面。ns 軌域有 n 個波峰與 n − 1 個徑向節點。',
          example: '氫原子 1s 最可能距離為 52.9 pm（0 個節點）；2s 有 1 個球形節面；2pₓ 在 yz 平面上有 1 個角節面。'
        },
        {
          id: 'ch06-fc-16',
          termZh: '角節面與軌域幾何',
          termEn: 'Angular Nodal Planes & Shapes',
          definition: '軌域的角節面（通過原子核的平面或錐面）數量等於角動量量子數 l：s 軌域（球形）0 個、p 軌域（啞鈴形）1 個、d 軌域（多數為四葉草形）2 個。',
          example: '總節面數永遠等於 n − 1，其中角節面佔 l 個，其餘 n − l − 1 個為徑向球形節面。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '一個氫原子的 5s 軌域，其徑向機率函數 4πr²[ψ(r)]² 中總共有幾個徑向節點（Radial Nodes）？',
          options: [
            { id: 'a', text: '3 個' },
            { id: 'b', text: '4 個' },
            { id: 'c', text: '5 個' },
            { id: 'd', text: '6 個' }
          ],
          correctId: 'b',
          explanation: '對於 ns 軌域，波峰數等於 n，而徑向節點數等於 n − 1。因此 5s 軌域有 5 − 1 = 4 個徑向節點。'
        },
        {
          id: 'c6-q2',
          question: '關於原子軌域的「角節面（Angular Nodal Planes）」數量與位置，下列敘述何者正確？',
          options: [
            { id: 'a', text: '1s 軌域有 1 個角節面，通過原子核' },
            { id: 'b', text: 'p_z 軌域有 1 個角節面，即 xy 平面（z = 0）' },
            { id: 'c', text: '3d 軌域有 3 個角節面，與主量子數 n 相等' },
            { id: 'd', text: '所有 d 軌域都是沿著坐標軸排列的啞鈴形' }
          ],
          correctId: 'b',
          explanation: '角節面數等於 l：s (l=0) 無角節面、p (l=1) 有 1 個（p_z 的雙葉沿 z 軸，節面為 xy 平面）、d (l=2) 有 2 個角節面。'
        },
        {
          id: 'c6-q3',
          question: '比較氫原子 1s 軌域的「單點機率密度 [ψ(r)]²」與「徑向機率函數 4πr²[ψ(r)]²」，下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩者都在 r = 0（原子核處）達到最大值' },
            { id: 'b', text: '兩者都在 r = 52.9 pm 達到最大值' },
            { id: 'c', text: '[ψ(r)]² 在 r = 0 最大，而 4πr²[ψ(r)]² 在 r = 0 為零並於 52.9 pm 達高峰' },
            { id: 'd', text: '4πr²[ψ(r)]² 在 r = 0 最大，代表電子撞擊原子核的機率最高' }
          ],
          correctId: 'c',
          explanation: '雖然 1s 的單點機率密度在核處最高，但在 r = 0 處球殼面積 4πr² = 0，乘積後使得徑向機率函數於 r = 0 為 0，並在波耳半徑 52.9 pm 達到高峰。'
        }
      ],
      problems: [
        {
          id: 'ch06-p7',
          label: '應用題 · 節面計數分析表（總節面、角節面與徑向節面）',
          question: '任意原子軌域皆滿足：總節面數 = n − 1、角節面數 = l、徑向節面數 = n − l − 1。請分別計算 1s、2s、3s、2p、3p 與 3d 六種軌域的總節面數、角節面數與徑向節面數，並說明 2s 軌域徑向節點的位置特性（已知氫原子波耳半徑 a₀ = 52.9 pm）。',
          solution: [
            '• 1s（n=1, l=0）：總節面 0，角節面 0，徑向節面 0。',
            '• 2s（n=2, l=0）：總節面 1，角節面 0，徑向節面 1（位於 r = 2a₀ ≈ 105.8 pm 的球面）。',
            '• 3s（n=3, l=0）：總節面 2，角節面 0，徑向節面 2。',
            '• 2p（n=2, l=1）：總節面 1，角節面 1（通過核的平面），徑向節面 0。',
            '• 3p（n=3, l=1）：總節面 2，角節面 1，徑向節面 1。',
            '• 3d（n=3, l=2）：總節面 2，角節面 2，徑向節面 0。',
            '結論：對於相同主量子數 n（例如 3s、3p、3d），總節面數皆相等（n − 1 = 2），差別在於球形徑向節面與平面／錐面角節面的分配比例。'
          ]
        }
      ]
    },
    {
      slug: 'c7-many-electron',
      badge: '6-7',
      groupId: 'electron-configurations',
      titleZh: '多電子能階、自旋與 MRI',
      titleEn: 'Many-Electron Atoms, Spin & MRI',
      summaryZh: '了解氫原子與多電子原子的副殼層能階差異，掌握第四量子數 mₛ、包立不相容原理，以及核磁共振造影（MRI）的原理。',
      estimatedMinutes: 5,
      learnSectionId: 'ch06-c7-learn',
      practiceSectionId: 'ch06-c7-practice',
      flashcards: [
        {
          id: 'ch06-fc-9',
          termZh: '包立不相容原理',
          termEn: 'Pauli Exclusion Principle',
          definition: '同一原子中不可能有兩顆電子擁有完全相同的四個量子數（n, l, mₗ, mₛ），因此單一軌域最多只能容納兩顆自旋相反（+½ 與 −½）的電子。',
          example: '氦原子（1s²）的兩顆電子共用 (1, 0, 0) 軌域，但自旋分別為 +½ 與 −½。'
        },
        {
          id: 'ch06-fc-17',
          termZh: '多電子能階分裂與 MRI 原理',
          termEn: 'Subshell Splitting & MRI Nuclear Spin',
          definition: '單電子氫原子同一殼層副殼層等能量（3s = 3p = 3d）；多電子原子因電子斥力分裂為 3s ＜ 3p ＜ 3d 且 4s ＜ 3d。MRI 則利用強磁場分裂 ¹H 核自旋能階並以無線電波成像。',
          example: 'MRI 使用 100–900 MHz 的無線電波，能量遠低於 X 光與紫外線，屬於安全非游離式影像檢查。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '比較單電子氫原子與多電子原子的 3s、3p、3d、4s 副殼層能量順序，下列敘述何者正確？',
          options: [
            { id: 'a', text: '氫原子中：3s ＜ 3p ＜ 4s ＜ 3d' },
            { id: 'b', text: '多電子原子中：3s = 3p = 3d ＜ 4s' },
            { id: 'c', text: '多電子原子中：3s ＜ 3p ＜ 4s ＜ 3d，而氫原子中 3s = 3p = 3d ＜ 4s' },
            { id: 'd', text: '兩者皆為 3s ＜ 3p ＜ 3d ＜ 4s' }
          ],
          correctId: 'c',
          explanation: '氫原子無電子間斥力，能量僅取決於 n（3s = 3p = 3d）；多電子原子因遮蔽與斥力效應分裂出 ns ＜ np ＜ nd，甚至使 4s 低於 3d。'
        },
        {
          id: 'c7-q2',
          question: '氦原子（He）基態的兩顆電子都位於 1s 軌域中，下列哪一組四量子數 (n, l, mₗ, mₛ) 組合符合包立不相容原理？',
          options: [
            { id: 'a', text: '(1, 0, 0, +½) 與 (1, 0, 0, +½)' },
            { id: 'b', text: '(1, 0, 0, +½) 與 (1, 0, 0, −½)' },
            { id: 'c', text: '(1, 0, 0, −½) 與 (1, 0, 0, −½)' },
            { id: 'd', text: '(1, 1, 0, +½) 與 (1, 1, 0, −½)' }
          ],
          correctId: 'b',
          explanation: '1s 軌域的 (n, l, mₗ) 為 (1, 0, 0)。依包立不相容原理，兩顆電子必須自旋相反（+½ 與 −½），才不會擁有完全相同的四個量子數。'
        },
        {
          id: 'c7-q3',
          question: '關於醫院核磁共振造影（MRI）與自旋能階的敘述，下列何者正確？',
          options: [
            { id: 'a', text: 'MRI 必須使用高能量 X 射線才能讓 ¹H 核自旋翻轉' },
            { id: 'b', text: '無外加磁場時，¹H 核的兩種自旋態能量已明顯分離' },
            { id: 'c', text: '強磁場會使 ¹H 核的 +½ 與 −½ 自旋態產生能量差，其躍遷落在安全的無線電波段' },
            { id: 'd', text: 'MRI 是藉由偵測電子在 1s 與 2p 軌域間的紫外光譜來成像' }
          ],
          correctId: 'c',
          explanation: '在強磁場下，人體中大量水與脂肪的 ¹H 原子核自旋態分裂，能階差對應 100–900 MHz 無線電波段，因此不具游離輻射傷害。'
        }
      ],
      problems: [
        {
          id: 'ch06-p8',
          label: '應用題 · 四量子數指定與 MRI 無線電波光子能量估算',
          question: '(a) 寫出基態鋰原子（Li，Z = 3，1s²2s¹）中所有 3 顆電子可能的一組四量子數 (n, l, mₗ, mₛ)，並解釋為何第 3 顆電子不能填入 1s 軌域。(b) 某台 MRI 儀器使用頻率 300 MHz（3.00 × 10⁸ s⁻¹）的無線電波激發氫原子核自旋，已知 h = 6.626 × 10⁻³⁴ J·s，計算單顆 MRI 光子能量（J），並與 325 nm 紫外線光子（6.11 × 10⁻¹⁹ J）比較安全性。',
          solution: [
            '(a) Li 基態 3 顆電子的四量子數：電子 1 為 (1, 0, 0, +½)；電子 2 為 (1, 0, 0, −½)；電子 3 為 (2, 0, 0, +½)（亦可為 −½）。第 3 顆電子若進入 1s，必與前兩顆其中之一的四量子數完全相同，違反包立不相容原理，因此必須進入較高能階的 2s。',
            '(b) 計算 MRI 光子能量：E = hν = (6.626 × 10⁻³⁴ J·s) × (3.00 × 10⁸ s⁻¹) ≈ 1.99 × 10⁻²⁵ J。',
            '能量比較：(1.99 × 10⁻²⁵ J) / (6.11 × 10⁻¹⁹ J) ≈ 3.26 × 10⁻⁷，MRI 無線電波光子能量不到紫外線的百萬分之一，完全無法打斷化學鍵或游離分子，因此對人體非常安全。'
          ]
        }
      ]
    },
    {
      slug: 'c8-orbital-diagram',
      badge: '6-8',
      groupId: 'electron-configurations',
      titleZh: '洪德定則與軌域圖',
      titleEn: "Hund's Rule & Orbital Diagrams",
      summaryZh: '運用構築原理、包立不相容原理與洪德定則繪製軌域盒圖，計算未成對電子數並診斷錯誤組態類型。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c8-learn',
      practiceSectionId: 'ch06-c8-practice',
      flashcards: [
        {
          id: 'ch06-fc-10',
          termZh: '洪德定則',
          termEn: "Hund's Rule",
          definition: '當電子填入能量相同的簡併軌域（如 2p 或 3d）時，基態會使平行自旋的未成對電子數最大化，以減少電子間斥力。',
          example: '氮原子（1s²2s²2p³）的三顆 2p 電子分別以相同自旋佔據三個不同的 2p 軌域，共有 3 顆未成對電子。'
        },
        {
          id: 'ch06-fc-18',
          termZh: '順磁性與反磁性',
          termEn: 'Paramagnetism & Diamagnetism',
          definition: '原子若含有至少 1 顆未成對電子（↑），會受外加磁場微弱吸引，稱為順磁性；若所有電子全數成對（↑↓），則稱為反磁性。',
          example: '氧原子（2p⁴，2 顆未成對電子）具順磁性；鋅原子（[Ar]4s²3d¹⁰，0 顆未成對電子）具反磁性。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '硒元素（Se，原子序 Z = 34）的基態簡寫電子組態與未成對電子數分別為何？',
          options: [
            { id: 'a', text: '[Ar]4s²3d¹⁰4p⁴，共 2 顆未成對電子' },
            { id: 'b', text: '[Ar]4s²4d¹⁰4p⁴，共 2 顆未成對電子' },
            { id: 'c', text: '[Ar]4s²3d¹⁰4p⁴，共 4 顆未成對電子' },
            { id: 'd', text: '[Kr]4s²3d¹⁰4p⁴，共 0 顆未成對電子' }
          ],
          correctId: 'a',
          explanation: 'Se 位於第 4 週期第 16 族，往前最近的鈍氣是 Ar (18)，接著依序填入 4s²、3d¹⁰、4p⁴（18+2+10+4=34）。4p⁴ 依洪德定則為 [↑↓][↑][↑]，故有 2 顆未成對電子。'
        },
        {
          id: 'c8-q2',
          question: '氮原子（N，Z = 7）基態的 2p 軌域盒圖應如何填入？共有幾顆未成對電子？',
          options: [
            { id: 'a', text: '[↑↓][↑][ ]；1 顆未成對電子' },
            { id: 'b', text: '[↑][↑][↓]；1 顆未成對電子' },
            { id: 'c', text: '[↑][↑][↑]；3 顆未成對電子' },
            { id: 'd', text: '[↑↑][↑][ ]；3 顆未成對電子' }
          ],
          correctId: 'c',
          explanation: '依洪德定則，三個能量相同的 2p 簡併軌域會先各自以平行自旋填入 1 顆電子，形成 [↑][↑][↑]，共有 3 顆未成對電子。'
        },
        {
          id: 'c8-q3',
          question: '某學生將氮原子（Z = 7）的軌域圖寫成 1s²[↑↓] 2s²[↑↓] 2p³[↑↓][↑][ ]。關於此構型的診斷，下列何者正確？',
          options: [
            { id: 'a', text: '違反包立不相容原理，自然界絕對不可能存在' },
            { id: 'b', text: '違反洪德定則，屬於能量高於基態的較不穩定構型' },
            { id: 'c', text: '完全正確的最低能量基態組態' },
            { id: 'd', text: '缺少一顆電子，應為 N⁺ 離子' }
          ],
          correctId: 'b',
          explanation: '成對盒子中兩顆電子自旋相反（↑↓），故不違反包立不相容原理；但電子在仍有空 2p 簡併軌域時提早配對，違反了洪德定則。'
        }
      ],
      problems: [
        {
          id: 'ch06-p9',
          label: '應用題 · 氧、鐵、鋅的軌域盒圖與磁性判斷',
          question: '請分別寫出氧（O，Z = 8）、鐵（Fe，Z = 26）與鋅（Zn，Z = 30）的基態簡寫電子組態，繪製最外層未滿副殼層（或最後填入副殼層）的軌域盒圖（以 ↑、↓ 表示），指出各別的未成對電子數，並判斷屬於順磁性或反磁性。',
          solution: [
            '• 氧 O（Z = 8）：[He]2s²2p⁴。2p 軌域盒圖為 [↑↓][↑][↑] → 有 2 顆未成對電子，具順磁性（Paramagnetic）。',
            '• 鐵 Fe（Z = 26）：[Ar]4s²3d⁶。五個 3d 軌域依洪德定則先各填 1 顆 ↑，第 6 顆再配對，盒圖為 [↑↓][↑][↑][↑][↑] → 有 4 顆未成對電子，具強順磁性。',
            '• 鋅 Zn（Z = 30）：[Ar]4s²3d¹⁰。3d 軌域盒圖為 [↑↓][↑↓][↑↓][↑↓][↑↓] → 0 顆未成對電子，所有電子皆已配對，具反磁性（Diamagnetic）。'
          ]
        }
      ]
    },
    {
      slug: 'c9-periodic-blocks',
      badge: '6-9',
      groupId: 'electron-configurations',
      titleZh: '週期表區塊與反常組態',
      titleEn: 'Periodic Table Blocks & Anomalous Configurations',
      summaryZh: '利用 s、p、d、f 四大區塊直接讀出簡寫電子組態，區分價電子與核心電子，並解釋 Cr、Cu、Ag 等反常穩定組態。',
      estimatedMinutes: 6,
      learnSectionId: 'ch06-c9-learn',
      practiceSectionId: 'ch06-c9-practice',
      flashcards: [
        {
          id: 'ch06-fc-11',
          termZh: '價電子與核心電子',
          termEn: 'Valence & Core Electrons',
          definition: '內層已填滿的鈍氣核心電子稱為核心電子；最外層參與化學鍵結的電子稱為價電子。主族元素已填滿的 d 或 f 副殼層不計入價電子。',
          example: '溴 Br（[Ar]4s²3d¹⁰4p⁵）的價電子僅計算 4s² 與 4p⁵，共 7 顆價電子。'
        },
        {
          id: 'ch06-fc-12',
          termZh: '反常電子組態',
          termEn: 'Anomalous Electron Configurations',
          definition: '因 4s 與 3d（或 5s 與 4d）能量極為接近，部分過渡金屬為了達成半滿（d⁵）或全滿（d¹⁰）的額外穩定性，會將一顆 s 電子轉入 d 副殼層。',
          example: '鉻 Cr 為 [Ar]4s¹3d⁵（而非 4s²3d⁴），銅 Cu 為 [Ar]4s¹3d¹⁰（而非 4s²3d⁹）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '關於鉻原子（Cr, Z = 24）與銅原子（Cu, Z = 29）的基態電子組態，下列敘述何者正確？',
          options: [
            { id: 'a', text: 'Cr 為 [Ar]4s²3d⁴，共有 4 顆未成對電子' },
            { id: 'b', text: 'Cr 為 [Ar]4s¹3d⁵，共有 6 顆未成對電子' },
            { id: 'c', text: 'Cu 為 [Ar]4s²3d⁹，共有 1 顆未成對電子' },
            { id: 'd', text: '兩者都違反了包立不相容原理' }
          ],
          correctId: 'b',
          explanation: '因為 4s 與 3d 能階非常接近，Cr 形成半滿 3d⁵ 與半滿 4s¹（[Ar]4s¹3d⁵，共 1 + 5 = 6 顆未成對電子）更穩定；Cu 則為 [Ar]4s¹3d¹⁰。兩者皆完全遵守包立不相容原理。'
        },
        {
          id: 'c9-q2',
          question: '溴原子（Br，Z = 35）的簡寫組態為 [Ar]4s²3d¹⁰4p⁵。其「價電子數」與「核心電子數」分別為何？',
          options: [
            { id: 'a', text: '價電子 17 顆；核心電子 18 顆' },
            { id: 'b', text: '價電子 7 顆；核心電子 28 顆' },
            { id: 'c', text: '價電子 5 顆；核心電子 30 顆' },
            { id: 'd', text: '價電子 2 顆；核心電子 33 顆' }
          ],
          correctId: 'b',
          explanation: 'Br 屬於 p 區主族元素，已填滿的 3d¹⁰ 副殼層不計入價電子，因此價電子僅算 4s² + 4p⁵ = 7 顆，其餘 35 − 7 = 28 顆為核心電子。'
        },
        {
          id: 'c9-q3',
          question: '在週期表中，沿第 n 週期橫向閱讀時，d 區過渡金屬與 f 區（鑭系／錒系）依序填入的副殼層主量子數規則分別為何？',
          options: [
            { id: 'a', text: 'd 區填 nd；f 區填 nf' },
            { id: 'b', text: 'd 區填 (n − 1)d；f 區填 (n − 2)f' },
            { id: 'c', text: 'd 區填 (n + 1)d；f 區填 (n + 2)f' },
            { id: 'd', text: 'd 區填 (n − 2)d；f 區填 (n − 1)f' }
          ],
          correctId: 'b',
          explanation: '第 4 週期（n = 4）的 d 區填入 3d（n − 1）；第 6 週期（n = 6）的 f 區鑭系填入 4f（n − 2），第 7 週期的錒系填入 5f。'
        }
      ],
      problems: [
        {
          id: 'ch06-p4',
          label: '應用題 · 重元素週期表電子組態與未成對電子',
          question: '請依據週期表區塊位置，寫出鉍（Bi，原子序 Z = 83，第 6 週期第 15 族）與錳（Mn，原子序 Z = 25，第 4 週期第 7 族）的基態簡寫電子組態，並各別指出其未成對電子數與價電子數。',
          solution: [
            '鉍 Bi (Z = 83)：往前最近的鈍氣是 Xe (Z = 54)。沿第 6 週期依序經過 s 區（6s²）、f 區鑭系（4f¹⁴）、d 區過渡金屬（5d¹⁰），最後進入 p 區第 3 格（6p³）。',
            '簡寫組態為 [Xe]6s²4f¹⁴5d¹⁰6p³（或依主量子數排序寫成 [Xe]4f¹⁴5d¹⁰6s²6p³）。驗算：54 + 2 + 14 + 10 + 3 = 83。',
            'Bi 的 6p³ 依洪德定則分佔三個 6p 軌域，故有 3 顆未成對電子；因為主族元素，已填滿的 4f¹⁴ 與 5d¹⁰ 不計入價電子，故價電子數為 2 + 3 = 5 顆。',
            '錳 Mn (Z = 25)：最近鈍氣為 Ar (18)，接著填入 4s² 與 3d⁵，簡寫組態為 [Ar]4s²3d⁵。五個 3d 軌域各佔 1 顆平行自旋電子，共有 5 顆未成對電子（外層電子共 7 顆）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch06-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '波長 250 nm 的紫外線光子與波長 500 nm 的綠光光子相比，單顆光子的頻率與能量有何關係？',
      options: [
        { id: 'a', text: '頻率相同，但紫外線能量較高' },
        { id: 'b', text: '紫外線的頻率與單顆光子能量皆為綠光的 2 倍' },
        { id: 'c', text: '紫外線的頻率與單顆光子能量皆為綠光的 1/2' },
        { id: 'd', text: '紫外線的波長較短，因此光速為綠光的 2 倍' }
      ],
      correctId: 'b',
      explanation: '真空中所有電磁波光速相同；ν = c / λ 且 E = hν = hc / λ，波長減半使頻率與單顆光子能量同時變為 2 倍。'
    },
    {
      id: 'rev-q2',
      question: '金屬鈦（Ti）的功函數 Φ = 6.95 × 10⁻¹⁹ J。已知 h = 6.626 × 10⁻³⁴ J·s、c = 2.998 × 10⁸ m/s，至少要使用哪一個電磁光譜區域的光，才能在鈦表面產生光電效應？',
      options: [
        { id: 'a', text: '紫外線（λ ≤ 286 nm）' },
        { id: 'b', text: '可見光綠光（λ ≈ 532 nm）' },
        { id: 'c', text: '紅外線（λ ≈ 1000 nm）' },
        { id: 'd', text: '微波（λ ≈ 12.2 cm）' }
      ],
      correctId: 'a',
      explanation: '門檻波長 λ₀ = hc / Φ = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) / (6.95 × 10⁻¹⁹) ≈ 2.86 × 10⁻⁷ m = 286 nm，屬於紫外線波段，因此需波長 ≤ 286 nm 才能打出光電子。'
    },
    {
      id: 'rev-q3',
      question: '比較氫原子的 n = 5 → n = 2 躍遷與 n = 2 → n = 1 躍遷（Eₙ = −2.18 × 10⁻¹⁸ J / n²），下列敘述何者正確？',
      options: [
        { id: 'a', text: 'n = 5 → n = 2 放出的波長較短，屬於紫外線' },
        { id: 'b', text: 'n = 2 → n = 1 放出的波長約 122 nm，屬於紫外線萊曼系列' },
        { id: 'c', text: '兩者放出的光子皆屬於人眼可見光' },
        { id: 'd', text: '兩者都必須吸收光子才能發生' }
      ],
      correctId: 'b',
      explanation: 'n = 5 → 2 為巴耳末可見光（434 nm）；n = 2 → 1 為萊曼紫外線，ΔE = (−2.18 × 10⁻¹⁸)(1 − 1/4) = −1.635 × 10⁻¹⁸ J，對應 λ = hc / |ΔE| ≈ 122 nm。'
    },
    {
      id: 'rev-q4',
      question: '當電子顯微鏡的加速電壓升高、使電子速度 v 增為原本的 2 倍時，其德布羅意物質波波長 λ 與空間解析能力會如何改變？',
      options: [
        { id: 'a', text: '波長增為 2 倍，解析能力變差' },
        { id: 'b', text: '波長減為一半，可分辨更微小的結構' },
        { id: 'c', text: '波長維持不變，因電子質量不變' },
        { id: 'd', text: '電子失去波動性，改為放出光子' }
      ],
      correctId: 'b',
      explanation: '由 λ = h / (mv) 可知，速度加倍使波長減半，而較短的物質波波長能分辨更細微的原子尺度結構。'
    },
    {
      id: 'rev-q5',
      question: '波耳模型成功解釋了氫原子線狀光譜，但現代量子力學為何放棄「電子繞核沿固定圓軌道運動」的圖像，改以軌域機率雲描述？',
      options: [
        { id: 'a', text: '因為電子帶正電，不會被原子核吸引' },
        { id: 'b', text: '因為海森堡測不準原理指出，無法同時精確測定電子的位置與動量' },
        { id: 'c', text: '因為波耳模型無法預測氫原子具有負能階' },
        { id: 'd', text: '因為所有電磁波都屬於物質波，不能有粒子性' }
      ],
      correctId: 'b',
      explanation: '電子質量極小，波動性顯著；Δx · Δ(mv) ≥ h / (4π) 限制了我們不可能同時知道它的確切位置與速度，因此只能用 ψ² 機率雲（軌域）描述。'
    },
    {
      id: 'rev-q6',
      question: '一組合法量子數 (n, l, mₗ) = (3, 2, 0) 所描述的原子軌域，具有幾個角節面與幾個徑向節面？',
      options: [
        { id: 'a', text: '0 個角節面、2 個徑向節面' },
        { id: 'b', text: '1 個角節面、1 個徑向節面' },
        { id: 'c', text: '2 個角節面、0 個徑向節面' },
        { id: 'd', text: '2 個角節面、1 個徑向節面' }
      ],
      correctId: 'c',
      explanation: '(3, 2, 0) 為 3d 軌域。角節面數 = l = 2；總節面數 = n − 1 = 2；因此徑向節面數 = n − l − 1 = 3 − 2 − 1 = 0。'
    },
    {
      id: 'rev-q7',
      question: '在週期表第 4 週期中，為什麼鉀（K, Z = 19）的第 19 顆電子會先填入 4s 軌域，而不是填入 3d 軌域？',
      options: [
        { id: 'a', text: '因為 3d 軌域違反量子數規則，在第 4 週期尚未存在' },
        { id: 'b', text: '因為多電子原子的斥力與遮蔽效應，使 4s 副殼層能量略低於 3d' },
        { id: 'c', text: '因為洪德定則禁止電子在 4s 滿之前進入 d 區' },
        { id: 'd', text: '因為在氫原子中 4s 能量低於 3d' }
      ],
      correctId: 'b',
      explanation: '單電子氫原子中 3d ＜ 4s；但在多電子原子中，由於遮蔽與電子間斥力，4s 軌域較能滲透至內層，使其能量低於 3d 而優先填入。'
    },
    {
      id: 'rev-q8',
      question: '在同一個多電子原子中，最多可以有多少顆電子同時擁有量子數 n = 3 且 l = 1？',
      options: [
        { id: 'a', text: '2 顆' },
        { id: 'b', text: '3 顆' },
        { id: 'c', text: '6 顆' },
        { id: 'd', text: '18 顆' }
      ],
      correctId: 'c',
      explanation: 'n = 3, l = 1 指定了 3p 副殼層，包含 mₗ = −1, 0, +1 共 3 個軌域；依包立不相容原理，每個軌域最多 2 顆自旋相反電子，共 3 × 2 = 6 顆。'
    },
    {
      id: 'rev-q9',
      question: '比較鉻（Cr, Z = 24）與錳（Mn, Z = 25）的基態電子組態，下列哪一項關於兩者未成對電子數的判斷正確？',
      options: [
        { id: 'a', text: 'Cr 有 4 顆、Mn 有 5 顆' },
        { id: 'b', text: 'Cr 有 6 顆、Mn 有 5 顆' },
        { id: 'c', text: 'Cr 有 5 顆、Mn 有 5 顆' },
        { id: 'd', text: 'Cr 有 6 顆、Mn 有 7 顆' }
      ],
      correctId: 'b',
      explanation: 'Cr 為反常半滿組態 [Ar]4s¹3d⁵，4s¹ (1) + 3d⁵ (5) = 6 顆未成對電子；Mn 為標準組態 [Ar]4s²3d⁵，4s² 成對，故有 5 顆未成對電子。'
    },
    {
      id: 'rev-q10',
      question: '統整本章所有核心概念，下列哪一項敘述完全正確？',
      options: [
        { id: 'a', text: '光電效應中提高低頻紅光的亮度，只要時間夠久就能打出電子' },
        { id: 'b', text: '週期表的 s、p、d、f 區塊寬度依序為 2、6、10、14 欄，分別對應各副殼層最大電子容量' },
        { id: 'c', text: '氫原子 2s 與 2p 軌域的能量差非常大，因此 2p 無法和 2s 存在於同一殼層' },
        { id: 'd', text: '釓（Gd, Z = 64）因追求全滿 4f¹⁴ 而形成反常組態' }
      ],
      correctId: 'b',
      explanation: 's (1 軌域=2)、p (3=6)、d (5=10)、f (7=14) 正好決定週期表四大區塊的欄數。其餘選項錯誤：低頻光無論多亮都無法打出電子；氫原子 2s = 2p；Gd 為追求半滿 4f⁷ 而成為 [Xe]6s²4f⁷5d¹。'
    }
  ]
}
