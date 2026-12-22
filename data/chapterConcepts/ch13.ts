import type { ChapterConceptMap } from './types'

export const CH13_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 13,
  chapterKey: 'ch13',
  partLabel: 'Part III · States of Matter & Solutions · Chapter 13',
  titleZh: '溶液的性質',
  subtitleEn: 'Properties of Solutions',
  introStory:
    '從運動扭傷時的急用冰敷袋與熱敷包、打開汽水瓶蓋的瞬間氣泡、冬季撒鹽除冰與汽車水箱防凍液，到醫院點滴的等張生理食鹽水與樹林間的丁達爾耶穌光，溶液化學無所不在。本章帶你從溶解的熱力學能量收支與分子間作用力出發，掌握壓力與溫度對溶解度的影響、五大濃度單位互換，再深入四大依數性質（蒸氣壓下降、沸點上升、凝固點下降、滲透壓）與膠體分散系的世界。',
  groups: [
    {
      id: 'solution-thermodynamics',
      labelZh: '溶解熱力學與溶解度因素',
      labelEn: 'Solution Thermodynamics & Solubility Factors',
      descriptionZh:
        '理解三步驟溶解焓循環與熵增驅動、動態溶解平衡與過飽和結晶，並掌握相似相溶原則及壓力（亨利定律）、溫度對氣體與固體溶解度的影響。',
      color: 'teal'
    },
    {
      id: 'concentrations-colligative',
      labelZh: '濃度換算與依數性質',
      labelEn: 'Concentrations & Colligative Properties',
      descriptionZh:
        '熟練重量百分率、ppm、莫耳分率、M 與 m 的互換及溫度效應，進而運用拉午耳定律、沸點上升、凝固點下降與凡特荷夫因子解釋相圖位移與離子對效應。',
      color: 'amber'
    },
    {
      id: 'osmosis-colloids',
      labelZh: '滲透壓與膠體世界',
      labelEn: 'Osmotic Pressure & Colloids',
      descriptionZh:
        '探討滲透與逆滲透、紅血球張力反應及大分子莫耳質量測定，並認識膠體分類、廷得耳效應、乳化劑機制與布朗運動。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-solution-enthalpy',
      badge: '13-1',
      groupId: 'solution-thermodynamics',
      titleZh: '溶解過程、熵增與焓循環',
      titleEn: 'Solution Process, Entropy & Enthalpy Cycle',
      summaryZh:
        '以黑斯定律三步驟焓循環分析 ΔH_soln 的正負號，理解水合作用、熵增驅動與物理溶解和化學反應的差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c1-learn',
      practiceSectionId: 'ch13-c1-practice',
      flashcards: [
        {
          id: 'c1-fc-1',
          termZh: '溶劑合與水合作用',
          termEn: 'Solvation & Hydration',
          definition:
            '溶劑分子包圍溶質粒子並產生吸引交互作用的過程稱為溶劑合；當溶劑是水時，特稱為水合作用。',
          example:
            '食鹽溶於水時，水分子以帶部分負電的氧端朝向 Na⁺、帶部分正電的氫端朝向 Cl⁻。'
        },
        {
          id: 'c1-fc-2',
          termZh: '三步驟溶解焓循環與熵增',
          termEn: 'Three-Step Enthalpy Cycle & Entropy of Mixing',
          definition:
            '總溶解焓 ΔH_soln = ΔH_solute（拆開溶質，> 0）+ ΔH_solvent（拆開溶劑，> 0）+ ΔH_mix（溶質–溶劑吸引，< 0）。即使總過程略為吸熱，混合帶來的亂度增加（ΔS > 0）仍可驅動溶解自發進行。',
          example:
            'MgSO₄（熱敷包）溶解強烈放熱（ΔH_soln = −91.2 kJ/mol）；NH₄NO₃（冰敷袋）吸熱 +26.4 kJ/mol，仍因熵增自發溶解。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question:
            '將硝酸銨（NH₄NO₃）溶於水時，ΔH_soln = +26.4 kJ/mol（溶液明顯變冷），但硝酸銨仍能大量自發溶解。最主要的原因為何？',
          options: [
            { id: 'a', text: '溶解過程的 ΔH_mix 必定為正值' },
            { id: 'b', text: '離子分散到水中使系統亂度（熵 ΔS）大幅增加，足以克服適度的吸熱' },
            { id: 'c', text: '硝酸銨與水發生了不可逆的化學反應' },
            { id: 'd', text: '水分子與硝酸銨之間完全沒有分子間作用力' }
          ],
          correctId: 'b',
          explanation:
            '自發性取決於焓變（ΔH）與熵變（ΔS）的平衡。雖然硝酸銨溶解吸熱（ΔH > 0），但晶體拆解分散帶來的熵增（ΔS > 0）足以推動溶解自發進行。'
        },
        {
          id: 'c1-q2',
          question:
            '下列哪一個現象屬於本章所討論的可逆「物理溶解」，而非「化學反應」？',
          options: [
            { id: 'a', text: '金屬鎳放入鹽酸中產生氣泡並形成翠綠色溶液，蒸乾得到 NiCl₂·6H₂O(s)' },
            { id: 'b', text: '食鹽 NaCl(s) 溶於純水形成澄清溶液，將水蒸乾後重新得到白色 NaCl(s) 晶體' },
            { id: 'c', text: '大理石 CaCO₃(s) 投入醋酸中冒出 CO₂ 氣體並逐漸消失' },
            { id: 'd', text: '鈉金屬投入水中劇烈反應產生 H₂ 氣體與 NaOH(aq)' }
          ],
          correctId: 'b',
          explanation:
            '物理溶解不改變溶質的化學本質，蒸乾溶劑即可回收原本的溶質（如 NaCl）；金屬與酸反應或碳酸鹽與酸反應則生成新物質，屬於化學變化。'
        },
        {
          id: 'c1-q3',
          question:
            '根據三步驟溶解焓循環，為何辛烷（C₈H₁₈）與水搖晃後會迅速分層、幾乎完全不互溶？',
          options: [
            { id: 'a', text: '辛烷分子間的共價鍵太強，無法被水打斷' },
            { id: 'b', text: '破壞水分子間強氫鍵所需的 ΔH_solvent 很大，而辛烷與水間微弱的色散力使 ΔH_mix 遠不足以補償' },
            { id: 'c', text: '水分子與辛烷之間會產生強烈的靜電排斥力' },
            { id: 'd', text: '混合後的熵變 ΔS 為負值' }
          ],
          correctId: 'b',
          explanation:
            '拆開水分子氫鍵需要極高能量（ΔH_solvent 很大），但非極性辛烷與極性水分子間僅有微弱作用力（|ΔH_mix| 很小），導致總 ΔH_soln 過正（約 +195 kJ/mol），混合熵增無法克服。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 三步驟溶解焓與量熱溫升計算',
          question:
            '無水氯化鈣（CaCl₂，莫耳質量 111.0 g/mol）溶於水時，拆開離子晶格需 ΔH_solute = +2255 kJ/mol，分開水分子需 ΔH_solvent = +95 kJ/mol，離子水合放出 ΔH_mix = −2431.3 kJ/mol。(a) 計算總溶解焓 ΔH_soln 並判斷吸熱或放熱；(b) 若將 5.55 g CaCl₂ 溶於純水配成 100.0 g 溶液（假設比熱 4.18 J/(g·K)、初溫 25.0 °C 且無熱量散失），求溶液終溫。',
          solution: [
            '(a) 依黑斯定律三步驟循環：ΔH_soln = ΔH_solute + ΔH_solvent + ΔH_mix = 2255 + 95 + (−2431.3) = −81.3 kJ/mol。因 ΔH_soln < 0，屬於強烈放熱溶解。',
            '(b) 計算 CaCl₂ 莫耳數：n = 5.55 g ÷ 111.0 g/mol = 0.0500 mol。',
            '溶解放熱 q_rxn = 0.0500 mol × (−81.3 kJ/mol) = −4.065 kJ；溶液吸收的熱量 q_soln = +4065 J。',
            '溫升 ΔT = q_soln ÷ (m × c) = 4065 J ÷ (100.0 g × 4.18 J/(g·K)) = +9.72 °C ≈ +9.7 °C。',
            '溶液終溫 = 25.0 °C + 9.7 °C = 34.7 °C。'
          ]
        }
      ]
    },
    {
      slug: 'c2-saturation-equilibrium',
      badge: '13-2',
      groupId: 'solution-thermodynamics',
      titleZh: '動態溶解平衡與過飽和',
      titleEn: 'Dynamic Equilibrium & Supersaturation',
      summaryZh:
        '比較未飽和、飽和與過飽和溶液的微觀速率關係，模擬醋酸鈉過飽和溶液投入晶種後的瞬間結晶。',
      estimatedMinutes: 6,
      learnSectionId: 'ch13-c2-learn',
      practiceSectionId: 'ch13-c2-practice',
      flashcards: [
        {
          id: 'c2-fc-1',
          termZh: '過飽和溶液',
          termEn: 'Supersaturated Solution',
          definition:
            '在特定溫度下溶解了超過平衡溶解度之溶質的亞穩定溶液；投入微小晶種或刮擦器壁會立刻引發過量溶質結晶析出。',
          example:
            '將高溫溶解的醋酸鈉濃溶液緩慢冷卻至室溫，即為點擊式重複暖暖包的原理。'
        },
        {
          id: 'c2-fc-2',
          termZh: '動態溶解平衡（飽和溶液）',
          termEn: 'Dynamic Dissolution Equilibrium (Saturated Solution)',
          definition:
            '在定溫下，固體溶質溶入溶液的「溶解速率」恰好等於溶液中溶質析出的「結晶速率」時，溶液達到飽和狀態，巨觀濃度不再改變。',
          example:
            '杯底留有未溶食鹽晶體的飽和食鹽水中，離子仍不斷在晶體表面進出交換。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question:
            '在一杯定溫且底部仍留有未溶固體的「飽和溶液」中，微觀層面的溶解速率與結晶速率關係為何？',
          options: [
            { id: 'a', text: '溶解速率與結晶速率都完全停止（皆為零）' },
            { id: 'b', text: '溶解速率大於結晶速率' },
            { id: 'c', text: '溶解速率等於結晶速率（動態平衡）' },
            { id: 'd', text: '結晶速率大於溶解速率' }
          ],
          correctId: 'c',
          explanation:
            '飽和溶液屬於動態平衡：固體溶質仍持續溶解，同時溶液中的溶質也以相同速率結晶回固體表面，因此巨觀溶質濃度與固體質量維持不變。'
        },
        {
          id: 'c2-q2',
          question:
            '20 °C 下醋酸鈉的平衡溶解度為 46 g / 100 g 水。若將 170 g 醋酸鈉於 100 °C 全溶於 100 g 水後緩慢冷卻至 20 °C 且未析出，此時投入一粒微小晶種會發生什麼事？',
          options: [
            { id: 'a', text: '晶種會完全溶解，溶液變得更穩定' },
            { id: 'b', text: '溶液立即保持 170 g 全溶狀態，不發生任何變化' },
            { id: 'c', text: '約 124 g 過量醋酸鈉瞬間結晶析出，上層溶液回復為 20 °C 飽和狀態（含 46 g 溶質）' },
            { id: 'd', text: '全部 170 g 醋酸鈉皆析出，上層變成純水' }
          ],
          correctId: 'c',
          explanation:
            '冷卻至 20 °C 尚未析出時為過飽和亞穩態；投入晶種提供結晶核心後，過量部分（170 − 46 = 124 g）迅速析出，最終達 20 °C 飽和動態平衡。'
        },
        {
          id: 'c2-q3',
          question:
            '若在一杯 20 °C 的「未飽和」醋酸鈉溶液（含 25 g 醋酸鈉 / 100 g 水，平衡溶解度 46 g / 100 g 水）中，再加入 10 g 醋酸鈉固體並充分攪拌，狀態將如何變化？',
          options: [
            { id: 'a', text: '10 g 全數溶解，但溶液仍屬未飽和，尚可再溶約 11 g' },
            { id: 'b', text: '立即變成過飽和溶液' },
            { id: 'c', text: '10 g 完全無法溶解並沉積於杯底' },
            { id: 'd', text: '觸發原本溶解的 25 g 全部結晶析出' }
          ],
          correctId: 'a',
          explanation:
            '加入後總溶質量為 25 + 10 = 35 g，仍小於 20 °C 的平衡溶解度 46 g，因此會全數溶解並維持未飽和，剩餘可溶容量為 46 − 35 = 11 g。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '應用題 · 過飽和溶液冷卻與結晶析出計算',
          question:
            '已知醋酸鈉（CH₃COONa）在水中的溶解度於 100 °C 為 170 g / 100 g H₂O、於 20 °C 為 46 g / 100 g H₂O。若取 250 g 水在 100 °C 配成飽和溶液，再緩慢冷卻至 20 °C（無水分蒸發且未見結晶）。(a) 此時溶液中溶有多少克醋酸鈉？處於何種狀態？(b) 投入一粒微小晶種並靜置達平衡後，共有多少克晶體析出？此時上層飽和溶液的重量百分率為何？',
          solution: [
            '(a) 100 °C 時 250 g 水最多可溶：170 g × (250 / 100) = 425 g 醋酸鈉。',
            '20 °C 時 250 g 水的平衡溶解上限為：46 g × (250 / 100) = 115 g。因 425 g > 115 g 且尚未析出，故溶液處於「過飽和溶液（亞穩定狀態）」。',
            '(b) 投入晶種觸發結晶後，析出固體質量 = 425 g − 115 g = 310 g。',
            '上層飽和溶液含 115 g 醋酸鈉與 250 g 水（總重 365 g），重量百分率 = (115 ÷ 365) × 100% = 31.5%。'
          ]
        }
      ]
    },
    {
      slug: 'c3-like-dissolves-like',
      badge: '13-3',
      groupId: 'solution-thermodynamics',
      titleZh: '相似相溶與分子結構',
      titleEn: 'Like Dissolves Like & Molecular Structure',
      summaryZh:
        '探討分子極性、氫鍵位點與疏水碳鏈長度對互溶性的影響，並區分水溶性與脂溶性維生素。',
      estimatedMinutes: 6,
      learnSectionId: 'ch13-c3-learn',
      practiceSectionId: 'ch13-c3-practice',
      flashcards: [
        {
          id: 'c3-fc-1',
          termZh: '相似相溶原則',
          termEn: 'Like Dissolves Like',
          definition:
            '分子間作用力類型與強度相近的物質彼此容易互溶：極性分子與離子化合物偏好極性溶劑（如水），非極性分子偏好非極性溶劑（如己烷、CCl₄）。',
          example:
            '非極性碘（I₂）與庚烷（C₇H₁₆）易溶於非極性 CCl₄；離子鹽 Na₂SO₄ 則易溶於極性水。'
        },
        {
          id: 'c3-fc-2',
          termZh: '水溶性 vs. 脂溶性維生素',
          termEn: 'Water-Soluble vs. Fat-Soluble Vitamins',
          definition:
            '含有多個極性 −OH 等氫鍵基團的小分子（如維生素 C、B 群）易溶於體液並隨尿液排出；以長碳氫鏈為主的非極性分子（如維生素 A、D、E、K）則易溶並儲存於脂肪組織中。',
          example:
            '葡萄糖有 5 個 −OH，在水中極易溶（830 g/L）；環己烷全由非極性 C–C/C–H 組成，水中僅溶 55 mg/L。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question:
            '比較直鏈醇類甲醇（CH₃OH）、丁醇（C₄H₉OH）與己醇（C₆H₁₃OH）在 20 °C 水中的溶解度，下列敘述何者正確？',
          options: [
            { id: 'a', text: '碳鏈越長，在水中溶解度越高，因為分子總質量越大' },
            { id: 'b', text: '碳鏈越長，非極性疏水部分佔比越大，在水中溶解度越低、但在己烷中越易溶' },
            { id: 'c', text: '三者皆含有 −OH 基團，因此在水中皆完全互溶' },
            { id: 'd', text: '三者皆不溶於非極性己烷' }
          ],
          correctId: 'b',
          explanation:
            '隨碳原子數增加，非極性碳鏈逐漸主導分子性質，削弱 −OH 氫鍵的相對影響，使水中溶解度由 ∞（甲醇）驟降至 0.0058 mol/100 g（己醇），在己烷中則反升至完全互溶。'
        },
        {
          id: 'c3-q2',
          question:
            '葡萄糖（C₆H₁₂O₆）與環己烷（C₆H₁₂）皆具有六碳骨架，但在室溫水中的溶解度卻相差一萬倍以上。最關鍵的結構原因為何？',
          options: [
            { id: 'a', text: '環己烷的莫耳質量遠高於葡萄糖' },
            { id: 'b', text: '葡萄糖擁有 5 個可與水形成氫鍵的極性 −OH 基團，而環己烷完全沒有極性官能基' },
            { id: 'c', text: '葡萄糖會完全解離為離子' },
            { id: 'd', text: '環己烷屬於離子化合物' }
          ],
          correctId: 'b',
          explanation:
            '葡萄糖的 5 個 −OH 能與水分子形成大量強氫鍵（17.5 °C 可溶 830 g/L）；環己烷僅具非極性 C–C 與 C–H 鍵，無法補償破壞水氫鍵的能量（25 °C 僅溶 55 mg/L）。'
        },
        {
          id: 'c3-q3',
          question:
            '依據相似相溶原則，下列哪一組物質最適合溶於非極性溶劑四氯化碳（CCl₄）中？',
          options: [
            { id: 'a', text: 'Na₂SO₄ 與 HCl' },
            { id: 'b', text: 'C₇H₁₆（庚烷）與 I₂（碘）' },
            { id: 'c', text: '葡萄糖與 NaCl' },
            { id: 'd', text: 'KNO₃ 與 CH₃OH' }
          ],
          correctId: 'b',
          explanation:
            '庚烷（C₇H₁₆）與雙原子碘（I₂）皆為非極性分子，主要依靠倫敦色散力交互作用，因此與非極性 CCl₄ 互溶性佳；其餘離子化合物或強極性分子皆偏好水等極性溶劑。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '應用題 · 相似相溶分子極性測試實驗設計',
          question:
            '實驗室提供兩種無色溶劑：純水（H₂O，極性）與己烷（C₆H₁₄，非極性），以及四種未知編號試樣：乙醇（CH₃CH₂OH）、1-己醇（CH₃(CH₂)₅OH）、碘晶體（I₂）與硫酸鈉（Na₂SO₄）。請設計一套分步溶解測試流程以區分這四種物質，並從分子間作用力解釋各自在兩種溶劑中的現象。',
          solution: [
            '1. 觀察外觀並先區分固液態：乙醇與 1-己醇為無色液體；I₂ 為紫黑色固體、Na₂SO₄ 為白色結晶固體。',
            '2. 測試兩種固體：分別加入純水與己烷振盪。白色固體若易溶於水且不溶於己烷者為 Na₂SO₄（離子化合物靠強離子–偶極力水合）；固體若難溶於水、卻易溶於己烷形成紫紅色溶液者為 I₂（非極性分子靠色散力相溶）。',
            '3. 測試兩種液體：分別取少量與等體積純水混合。乙醇兼具短疏水鏈與 −OH 氫鍵，會與水完全互溶形成單一均勻相；1-己醇擁有六碳長疏水鏈，水中溶解度極低（0.0058 mol/100 g），會明顯與水分層。若再與己烷混合，兩者皆可完全互溶。',
            '4. 結論：由分子間作用力相近（相似相溶）與疏水碳鏈／極性官能基比例，即可明確鑑別四種試樣。'
          ]
        }
      ]
    },
    {
      slug: 'c4-gas-solid-solubility',
      badge: '13-4',
      groupId: 'solution-thermodynamics',
      titleZh: '壓力與溫度對溶解度影響',
      titleEn: 'Pressure (Henry’s Law) & Temperature Effects',
      summaryZh:
        '應用亨利定律 Sg = kPg 計算氣體溶解度與深海潛水溶氣風險，並比較溫度對離子固體與氣體溶解度的趨勢差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c4-learn',
      practiceSectionId: 'ch13-c4-practice',
      flashcards: [
        {
          id: 'c4-fc-1',
          termZh: '亨利定律',
          termEn: "Henry's Law (Sg = kPg)",
          definition:
            '定溫下，氣體在液體溶劑中的溶解度與該氣體在液面上方的分壓成正比。',
          example:
            '打開高壓封裝的汽水瓶蓋，CO₂ 分壓驟降，氣體溶解度下跌而冒出大量氣泡。'
        },
        {
          id: 'c4-fc-2',
          termZh: '溫度對氣體與固體溶解度的影響',
          termEn: 'Temperature Effect on Gas vs. Solid Solubility',
          definition:
            '幾乎所有氣體隨水溫升高溶解度皆下降（分子動能增加較易逃逸）；多數離子固體隨溫度升高溶解度上升，少數如 Ce₂(SO₄)₃ 反而下降，而 NaCl 幾乎持平。',
          example:
            '發電廠溫排水會降低河川溶氧量（O₂）；KNO₃ 在 0 °C 僅溶 13 g，但 55 °C 可溶達 100 g / 100 g 水。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '下列哪一組條件最有利於提高「氧氣（O₂）」在水中的溶解度？',
          options: [
            { id: 'a', text: '高溫、低壓' },
            { id: 'b', text: '高溫、高壓' },
            { id: 'c', text: '低溫、高壓' },
            { id: 'd', text: '低溫、低壓' }
          ],
          correctId: 'c',
          explanation:
            '依據亨利定律（Sg = kPg），氣體分壓越高溶解度越大；而升高溫度會增加氣體分子逃逸動能使溶解度下降，因此「低溫、高壓」最利於氣體溶解。'
        },
        {
          id: 'c4-q2',
          question:
            '專業深海潛水員常使用「氦氧混合氣（Heliox，如 95% He / 5% O₂）」取代一般壓縮空氣（78% N₂ / 21% O₂）。最主要的原因為何？',
          options: [
            { id: 'a', text: '氦氣（He）分子量大、色散力強，更容易在體液中溶解' },
            { id: 'b', text: '氦氣（He）莫耳質量小、色散力弱，在血液中的溶解度遠低於氮氣，且降低氧比例可避免高壓氧中毒' },
            { id: 'c', text: '氦氣能與血紅素結合協助輸送氧氣' },
            { id: 'd', text: '氦氣可以完全無視亨利定律，不隨深度改變溶解度' }
          ],
          correctId: 'b',
          explanation:
            '氦的亨利常數（3.7 × 10⁻⁶ M/kPa）遠低於氮（6.1 × 10⁻⁶ M/kPa），可大幅減少減壓病風險；而在 30 m 深處總壓約 405 kPa，5% O₂ 剛好提供約 20.3 kPa 的正常氧分壓。'
        },
        {
          id: 'c4-q3',
          question:
            '觀察常見離子固體在水中的溶解度對溫度曲線（0–100 °C），下列哪一項敘述「錯誤」？',
          options: [
            { id: 'a', text: 'KNO₃ 與 NaNO₃ 隨溫度升高溶解度顯著上升' },
            { id: 'b', text: 'NaCl 的溶解度對溫度幾乎不敏感（0 °C 為 35.7 g，100 °C 為 39.8 g）' },
            { id: 'c', text: '所有離子固體在熱水中的溶解度必定高於冷水' },
            { id: 'd', text: 'Ce₂(SO₄)₃（硫酸鈰(III)）是少數例外，升溫時溶解度反而下降' }
          ],
          correctId: 'c',
          explanation:
            '雖然多數離子固體升溫溶解度上升，但並非所有固體皆如此；例如硫酸鈰(III) Ce₂(SO₄)₃ 隨溫度升高溶解度反而由 19 g（0 °C）驟降至 1.5 g（100 °C）。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '應用題 · 亨利定律與碳酸飲料',
          question:
            '某汽水在 25 °C 下封裝時，液面上方 CO₂ 的分壓為 0.41 MPa（410 kPa）。已知 25 °C 時 CO₂ 在水中的亨利定律常數 k = 3.4 × 10⁻⁴ M/kPa，計算此汽水中溶解的 CO₂ 莫耳濃度。',
          solution: [
            '寫出亨利定律公式：Sg = k × Pg。',
            '將壓力統一換算為 kPa：Pg = 0.41 MPa = 410 kPa。',
            '代入計算：S(CO₂) = (3.4 × 10⁻⁴ M/kPa) × (410 kPa) = 0.1394 M ≈ 0.14 M。',
            '開瓶後液面上方 CO₂ 分壓驟降至大氣中的極低值（約 0.04 kPa），平衡溶解度大幅下降，過量 CO₂ 便以氣泡形式逸出。'
          ]
        }
      ]
    },
    {
      slug: 'c5-concentration-converter',
      badge: '13-5',
      groupId: 'concentrations-colligative',
      titleZh: '五大溶液濃度表示與互換',
      titleEn: 'Concentration Units & Interconversion',
      summaryZh:
        '熟練重量百分率、ppm/ppb、莫耳分率、M 與 m 的定義，利用溶液密度互換單位並理解 M 與 m 對溫度的敏感度差異。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c5-learn',
      practiceSectionId: 'ch13-c5-practice',
      flashcards: [
        {
          id: 'c5-fc-1',
          termZh: '重量莫耳濃度 vs. 體積莫耳濃度',
          termEn: 'Molality (m) vs. Molarity (M)',
          definition:
            '體積莫耳濃度 M = mol 溶質 / L 溶液，會隨液體熱脹冷縮而改變；重量莫耳濃度 m = mol 溶質 / kg 溶劑，完全不受溫度影響。',
          example:
            '計算沸點上升（ΔTb = iKbm）與凝固點下降（ΔTf = −iKfm）時必須使用重量莫耳濃度 m。'
        },
        {
          id: 'c5-fc-2',
          termZh: '重量百分率、ppm 與莫耳分率',
          termEn: 'Mass %, ppm & Mole Fraction (X)',
          definition:
            '重量百分率 = (溶質質量 / 溶液總重) × 100%；ppm = (溶質質量 / 溶液總重) × 10⁶（稀水溶液 ≈ mg/L）；莫耳分率 X_A = n_A / (n_A + n_B + …)，所有成分莫耳分率總和恆為 1。',
          example:
            '飲用水砷上限 10 ppb（0.010 ppm），相當於每公升水中僅含約 0.010 mg 砷。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question:
            '將一瓶裝滿 1.00 M 水溶液的密閉容量瓶從 25 °C 加熱至 55 °C（無蒸發漏失），溶液的體積莫耳濃度（M）與重量莫耳濃度（m）會有何變化？',
          options: [
            { id: 'a', text: 'M 與 m 皆不變' },
            { id: 'b', text: 'M 略微下降，m 維持不變' },
            { id: 'c', text: 'M 維持不變，m 略微下降' },
            { id: 'd', text: 'M 與 m 皆上升' }
          ],
          correctId: 'b',
          explanation:
            '升溫使溶液體積熱膨脹（V 變大），故 M = n / V 下降；而 m = n / (溶劑質量 kg) 僅與質量有關，質量不隨溫度改變，故 m 嚴格不變。'
        },
        {
          id: 'c5-q2',
          question:
            '若已知某水溶液的重量百分率（Mass %）與溶質的莫耳質量，想進一步換算出該溶液的「體積莫耳濃度（M）」，還必須知道下列哪一項數據？',
          options: [
            { id: 'a', text: '純溶劑的沸點上升常數 Kb' },
            { id: 'b', text: '溶液的密度（d，單位 g/mL）' },
            { id: 'c', text: '溶質的標準溶解焓 ΔH_soln' },
            { id: 'd', text: '大氣壓力' }
          ],
          correctId: 'b',
          explanation:
            '從重量百分率假設 100 g 溶液即可直接算出 m 與 X；但要求 M = n / V(L)，必須透過溶液密度 d 將溶液總質量換算成溶液體積 V。'
        },
        {
          id: 'c5-q3',
          question:
            '某水質檢測報告顯示樣品含鉛量為 0.015 ppm。假設此稀水溶液的密度約為 1.00 g/mL，則 1.0 L 該水樣中約含有多少毫克（mg）的鉛？',
          options: [
            { id: 'a', text: '15 mg' },
            { id: 'b', text: '1.5 mg' },
            { id: 'c', text: '0.015 mg' },
            { id: 'd', text: '0.000015 mg' }
          ],
          correctId: 'c',
          explanation:
            '對於密度接近 1.00 g/mL 的稀水溶液，1 ppm = 1 g 溶質 / 10⁶ g 溶液 ≈ 1 mg / L，因此 0.015 ppm 約等於 0.015 mg/L（即 15 ppb）。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '應用題 · 密度與濃度單位互換',
          question:
            '市售濃氨水（NH₃，莫耳質量 17.03 g/mol）含有 28.0%（重量百分率）的 NH₃，且溶液密度為 0.90 g/mL。計算此濃氨水的體積莫耳濃度（M）與重量莫耳濃度（m）。',
          solution: [
            '假設取 100.0 g 溶液，則含 28.0 g NH₃ 與 72.0 g（0.0720 kg）水。',
            '計算 NH₃ 莫耳數：n = 28.0 g ÷ 17.03 g/mol = 1.644 mol。',
            '計算重量莫耳濃度：m = 1.644 mol ÷ 0.0720 kg 水 = 22.8 m。',
            '利用密度求 100.0 g 溶液體積：V = 100.0 g ÷ 0.90 g/mL = 111.1 mL = 0.1111 L。',
            '計算體積莫耳濃度：M = 1.644 mol ÷ 0.1111 L = 14.8 M（取兩位有效數字約為 15 M）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-raoult-vapor-pressure',
      badge: '13-6',
      groupId: 'concentrations-colligative',
      titleZh: '蒸氣壓下降與拉午耳定律',
      titleEn: "Vapor-Pressure Lowering & Raoult's Law",
      summaryZh:
        '從混合熵增理解蒸氣壓下降，應用拉午耳定律計算非揮發性溶質溶液與雙揮發性理想溶液的總壓及氣相組成。',
      estimatedMinutes: 7,
      learnSectionId: 'ch13-c6-learn',
      practiceSectionId: 'ch13-c6-practice',
      flashcards: [
        {
          id: 'c6-fc-1',
          termZh: '依數性質',
          termEn: 'Colligative Properties',
          definition:
            '只取決於溶液中「溶質粒子總濃度」，而與溶質種類無關的四種物理性質：蒸氣壓下降、沸點上升、凝固點下降與滲透壓。',
          example:
            '0.5 m NaCl（提供 1.0 m 離子）與 1.0 m 葡萄糖在理想情況下具有相同的凝固點下降量。'
        },
        {
          id: 'c6-fc-2',
          termZh: '拉午耳定律',
          termEn: "Raoult's Law",
          definition:
            '理想溶液中，揮發性溶劑的蒸氣壓等於該溶劑莫耳分率乘以純溶劑蒸氣壓（P_soln = X_solvent · P°_solvent）。',
          example:
            '加入非揮發性溶質會降低 X_solvent，進而使溶液蒸氣壓低於純溶劑。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question:
            '在純水中加入非揮發性溶質（如葡萄糖）會使水的蒸氣壓下降，其最根本的熱力學原因為何？',
          options: [
            { id: 'a', text: '僅是因為溶質分子在液面物理性地阻擋水分子離開' },
            { id: 'b', text: '溶質與溶劑混合增加了液相的熵（ΔS > 0），使溶劑分子在液相中更穩定、逃逸至氣相的傾向降低' },
            { id: 'c', text: '葡萄糖分子在氣相中會把水蒸氣壓回去' },
            { id: 'd', text: '溶液的溫度會自動降至 0 °C 以下' }
          ],
          correctId: 'b',
          explanation:
            '蒸氣壓下降的真正熱力學驅動力是混合熵增（ΔS > 0），提高了液相的相對穩定度，而非單純的表面遮蔽效應。'
        },
        {
          id: 'c6-q2',
          question:
            '在 20 °C 的理想雙揮發性混合物中，純苯蒸氣壓 P° = 10.0 kPa、純甲苯蒸氣壓 P° = 2.9 kPa。若液相中苯與甲苯的莫耳分率各為 0.50，則與其達平衡的「氣相」中何者比例較高？',
          options: [
            { id: 'a', text: '苯與甲苯在氣相中仍各佔 50%' },
            { id: 'b', text: '甲苯比例較高，因為其純蒸氣壓較低' },
            { id: 'c', text: '苯比例遠高於 50%（約 78%），因此可透過分餾不斷純化較易揮發的苯' },
            { id: 'd', text: '氣相中完全只有苯，沒有甲苯' }
          ],
          correctId: 'c',
          explanation:
            '由拉午耳定律得 P_ben = 0.50 × 10.0 = 5.0 kPa，P_tol = 0.50 × 2.9 = 1.45 kPa，總壓 6.45 kPa，故氣相苯莫耳分率 Y_ben = 5.0 / 6.45 ≈ 77.5%，顯著富集較易揮發成分。'
        },
        {
          id: 'c6-q3',
          question:
            '當兩種揮發性液體 A 與 B 混合後，若「A–B 間的分子吸引力」明顯「弱於」原本 A–A 與 B–B 間的吸引力，溶液的總蒸氣壓會如何偏離拉午耳定律？',
          options: [
            { id: 'a', text: '正偏差（實測蒸氣壓高於拉午耳預測值）' },
            { id: 'b', text: '負偏差（實測蒸氣壓低於拉午耳預測值）' },
            { id: 'c', text: '完全符合理想溶液預測，無任何偏差' },
            { id: 'd', text: '蒸氣壓必降為零' }
          ],
          correctId: 'a',
          explanation:
            '異類吸引力（A–B）較弱時，分子更容易彼此掙脫並逃逸到氣相，導致總蒸氣壓高於理想預測（正偏差）；反之若形成更強氫鍵則呈負偏差。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '應用題 · 拉午耳定律與理想雙成分分餾計算',
          question:
            '(a) 25 °C 時純水蒸氣壓 P° = 3.17 kPa。將 1.00 mol 非揮發性非電解質甘油（i = 1）溶於 19.0 mol 水中，求溶液蒸氣壓 P_soln 與蒸氣壓下降量 ΔP。(b) 20 °C 時理想苯／甲苯溶液中液相苯莫耳分率 X_ben = 0.40（已知純苯 P°_ben = 10.0 kPa、純甲苯 P°_tol = 2.9 kPa），求總蒸氣壓與氣相中苯的莫耳分率百分比 Y_ben。',
          solution: [
            '(a) 計算溶劑莫耳分率：X_water = 19.0 ÷ (19.0 + 1.00) = 0.950。',
            '溶液蒸氣壓 P_soln = X_water × P° = 0.950 × 3.17 kPa = 3.01 kPa。',
            '蒸氣壓下降量 ΔP = 3.17 − 3.01 = 0.16 kPa。',
            '(b) 甲苯莫耳分率 X_tol = 1 − 0.40 = 0.60。各成分分壓：P_ben = 0.40 × 10.0 = 4.00 kPa；P_tol = 0.60 × 2.9 = 1.74 kPa。',
            '總蒸氣壓 P_total = 4.00 + 1.74 = 5.74 kPa；氣相中苯的比例 Y_ben = (4.00 ÷ 5.74) × 100% = 69.7%（較液相 40% 顯著富集）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-boiling-freezing',
      badge: '13-7',
      groupId: 'concentrations-colligative',
      titleZh: '沸點上升、凝固點下降與 i 值',
      titleEn: "Boiling/Freezing Shifts & van't Hoff Factor",
      summaryZh:
        '從相圖位移推導 ΔTb = iKbm 與 ΔTf = −iKfm，並比較真實電解質因離子對造成的實測 i 值偏差。',
      estimatedMinutes: 8,
      learnSectionId: 'ch13-c7-learn',
      practiceSectionId: 'ch13-c7-practice',
      flashcards: [
        {
          id: 'c7-fc-1',
          termZh: '凡特荷夫因子與離子對',
          termEn: "van't Hoff Factor (i) & Ion Pair",
          definition:
            'i 代表電解質在溶液中實際解離出的獨立粒子數比值；因異性離子間靜電吸引會短暫結合成「離子對」，實測 i 常略小於理想值，且隨稀釋趨近理想值。',
          example:
            '0.100 m NaCl 的實測 i 為 1.87（理想 2）；二價離子 MgSO₄ 靜電更強，0.100 m 時實測 i 僅 1.21。'
        },
        {
          id: 'c7-fc-2',
          termZh: '沸點上升與凝固點下降',
          termEn: 'Boiling-Point Elevation & Freezing-Point Depression',
          definition:
            '加入非揮發性溶質會擴大溶劑的液態溫度區間：沸點上升 ΔTb = i·Kb·m，凝固點下降 ΔTf = −i·Kf·m（m 為重量莫耳濃度，Kb 與 Kf 取決於溶劑種類）。',
          example:
            '水的 Kb = 0.51 °C/m、Kf = 1.86 °C/m；汽車水箱添加乙二醇可同時防止冬季結冰與夏季沸騰。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '假設完全解離，下列哪一種水溶液具有「最低」的凝固點？',
          options: [
            { id: 'a', text: '0.050 m CaCl₂（i = 3）' },
            { id: 'b', text: '0.15 m NaCl（i = 2）' },
            { id: 'c', text: '0.10 m HCl（i = 2）' },
            { id: 'd', text: '0.20 m 蔗糖 C₁₂H₂₂O₁₁（i = 1）' }
          ],
          correctId: 'b',
          explanation:
            '凝固點下降量 |ΔTf| = i·Kf·m，直接比較有效粒子濃度 i × m：0.050×3 = 0.15 m；0.15×2 = 0.30 m（最大，故凝固點最低）；0.10×2 = 0.20 m；0.20×1 = 0.20 m。'
        },
        {
          id: 'c7-q2',
          question:
            '在 25 °C 下，0.100 m 的 MgSO₄ 水溶液實測凡特荷夫因子僅為 1.21（遠低於理想值 2.00），而同濃度的 NaCl 為 1.87。最合理的原因為何？',
          options: [
            { id: 'a', text: 'MgSO₄ 是非電解質，在水中完全不解離' },
            { id: 'b', text: 'Mg²⁺ 與 SO₄²⁻ 皆帶二價電荷，靜電吸引力遠強於 Na⁺/Cl⁻，更容易形成離子對（Ion Pair）' },
            { id: 'c', text: 'MgSO₄ 的莫耳質量比 NaCl 大' },
            { id: 'd', text: 'MgSO₄ 溶液的密度較低' }
          ],
          correctId: 'b',
          explanation:
            '庫侖靜電引力與電荷乘積成正比。二價離子（+2/−2）間的靜電吸引遠大於一價離子（+1/−1），導致更多離子短暫結對，獨立粒子數明顯低於理想值。'
        },
        {
          id: 'c7-q3',
          question:
            '在純溶劑相圖中，加入非揮發性溶質會使氣–液平衡曲線向下移動，這在 101.3 kPa（1 atm）下造成什麼結果？',
          options: [
            { id: 'a', text: '凝固點上升、沸點下降，液態區間縮小' },
            { id: 'b', text: '凝固點下降、沸點上升，液態存在區間擴大' },
            { id: 'c', text: '凝固點與沸點同時向上移動相同幅度' },
            { id: 'd', text: '液態區域完全消失，直接昇華' }
          ],
          correctId: 'b',
          explanation:
            '溶液蒸氣壓較低使固–液界線向左（低溫）移動、液–氣界線向右（高溫）移動，因此在 1 atm 下同時出現凝固點下降（ΔTf < 0）與沸點上升（ΔTb > 0），液態區間明顯變寬。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '應用題 · 汽車防凍液的沸點與凝固點',
          question:
            '汽車防凍液由 25.0%（重量百分率）非揮發性非電解質乙二醇（C₂H₆O₂，莫耳質量 62.1 g/mol）與水混合而成。已知水的正常沸點 100.0 °C（Kb = 0.51 °C/m）、正常凝固點 0.0 °C（Kf = 1.86 °C/m），計算此防凍液的沸點與凝固點。',
          solution: [
            '假設取 1000 g 溶液，則含 250 g 乙二醇與 750 g（0.750 kg）水。',
            '計算乙二醇莫耳數：n = 250 g ÷ 62.1 g/mol = 4.026 mol。',
            '計算重量莫耳濃度：m = 4.026 mol ÷ 0.750 kg = 5.37 m。',
            '非電解質 i = 1，沸點上升量 ΔTb = (1)(0.51 °C/m)(5.37 m) = 2.7 °C → 沸點 Tb = 100.0 + 2.7 = 102.7 °C。',
            '凝固點下降量 ΔTf = −(1)(1.86 °C/m)(5.37 m) = −10.0 °C → 凝固點 Tf = 0.0 − 10.0 = −10.0 °C。'
          ]
        }
      ]
    },
    {
      slug: 'c8-osmosis-molarmass',
      badge: '13-8',
      groupId: 'osmosis-colloids',
      titleZh: '滲透壓、紅血球與莫耳質量',
      titleEn: 'Osmotic Pressure, Tonicity & Molar Mass',
      summaryZh:
        '運用 Π = iMRT 解析正向滲透與逆滲透海水淡化、紅血球低張／等張／高張反應，並反推大分子莫耳質量。',
      estimatedMinutes: 8,
      learnSectionId: 'ch13-c8-learn',
      practiceSectionId: 'ch13-c8-practice',
      flashcards: [
        {
          id: 'c8-fc-1',
          termZh: '滲透壓與等張／低張／高張',
          termEn: 'Osmotic Pressure (Π = iMRT) & Tonicity',
          definition:
            '溶劑經半透膜由低溶質濃度側淨流向高溶質濃度側的現象稱為滲透；阻止滲透所需壓力為滲透壓 Π。',
          example:
            '紅血球置於低張液會吸水溶血（hemolysis），置於高張液會脫水皺縮（crenation），醫療點滴須維持等張（0.9% NaCl）。'
        },
        {
          id: 'c8-fc-2',
          termZh: '逆滲透與大分子莫耳質量測定',
          termEn: 'Reverse Osmosis & Macromolecular Molar Mass',
          definition:
            '在濃溶液側施加「大於滲透壓 Π」的外壓即可迫使純水逆流過半透膜（逆滲透）；由於極稀溶液仍能產生可精準測得的滲透壓，滲透壓法是測定蛋白質與高分子莫耳質量的首選。',
          example:
            '僅 8.3 × 10⁻⁵ M 的蛋白質溶液在 25 °C 下滲透壓達 205 Pa（約 2 cm 水柱），遠比 < 0.0002 °C 的凝固點下降容易精確量測。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '某海水淡化廠利用「逆滲透（Reverse Osmosis）」從海水中取得純水，其正確操作原理為何？',
          options: [
            { id: 'a', text: '不需施壓，純水會自動從海水側流向淡水側' },
            { id: 'b', text: '在海水側施加「大於海水滲透壓 Π」的外壓，迫使水分子穿越半透膜流向淡水側' },
            { id: 'c', text: '半透膜只允許鹽類離子通過、阻擋水分子' },
            { id: 'd', text: '將海水降溫至低於凝固點使水分流向淡水側' }
          ],
          correctId: 'b',
          explanation:
            '自然滲透是水從淡水流向海水；若在海水側施加超過滲透壓 Π 的機械壓力，即可逆轉水分子淨流向，將純水擠過半透膜。'
        },
        {
          id: 'c8-q2',
          question:
            '若醫護人員誤將「純水（低張溶液）」而非等張生理食鹽水（0.9% NaCl）大量靜脈注射入體內，紅血球會發生什麼變化？',
          options: [
            { id: 'a', text: '水分由紅血球流出，細胞脫水皺縮（Crenation）' },
            { id: 'b', text: '水分進出維持動態平衡，細胞形態不變' },
            { id: 'c', text: '水分大量湧入紅血球，細胞膨脹甚至破裂溶血（Hemolysis）' },
            { id: 'd', text: '紅血球立刻結晶沉澱' }
          ],
          correctId: 'c',
          explanation:
            '人體血漿的有效總粒子濃度約 0.31 osmol/L；純水屬於低張溶液，水分子會經半透膜淨流入紅血球內部，導致細胞過度膨脹甚至破裂溶血。'
        },
        {
          id: 'c8-q3',
          question:
            '化學家測定未知「蛋白質大分子」（莫耳質量數千至數萬 g/mol）的莫耳質量時，為何通常優先選擇滲透壓法而非凝固點下降法？',
          options: [
            { id: 'a', text: '因為蛋白質完全不會引起凝固點下降' },
            { id: 'b', text: '大分子水溶液的莫耳濃度極低，滲透壓仍可達數百 Pa 易於精測，但凝固點下降往往不到 0.001 °C 難以量測' },
            { id: 'c', text: '因為滲透壓不需要使用溫度 T 進行計算' },
            { id: 'd', text: '因為蛋白質在水中屬於強電解質' }
          ],
          correctId: 'b',
          explanation:
            '滲透壓法靈敏度極高：在 10⁻⁵ M 等級的稀溶液中，Π 仍可對應數公分高的液柱（數百 Pa），而 ΔTf 卻極度微弱、遠小於一般溫度計解析度。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '應用題 1 · 以滲透壓測定蛋白質莫耳質量',
          question:
            '將 3.50 mg 的某種非電解質蛋白質溶於純水並定量至 5.00 mL。在 25 °C（298 K）下測得該溶液的滲透壓為 205 Pa（0.205 kPa）。已知 R = 8.314 L·kPa/(mol·K)，計算此蛋白質的莫耳質量。',
          solution: [
            '由滲透壓公式 Π = iMRT（i = 1），反解莫耳濃度 M = Π / (RT)。',
            'M = 0.205 kPa ÷ [8.314 L·kPa/(mol·K) × 298 K] = 8.27 × 10⁻⁵ mol/L。',
            '計算 5.00 mL（5.00 × 10⁻³ L）溶液中的蛋白質莫耳數：n = (8.27 × 10⁻⁵ mol/L) × (5.00 × 10⁻³ L) = 4.14 × 10⁻⁷ mol。',
            '莫耳質量 = 質量 ÷ 莫耳數 = (3.50 × 10⁻³ g) ÷ (4.14 × 10⁻⁷ mol) = 8.45 × 10³ g/mol（約 8,450 g/mol）。'
          ]
        },
        {
          id: 'c8-p2',
          label: '應用題 2 · 綜合題：氯化鈣的凡特荷夫因子與溶解熱',
          question:
            '將 0.441 g 氯化鈣（CaCl₂，莫耳質量 111.0 g/mol）溶於水配成 0.100 L 溶液，在 27 °C（300 K）下實測滲透壓為 259.4 kPa（R = 8.314 L·kPa/(mol·K)）。(a) 計算完全解離時的理論滲透壓；(b) 求實測凡特荷夫因子 i；(c) 若 CaCl₂ 溶解焓 ΔH_soln = −81.3 kJ/mol，溶液密度 1.00 g/mL、比熱 4.18 J/(g·K) 且無熱量散失，溶解後終溫為 27.0 °C，原本水的初溫是多少？',
          solution: [
            '(a) 莫耳數 n = 0.441 g ÷ 111.0 g/mol = 3.97 × 10⁻³ mol，故 M = 0.0397 mol/L。完全解離 CaCl₂ → Ca²⁺ + 2 Cl⁻ 得理想 i = 3，理論 Π = (3)(0.0397)(8.314)(300) = 297 kPa。',
            '(b) 若為非電解質（i = 1），Π_calc = (0.0397)(8.314)(300) = 99.0 kPa。實測凡特荷夫因子 i = Π_measured / Π_calc = 259.4 / 99.0 = 2.62（因靜電離子對效應小於理想值 3）。',
            '(c) 溶解放熱 q_rxn = (3.97 × 10⁻³ mol)(−81.3 kJ/mol) = −0.323 kJ，溶液吸熱 q_soln = +323 J。溶液質量 100 g，溫升 ΔT = 323 J ÷ (4.18 J/g·K × 100 g) = 0.773 °C。',
            '因此溶解前水的初溫為 27.0 °C − 0.773 °C = 26.2 °C。'
          ]
        }
      ]
    },
    {
      slug: 'c9-colloids-tyndall',
      badge: '13-9',
      groupId: 'osmosis-colloids',
      titleZh: '膠體、廷得耳效應與布朗運動',
      titleEn: 'Colloids, Tyndall Effect & Brownian Motion',
      summaryZh:
        '區分真溶液、膠體與懸浮液的粒子尺度，認識廷得耳光散射、八類膠體、乳化劑與離子吸附穩定機制及布朗運動。',
      estimatedMinutes: 6,
      learnSectionId: 'ch13-c9-learn',
      practiceSectionId: 'ch13-c9-practice',
      flashcards: [
        {
          id: 'c9-fc-1',
          termZh: '膠體與廷得耳效應',
          termEn: 'Colloid & Tyndall Effect',
          definition:
            '分散粒子直徑介於 5–1000 nm 的系統稱為膠體，既不會因重力沉澱，又大到能散射可見光形成明顯光徑（廷得耳效應）。',
          example:
            '牛奶（乳濁液）、霧（氣膠）與金奈米粒子水分散液皆屬於膠體；純氣體混合物永遠是真溶液而非膠體。'
        },
        {
          id: 'c9-fc-2',
          termZh: '乳化劑與布朗運動',
          termEn: 'Emulsifying Agent & Brownian Motion',
          definition:
            '同時具有親水頭與疏水尾的兩親性分子（如肥皂、膽汁）能穩定油水乳濁液；膠體粒子受溶劑分子不斷隨機撞擊而產生的不規則運動稱為布朗運動。',
          example:
            '粒子半徑越大，布朗運動一小時內的平均自由程越短（1 nm 為 1.23 mm；1000 nm 僅 0.039 mm）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question:
            '若想快速分辨兩杯外觀同樣呈深紅色的液體——一杯是真溶液、另一杯是金奈米粒子膠體——最直接有效的實驗方法是什麼？',
          options: [
            { id: 'a', text: '測量兩杯液體的溫度' },
            { id: 'b', text: '用細光束（如雷射筆）側面照射，觀察液體內部是否出現明顯散射光徑（廷得耳效應）' },
            { id: 'c', text: '把兩杯液體靜置 10 分鐘看哪一杯會立刻完全沉澱' },
            { id: 'd', text: '測量兩杯液體的體積大小' }
          ],
          correctId: 'b',
          explanation:
            '膠體粒子（5–1000 nm）穩定不沉澱，但尺寸足以散射可見光產生廷得耳效應；真溶液粒子小於 5 nm，不會產生可見光徑。'
        },
        {
          id: 'c9-q2',
          question: '關於膠體的八種相態分類，下列哪一種組合「永遠無法」形成膠體？',
          options: [
            { id: 'a', text: '氣體分散在液體中（泡沫，如鮮奶油）' },
            { id: 'b', text: '液體分散在氣體中（液態氣膠，如霧）' },
            { id: 'c', text: '氣體分散在氣體中' },
            { id: 'd', text: '固體分散在固體中（固體溶膠，如蛋白石）' }
          ],
          correctId: 'c',
          explanation:
            '所有氣體在常溫常壓下皆會以單一分子尺度完全均勻混合，不會聚集成 5–1000 nm 的分散相，因此氣體＋氣體混合物永遠是真溶液而非膠體。'
        },
        {
          id: 'c9-q3',
          question:
            '鐮刀型紅血球貧血患者在缺氧狀態下，紅血球會變形成易阻塞微血管的鐮刀狀，其膠體化學機制為何？',
          options: [
            { id: 'a', text: '血紅素突變使表面的極性親水基團被換成非極性疏水基團，導致分子溶解度下降而聚集結晶' },
            { id: 'b', text: '血紅素從液體變成了氣膠' },
            { id: 'c', text: '紅血球表面吸附了過多正離子導致膨脹破裂' },
            { id: 'd', text: '血漿中的水分突然蒸發變成固態泡沫' }
          ],
          correctId: 'a',
          explanation:
            '單一胺基酸突變使血紅素表面的極性親水基團（−CH₂CH₂COOH）變成非極性疏水基團（−CH(CH₃)₂），破壞親水膠體穩定性，使其互相聚集拉長細胞。'
        }
      ],
      problems: [
        {
          id: 'c9-p1',
          label: '應用題 · 膠體鑑定實驗設計與布朗運動計算',
          question:
            '(a) 桌上有三杯未貼標籤的混合液：食鹽水（粒子約 0.8 nm）、金奈米膠體（約 50 nm）與混濁泥水（約 2500 nm），請設計兩步驟非破壞性實驗區分三者並說明判斷依據。(b) 已知 20 °C 水中未帶電球形膠體粒子 1 小時內的布朗運動平均自由程符合 d̄ = 1.23 / √r（d̄ 單位為 mm，r 為半徑 nm），分別計算半徑 1 nm 與 100 nm 粒子的平均自由程並比較原因。',
          solution: [
            '(a) 步驟一（靜置觀察重力沉降）：將三杯靜置一段時間。混濁泥水粒子大於 1000 nm，屬懸浮液，會因重力逐漸沉澱分層；食鹽水與金奈米膠體皆穩定不沉澱。',
            '步驟二（側面雷射照射測廷得耳效應）：以細光束側面穿過剩餘兩杯。金奈米膠體（5–1000 nm）會散射光線而出現明顯光徑；食鹽水為真溶液（< 5 nm），側面看不到散射光徑。',
            '(b) 半徑 r = 1 nm：d̄ = 1.23 ÷ √1 = 1.23 mm。半徑 r = 100 nm：d̄ = 1.23 ÷ √100 = 1.23 ÷ 10 = 0.123 mm。',
            '比較說明：半徑 100 nm 粒子的 1 小時平均自由程僅為 1 nm 粒子的 1/10。因較大粒子質量較重、慣性較大，受到周圍水分子隨機熱碰撞時的平均淨位移顯著較短。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch13-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question:
        '【跨概念：溶解焓與飽和】已知某離子固體溶於水時 ΔH_soln = +18.0 kJ/mol（適度吸熱），但仍可自發溶解且溫度升高時溶解度顯著增加。下列敘述何者正確？',
      options: [
        { id: 'a', text: '溶解過程的 ΔH_mix 必定大於 0' },
        { id: 'b', text: '其自發溶解由混合熵增（ΔS > 0）驅動，且在飽和狀態下溶解速率等於結晶速率' },
        { id: 'c', text: '此物質溶於水時溶液溫度會明顯上升' },
        { id: 'd', text: '此物質在 0 °C 下的溶解度必大於 60 °C' }
      ],
      correctId: 'b',
      explanation:
        '適度吸熱（ΔH_soln > 0）仍可因離子分散造成的熵增（ΔS > 0）自發溶解；達飽和時微觀溶解速率與結晶速率相等（動態平衡）。'
    },
    {
      id: 'rev-q2',
      question:
        '【跨概念：相似相溶與溶解焓】從能量收支角度看，為何乙醇（CH₃CH₂OH）能與水及己烷皆完全互溶，而 1-己醇卻難溶於水？',
      options: [
        { id: 'a', text: '乙醇的分子量較小，不需破壞任何分子間作用力' },
        { id: 'b', text: '乙醇兼有極性 −OH（可與水形成氫鍵）與短疏水碳鏈（可與己烷產生色散力）；1-己醇碳鏈過長，水–己醇吸引力不足以補償破壞水氫鍵所需的 ΔH_solvent' },
        { id: 'c', text: '1-己醇會與水發生酸鹼中和反應而分層' },
        { id: 'd', text: '己醇完全不具有 −OH 基團' }
      ],
      correctId: 'b',
      explanation:
        '隨著直鏈醇碳鏈拉長，非極性疏水部分佔比增加，使 ΔH_mix 的氫鍵貢獻被稀釋，無法補償拆開水分子氫鍵所需能量，導致水中溶解度驟降。'
    },
    {
      id: 'rev-q3',
      question:
        '【跨概念：亨利定律與氣體溫度效應】25 °C 下某氣體在水中的溶解度在 100 kPa 分壓時為 1.3 × 10⁻³ M。若將分壓提高至 300 kPa 同時「降低」水溫，最終氣體溶解度將如何變化？',
      options: [
        { id: 'a', text: '一定大於 3.9 × 10⁻³ M' },
        { id: 'b', text: '一定小於 1.3 × 10⁻³ M' },
        { id: 'c', text: '維持不變，仍為 1.3 × 10⁻³ M' },
        { id: 'd', text: '恰好降為 0 M' }
      ],
      correctId: 'a',
      explanation:
        '定溫 25 °C 下分壓增為 3 倍，依亨利定律溶解度變為 3 × 1.3 × 10⁻³ = 3.9 × 10⁻³ M；再降低水溫會進一步提高氣體溶解度，因此最終必大於 3.9 × 10⁻³ M。'
    },
    {
      id: 'rev-q4',
      question:
        '【跨概念：濃度單位與熱膨脹】實驗室準備測定水溶液的凝固點下降值，應選用下列哪一種濃度單位進行計算最為準確，原因為何？',
      options: [
        { id: 'a', text: '體積莫耳濃度 M，因為溶液體積不隨溫度變化' },
        { id: 'b', text: '重量莫耳濃度 m，因為質量不受溫度影響，溶液降溫或升溫時數值維持恆定' },
        { id: 'c', text: 'ppm，因為只有痕量溶質才能改變凝固點' },
        { id: 'd', text: '重量百分率 Mass %，因為可以直接乘以 Kf' }
      ],
      correctId: 'b',
      explanation:
        '沸點上升與凝固點下降實驗涉及大幅溫度變化，M 會隨液體熱脹冷縮改變，故必須使用完全與溫度無關的重量莫耳濃度 m（mol 溶質 / kg 溶劑）。'
    },
    {
      id: 'rev-q5',
      question:
        '【跨概念：濃度計算】將 18.0 g 葡萄糖（C₆H₁₂O₆，莫耳質量 180 g/mol）溶於 180 g 純水（莫耳質量 18.0 g/mol）中。此溶液的葡萄糖莫耳分率（X）與重量莫耳濃度（m）約為何？',
      options: [
        { id: 'a', text: 'X ≈ 0.00990，m ≈ 0.556 m' },
        { id: 'b', text: 'X ≈ 0.0100，m ≈ 0.100 m' },
        { id: 'c', text: 'X ≈ 0.100，m ≈ 1.00 m' },
        { id: 'd', text: 'X ≈ 0.0909，m ≈ 0.500 m' }
      ],
      correctId: 'a',
      explanation:
        'n(葡萄糖) = 18.0 / 180 = 0.100 mol；n(水) = 180 / 18.0 = 10.0 mol。X = 0.100 / (10.0 + 0.100) = 0.00990；m = 0.100 mol / 0.180 kg = 0.556 m。'
    },
    {
      id: 'rev-q6',
      question:
        '【跨概念：拉午耳定律與沸點上升】在定溫下將 1.0 mol 非揮發性非電解質溶質溶於 9.0 mol 純溶劑（純溶劑蒸氣壓 P° = 10.0 kPa）中，下列哪一項敘述正確？',
      options: [
        { id: 'a', text: '溶液蒸氣壓升至 11.1 kPa，沸點下降' },
        { id: 'b', text: '溶液蒸氣壓降至 9.0 kPa（ΔP = 1.0 kPa），且需加熱至更高溫度才能達 101.3 kPa 而沸騰' },
        { id: 'c', text: '溶液蒸氣壓降至 1.0 kPa，液態區間縮小' },
        { id: 'd', text: '因溶質為非電解質，蒸氣壓與沸點皆不變' }
      ],
      correctId: 'b',
      explanation:
        'X_solvent = 9.0 / (9.0 + 1.0) = 0.90，故 P_soln = 0.90 × 10.0 = 9.0 kPa（下降 1.0 kPa）。蒸氣壓降低後需升至較高溫度才能等於外壓，即造成沸點上升。'
    },
    {
      id: 'rev-q7',
      question:
        '【跨概念：真實凡特荷夫因子比較】參考實測 25 °C 下 0.100 m 水溶液的凡特荷夫因子（蔗糖 1.00、NaCl 1.87、K₂SO₄ 2.32、MgSO₄ 1.21），這四杯同為 0.100 m 的溶液中，何者實際測得的凝固點「最低」？',
      options: [
        { id: 'a', text: '0.100 m 蔗糖（有效粒子 0.100 m）' },
        { id: 'b', text: '0.100 m NaCl（有效粒子 0.187 m）' },
        { id: 'c', text: '0.100 m K₂SO₄（有效粒子 0.232 m）' },
        { id: 'd', text: '0.100 m MgSO₄（有效粒子 0.121 m）' }
      ],
      correctId: 'c',
      explanation:
        '凝固點下降幅度正比於實際有效粒子濃度 i_measured × m。四者濃度皆為 0.100 m，K₂SO₄ 實測 i = 2.32 最大（0.232 m），故實際凝固點最低。'
    },
    {
      id: 'rev-q8',
      question:
        '【跨概念：滲透壓與等張生理食鹽水】人體血漿在 25 °C 的滲透壓約為 770–780 kPa，而等張生理食鹽水約為 0.155 M NaCl（假設 i ≈ 2，有效粒子濃度 0.31 M）。代入 R = 8.314 L·kPa/(mol·K) 檢驗，其滲透壓最接近下列何值？',
      options: [
        { id: 'a', text: '約 384 kPa' },
        { id: 'b', text: '約 768 kPa' },
        { id: 'c', text: '約 101 kPa' },
        { id: 'd', text: '約 2,300 kPa' }
      ],
      correctId: 'b',
      explanation:
        'Π = iMRT = (2)(0.155 mol/L)(8.314 L·kPa/(mol·K))(298.15 K) ≈ 768 kPa，與血漿滲透壓吻合，因此 0.9% NaCl 與紅血球等張。'
    },
    {
      id: 'rev-q9',
      question:
        '【跨概念：逆滲透與依數性質應用】比較「自然滲透」、「逆滲透」與「沸點上升」三者，下列敘述何者正確？',
      options: [
        { id: 'a', text: '三者皆屬於依數性質相關現象，其核心量化指標取決於溶質粒子總濃度而非溶質種類' },
        { id: 'b', text: '逆滲透是在純水側施加高壓把水推入海水側' },
        { id: 'c', text: '溶解同樣莫耳數的葡萄糖與 NaCl，後者的滲透壓與沸點上升量反而較小' },
        { id: 'd', text: '沸點上升只適用於離子化合物，不適用於共價分子' }
      ],
      correctId: 'a',
      explanation:
        '蒸氣壓下降、沸點上升、凝固點下降與滲透壓（含逆滲透平衡門檻 Π = iMRT）皆取決於有效溶質粒子總濃度（iM 或 im）。'
    },
    {
      id: 'rev-q10',
      question:
        '【跨概念：膠體穩定與廷得耳效應】關於真溶液（< 5 nm）、膠體（5–1000 nm）與懸浮液（> 1000 nm）的比較，下列敘述何者正確？',
      options: [
        { id: 'a', text: '膠體可用肉眼直接看出分層沉澱，且無法產生廷得耳效應' },
        { id: 'b', text: '肥皂分子能穩定油水乳濁液，是因具有親水頭與疏水尾的兩親性結構，可在油滴外層形成負電保護殼互相排斥' },
        { id: 'c', text: '兩杯外觀相似的液體只要用濾紙過濾，真溶液會被擋下、膠體則可通過' },
        { id: 'd', text: '布朗運動使粒子越大，1 小時內的平均自由程越長' }
      ],
      correctId: 'b',
      explanation:
        '膠體穩定不沉澱且具有廷得耳效應；兩親性乳化劑（如肥皂、膽汁）能穩定油水乳濁液。布朗運動中粒子半徑越大，平均自由程反而越短。'
    }
  ]
}
