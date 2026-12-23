import type { ChapterConceptMap } from './types'

export const CH24_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 24,
  chapterKey: 'ch24',
  partLabel: 'Part V · Nuclear, Descriptive & Biological · Chapter 24',
  titleZh: '生命化學：有機與生物化學',
  subtitleEn: 'The Chemistry of Life: Organic and Biological Chemistry',
  introStory:
    '從清晨那杯咖啡裡的咖啡因、止痛藥阿斯匹靈、汽車油箱裡的汽油，到維持生命的蛋白質、澱粉、細胞膜與 DNA，它們全都是以「碳」為骨幹構築而成的有機世界。本章將帶你從碳原子四個價電子出發，一路解鎖烴類、官能基、分子手性，最後讀懂四大生命大分子的化學密碼。',
  groups: [
    {
      id: 'g1-organic-hydrocarbons',
      labelZh: '有機骨架與烴類世界',
      labelEn: 'Organic Skeleton & Hydrocarbons',
      descriptionZh: '理解碳的混成幾何、極性與酸鹼性，並比較烷、烯、炔與芳香烴的命名、異構及反應差異。',
      color: 'teal'
    },
    {
      id: 'g2-functional-chirality',
      labelZh: '官能基、氧化與分子手性',
      labelEn: 'Functional Groups, Oxidation & Chirality',
      descriptionZh: '掌握 11 大常見官能基、碳氧化還原階梯、酯與醯胺縮合水解，以及藥物鏡像異構（手性）。',
      color: 'amber'
    },
    {
      id: 'g3-biomolecules',
      labelZh: '生命大分子的化學密碼',
      labelEn: 'Chemistry of Biomolecules',
      descriptionZh: '以有機鍵結與分子間作用力剖析胺基酸與蛋白質折疊、醣類環化與消化差異、脂質雙層膜及 DNA/RNA。',
      color: 'emerald'
    }
  ],
  concepts: [
    // =========================================================================
    // 24-1
    // =========================================================================
    {
      slug: 'c1-organic-carbon-properties',
      badge: '24-1',
      groupId: 'g1-organic-hydrocarbons',
      titleZh: '有機分子的碳骨架、極性與酸鹼性',
      titleEn: 'Carbon Skeletons, Polarity & Acid–Base Properties',
      summaryZh: '從 sp³/sp²/sp 混成幾何、鍵能與電負度差，解釋有機分子的反應位點、水溶性、介面活性與酸鹼性。',
      estimatedMinutes: 7,
      learnSectionId: 'ch24-c1-learn',
      practiceSectionId: 'ch24-c1-practice',
      flashcards: [
        {
          id: 'ch24-fc-1',
          termZh: '有機化學與尿素合成',
          termEn: 'Organic Chemistry',
          definition: '研究含碳化合物（通常具 C–C 或 C–H 鍵）的化學分支。過去認為有機物只能由生物體產生，直到 1828 年加熱無機物氰酸銨（NH₄NCO）成功合成尿素（H₂NCONH₂），才打破此迷思。',
          example: '咖啡因、維生素 C、乙醇、阿斯匹靈與塑膠皆為有機分子。'
        },
        {
          id: 'ch24-fc-2',
          termZh: '官能基',
          termEn: 'Functional Group',
          definition: '有機分子中決定其反應性與化學性質的特定原子團，通常含有多重鍵或電負度較大的雜原子（如 O、N、鹵素），使電子分布不均。',
          example: '乙醇（CH₃CH₂OH）的反應幾乎都發生在極性的 –OH 官能基，而非穩定的 C–C 與 C–H 骨架。'
        },
        {
          id: 'ch24-fc-3',
          termZh: '介面活性劑',
          termEn: 'Surfactant',
          definition: '同時具備長非極性碳氫尾端與極性／離子頭部的有機分子，能橋接油與水兩相。',
          example: '肥皂中的硬脂酸根離子（C₁₇H₃₅COO⁻），尾端插入油脂、離子頭溶於水中帶走油污。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在乙醇（CH₃CH₂OH）分子中，下列哪一種化學鍵最容易成為低活化能化學反應的發生位點？',
          options: [
            { id: 'a', text: 'C–C 單鍵' },
            { id: 'b', text: 'C–H 單鍵' },
            { id: 'c', text: 'O–H 與 C–O 極性鍵' },
            { id: 'd', text: '所有鍵結的反應性完全相同' }
          ],
          correctId: 'c',
          explanation: 'C–C（348 kJ/mol）與 C–H（413 kJ/mol）鍵能高且幾乎非極性，相對不活潑；O 的電負度（3.5）明顯高於 C（2.5）與 H（2.1），使 C–O 與 O–H 成為極性反應中心。'
        },
        {
          id: 'c1-q2',
          question: '乙腈（CH₃–C≡N）分子中，與氮原子形成參鍵的碳原子屬於何種混成軌域與幾何形狀？',
          options: [
            { id: 'a', text: 'sp³，正四面體（109.5°）' },
            { id: 'b', text: 'sp²，平面三角形（120°）' },
            { id: 'c', text: 'sp，直線形（180°）' },
            { id: 'd', text: 'sp³d，雙三角錐' }
          ],
          correctId: 'c',
          explanation: '形成 1 個單鍵與 1 個參鍵的碳原子只連接 2 個原子群，採 sp 混成，鍵結角為 180° 直線形。'
        },
        {
          id: 'c1-q3',
          question: '若將維生素 C（C₆H₈O₆）分子表面多個 –OH 基替換為 –CH₃ 基，其在不同溶劑中的溶解度會如何變化？',
          options: [
            { id: 'a', text: '極性溶劑中溶解度上升、非極性溶劑中下降' },
            { id: 'b', text: '極性溶劑中溶解度下降、非極性溶劑中上升' },
            { id: 'c', text: '在兩種溶劑中溶解度都上升' },
            { id: 'd', text: '幾乎沒有任何改變' }
          ],
          correctId: 'b',
          explanation: '–OH 基能與水形成氫鍵並提供極性；改為非極性的 –CH₃ 基後，分子整體極性降低，難溶於水但更易溶於非極性溶劑。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-1',
          label: '24-1 應用 · 混成軌域、反應位點與溶解度綜合判讀',
          question:
            '已知某分子結構為 CH₃–CH=O（乙醛），電負度 C = 2.5、H = 2.1、O = 3.5。請回答：(1) 兩個碳原子各自的混成軌域與理想鍵角為何？(2) 為何該分子比乙烷（CH₃–CH₃）更具反應活性？(3) 若要設計一個可同時溶於油與水的有機清潔分子，應具備哪些結構特徵？',
          solution: [
            '(1) 左側甲基碳（CH₃–）形成 4 個單鍵，為 sp³ 混成，理想鍵角約 109.5°；右側羰基碳（–CH=O）含 1 個雙鍵與 2 個單鍵，為 sp² 混成，理想鍵角約 120°。',
            '(2) 乙醛含有 C=O 雙鍵，不僅擁有較高電子密度的 π 鍵，氧與碳的電負度差為 1.0，形成明顯極性（C δ⁺、O δ⁻），容易吸引帶負電或高電子密度的試劑攻擊；乙烷只有非極性且鍵能強的 C–C 與 C–H 鍵，因此安定許多。',
            '(3) 需同時擁有長鏈非極性碳氫部分（親油，透過分散力溶於油脂）與極性或離子官能基（如 –COO⁻ 或 –OSO₃⁻，親水，透過離子–偶極力或氫鍵溶於水）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-2
    // =========================================================================
    {
      slug: 'c2-alkanes-nomenclature',
      badge: '24-2',
      groupId: 'g1-organic-hydrocarbons',
      titleZh: '烷類、結構異構物與 IUPAC 命名',
      titleEn: 'Alkanes, Constitutional Isomers & Nomenclature',
      summaryZh: '操作直鏈烷類沸點趨勢、結構異構物支鏈效應、環烷張力與石油辛烷值計算，掌握系統命名規則。',
      estimatedMinutes: 8,
      learnSectionId: 'ch24-c2-learn',
      practiceSectionId: 'ch24-c2-practice',
      flashcards: [
        {
          id: 'ch24-fc-4',
          termZh: '飽和烴與烷類',
          termEn: 'Saturated Hydrocarbon / Alkane',
          definition: '只由碳與氫組成且全部為 C–C 與 C–H 單鍵的分子，每個碳都鍵結到最大數量的氫。直鏈與支鏈烷通式為 CₙH₂ₙ₊₂，單環烷通式為 CₙH₂ₙ。',
          example: '丁烷 C₄H₁₀ 為飽和烷類；環己烷 C₆H₁₂ 為單環飽和烷。'
        },
        {
          id: 'ch24-fc-5',
          termZh: '結構異構物',
          termEn: 'Constitutional Isomers',
          definition: '分子式完全相同，但原子鍵結順序與骨架排列不同的化合物，具有不同的系統命名與物理性質（如沸點、熔點）。',
          example: 'C₅H₁₂ 共有三種結構異構物：戊烷（36°C）、2-甲基丁烷（28°C）、2,2-二甲基丙烷（9°C）。'
        },
        {
          id: 'ch24-fc-6',
          termZh: '辛烷值',
          termEn: 'Octane Number',
          definition: '衡量汽油抗爆震（knocking）能力的指標；以異辛烷（2,2,4-trimethylpentane）定為 100、正庚烷（heptane）定為 0。支鏈烷與芳香烴抗爆震性較佳。',
          example: '抗爆震性質相當於 91% 異辛烷與 9% 正庚烷混合物的汽油，稱為 91 辛烷值汽油。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '關於直鏈烷類 CH₄ 到 C₁₀H₂₂ 的沸點變化與原因，下列何者正確？',
          options: [
            { id: 'a', text: '隨碳數增加沸點下降，因為分子變得更鬆散' },
            { id: 'b', text: '隨碳數增加沸點上升，因為分子量與分散力增強' },
            { id: 'c', text: '所有直鏈烷類沸點幾乎相同，因為都是非極性分子' },
            { id: 'd', text: '隨碳數增加沸點上升，主要是因為形成更多氫鍵' }
          ],
          correctId: 'b',
          explanation: '烷類幾乎非極性且無法形成氫鍵，分子間作用力為分散力（dispersion forces）。碳數越多、電子雲越大，分散力越強，沸點便由 −161°C（甲烷）一路升至 174°C（癸烷）。'
        },
        {
          id: 'c2-q2',
          question: 'C₅H₁₂ 的三種結構異構物中，何者沸點最低，且原因為何？',
          options: [
            { id: 'a', text: '正戊烷（pentane），接觸面積最小' },
            { id: 'b', text: '2-甲基丁烷（isopentane），碳鏈最長' },
            { id: 'c', text: '2,2-二甲基丙烷（neopentane），接近球形導致分子接觸面積與分散力較小' },
            { id: 'd', text: '三者沸點完全相同，因為分子式都是 C₅H₁₂' }
          ],
          correctId: 'c',
          explanation: '支鏈越多，分子越接近緊湊球形，相鄰分子接觸面積越小，分散力越弱，因此 2,2-二甲基丙烷的沸點僅 9°C（遠低於正戊烷的 36°C）。'
        },
        {
          id: 'c2-q3',
          question: '下列結構 CH₃–CH₂–C(CH₃)₂–CH₂–CH₃ 的正確 IUPAC 系統命名為何？',
          options: [
            { id: 'a', text: '3-ethyl-3-methylbutane' },
            { id: 'b', text: '2-ethyl-2-methylbutane' },
            { id: 'c', text: '3,3-dimethylpentane' },
            { id: 'd', text: '2,2-dimethylpentane' }
          ],
          correctId: 'c',
          explanation: '最長連續碳鏈共有 5 個碳（pentane），第 3 號碳上接有兩個甲基取代基，因此正確名稱為 3,3-dimethylpentane。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-2',
          label: '24-2 計算 · 環烷張力燃燒熱與汽油辛烷值估算',
          question:
            '已知氣態環丙烷（C₃H₆）的莫耳燃燒熱為 −2089 kJ/mol，氣態環戊烷（C₅H₁₀）為 −3317 kJ/mol。(1) 分別計算每個 CH₂ 單元的燃燒放熱並解釋差異來源。(2) 若一油品混合物的抗爆震表現相當於 35% 正庚烷與 65% 異辛烷，其辛烷值為何？舉出兩種工業上提高汽油辛烷值的方法。',
          solution: [
            '(1) 環丙烷含 3 個 CH₂：−2089 ÷ 3 = −696.3 kJ/mol CH₂；環戊烷含 5 個 CH₂：−3317 ÷ 5 = −663.4 kJ/mol CH₂。環丙烷每個 CH₂ 多釋放約 33 kJ/mol，原因是三元環 C–C–C 鍵角僅 60°，遠小於理想正四面體角 109.5°，產生明顯的「環張力」，使分子位能較高、較不安定。',
            '(2) 辛烷值由異辛烷比例決定，故為 65。工業上可透過「重組（reforming）」將直鏈烷轉為支鏈烷、「裂解（cracking）」產生芳香烴與小分子烯烴，或加入甲苯、乙醇等無鉛抗爆劑來提升辛烷值。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-3
    // =========================================================================
    {
      slug: 'c3-alkenes-alkynes-addition',
      badge: '24-3',
      groupId: 'g1-organic-hydrocarbons',
      titleZh: '烯類、炔類、順反異構與加成反應',
      titleEn: 'Alkenes, Alkynes, Geometric Isomers & Addition',
      summaryZh: '模擬 C=C π 鍵旋轉能障解釋 cis/trans 異構，並探索加成反應與兩步驟反應機構能量剖面。',
      estimatedMinutes: 8,
      learnSectionId: 'ch24-c3-learn',
      practiceSectionId: 'ch24-c3-practice',
      flashcards: [
        {
          id: 'ch24-fc-7',
          termZh: '幾何（順反）異構物',
          termEn: 'Geometric (cis–trans) Isomers',
          definition: '分子式與鍵結順序相同，但因 C=C 雙鍵無法自由旋轉，導致雙鍵兩側取代基在空間中的相對位置不同（同側為 cis、異側為 trans）。',
          example: 'cis-but-2-ene（沸點 +4°C）與 trans-but-2-ene（沸點 +1°C）為不可室溫互換的獨立化合物。'
        },
        {
          id: 'ch24-fc-8',
          termZh: '加成反應',
          termEn: 'Addition Reaction',
          definition: '烯類或炔類的典型反應：斷開脆弱的 π 鍵，將試劑的兩個原子（如 Br₂、H₂、HBr、H₂O）分別接到原本多重鍵的兩個碳上，保留 σ 鍵。',
          example: 'CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br（紅棕色溴水褪色，可用於檢驗不飽和雙鍵）。'
        },
        {
          id: 'ch24-fc-9',
          termZh: '氫化反應',
          termEn: 'Hydrogenation',
          definition: '在金屬催化劑（如 Ni）與加熱條件下將 H₂ 加成到 C=C 或 C≡C 上，把不飽和烴轉為飽和烷類的反應。',
          example: 'CH₃CH=CHCH₃ + H₂ → CH₃CH₂CH₂CH₃（常使用 Ni 催化與約 500°C 高溫，或配合活性金屬觸媒）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '為什麼 cis-but-2-ene 與 trans-but-2-ene 在室溫下無法像乙烷一樣快速旋轉互換？',
          options: [
            { id: 'a', text: '因為雙鍵碳原子是 sp³ 混成' },
            { id: 'b', text: '因為旋轉會破壞兩個 p 軌域的側向重疊（π 鍵），需克服約 250 kJ/mol 能障' },
            { id: 'c', text: '因為兩個甲基之間形成共價鍵鎖住分子' },
            { id: 'd', text: '因為烯類在室溫下皆為固體無法運動' }
          ],
          correctId: 'b',
          explanation: '雙鍵由 1 個 σ 鍵與 1 個 π 鍵組成；旋轉 90° 會徹底切斷 p 軌域重疊，必須斷開約 250 kJ/mol 的 π 鍵，因此室溫熱能不足以完成轉換。'
        },
        {
          id: 'c3-q2',
          question: '下列哪一種化合物具有順反（cis–trans）幾何異構物？',
          options: [
            { id: 'a', text: 'pent-1-ene（CH₂=CH–CH₂CH₂CH₃）' },
            { id: 'b', text: '2-methylpropene（(CH₃)₂C=CH₂）' },
            { id: 'c', text: 'pent-2-ene（CH₃–CH=CH–CH₂CH₃）' },
            { id: 'd', text: 'hex-2-yne（CH₃–C≡C–CH₂CH₂CH₃）' }
          ],
          correctId: 'c',
          explanation: '順反異構要求雙鍵的「每一個」碳上都接著兩個不同的基團。pent-2-ene 的兩個雙鍵碳分別接 (H, CH₃) 與 (H, CH₂CH₃)，故有順反異構；炔類為直線形，沒有順反異構。'
        },
        {
          id: 'c3-q3',
          question: '在 HBr 與 but-2-ene 的兩步驟親電加成機構能量剖面圖中，哪一步是決定速率的步驟（rate-determining step）？',
          options: [
            { id: 'a', text: '第一步：H⁺ 轉移至雙鍵形成碳陽離子中間體（活化能最高）' },
            { id: 'b', text: '第二步：Br⁻ 攻擊碳陽離子形成 C–Br 鍵' },
            { id: 'c', text: '中間體能谷代表反應速率決定步驟' },
            { id: 'd', text: '兩步同步完成，不存在中間體' }
          ],
          correctId: 'a',
          explanation: '第一步質子化產生高能量的碳陽離子中間體，其過渡態位能最高，為慢步驟（速率決定步驟）；速率定律對烯類與 HBr 皆為一級（總二級）。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-3',
          label: '24-3 應用 · 戊烯（C₅H₁₀）無支鏈異構物與加成產物推導',
          question:
            '(1) 列出五碳直鏈且含一個雙鍵（C₅H₁₀）的所有結構與幾何異構物，並寫出其正確 IUPAC 名稱。(2) 若將 3-methylpent-1-ene 進行完全氫化（+ H₂ / Ni），其產物的凝結結構式與名稱為何？',
          solution: [
            '(1) 雙鍵只能位在 C1–C2 或 C2–C3（若寫成 pent-3-ene，從另一端編號其實就是 pent-2-ene）。pent-1-ene 的 1 號碳接兩個 H，無順反異構；pent-2-ene 則有 cis 與 trans 兩種。因此共 3 種：pent-1-ene、cis-pent-2-ene、trans-pent-2-ene。',
            '(2) 3-methylpent-1-ene 為 CH₂=CH–CH(CH₃)–CH₂CH₃。兩個 H 原子加成至 C1–C2 雙鍵後，變為 CH₃–CH₂–CH(CH₃)–CH₂CH₃，最長碳鏈仍為 5 碳，甲基在第 3 號碳上，產物為 3-methylpentane。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-4
    // =========================================================================
    {
      slug: 'c4-aromatic-substitution',
      badge: '24-4',
      groupId: 'g1-organic-hydrocarbons',
      titleZh: '芳香烴、共振穩定能與取代反應',
      titleEn: 'Aromatic Hydrocarbons, Resonance Energy & Substitution',
      summaryZh: '從氫化焓比較算出苯環 146 kJ/mol 的離域共振穩定能，並比較親電取代與鄰／間／對異構物。',
      estimatedMinutes: 7,
      learnSectionId: 'ch24-c4-learn',
      practiceSectionId: 'ch24-c4-practice',
      flashcards: [
        {
          id: 'ch24-fc-10',
          termZh: '共振穩定能',
          termEn: 'Resonance Energy',
          definition: '芳香環的 π 電子完全離域分布在整個環的 p 軌域上，使其實際能量比假想的「獨立雙鍵環」更低；兩者氫化焓的差值即為共振穩定能。',
          example: '苯（C₆H₆）氫化放熱 −208 kJ/mol，比假想環己三烯（−354 kJ/mol）少放熱 146 kJ/mol。'
        },
        {
          id: 'ch24-fc-11',
          termZh: '鄰／間／對異構物',
          termEn: 'ortho / meta / para Isomers',
          definition: '苯環上有兩個取代基時的三種位置異構：1,2- 為鄰位（ortho, o-）、1,3- 為間位（meta, m-）、1,4- 為對位（para, p-）。',
          example: '二硝基苯熔點：ortho 118°C、meta 90°C、para 174°C（對稱性最高通常熔點最高）。'
        },
        {
          id: 'ch24-fc-12',
          termZh: 'Friedel–Crafts 烷基化',
          termEn: 'Friedel–Crafts Reaction',
          definition: '芳香烴在 AlCl₃ 等催化劑協助下與鹵烷反應，將一個烷基取代到苯環上並釋出 HCl 的經典取代反應。',
          example: 'C₆H₆ + CH₃CH₂Cl → C₆H₅CH₂CH₃（乙苯） + HCl。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '將紅棕色溴水（Br₂）分別滴入環己烯與苯的溶液中（不加催化劑），會觀察到什麼現象？',
          options: [
            { id: 'a', text: '兩者皆迅速褪色發生加成反應' },
            { id: 'b', text: '環己烯迅速褪色，苯不褪色' },
            { id: 'c', text: '苯迅速褪色，環己烯不褪色' },
            { id: 'd', text: '兩者皆完全不會發生任何反應，即使加入催化劑也一樣' }
          ],
          correctId: 'b',
          explanation: '環己烯具局域 π 鍵，易與 Br₂ 發生加成使紅棕色消失；苯的 π 電子離域穩定（共振能 146 kJ/mol），不易發生破壞芳香性的加成反應。'
        },
        {
          id: 'c4-q2',
          question: '已知單一環己烯雙鍵氫化焓約 −118 kJ/mol，而苯實際氫化生成環己烷的 ΔH° = −208 kJ/mol。苯的共振穩定能約為多少？',
          options: [
            { id: 'a', text: '90 kJ/mol' },
            { id: 'b', text: '118 kJ/mol' },
            { id: 'c', text: '146 kJ/mol' },
            { id: 'd', text: '354 kJ/mol' }
          ],
          correctId: 'c',
          explanation: '假想含 3 個獨立雙鍵的環己三烯放熱應為 3 × (−118) = −354 kJ/mol；實際苯只放熱 −208 kJ/mol，差值 354 − 208 = 146 kJ/mol 即為苯的離域共振穩定能。'
        },
        {
          id: 'c4-q3',
          question: '苯在 FeBr₃ 催化下與 Br₂ 反應生成溴苯與 HBr，此反應屬於哪一類？',
          options: [
            { id: 'a', text: '加成反應（Addition）' },
            { id: 'b', text: '取代反應（Substitution）' },
            { id: 'c', text: '縮合反應（Condensation）' },
            { id: 'd', text: '皂化反應（Saponification）' }
          ],
          correctId: 'b',
          explanation: '芳香烴為了保留穩定的離域 π 環系統，傾向將環上一個 H 原子置換成 Br，屬於典型的親電芳香取代反應。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-4',
          label: '24-4 應用 · 萘（Naphthalene）的芳香穩定性與硝化異構物',
          question:
            '萘（C₁₀H₈）由兩個苯環共用一條邊組成。(1) 若以硝酸／硫酸對萘進行「單硝化」取代反應，最多會得到幾種不同的產物？(2) 請說明為何 C₆H₅– 基作為取代基時稱為苯基（phenyl group），並比較苯環氫化與一般烯類氫化的能量意義。',
          solution: [
            '(1) 萘具有高度對稱性，8 個外圍 C–H 位置分成兩組等價位置：靠近共用邊的 4 個 α 位（1, 4, 5, 8 號）與遠離共用邊的 4 個 β 位（2, 3, 6, 7 號）。因此單硝化只會產生 2 種不同的位置異構物（1-nitronaphthalene 與 2-nitronaphthalene）。',
            '(2) 苯基（–C₆H₅）是由苯移除一個 H 後形成的取代基，保有 6 個 sp² 碳與離域芳香環。與一般烯類相比，芳香環氫化必須先犧牲共振穩定能，因此單位雙鍵實際釋放的熱量明顯較小（苯平均僅 −69 kJ/mol，遠小於環己烯的 −120 kJ/mol）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-5
    // =========================================================================
    {
      slug: 'c5-functional-groups',
      badge: '24-5',
      groupId: 'g2-functional-chirality',
      titleZh: '有機官能基圖鑑與氧化還原階梯',
      titleEn: 'Organic Functional Groups & Oxidation Ladder',
      summaryZh: '分類辨識 11 大常見官能基的結構與氫鍵／沸點特性，並用 C–O 鍵數掌握有機碳氧化階梯。',
      estimatedMinutes: 8,
      learnSectionId: 'ch24-c5-learn',
      practiceSectionId: 'ch24-c5-practice',
      flashcards: [
        {
          id: 'ch24-fc-13',
          termZh: '羰基',
          termEn: 'Carbonyl Group',
          definition: '含有 C=O 雙鍵的結構單元，是醛（R–CHO）、酮（R–CO–R′）、羧酸（R–COOH）、酯（R–COO–R′）與醯胺（R–CONR₂）的共同核心。',
          example: '丙酮（CH₃COCH₃）為酮類，乙酸（CH₃COOH）為羧酸。'
        },
        {
          id: 'ch24-fc-14',
          termZh: '有機氧化程度',
          termEn: 'Organic Oxidation State',
          definition: '在有機反應中，可透過碳原子連接氧原子（C–O）的鍵數增加來判斷氧化程度（C=O 計為 2 個 C–O 鍵）。',
          example: 'CH₄（0 鍵，−4）→ CH₃OH（1 鍵，−2）→ HCHO（2 鍵，0）→ HCOOH（3 鍵，+2）→ CO₂（4 鍵，+4）。'
        },
        {
          id: 'ch24-fc-15',
          termZh: '苯酚的酸性增強',
          termEn: 'Phenol Acidity',
          definition: '將 –OH 直接接在芳香環上形成的苯酚（phenol），因共軛鹼苯氧離子的負電荷可離域至芳香環而更穩定，酸性比一般非芳香醇強約一百萬倍（Ka ≈ 1.3 × 10⁻¹⁰）。',
          example: '苯酚在水中仍屬弱酸，常用於塑膠原料、染料及局部喉嚨噴劑。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '紅酒開瓶暴露於空氣後變酸（產生醋味），主要是乙醇依序經過哪一條氧化路徑？',
          options: [
            { id: 'a', text: '乙醇 → 乙酮 → 乙醚' },
            { id: 'b', text: '乙醇 → 乙醛 → 乙酸' },
            { id: 'c', text: '乙醇 → 乙烷 → 乙烯' },
            { id: 'd', text: '乙醇 → 乙酸甲酯 → 丙酮' }
          ],
          correctId: 'b',
          explanation: '一級醇（乙醇）經部分氧化先生成醛（乙醛），再進一步氧化即成為羧酸（乙酸，醋的主要酸味來源）。'
        },
        {
          id: 'c5-q2',
          question: '比較四種分子量相近的化合物：丁烷（C₄H₁₀）、乙醚（CH₃CH₂OCH₂CH₃）、1-氯丁烷與乙二醇（HOCH₂CH₂OH），沸點最高者為何？',
          options: [
            { id: 'a', text: '丁烷（非極性）' },
            { id: 'b', text: '乙醚（無法當氫鍵供體）' },
            { id: 'c', text: '1-氯丁烷（偶極–偶極力）' },
            { id: 'd', text: '乙二醇（含兩個 –OH 可形成強烈氫鍵網路）' }
          ],
          correctId: 'd',
          explanation: '乙二醇有兩個 –OH 基，能形成多重分子間氫鍵，沸點高達約 195°C；其次為極性較強的 1-氯丁烷（77°C）、乙醚（35°C）與非極性的丁烷（−0.5°C）。'
        },
        {
          id: 'c5-q3',
          question: '下列哪一組化合物的官能基分類完全正確？',
          options: [
            { id: 'a', text: 'CH₃CHO 為酮、CH₃COCH₃ 為醛' },
            { id: 'b', text: 'CH₃OCH₃ 為酯、CH₃COOCH₃ 為醚' },
            { id: 'c', text: 'CH₃CH₂NH₂ 為胺（有機鹼）、CH₃COOH 為羧酸（有機酸）' },
            { id: 'd', text: 'CH₃CONH₂ 為胺、CH₃CH₂OH 為羧酸' }
          ],
          correctId: 'c',
          explanation: '胺類（–NH₂）是最常見的有機弱鹼；羧酸（–COOH）則是最常見的有機弱酸。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-5',
          label: '24-5 應用 · 有機碳氧化數與官能基綜合辨識',
          question:
            '比較四種含一碳的分子：CH₄、CH₃OH、HCHO、HCOOH 與 CO₂。(1) 以 H = +1、O = −2 規則分別求各分子中碳的氧化數，並驗證與 C–O 鍵數的對應關係。(2) 舉出「酮」與「醛」在結構位置與氧化難易上的主要差異。',
          solution: [
            '(1) CH₄：C = −4（0 個 C–O 鍵）；CH₃OH：C + 4(+1) + (−2) = 0 → C = −2（1 個 C–O 鍵）；HCHO：C + 2(+1) + (−2) = 0 → C = 0（2 個 C–O 鍵）；HCOOH：C + 2(+1) + 2(−2) = 0 → C = +2（3 個 C–O 鍵）；CO₂：C = +4（4 個 C–O 鍵）。每增加 1 個 C–O 鍵，碳氧化數固定上升 +2。',
            '(2) 醛的羰基（C=O）位於碳鏈末端，至少接有一個 H；酮的羰基則位於碳鏈內部，兩側皆為碳基。因此醛比酮更容易進一步氧化為羧酸，而酮常作為相對穩定的有機溶劑（例如丙酮）。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-6
    // =========================================================================
    {
      slug: 'c6-condensation-esters-amides',
      badge: '24-6',
      groupId: 'g2-functional-chirality',
      titleZh: '縮合反應：酯化、皂化與醯胺鍵',
      titleEn: 'Condensation: Esters, Saponification & Amides',
      summaryZh: '組裝羧酸與醇／胺的脫水縮合，並精準定位酯在鹼性條件下的皂化水解斷鍵與命名規則。',
      estimatedMinutes: 7,
      learnSectionId: 'ch24-c6-learn',
      practiceSectionId: 'ch24-c6-practice',
      flashcards: [
        {
          id: 'ch24-fc-16',
          termZh: '縮合反應',
          termEn: 'Condensation Reaction',
          definition: '兩個有機分子結合為一個較大分子，並同時脫去一個小分子（最常見為 H₂O）的反應。',
          example: '兩分子醇縮合成醚、羧酸＋醇縮合成酯、羧酸＋胺縮合成醯胺。'
        },
        {
          id: 'ch24-fc-17',
          termZh: '皂化反應',
          termEn: 'Saponification',
          definition: '酯類在強鹼（OH⁻）水溶液中進行的水解反應，產物為羧酸鹽離子（肥皂的主要成分）與醇。',
          example: 'RCOOR′ + OH⁻ → RCOO⁻ + R′OH。'
        },
        {
          id: 'ch24-fc-18',
          termZh: '醯胺鍵',
          termEn: 'Amide Linkage',
          definition: '羧酸與至少含一個 N–H 鍵的胺脫水縮合形成的 –C(=O)–N– 連結，是連結蛋白質中所有胺基酸的化學骨幹。',
          example: '乙醯胺（CH₃CONH₂）與止痛藥乙醯胺酚（acetaminophen）都含有醯胺鍵。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '由乙醇（CH₃CH₂OH）與丁酸（CH₃CH₂CH₂COOH）經縮合反應生成的酯類，英文系統命名為何？',
          options: [
            { id: 'a', text: 'butyl ethanoate' },
            { id: 'b', text: 'ethyl butanoate' },
            { id: 'c', text: 'ethyl propanoate' },
            { id: 'd', text: 'propyl ethanoate' }
          ],
          correctId: 'b',
          explanation: '酯類英文命名先寫「來自醇的烷基（ethyl）」，再寫「來自羧酸的酸根（butanoate）」，合為 ethyl butanoate。'
        },
        {
          id: 'c6-q2',
          question: '一般酯類 RC(=O)–OR′ 在鹼性水溶液（OH⁻）中發生皂化水解時，哪一條化學鍵會斷裂？',
          options: [
            { id: 'a', text: 'R–C 鍵' },
            { id: 'b', text: 'C=O 雙鍵' },
            { id: 'c', text: '羰基碳與烷氧氧之間的 C–O 單鍵' },
            { id: 'd', text: 'O–R′ 單鍵' }
          ],
          correctId: 'c',
          explanation: 'OH⁻ 攻擊帶 δ⁺ 的羰基碳，最終使 C(=O)–OR′ 處的 C–O 單鍵斷裂，生成羧酸鹽（RCOO⁻）與醇（R′OH）。'
        },
        {
          id: 'c6-q3',
          question: '要透過縮合反應合成醯胺鍵（R–CO–NR′R″），參與反應的「胺」至少需要具備什麼條件？',
          options: [
            { id: 'a', text: '必須是含苯環的芳香胺' },
            { id: 'b', text: '氮原子上至少接有一個氫原子（N–H）' },
            { id: 'c', text: '氮原子上必須接滿三個烷基（三級胺）' },
            { id: 'd', text: '必須在無水強鹼中進行' }
          ],
          correctId: 'b',
          explanation: '脫水縮合需要羧酸提供 –OH、胺提供一個 H 原子結合成 H₂O，因此只有一級或二級胺（或氨）能直接與羧酸形成醯胺。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-6',
          label: '24-6 應用 · 芳香酯命名與鹼性水解產物預測',
          question:
            '寫出下列兩種酯類的名稱，並寫出其與氫氧根離子（OH⁻(aq)）反應的淨離子水解產物：(1) C₆H₅–C(=O)–OCH₂CH₃；(2) CH₃CH₂CH₂–C(=O)–OC₆H₅。',
          solution: [
            '(1) 由苯甲酸（benzoic acid）與乙醇（ethanol）組成，名稱為 ethyl benzoate（苯甲酸乙酯）。鹼性水解產物為苯甲酸根離子（C₆H₅COO⁻）與乙醇（HOCH₂CH₃）。',
            '(2) 由丁酸（butanoic acid）與苯酚（phenol）組成，苯酚殘基稱 phenyl，名稱為 phenyl butanoate（丁酸苯酯）。鹼性水解產物為丁酸根離子（CH₃CH₂CH₂COO⁻）與苯酚／酚根離子。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-7
    // =========================================================================
    {
      slug: 'c7-chirality-enantiomers',
      badge: '24-7',
      groupId: 'g2-functional-chirality',
      titleZh: '對掌性（手性）與鏡像異構物',
      titleEn: 'Chirality & Enantiomers',
      summaryZh: '判定四面體手性中心、比較鏡像不可疊合性與旋光效應，並認識單一對掌藥物的生理差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch24-c7-learn',
      practiceSectionId: 'ch24-c7-practice',
      flashcards: [
        {
          id: 'ch24-fc-19',
          termZh: '對掌性與手性中心',
          termEn: 'Chirality & Chiral Center',
          definition: '鏡像彼此無法重疊的分子稱為對掌性（chiral）。在有機化學中，當一個 sp³ 碳原子同時連接「四個完全不同」的原子或基團時，即成為手性中心。',
          example: '2-溴戊烷（2-bromopentane）與 2-丁醇（butan-2-ol）皆含 1 個手性中心。'
        },
        {
          id: 'ch24-fc-20',
          termZh: '鏡像異構物（對映異構物）',
          termEn: 'Enantiomers',
          definition: '互為不可重疊鏡像的一對立體異構物（常用 R/S 或 D/L 標記）。在非對掌環境中物理性質完全相同，但在對掌生物受體或偏振光下表現截然不同。',
          example: '(R)-albuterol 可舒張支氣管緩解氣喘，(S)-albuterol 不僅無效甚至會抵消其藥效。'
        },
        {
          id: 'ch24-fc-21',
          termZh: '外消旋混合物',
          termEn: 'Racemic Mixture',
          definition: '兩種鏡像異構物以精確 1:1 比例混合的溶液；由於兩者使偏振光旋轉的角度大小相等、方向相反，淨旋光度為 0°。',
          example: '市售傳統布洛芬（ibuprofen）常為外消旋混合物，但實際上 (S)-型止痛消炎活性遠高於 (R)-型。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '若將對掌性分子 2-bromopentane（C₂ 接有 H、Br、CH₃、CH₂CH₂CH₃）中的 Br 原子改換成 CH₃ 基，分子會變成什麼？',
          options: [
            { id: 'a', text: '仍具對掌性，只是旋光方向相反' },
            { id: 'b', text: '非對掌性（achiral），因為 C₂ 出現兩個相同的 CH₃ 基' },
            { id: 'c', text: '成為幾何順反異構物' },
            { id: 'd', text: '產生兩個手性中心' }
          ],
          correctId: 'b',
          explanation: '手性中心要求 4 個連接基團「完全不同」；一旦有兩個 CH₃ 相同，鏡像便可重疊，失去對掌性。'
        },
        {
          id: 'c7-q2',
          question: '為什麼一般化學合成所得到的「外消旋混合物」無法旋轉偏振光平面？',
          options: [
            { id: 'a', text: '因為合成產物完全不含碳原子' },
            { id: 'b', text: '因為 (R) 與 (S) 兩型分子數量 1:1 相等，旋光效應彼此完全抵銷' },
            { id: 'c', text: '因為偏振光只能穿透水分子' },
            { id: 'd', text: '因為外消旋混合物一定是固體' }
          ],
          correctId: 'b',
          explanation: '一對鏡像異構物會將偏振光等量向相反方向旋轉，50:50 等莫耳混合後淨旋轉角為零。'
        },
        {
          id: 'c7-q3',
          question: '以下哪一個有機分子具有對掌性（含有手性中心）？',
          options: [
            { id: 'a', text: 'propan-2-ol（CH₃–CH(OH)–CH₃）' },
            { id: 'b', text: '2-methylpropane（(CH₃)₃CH）' },
            { id: 'c', text: 'butan-2-ol（CH₃–CH(OH)–CH₂CH₃）' },
            { id: 'd', text: 'dichloromethane（CH₂Cl₂）' }
          ],
          correctId: 'c',
          explanation: 'butan-2-ol 的 C2 原子同時連接 –H、–OH、–CH₃ 與 –CH₂CH₃ 四個不同基團，因此具對掌性。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-7',
          label: '24-7 應用 · 多官能基分子手性中心計數與藥物活性',
          question:
            '(1) 請判斷 4-bromo-2-chlorobutan-2-ol（BrCH₂–CH₂–C(Cl)(OH)–CH₃）共有幾個手性中心？(2) 為何現代製藥產業越來越多投入成本生產單一對掌異構物藥物（例如 (S)-ibuprofen 或 (R)-albuterol），而非廉價的外消旋混合物？',
          solution: [
            '(1) 逐一檢查 4 個碳：C1 接兩個 H（非手性）；C2 接兩個 H（非手性）；C3（即命名上的 C2，編號靠近官能基）同時接 –Cl、–OH、–CH₃ 與 –CH₂CH₂Br 四個完全不同的基團（手性中心！）；C4（甲基）接三個 H（非手性）。故共有 1 個手性中心。',
            '(2) 人體的酵素與受體由對掌性的 L-胺基酸構成，屬於高度「對掌性環境」。就像左手手套只能吻合左手，往往只有單一鏡像體能精確結合發揮療效，另一鏡像體可能無效、增加肝腎代謝負擔，甚至像 (S)-albuterol 一樣抵消藥效或產生副作用。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-8
    // =========================================================================
    {
      slug: 'c8-amino-acids-proteins',
      badge: '24-8',
      groupId: 'g3-biomolecules',
      titleZh: '胺基酸、胜肽鍵與蛋白質四級結構',
      titleEn: 'Amino Acids, Peptides & Protein Structure',
      summaryZh: '分類 20 種人體胺基酸、動態模擬 pH 兩性離子曲線，並探索從一級序列到四級折疊的分子力量。',
      estimatedMinutes: 9,
      learnSectionId: 'ch24-c8-learn',
      practiceSectionId: 'ch24-c8-practice',
      flashcards: [
        {
          id: 'ch24-fc-22',
          termZh: '兩性離子（內鹽）',
          termEn: 'Zwitterion',
          definition: 'α-胺基酸在接近中性 pH 的水溶液中，羧基釋出質子（–COO⁻）並被胺基接收（–NH₃⁺），形成分子內同時帶正、負電荷但淨電荷為零的型態。',
          example: '甘胺酸（Gly）在中性水中主要以 ⁺H₃N–CH₂–COO⁻ 存在。'
        },
        {
          id: 'ch24-fc-23',
          termZh: '胜肽鍵',
          termEn: 'Peptide Bond',
          definition: '前一個胺基酸的羧基與下一個胺基酸的胺基脫水縮合形成的醯胺鍵。慣例由左側未反應的 N 端寫到右側未反應的 C 端。',
          example: 'Gly-Ala（GA）與 Ala-Gly（AG）的原子數相同，但序列方向與結構不同。'
        },
        {
          id: 'ch24-fc-24',
          termZh: '蛋白質四級結構',
          termEn: 'Four Levels of Protein Structure',
          definition: '一級：胺基酸序列（共價胜肽鍵）；二級：α-螺旋／β-摺板（骨架氫鍵）；三級：單條鏈折疊形狀（疏水作用、氫鍵、離子力、雙硫鍵）；四級：多個次單元組裝（如血紅素四聚體）。',
          example: '加熱打斷氫鍵會破壞二、三級結構導致變性，但不會斷開一級結構的胜肽鍵。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '人體 20 種常見胺基酸中，唯一「不具有」對掌性（非手性）的是哪一種？',
          options: [
            { id: 'a', text: '丙胺酸（Alanine）' },
            { id: 'b', text: '甘胺酸（Glycine）' },
            { id: 'c', text: '半胱胺酸（Cysteine）' },
            { id: 'd', text: '苯丙胺酸（Phenylalanine）' }
          ],
          correctId: 'b',
          explanation: '甘胺酸的側鏈 R = –H，使 α-碳連接了兩個相同的 H 原子，因此沒有手性中心。'
        },
        {
          id: 'c8-q2',
          question: '將蛋白質水溶液輕微加熱破壞分子內氫鍵（變性）後，其「一級結構」是否仍然保持不變？',
          options: [
            { id: 'a', text: '是，因為一級結構由強固的共價胜肽鍵（醯胺鍵）維持' },
            { id: 'b', text: '否，加熱會直接把所有胺基酸打散成單體' },
            { id: 'c', text: '否，氫鍵就是一級結構本身' },
            { id: 'd', text: '只有 α-螺旋維持不變' }
          ],
          correctId: 'a',
          explanation: '輕微加熱可破壞維持 α-螺旋、β-摺板與三級折疊的弱分子間作用力（如氫鍵），但不足以斷裂共價的胜肽鍵，因此胺基酸序列（一級結構）得以保留。'
        },
        {
          id: 'c8-q3',
          question: '在生理中性環境（pH 7）下，下列哪一個三胜肽整體帶有「淨正電荷」？',
          options: [
            { id: 'a', text: 'Asn-His-Arg（含兩個鹼性側鏈胺基酸）' },
            { id: 'b', text: 'Glu-Asp-Ala（含兩個酸性側鏈胺基酸）' },
            { id: 'c', text: 'Thr-Leu-Ala（皆為中性側鏈胺基酸）' },
            { id: 'd', text: 'Glu-Lys-Phe（一酸一鹼互相抵銷）' }
          ],
          correctId: 'a',
          explanation: 'His 與 Arg 屬於鹼性胺基酸（pH 7 下側鏈帶正電），而 Asn 為中性極性，因此 Asn-His-Arg 整體呈現淨正電荷。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-8',
          label: '24-8 計算 · 血液 pH 下甘胺酸離子比例與核糖核酸酶雙硫鍵',
          question:
            '(1) 甘胺酸質子化胺基（⁺H₃NCH₂COO⁻ ⇌ H⁺ + H₂NCH₂COO⁻）的 pKa = 9.8，求血液 pH 7.4 時「中性兩性離子」與「陰離子型」的濃度比值 [HA]/[A⁻]。(2) 核糖核酸酶 A 具 4 條雙硫鍵（–S–S–）；若用溫和還原劑將其轉為 8 個 –SH 基，對蛋白質三級結構與熵有何影響？',
          solution: [
            '(1) 依 Henderson–Hasselbalch 關係：log([HA]/[A⁻]) = pKa − pH = 9.8 − 7.4 = 2.4，故 [HA]/[A⁻] = 10^2.4 ≈ 251（血液中兩性離子濃度約為陰離子的 251 倍）。',
            '(2) –S–S– 雙硫鍵由半胱胺酸（Cys）的側鏈氧化形成，能把摺疊後的多胜肽共價鎖定。將 4 條雙硫鍵還原為 8 個 –SH 後，鏈的活動自由度大幅提升，三級結構會鬆散去摺疊（失去原有生物活性），而蛋白質分子的構形熵（S）則隨之增加。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-9
    // =========================================================================
    {
      slug: 'c9-carbohydrates-structures',
      badge: '24-9',
      groupId: 'g3-biomolecules',
      titleZh: '醣類：單醣環化、雙醣與澱粉／纖維素',
      titleEn: 'Carbohydrates: Cyclization, Disaccharides & Polysaccharides',
      summaryZh: '切換開鏈與 α/β 環狀葡萄糖、計算手性碳，並從糖苷鍵空間方向解釋人類消化澱粉卻不能消化纖維素的原因。',
      estimatedMinutes: 7,
      learnSectionId: 'ch24-c9-learn',
      practiceSectionId: 'ch24-c9-practice',
      flashcards: [
        {
          id: 'ch24-fc-25',
          termZh: '醣類的化學本質',
          termEn: 'Carbohydrates',
          definition: '化學式常近似 Cₓ(H₂O)ᵧ，但本質並非水合物，而是「多羥基醛」或「多羥基酮」。例如葡萄糖為六碳醛糖、果糖為六碳酮糖。',
          example: '葡萄糖與果糖的分子式都是 C₆H₁₂O₆，但官能基與環大小不同。'
        },
        {
          id: 'ch24-fc-26',
          termZh: 'α- 與 β-葡萄糖',
          termEn: 'α- and β-Glucose',
          definition: '葡萄糖在水中閉環成六元環時形成兩種空間取向：C1 的 –OH 與 C5 的 –CH₂OH 朝「相反方向」為 α 型；朝「相同方向」為 β 型。',
          example: 'α 型串成澱粉與肝糖，β 型則串成剛性強的纖維素。'
        },
        {
          id: 'ch24-fc-27',
          termZh: '轉化糖',
          termEn: 'Invert Sugar',
          definition: '蔗糖（雙醣）在酸催化下水解生成的等莫耳葡萄糖與果糖混合物；因含極甜的果糖，整體甜度高於原蔗糖，且旋光方向反轉。',
          example: '常見於蜂蜜、罐頭水果糖漿與軟糖。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '開鏈狀的葡萄糖（aldose）與果糖（ketose）分別含有幾個手性碳中心？',
          options: [
            { id: 'a', text: '葡萄糖 4 個、果糖 3 個' },
            { id: 'b', text: '葡萄糖 3 個、果糖 4 個' },
            { id: 'c', text: '兩者皆為 4 個' },
            { id: 'd', text: '兩者皆為 6 個' }
          ],
          correctId: 'a',
          explanation: '開鏈葡萄糖 C1 為醛基（–CHO）、C6 為 –CH₂OH（非手性），中間 C2–C5 共 4 個手性碳；開鏈果糖 C1、C6 為 –CH₂OH、C2 為酮基（C=O），只有 C3–C5 共 3 個手性碳。'
        },
        {
          id: 'c9-q2',
          question: '澱粉與纖維素同樣由大量葡萄糖聚合而成且燃燒熱相近，為何人類只能從澱粉獲得熱量？',
          options: [
            { id: 'a', text: '纖維素其實不含氧原子' },
            { id: 'b', text: '澱粉是 α 鍵結、纖維素是 β 鍵結；人體消化酵素只能水解 α 鍵結' },
            { id: 'c', text: '澱粉是雙醣，纖維素是蛋白質' },
            { id: 'd', text: '人類胃酸會把澱粉變成脂肪' }
          ],
          correctId: 'b',
          explanation: '酵素對受質的立體空間極為專一；人類消化系統酵素可辨識並水解澱粉的 α-葡萄糖連結，卻無法水解纖維素的 β-連結（需仰賴牛羊胃中細菌的纖維素酶）。'
        },
        {
          id: 'c9-q3',
          question: '動物體內儲存在肝臟與肌肉中、用於調節血糖與提供即時能量的分支多醣體稱為什麼？',
          options: [
            { id: 'a', text: '纖維素（Cellulose）' },
            { id: 'b', text: '蔗糖（Sucrose）' },
            { id: 'c', text: '肝糖（Glycogen）' },
            { id: 'd', text: '乳糖（Lactose）' }
          ],
          correctId: 'c',
          explanation: '肝糖（glycogen）是動物合成的類澱粉多醣，主要分布於肝臟（維持血糖恆定）與肌肉（即時能量庫）。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-9',
          label: '24-9 計算 · 兩分子葡萄糖縮合成麥芽糖的標準自由能變化',
          question:
            '已知固體麥芽糖標準生成自由能 ΔGf° = −1334.42 kJ/mol、液態水 ΔGf° = −237.13 kJ/mol、固體葡萄糖 ΔGf° = −910.56 kJ/mol。(1) 計算反應 2 Glucose(s) → Maltose(s) + H₂O(l) 的 ΔG°。(2) 此反應在標準狀態下是否自發？生物體內為何仍能合成雙醣與多醣？',
          solution: [
            '(1) ΔG° = [ΔGf°(Maltose) + ΔGf°(H₂O)] − 2 × ΔGf°(Glucose) = [−1334.42 + (−237.13)] − 2 × (−910.56) = −1571.55 + 1821.12 = +249.57 kJ/mol。',
            '(2) ΔG° 為正值，代表標準狀態下非自發（吸能）。生物體必須透過酵素催化，並將這類合成反應與高放能反應（例如 ATP 水解）偶合，才能推動大分子的建構。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-10
    // =========================================================================
    {
      slug: 'c10-lipids-membranes',
      badge: '24-10',
      groupId: 'g3-biomolecules',
      titleZh: '脂質：脂肪酸、反式脂肪與磷脂雙層膜',
      titleEn: 'Lipids, Fatty Acids & Phospholipid Bilayers',
      summaryZh: '對比飽和、順式與反式不飽和脂肪酸的分子彎折與熔點，並觀察兩親性磷脂自組裝為細胞膜雙層。',
      estimatedMinutes: 7,
      learnSectionId: 'ch24-c10-learn',
      practiceSectionId: 'ch24-c10-practice',
      flashcards: [
        {
          id: 'ch24-fc-28',
          termZh: '脂肪（三酸甘油酯）',
          termEn: 'Fat (Triglyceride)',
          definition: '由 1 分子甘油（含 3 個 –OH）與 3 分子長鏈羧酸（脂肪酸，通常 15–19 碳）經脫水縮合形成的三個酯鍵化合物。',
          example: '飽和脂肪室溫多為固體（奶油、豬油）；不飽和脂肪多為液體（橄欖油）。'
        },
        {
          id: 'ch24-fc-29',
          termZh: '反式脂肪與氫化副產物',
          termEn: 'trans Fats',
          definition: '將植物油（液態順式不飽和脂肪）進行部分氫化加工時，雙鍵重排成接近直線型的反式組態，使堆疊變緊密、熔點提高。',
          example: '反式脂肪並非人體必需營養素，且會增加心血管疾病風險。'
        },
        {
          id: 'ch24-fc-30',
          termZh: '磷脂雙層膜',
          termEn: 'Phospholipid Bilayer',
          definition: '磷脂只有兩條疏水脂肪酸尾端，第三個甘油位置接上親水磷酸與極性基團（如膽鹼）。在細胞內外皆為水的環境中會自動排成雙層膜。',
          example: '疏水尾巴彼此相對避開水分，親水頭部朝向細胞內與細胞外水溶液。'
        }
      ],
      quizQuestions: [
        {
          id: 'c10-q1',
          question: '橄欖油的主要成分油酸（oleic acid）在室溫下為液體，而碳數相同的硬脂酸（飽和脂肪酸）為固體，最主要原因為何？',
          options: [
            { id: 'a', text: '油酸的順式（cis）雙鍵造成碳鏈彎折，分子難以緊密堆疊，分散力較弱' },
            { id: 'b', text: '油酸可以與水形成大量氫鍵' },
            { id: 'c', text: '硬脂酸的碳數其實比油酸多出兩倍' },
            { id: 'd', text: '油酸不含羧基' }
          ],
          correctId: 'a',
          explanation: '順式雙鍵帶來明顯的幾何彎折（kink），破壞分子間整齊堆積，降低分散力與熔點，因此多數植物油在室溫呈液態。'
        },
        {
          id: 'c10-q2',
          question: 'omega-3（ω-3）必需脂肪酸名稱中的「3」指的是什麼位置？',
          options: [
            { id: 'a', text: '羧基碳起算第 3 個碳上有雙鍵' },
            { id: 'b', text: '甲基末端（ω 端）算來第 3 個碳開始出現碳–碳雙鍵' },
            { id: 'c', text: '分子內總共有 3 個甘油分子' },
            { id: 'd', text: '雙鍵能與 3 個氧原子結合' }
          ],
          correctId: 'b',
          explanation: '命名上羧酸碳為 α 端，最遠的甲基（–CH₃）為 ω 端；從 ω 端往內數第 3 個碳出現雙鍵即為 ω-3 脂肪酸。'
        },
        {
          id: 'c10-q3',
          question: '為什麼磷脂在活細胞的環境中形成的是「雙層膜（bilayer）」而非單層膜（monolayer）？',
          options: [
            { id: 'a', text: '因為細胞膜必須是固態蠟質' },
            { id: 'b', text: '因為細胞內部與外部都是水環境，雙層排列才能讓兩側都面向親水頭部並把疏水尾端包在中間' },
            { id: 'c', text: '因為磷脂含有三個磷酸基' },
            { id: 'd', text: '因為單層膜無法通過光線' }
          ],
          correctId: 'b',
          explanation: '單層膜會把疏水尾巴暴露在其中一側的水中，熱力學上不利；雙層膜讓兩面的極性頭部各自接觸內外水溶液，最為穩定。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-10',
          label: '24-10 應用 · 脂質能量密度與順式／反式結構判斷',
          question:
            '(1) 從鍵能與分子組成比較，為何同樣質量的脂肪比醣類（如葡萄糖）能儲存更多代謝能量？(2) 請說明「順式油酸」、「反式反油酸」與「飽和硬脂酸」三者都是 18 碳脂肪酸，為何熔點排序呈現：硬脂酸（69°C）> 反油酸（45°C）> 油酸（13°C）？',
          solution: [
            '(1) 脂肪分子含有極高比例的 C–H 與 C–C 鍵，氧含量遠低於醣類（含大量 C–O 與 O–H 鍵），代表脂肪中的碳處於更「還原」的低氧化態，完全氧化為 CO₂ 與 H₂O 時可釋放更多熱量。',
            '(2) 硬脂酸全為單鍵，碳鏈伸展整齊、堆疊最緊密；反油酸雖含 1 個雙鍵，但 trans 構形維持接近直線，仍能緊密堆積（熔點居中）；油酸為 cis 雙鍵，碳鏈出現明顯折角，阻礙鄰近分子靠近，分散力最弱，熔點最低。'
          ]
        }
      ]
    },

    // =========================================================================
    // 24-11
    // =========================================================================
    {
      slug: 'c11-nucleic-acids-dna',
      badge: '24-11',
      groupId: 'g3-biomolecules',
      titleZh: '核酸：核苷酸、互補鹼基配對與 DNA 複製',
      titleEn: 'Nucleic Acids, Base Pairing & DNA Replication',
      summaryZh: '比較 DNA 與 RNA 的五碳糖和含氮鹼基差異，互動編輯 5′→3′ 序列分析互補股、氫鍵數與複製機制。',
      estimatedMinutes: 8,
      learnSectionId: 'ch24-c11-learn',
      practiceSectionId: 'ch24-c11-practice',
      flashcards: [
        {
          id: 'ch24-fc-31',
          termZh: '核苷酸三要素',
          termEn: 'Nucleotide',
          definition: '構成核酸的單體，由 (1) 五碳糖（DNA 為去氧核糖，RNA 為核糖）、(2) 含氮鹼基（A、G、C、T 或 U）以及 (3) 磷酸基團組成。',
          example: '去氧核糖比核糖在 2′ 位置少了一個氧原子。'
        },
        {
          id: 'ch24-fc-32',
          termZh: '互補鹼基配對與 Chargaff 規則',
          termEn: 'Complementary Base Pairing',
          definition: 'DNA 雙股螺旋透過氫鍵反平行結合：A 與 T 配對（2 條氫鍵）、G 與 C 配對（3 條氫鍵），因此在任何雙股 DNA 中 [A] = [T] 且 [G] = [C]。',
          example: 'G–C 含量越高的 DNA 片段，氫鍵總數越多，解鏈所需溫度也越高。'
        },
        {
          id: 'ch24-fc-33',
          termZh: '半保留複製',
          termEn: 'Semiconservative Replication',
          definition: '細胞分裂時 DNA 雙股解開，各自作為模板配對新核苷酸，最終產生兩條完全相同的雙股 DNA，每條皆保留一股舊股與一股新股。',
          example: '5′-AGTTACTGG-3′ 的反平行互補股為 3′-TCAATGACC-5′。'
        }
      ],
      quizQuestions: [
        {
          id: 'c11-q1',
          question: '若 DNA 其中一股序列為 5′-GCCAT-3′，則與之互補的另一股 DNA 序列為何？',
          options: [
            { id: 'a', text: '3′-GCCAT-5′' },
            { id: 'b', text: '3′-CGGTA-5′' },
            { id: 'c', text: '3′-GCCAU-5′' },
            { id: 'd', text: '3′-CGGTU-5′' }
          ],
          correctId: 'b',
          explanation: '兩股 DNA 反平行互補配對：G↔C、C↔G、A↔T，且 DNA 使用胸腺嘧啶（T）而非尿嘧啶（U），故為 3′-CGGTA-5′。'
        },
        {
          id: 'c11-q2',
          question: '以下哪一項正確描述了 DNA 與 RNA 在化學組成上的關鍵差異？',
          options: [
            { id: 'a', text: 'RNA 骨架的五碳糖比 DNA 多一個氧原子，且以 U 取代 T' },
            { id: 'b', text: 'DNA 的五碳糖比 RNA 多一個氧原子，且不含磷酸' },
            { id: 'c', text: 'DNA 含有兩種不同的五碳糖' },
            { id: 'd', text: 'RNA 完全不含有腺嘌呤（A）與鳥糞嘌呤（G）' }
          ],
          correctId: 'a',
          explanation: 'RNA 使用核糖（2′ 有 –OH）與尿嘧啶（U）；DNA 使用去氧核糖（2′ 少一個 O）與胸腺嘧啶（T，多了甲基）。'
        },
        {
          id: 'c11-q3',
          question: '兩段長度同為 20 個鹼基對（bp）的 DNA 片段，一段含 80% G–C、另一段含 20% G–C，哪一段較難加熱解鏈分開？',
          options: [
            { id: 'a', text: '含 20% G–C 者，因為 A–T 鍵較強' },
            { id: 'b', text: '含 80% G–C 者，因為每對 G–C 形成 3 條氫鍵（高於 A–T 的 2 條）' },
            { id: 'c', text: '兩者解鏈溫度完全一樣' },
            { id: 'd', text: '無法判斷，因與磷酸有關' }
          ],
          correctId: 'b',
          explanation: 'G–C 配對具備 3 條氫鍵，A–T 配對則僅有 2 條氫鍵，因此 G–C 比例越高，雙股間總氫鍵越多，熱穩定性更高。'
        }
      ],
      problems: [
        {
          id: 'ch24-p-11',
          label: '24-11 計算 · 12 鹼基對 DNA 雙股的 Chargaff 比例與抗衡離子計算',
          question:
            '分析一段含 12 個鹼基對（12 bp）的雙股 DNA 片段（假設兩條股的 5′ 端磷酸基各帶 −1 電荷，骨架內部每個磷酸二酯鍵也帶 −1 電荷）。(1) 此樣本中 A:T 與 C:G 的比例各為何？(2) 若溶液中陽離子為 Na⁺，每個 12 bp 雙股 DNA 需要多少個 Na⁺ 達到電中性？(3) 比較嘌呤（A, G 雙環）與嘧啶（T, C 單環）在水溶液中的分散力大小。',
          solution: [
            '(1) 依 Chargaff 互補配對規則，雙股 DNA 中每個 A 必配一個 T，每個 C 必配一個 G，因此 A:T = 1:1、C:G = 1:1。',
            '(2) 每條 12 核苷酸單股含 11 個內部磷酸二酯鍵 + 1 個 5′ 端磷酸 = 12 個負電；雙股共 2 × 12 = 24 個負電，故每個雙股十二聚體需 24 個 Na⁺ 抗衡離子。',
            '(3) 嘌呤（A、G）具雙環結構，電子數與表面積大於單環的嘧啶（T、C），可極化性較高，因此在水溶液中的分子間分散力（堆疊作用）較強。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch24-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '在丙酮酸（CH₃–C(=O)–COOH）分子中，三個碳原子從左到右的混成軌域依序為何？',
      options: [
        { id: 'a', text: 'sp³、sp²、sp²' },
        { id: 'b', text: 'sp³、sp²、sp³' },
        { id: 'c', text: 'sp²、sp²、sp' },
        { id: 'd', text: 'sp³、sp、sp²' }
      ],
      correctId: 'a',
      explanation: '甲基碳（CH₃）4 單鍵為 sp³；酮基碳（C=O）與羧酸碳（–COOH）各含 1 個雙鍵與 2 個單鍵，皆為 sp²。'
    },
    {
      id: 'rev-q2',
      question: '以下關於飽和烴與不飽和烴反應差異的敘述，何者正確？',
      options: [
        { id: 'a', text: '烷類最容易與溴水室溫加成褪色' },
        { id: 'b', text: '烯類傾向加成反應；芳香烴因離域穩定能而傾向取代反應' },
        { id: 'c', text: '苯環的 π 鍵比一般烯類更不穩定' },
        { id: 'd', text: '炔類因直線形而能形成順反幾何異構物' }
      ],
      correctId: 'b',
      explanation: '烯類與炔類的 π 鍵易打開進行加成；苯環擁有 146 kJ/mol 共振穩定能，為保留芳香性而優先進行取代反應。'
    },
    {
      id: 'rev-q3',
      question: '將某有機混合物的辛烷值測定為 89，代表其抗爆震特性與下列何種比例相當？',
      options: [
        { id: 'a', text: '89% 正庚烷 + 11% 異辛烷' },
        { id: 'b', text: '89% 異辛烷 + 11% 正庚烷' },
        { id: 'c', text: '89% 甲烷 + 11% 辛烷' },
        { id: 'd', text: '89% 乙醇 + 11% 苯' }
      ],
      correctId: 'b',
      explanation: '異辛烷定義為 100、正庚烷定義為 0，89 辛烷值等價於 89% 異辛烷與 11% 正庚烷混合物。'
    },
    {
      id: 'rev-q4',
      question: '乙醇氧化為乙醛、再氧化為乙酸的過程中，碳原子與氧原子的鍵結數如何改變？',
      options: [
        { id: 'a', text: '從 3 個減為 1 個' },
        { id: 'b', text: '保持 1 個不變' },
        { id: 'c', text: '從 1 個（醇）增為 2 個（醛），再增為 3 個（羧酸）' },
        { id: 'd', text: '直接跳到 4 個' }
      ],
      correctId: 'c',
      explanation: '有機氧化程度可由 C–O 鍵數遞增來衡量（C=O 計 2 鍵），終極完全氧化產物 CO₂ 具有 4 個 C–O 鍵。'
    },
    {
      id: 'rev-q5',
      question: '止痛藥乙醯胺酚、蛋白質胜肽鍵以及尼龍分子共同擁有的核心鍵結是哪一種官能基？',
      options: [
        { id: 'a', text: '醚鍵（–O–）' },
        { id: 'b', text: '酯鍵（–COO–）' },
        { id: 'c', text: '醯胺鍵（–CONH–）' },
        { id: 'd', text: '鹵烷鍵（–C–X）' }
      ],
      correctId: 'c',
      explanation: '羧酸與胺脫水縮合產生的醯胺鍵（–C(=O)–N–）廣泛存在於藥物、聚醯胺纖維及所有蛋白質骨幹。'
    },
    {
      id: 'rev-q6',
      question: '為何嗎啡、咖啡因與多數神經傳導物質通常具有鹼性水溶液性質？',
      options: [
        { id: 'a', text: '分子內含有具孤電子對的胺基官能基' },
        { id: 'b', text: '分子內含有大量的 C–H 鍵' },
        { id: 'c', text: '分子完全不含氮原子' },
        { id: 'd', text: '它們全都是不溶於水的烷類' }
      ],
      correctId: 'a',
      explanation: '胺類（R–NH₂、R₂NH、R₃N）氮原子上的孤電子對可接受質子（H⁺），是最重要的有機鹼族群。'
    },
    {
      id: 'rev-q7',
      question: '下列哪一種自然界生物分子「不是」由小單體串接而成的高分子聚合物？',
      options: [
        { id: 'a', text: '蛋白質（由胺基酸聚合）' },
        { id: 'b', text: '澱粉（由葡萄糖聚合）' },
        { id: 'c', text: 'DNA（由核苷酸聚合）' },
        { id: 'd', text: '脂質／三酸甘油酯（由甘油與三條脂肪酸組成的大分子）' }
      ],
      correctId: 'd',
      explanation: '三大生物聚合物為蛋白質、多醣類與核酸；脂質雖然分子量較大且具疏水性，但並非重複單體聚合而成的聚合物。'
    },
    {
      id: 'rev-q8',
      question: '比較 α-螺旋（α-helix）與 β-摺板（β-sheet），維持這兩種蛋白質二級結構的氫鍵主要形成於何處？',
      options: [
        { id: 'a', text: '不同次單元之間的雙硫鍵' },
        { id: 'b', text: '胜肽主鏈骨架的 N–H 與 C=O 基團之間' },
        { id: 'c', text: '完全非極性的甲基側鏈之間' },
        { id: 'd', text: '只存在於 C 端與 N 端兩個分子' }
      ],
      correctId: 'b',
      explanation: '蛋白質二級結構（α-螺旋與 β-摺板）都是由胜肽主鏈（backbone）的醯胺氫與羰基氧彼此形成規律氫鍵所穩定。'
    },
    {
      id: 'rev-q9',
      question: '關於順式不飽和脂肪、反式脂肪與纖維素的空間結構共通邏輯，下列何者正確？',
      options: [
        { id: 'a', text: '分子立體幾何形狀的微小差異會大幅改變熔點、分子堆疊與酵素辨識能力' },
        { id: 'b', text: '只要分子式相同，生物體內的代謝功能一定相同' },
        { id: 'c', text: 'α 與 β 鍵結只有名稱不同，對消化沒有任何影響' },
        { id: 'd', text: '所有有機反應都不受分子 3D 結構影響' }
      ],
      correctId: 'a',
      explanation: '無論是順/反脂肪酸對堆疊熔點的影響、手性藥物受體結合，還是澱粉 α 鍵 vs 纖維素 β 鍵的消化差異，都印證「3D 幾何決定性質與功能」。'
    },
    {
      id: 'rev-q10',
      question: '設計一組實驗想證明血液中的血紅素是「四聚體（4 條獨立多胜肽）」而非「1 條超長多胜肽」，下列何種證據最關鍵？',
      options: [
        { id: 'a', text: '測得血紅素含有碳與氫原子' },
        { id: 'b', text: '溫和破壞非共價交互作用後，測得的平均分子量降為原來的約 1/4（且可區分出 2 條 α 與 2 條 β 次單元）' },
        { id: 'c', text: '將血紅素完全燃燒測定 CO₂ 總量' },
        { id: 'd', text: '只觀察血紅素溶液呈紅色' }
      ],
      correctId: 'b',
      explanation: '四級結構靠氫鍵、離子力與分散力等非共價作用維持；若溫和變性（不切斷胜肽鍵）後分子量降為四分之一並分離出兩組不同次單元，即可證明其為四聚體。'
    }
  ]
}
