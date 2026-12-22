import type { ChapterConceptMap } from './types'

export const CH01_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 1,
  chapterKey: 'ch01',
  partLabel: 'Part I · Foundations & Stoichiometry · Chapter 1',
  titleZh: '緒論：物質、能量與測量',
  subtitleEn: 'Introduction: Matter, Energy, and Measurement',
  introStory:
    '從日常的一杯氣泡水、露營瓦斯桶，到實驗室裡精密的滴定管與天平，化學用「微觀原子排列」連結「巨觀性質」，並透過統一的 SI 單位、有效數字與因次分析，建立定量探索物質世界的共同語言。',
  groups: [
    {
      id: 'matter-perspective',
      labelZh: '一、化學視角與物質世界',
      labelEn: 'Chemical Perspective & Matter',
      descriptionZh: '建立微觀分子思維與科學方法，辨別物質三態、純物質與混合物，並掌握物理分離與化學變化。',
      color: 'teal'
    },
    {
      id: 'energy-nature',
      labelZh: '二、能量的本質與轉換',
      labelEn: 'Nature & Transformation of Energy',
      descriptionZh: '理解動能、靜電位能與化學能之間的關係，並熟練焦耳與卡路里的單位換算。',
      color: 'amber'
    },
    {
      id: 'measurement-tools',
      labelZh: '三、定量測量與解題工具',
      labelEn: 'Quantitative Measurement & Problem Solving',
      descriptionZh: '掌握 SI 詞頭、溫度尺度、密度浮沉、準確度與有效數字規則，以及多步驟因次分析。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-microscopic-perspective',
      badge: '1-1',
      groupId: 'matter-perspective',
      titleZh: '微觀視角與科學思維',
      titleEn: 'Microscopic Perspective & Scientific Method',
      summaryZh: '透過巨觀、微觀與符號三重表徵理解分子結構如何決定性質，並釐清假說、定律與理論的差異。',
      estimatedMinutes: 5,
      learnSectionId: 'ch01-c1-learn',
      practiceSectionId: 'ch01-c1-practice',
      flashcards: [
        {
          id: 'fc-microscopic',
          termZh: '原子與分子（微觀結構決定性質）',
          termEn: 'Atoms & Molecules (Structure Determines Properties)',
          definition: '物質由微小的原子鍵結成分子構成；即使只增減一個原子或改變鍵結位置，巨觀沸點與毒性也可能截然不同。',
          example: '乙醇（C₂H₅OH）與乙二醇（HOCH₂CH₂OH）只差一個氧原子，但後者沸點高出近 120 °C 且具劇毒。'
        },
        {
          id: 'fc-law-theory',
          termZh: '科學定律 vs. 科學理論',
          termEn: 'Scientific Law vs. Scientific Theory',
          definition: '科學定律簡潔總結自然界「總是發生什麼」的規律；科學理論則提供經過反覆驗證的模型，解釋「為什麼會如此發生」。',
          example: '質量守恆定律描述反應前後總質量不變；原子理論則用原子重新排列來解釋此現象。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '乙醇（C₂H₅OH）與乙二醇（HOCH₂CH₂OH）同為雙碳無色液體，但沸點與毒性卻截然不同，這最能說明化學的哪一項核心原則？',
          options: [
            { id: 'a', text: '所有無色液體皆具有相同的化學性質' },
            { id: 'b', text: '分子的微觀組成與原子排列決定物質的巨觀性質' },
            { id: 'c', text: '只要碳原子數相同，分子的毒性就會相同' },
            { id: 'd', text: '巨觀性質與微觀結構之間沒有必然關聯' }
          ],
          correctId: 'b',
          explanation: '乙二醇比乙醇多了一個 –OH 羥基，這個微觀結構的差異使其分子間作用力大幅增強、沸點升高，代謝產物也具有劇毒。'
        },
        {
          id: 'c1-q2',
          question: '關於「科學定律（Scientific Law）」與「科學理論（Scientific Theory）」的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '假說只要經過多年流傳就會自動升級成理論，再升級成定律' },
            { id: 'b', text: '科學定律解釋現象背後的微觀原因，科學理論只負責記錄數據' },
            { id: 'c', text: '科學定律總結反覆觀測到的自然規律，科學理論則解釋其背後成因並預測新現象' },
            { id: 'd', text: '科學理論一旦確立就永遠不可修正' }
          ],
          correctId: 'c',
          explanation: '定律回答「會發生什麼（What）」，理論回答「為什麼會發生（Why）」；兩者角色不同，並非高低階層關係，且理論可隨新證據修正。'
        },
        {
          id: 'c1-q3',
          question: '某研究員發現某種植物萃取液能抑制細菌生長，於是推測「萃取液中的酸性成分破壞了細菌細胞膜」，並設計中和酸鹼度的對照實驗來檢驗。該推測在科學方法中屬於？',
          options: [
            { id: 'a', text: '科學定律（Law）' },
            { id: 'b', text: '假說（Hypothesis）' },
            { id: 'c', text: '純粹的巨觀觀察（Observation）' },
            { id: 'd', text: '既成事實（Fact）' }
          ],
          correctId: 'b',
          explanation: '針對觀察結果提出、且可透過對照實驗檢驗與證偽的暫時性解釋，稱為「假說（Hypothesis）」。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 科學方法與對照實驗設計（防鏽塗層測試）',
          question: '實驗室開發了一款新型金屬防鏽噴霧，團隊提出假說：「噴霧中的疏水分子能隔絕空氣中的水氣，使鐵釘在潮濕環境中不易生鏽。」請設計一個包含對照組與控制變因的簡易驗證實驗，並說明什麼結果會推翻假說。',
          solution: [
            '1. 實驗組與對照組：取兩批材質、大小與表面清潔度完全相同的鐵釘，實驗組均勻噴塗防鏽噴霧，對照組不噴塗（或僅噴塗不含疏水分子的純溶劑）。',
            '2. 控制變因：將兩組鐵釘置於相同溫度、相同濕度與相同通風條件的密閉箱中，放置 7 天並定期拍照與秤重記錄鏽蝕面積。',
            '3. 判讀標準：若實驗組生鏽面積顯著少於對照組，則支持假說；若兩組生鏽程度相近甚至實驗組更嚴重，則推翻原假說，需重新檢視防鏽機制。'
          ]
        }
      ]
    },
    {
      slug: 'c2-matter-classification',
      badge: '1-2',
      groupId: 'matter-perspective',
      titleZh: '物質的三態與分類',
      titleEn: 'States & Classification of Matter',
      summaryZh: '從微觀粒子排列比較固、液、氣三態，並區分元素、化合物、均勻溶液與非均勻混合物及定比定律。',
      estimatedMinutes: 6,
      learnSectionId: 'ch01-c2-learn',
      practiceSectionId: 'ch01-c2-practice',
      flashcards: [
        {
          id: 'fc-matter',
          termZh: '純物質 vs. 混合物',
          termEn: 'Pure Substance vs. Mixture',
          definition: '純物質具有固定組成與獨特性質（包含元素與化合物）；混合物則由兩種以上物質物理混合，組成比例可變。',
          example: '純水（H₂O）與鑽石（C）是純物質；空氣、海鹽水與黃銅合金是混合物。'
        },
        {
          id: 'fc-law-const',
          termZh: '定比定律',
          termEn: 'Law of Constant Composition',
          definition: '無論純化合物來自天然或實驗室合成，其所含元素的質量比例永遠固定不變。',
          example: '純水（H₂O）永遠含有約 11.2% 的氫與 88.8% 的氧（質量比）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '氣泡水是將二氧化碳（CO₂）加壓溶於純水（H₂O）中製成的均勻飲品。在未開瓶前，它屬於下列哪一類物質？',
          options: [
            { id: 'a', text: '元素的均勻溶液' },
            { id: 'b', text: '化合物的均勻溶液' },
            { id: 'c', text: '元素的非均勻混合物' },
            { id: 'd', text: '純化合物' }
          ],
          correctId: 'b',
          explanation: 'H₂O 與 CO₂ 都是化合物，兩者均勻混合且比例可調，因此屬於化合物組成的均勻溶液（均勻混合物）。'
        },
        {
          id: 'c2-q2',
          question: '下列哪一種物質在微觀上「粒子緊鄰但可快速滑動互換位置」，因此在巨觀上具有固定體積但無固定形狀？',
          options: [
            { id: 'a', text: '固態冰塊' },
            { id: 'b', text: '液態乙醇' },
            { id: 'c', text: '氣態氧氣' },
            { id: 'd', text: '固態鑽石' }
          ],
          correctId: 'b',
          explanation: '液態物質的粒子彼此緊密接觸（故體積固定、不易壓縮），但粒子可自由滑動（故形狀隨容器改變）。'
        },
        {
          id: 'c2-q3',
          question: '已知拉丁文名稱常成為元素符號的來源，下列哪一組「元素中文名稱—化學符號」配對完全正確？',
          options: [
            { id: 'a', text: '鈉（So）、鉀（Po）、鐵（Ir）' },
            { id: 'b', text: '鈉（Na）、銀（Ag）、鉛（Pb）' },
            { id: 'c', text: '銅（Co）、金（Go）、汞（Me）' },
            { id: 'd', text: '鉀（P）、銀（Si）、鐵（Fe）' }
          ],
          correctId: 'b',
          explanation: 'Na（natrium 鈉）、Ag（argentum 銀）、Pb（plumbum 鉛）皆源自拉丁文名稱；Co 是鈷、P 是磷、Si 是矽。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '應用題 · 定比定律與純物質鑑別（阿斯匹靈純度檢驗）',
          question: '純阿斯匹靈（C₉H₈O₄）的元素質量組成為 60.0% 碳、4.5% 氫與 35.5% 氧。若品管人員分析一顆 500 mg 的市售藥錠，測得其中含碳 210 mg、氫 20 mg、氧 270 mg。請問此藥錠是「純阿斯匹靈」還是「混合物」？請用計算說明。',
          solution: [
            '1. 計算該藥錠的碳質量百分比：(210 mg / 500 mg) × 100% = 42.0%。',
            '2. 計算氧質量百分比：(270 mg / 500 mg) × 100% = 54.0%。',
            '3. 依據定比定律，純阿斯匹靈的碳含量必為 60.0%、氧含量必為 35.5%；此藥錠比例明顯不符，代表它含有澱粉或其他賦形劑，屬於「混合物」。'
          ]
        }
      ]
    },
    {
      slug: 'c3-properties-separation',
      badge: '1-3',
      groupId: 'matter-perspective',
      titleZh: '物質性質與分離技術',
      titleEn: 'Properties, Changes & Separation',
      summaryZh: '區分物理／化學性質與內含／外延性質，並操作過濾、蒸餾與層析等物理分離技術。',
      estimatedMinutes: 6,
      learnSectionId: 'ch01-c3-learn',
      practiceSectionId: 'ch01-c3-practice',
      flashcards: [
        {
          id: 'fc-intensive',
          termZh: '內含性質 vs. 外延性質',
          termEn: 'Intensive vs. Extensive Properties',
          definition: '內含性質與樣品多寡無關，可用來鑑別物質；外延性質則隨樣品的量而改變。',
          example: '密度、沸點、熔點是內含性質；質量與體積是外延性質。'
        },
        {
          id: 'fc-separation',
          termZh: '物理分離技術（過濾、蒸餾、層析）',
          termEn: 'Physical Separation Techniques',
          definition: '利用混合物各成分在顆粒大小、沸點或對固定相附著力等物理性質上的差異，不改變分子本質即可完成分離。',
          example: '過濾分離泥沙與水；蒸餾分離食鹽水或乙醇水溶液；層析分離混合色素。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '下列哪一項變化屬於「化學變化（Chemical Change）」？',
          options: [
            { id: 'a', text: '水在鍋中沸騰冒出氣泡' },
            { id: 'b', text: '蠟燭受熱熔化流下' },
            { id: 'c', text: '電池放電驅動手電筒' },
            { id: 'd', text: '將鋁罐壓扁回收' }
          ],
          correctId: 'c',
          explanation: '電池放電涉及內部物質發生氧化還原化學反應並生成新物質與電能；其餘選項僅改變外觀或物態。'
        },
        {
          id: 'c3-q2',
          question: '在紙層析（Paper Chromatography）實驗中，若藍色色素對濾紙（固定相）的附著力遠強於紅色色素，展開後會觀察到什麼現象？',
          options: [
            { id: 'a', text: '藍色色素移動得較慢，停留在較下方' },
            { id: 'b', text: '藍色色素移動得較快，跑在最上方' },
            { id: 'c', text: '兩種色素會完全重疊無法分離' },
            { id: 'd', text: '兩種色素會發生化學反應變成紫色' }
          ],
          correctId: 'a',
          explanation: '對固定相附著力越強的成分，越容易被濾紙「拉住」，因此隨溶劑向上移動的速率越慢、停留位置越低。'
        },
        {
          id: 'c3-q3',
          question: '下列哪一組性質全部屬於可用來鑑別未知純物質的「內含性質（Intensive Properties）」？',
          options: [
            { id: 'a', text: '質量、體積、長度' },
            { id: 'b', text: '密度、沸點、熔點' },
            { id: 'c', text: '密度、質量、溫度' },
            { id: 'd', text: '體積、沸點、顏色' }
          ],
          correctId: 'b',
          explanation: '密度、沸點與熔點不隨樣品多寡改變，皆為內含性質；質量、體積與長度會隨樣品量增減，屬於外延性質。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '應用題 · 多步驟混合物分離流程設計（鐵粉、食鹽與細砂）',
          question: '燒杯中混有細砂（不溶於水）、食鹽（溶於水、沸點極高）與鐵粉（不溶於水、具磁性）。請設計一套僅使用物理方法的分離流程，將三種純物質依序分離出來。',
          solution: [
            '1. 磁鐵吸引：先用包覆塑膠袋的磁鐵在乾燥混合物中反覆吸取，利用磁性差異分離出鐵粉。',
            '2. 加水溶解與過濾：將剩餘的細砂與食鹽加入純水充分攪拌使食鹽溶解，再以濾紙過濾；濾紙上殘留的是細砂，濾液則為食鹽水。',
            '3. 蒸餾或蒸發結晶：將食鹽水加熱蒸發水分（若需回收純水則採蒸餾裝置冷凝收集），最後在蒸發皿中即可獲得純食鹽晶體。'
          ]
        }
      ]
    },
    {
      slug: 'c4-energy-nature',
      badge: '1-4',
      groupId: 'energy-nature',
      titleZh: '能量的本質：動能、位能與化學能',
      titleEn: 'Nature of Energy: Kinetic, Potential & Chemical',
      summaryZh: '操作動能與靜電位能模型，理解化學鍵如何儲存能量，並熟練 J、kJ、cal 與食品大卡（Cal）的換算。',
      estimatedMinutes: 6,
      learnSectionId: 'ch01-c4-learn',
      practiceSectionId: 'ch01-c4-practice',
      flashcards: [
        {
          id: 'fc-energy',
          termZh: '動能與位能',
          termEn: 'Kinetic & Potential Energy',
          definition: '動能是物體或粒子運動的能量（Eₖ = ½ mv²）；位能則源於物體相對位置或電荷間的吸引與排斥。',
          example: '加熱使分子動能增加；化學鍵則儲存了原子排列的化學位能。'
        },
        {
          id: 'fc-joule-cal',
          termZh: '焦耳（J）與卡路里（cal / Cal）',
          termEn: 'Joule vs. Calorie',
          definition: '焦耳（J）是 SI 能量單位（1 J = 1 kg·m²/s²）；1 cal = 4.184 J，而食品標示的大卡 1 Cal = 1 kcal = 1000 cal = 4184 J。',
          example: '一份 200 Cal（大卡）的點心約含有 837 kJ 的化學能。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '一瓶無糖飲料標示含有 21 kJ 的能量。已知 1 cal = 4.184 J，換算成食品營養標示的「大卡（Cal / kcal）」並取正確有效數字應為？',
          options: [
            { id: 'a', text: '5.0 cal' },
            { id: 'b', text: '88 cal' },
            { id: 'c', text: '5.0 Cal (kcal)' },
            { id: 'd', text: '5019 cal' }
          ],
          correctId: 'c',
          explanation: '21,000 J ÷ 4.184 J/cal = 5019 cal = 5.019 kcal；因 21 kJ 只有 2 位有效數字，故報告為 5.0 Cal (kcal)。'
        },
        {
          id: 'c4-q2',
          question: '若一個質量固定為 m 的物體，其運動速率 v 增加為原來的 3 倍，則它的動能 Eₖ 會變為原來的幾倍？',
          options: [
            { id: 'a', text: '1.5 倍' },
            { id: 'b', text: '3 倍' },
            { id: 'c', text: '6 倍' },
            { id: 'd', text: '9 倍' }
          ],
          correctId: 'd',
          explanation: '由動能公式 Eₖ = ½ mv² 可知，動能與速率的平方成正比，速率變為 3 倍時，動能變為 3² = 9 倍。'
        },
        {
          id: 'c4-q3',
          question: '關於異性電荷（如正電質子與負電電子）之間的靜電位能，下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩者距離越近，靜電位能越負（系統越穩定）' },
            { id: 'b', text: '兩者距離越近，靜電位能越大且為正值' },
            { id: 'c', text: '靜電位能與電荷距離無關' },
            { id: 'd', text: '同性電荷靠近時靜電位能會降為負值' }
          ],
          correctId: 'a',
          explanation: '靜電位能正比於 (q₁q₂)/d；異性電荷乘積為負，距離 d 越小時位能越負，代表吸引力越強、系統越穩定。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '應用題 · 食物熱量與動能換算（騎乘單車消耗的焦耳與大卡）',
          question: '一位總質量（人＋車）為 70.0 kg 的騎士以 10.0 m/s 的速率前進。請計算其動能（以 kJ 表示）；若改以食物大卡（1 Cal = 4.184 kJ）計算，這份動能約相當於多少大卡？',
          solution: [
            '1. 計算動能：Eₖ = ½ mv² = 0.5 × 70.0 kg × (10.0 m/s)² = 3500 J = 3.50 kJ。',
            '2. 換算為大卡（Cal）：3.50 kJ ÷ 4.184 kJ/Cal = 0.8365... Cal ≈ 0.837 Cal（取 3 位有效數字）。',
            '3. 物理意義：這說明食物中的化學能非常集中，單純一次加速所需的機械動能不到 1 大卡。'
          ]
        }
      ]
    },
    {
      slug: 'c5-units-density',
      badge: '1-5',
      groupId: 'measurement-tools',
      titleZh: 'SI 單位制、溫度與密度',
      titleEn: 'SI Units, Temperature & Density',
      summaryZh: '掌握 SI 詞頭數量級、攝氏／克氏／華氏溫度轉換，並透過三液層浮沉實驗理解密度計算與鑑別。',
      estimatedMinutes: 6,
      learnSectionId: 'ch01-c5-learn',
      practiceSectionId: 'ch01-c5-practice',
      flashcards: [
        {
          id: 'fc-si-temp',
          termZh: 'SI 詞頭與絕對溫標（Kelvin）',
          termEn: 'SI Prefixes & Kelvin Scale',
          definition: 'SI 詞頭以 10 的次方縮放單位（如 k = 10³、m = 10⁻³、n = 10⁻⁹）；絕對溫標 K = °C + 273.15，0 K 為絕對零度。',
          example: '室溫 25.0 °C = 298.15 K；1 nm = 10⁻⁹ m，常用於描述分子與奈米粒子尺寸。'
        },
        {
          id: 'fc-density',
          termZh: '密度（Density）',
          termEn: 'Density (d = m / V)',
          definition: '單位體積所含的質量（常見單位 g/cm³ 或 g/mL），屬於內含性質，且 1 cm³ = 1 mL。',
          example: '橡木密度 0.90 g/cm³ 小於水（1.00 g/cm³）而浮於水面，但大於正己烷（0.659 g/cm³）而沉入正己烷中。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '某奈米藥物的粒子直徑為 50 nm，換算成公尺（m）與微米（μm）分別應為多少？',
          options: [
            { id: 'a', text: '5.0 × 10⁻⁸ m 與 0.050 μm' },
            { id: 'b', text: '5.0 × 10⁻⁶ m 與 5.0 μm' },
            { id: 'c', text: '5.0 × 10⁻¹¹ m 與 0.0050 μm' },
            { id: 'd', text: '5.0 × 10⁻⁷ m 與 0.50 μm' }
          ],
          correctId: 'a',
          explanation: '1 nm = 10⁻⁹ m，故 50 nm = 50 × 10⁻⁹ m = 5.0 × 10⁻⁸ m；又 1 μm = 1000 nm，故 50 nm = 0.050 μm。'
        },
        {
          id: 'c5-q2',
          question: '液態氮的沸點約為 77.2 K，換算成攝氏溫度（°C）最接近下列何者？（K = °C + 273.15）',
          options: [
            { id: 'a', text: '−196.0 °C' },
            { id: 'b', text: '−77.2 °C' },
            { id: 'c', text: '196.0 °C' },
            { id: 'd', text: '350.4 °C' }
          ],
          correctId: 'a',
          explanation: '°C = K − 273.15 = 77.2 − 273.15 = −195.95 °C ≈ −196.0 °C。'
        },
        {
          id: 'c5-q3',
          question: '在由上而下依序為正己烷（0.659 g/cm³）、水（1.00 g/cm³）與二碘甲烷（3.32 g/cm³）的三層互不相溶液體中，投入一塊密度為 2.70 g/cm³ 的鋁塊，鋁塊最終會停在何處？',
          options: [
            { id: 'a', text: '浮在正己烷最上層表面' },
            { id: 'b', text: '停在正己烷與水的交界面' },
            { id: 'c', text: '沉入水層中，浮在二碘甲烷介面' },
            { id: 'd', text: '直接沉到燒杯最底部' }
          ],
          correctId: 'c',
          explanation: '鋁塊密度（2.70 g/cm³）大於水（1.00 g/cm³）但小於二碘甲烷（3.32 g/cm³），因此會穿過水層並浮在二碘甲烷介面。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '應用題 · 雙步驟密度與純度辨識（異丙醇或甲苯？）',
          question: '某生用量筒量取 45.0 mL 未知無色液體，測得質量為 38.5 g。已知該液體為異丙醇（0.785 g/mL）或甲苯（0.866 g/mL），請計算其密度並判斷成分。',
          solution: [
            '1. 密度 d = 38.5 g / 45.0 mL = 0.8555... g/mL。',
            '2. 兩數皆為 3 位有效數字，故報告為 0.856 g/mL。',
            '3. 與文獻值比較，0.856 g/mL 接近甲苯（0.866 g/mL），最可能為甲苯（微小誤差來自量筒精確度限制）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-uncertainty-sigfigs',
      badge: '1-6',
      groupId: 'measurement-tools',
      titleZh: '測量誤差與有效數字',
      titleEn: 'Measurement Uncertainty & Significant Figures',
      summaryZh: '辨別準確度與精密度、精確數與測量數，並熟練有效數字位數判斷與四則運算捨入規則。',
      estimatedMinutes: 6,
      learnSectionId: 'ch01-c6-learn',
      practiceSectionId: 'ch01-c6-practice',
      flashcards: [
        {
          id: 'fc-precision',
          termZh: '準確度 vs. 精密度',
          termEn: 'Accuracy vs. Precision',
          definition: '準確度指測量平均值與真實值的接近程度；精密度指多次重複測量彼此之間的一致性。',
          example: '未歸零的天平連續秤出幾乎相同的錯誤數字，代表「高精密度但低準確度」。'
        },
        {
          id: 'fc-sigfigs',
          termZh: '有效數字運算規則',
          termEn: 'Significant Figures in Calculations',
          definition: '加減法結果取「最少小數位數」；乘除法結果取「最少有效數字位數」。計數與定義值視為無限多位有效數字。',
          example: '12.52 + 349.0 = 361.5（取 1 位小數）；2.5 × 3.42 = 8.6（取 2 位有效數字）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '測量某樣品質量為 0.01080 g，此測量值共有幾位有效數字？',
          options: [
            { id: 'a', text: '2 位' },
            { id: 'b', text: '3 位' },
            { id: 'c', text: '4 位' },
            { id: 'd', text: '5 位' }
          ],
          correctId: 'c',
          explanation: '前導的兩個 0（0.0）僅用於標示小數點位置，不計入；從第一個非零數字 1 起算，1、0、8 及末尾有小數點的 0 皆為有效數字，共 4 位。'
        },
        {
          id: 'c6-q2',
          question: '三位學生分別對同一標準砝碼（真實值 10.00 g）重複秤重 3 次。若甲生測得 9.51 g、9.52 g、9.51 g，則甲生的測量結果屬於？',
          options: [
            { id: 'a', text: '高準確度、高精密度' },
            { id: 'b', text: '低準確度、高精密度' },
            { id: 'c', text: '高準確度、低精密度' },
            { id: 'd', text: '低準確度、低精密度' }
          ],
          correctId: 'b',
          explanation: '三次數據彼此非常集中（差異僅 0.01 g，高精密度），但平均值 9.51 g 明顯偏離真實值 10.00 g（低準確度），常見於儀器未歸零。'
        },
        {
          id: 'c6-q3',
          question: '計算 (837.63 − 836.25) × 2.500 並依有效數字規則捨入後，正確答案應為？',
          options: [
            { id: 'a', text: '3.450' },
            { id: 'b', text: '3.45' },
            { id: 'c', text: '3.5' },
            { id: 'd', text: '3.4500' }
          ],
          correctId: 'b',
          explanation: '括號內減法 837.63 − 836.25 = 1.38（取 2 位小數，剩 3 位有效數字）；再乘以 2.500（4 位有效數字）得 3.450，依乘法規則取 3 位有效數字為 3.45。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '應用題 · 密度與有效數字的綜合實驗（排水法測銅塊質量）',
          question: '已知銅的密度為 8.96 g/mL。先在量筒中加入 105 mL 水，投入銅塊後液面上升至 137 mL。請問此銅塊質量應報告為多少？（注意有效數字）',
          solution: [
            '1. 銅塊體積 V = 137 mL − 105 mL = 32 mL（減法取最少小數位：個位數，共 2 位有效數字）。',
            '2. 銅塊質量 m = V × d = 32 mL × 8.96 g/mL = 286.72 g。',
            '3. 乘法取最少有效數字位數（32 僅有 2 位），故四捨五入以科學記號報告為 2.9 × 10² g。'
          ]
        }
      ]
    },
    {
      slug: 'c7-dimensional-analysis',
      badge: '1-7',
      groupId: 'measurement-tools',
      titleZh: '因次分析與單位換算',
      titleEn: 'Dimensional Analysis & Unit Conversions',
      summaryZh: '把物理單位視為代數進行乘除與約分消去，掌握複合單位與立方體積的多步驟換算。',
      estimatedMinutes: 5,
      learnSectionId: 'ch01-c7-learn',
      practiceSectionId: 'ch01-c7-practice',
      flashcards: [
        {
          id: 'fc-dimensional',
          termZh: '因次分析',
          termEn: 'Dimensional Analysis',
          definition: '將物理量的單位視同代數進行乘除與約分消去，確保最終數值擁有正確的目標單位。',
          example: '將 m/s 乘上 (1 km / 1000 m) 與 (3600 s / 1 hr) 即可精確轉換為 km/hr。'
        },
        {
          id: 'fc-cubic-factor',
          termZh: '面積與體積換算因子的次方',
          termEn: 'Squared & Cubed Conversion Factors',
          definition: '換算面積（cm²）或體積（cm³）時，必須將線性換算因子的「數值與單位」一併平方或立方。',
          example: '1 in. = 2.54 cm，因此 1 in.³ = (2.54 cm)³ = 16.39 cm³，而非 2.54 cm³。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '已知 1 in. = 2.54 cm（精確定義），則 1.00 in.³ 等於多少 cm³？',
          options: [
            { id: 'a', text: '2.54 cm³' },
            { id: 'b', text: '6.45 cm³' },
            { id: 'c', text: '7.62 cm³' },
            { id: 'd', text: '16.4 cm³' }
          ],
          correctId: 'd',
          explanation: '體積換算須將換算因子整個立方：(2.54 cm / 1 in.)³ = 16.387 cm³/in.³，取 3 位有效數字為 16.4 cm³。'
        },
        {
          id: 'c7-q2',
          question: '欲將速率 20.0 m/s 換算為 km/hr，應乘上哪一組換算因子？',
          options: [
            { id: 'a', text: '(1000 m / 1 km) × (1 hr / 3600 s)' },
            { id: 'b', text: '(1 km / 1000 m) × (3600 s / 1 hr)' },
            { id: 'c', text: '(1 km / 1000 m) × (1 hr / 3600 s)' },
            { id: 'd', text: '(1000 m / 1 km) × (3600 s / 1 hr)' }
          ],
          correctId: 'b',
          explanation: '分子的 m 須由分母的 1000 m 消去並換成 km；分母的 s 須由分子的 3600 s 消去並換成 hr，結果為 72.0 km/hr。'
        },
        {
          id: 'c7-q3',
          question: '某汽車油箱容量為 15.0 gal，已知 1 gal = 3.785 L，且汽油密度為 0.740 g/mL。若用因次分析求加滿油時的汽油總質量（kg），最後一步換算為 kg 時應乘上哪個因子？',
          options: [
            { id: 'a', text: '1000 g / 1 kg' },
            { id: 'b', text: '1 kg / 1000 g' },
            { id: 'c', text: '1000 kg / 1 g' },
            { id: 'd', text: '1 g / 1000 kg' }
          ],
          correctId: 'b',
          explanation: '前面步驟已消去 gal、L、mL 並留下分子單位 g；欲將 g 消去並轉為 kg，必須乘以 (1 kg / 1000 g)。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '應用題 · 多步驟因次分析（金箔覆蓋天花板成本估算）',
          question: '建築師欲將 30.0 m × 25.0 m 的天花板貼滿厚度為 1.2 × 10⁻⁵ cm 的金箔。已知金的密度為 19.32 g/cm³，金價每金衡盎司（1 troy oz = 31.1035 g）為 1654 美元，試估算所需金箔成本。',
          solution: [
            '1. 面積轉換為 cm²：(30.0 m × 100 cm/m) × (25.0 m × 100 cm/m) = 7.50 × 10⁶ cm²。',
            '2. 金箔體積 V = 7.50 × 10⁶ cm² × 1.2 × 10⁻⁵ cm = 90 cm³。',
            '3. 所需金質量 m = 90 cm³ × 19.32 g/cm³ ≈ 1.74 × 10³ g。',
            '4. 成本 = (1739 g / 31.1035 g/troy oz) × $1654 ≈ $9.2 × 10⁴ 美元（取 2 位有效數字）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch01-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '將固態碘（I₂）輕微加熱後，直接昇華為紫色碘蒸氣（I₂）。此過程屬於哪一類變化，且碘屬於哪一類物質？',
      options: [
        { id: 'a', text: '物理變化；純元素' },
        { id: 'b', text: '化學變化；純元素' },
        { id: 'c', text: '物理變化；化合物' },
        { id: 'd', text: '化學變化；均勻混合物' }
      ],
      correctId: 'a',
      explanation: '昇華僅改變物態而未破壞 I₂ 分子本質，屬於物理變化；I₂ 僅含單一元素碘，屬於純元素。'
    },
    {
      id: 'rev-q2',
      question: '把食鹽與細砂的混合物加水攪拌、過濾，再將濾液加熱蒸餾收集純水。整個過程依序運用了哪些物理性質差異？',
      options: [
        { id: 'a', text: '磁性差異 → 密度差異' },
        { id: 'b', text: '溶解度與顆粒大小差異 → 沸點差異' },
        { id: 'c', text: '化學活性差異 → 固定相附著力差異' },
        { id: 'd', text: '熔點差異 → 導電度差異' }
      ],
      correctId: 'b',
      explanation: '過濾利用食鹽溶於水、細砂不溶且顆粒較大的差異；蒸餾則利用水與食鹽沸點懸殊的差異回收純水。'
    },
    {
      id: 'rev-q3',
      question: '下列哪一組數值與性質的配對，最符合「精確數（Exact Number，具無限多位有效數字）」的定義？',
      options: [
        { id: 'a', text: '電子天平秤出 12.00 g 食鹽' },
        { id: 'b', text: '溫度計讀出室溫 25.0 °C' },
        { id: 'c', text: '定義 1 m = 100 cm，以及數出燒杯裡有 12 顆玻璃珠' },
        { id: 'd', text: '量筒量出 50.0 mL 純水' }
      ],
      correctId: 'c',
      explanation: '單位換算定義（1 m = 100 cm）與離散物體計數（12 顆）不含測量誤差，屬於精確數；其餘皆為儀器測量值。'
    },
    {
      id: 'rev-q4',
      question: '某實驗測得銅的密度三次分別為 8.95、8.97、8.96 g/cm³（文獻值 8.96 g/cm³）。此組數據最恰當的評價是？',
      options: [
        { id: 'a', text: '高準確度、高精密度' },
        { id: 'b', text: '低準確度、高精密度' },
        { id: 'c', text: '高準確度、低精密度' },
        { id: 'd', text: '低準確度、低精密度' }
      ],
      correctId: 'a',
      explanation: '平均值 8.96 g/cm³ 與真實值吻合（高準確度），且三次數據極度集中（高精密度）。'
    },
    {
      id: 'rev-q5',
      question: '將 100.0 g 鐵塊（密度 7.9 g/cm³）切成兩塊不相等的碎片，關於較小那塊鐵片的性質，下列何者正確？',
      options: [
        { id: 'a', text: '質量變小、密度也變小' },
        { id: 'b', text: '體積變小、密度仍維持 7.9 g/cm³' },
        { id: 'c', text: '質量不變、體積變小' },
        { id: 'd', text: '密度變大、熔點降低' }
      ],
      correctId: 'b',
      explanation: '質量與體積是外延性質，切分後同比例縮小；密度與熔點是內含性質，維持不變。'
    },
    {
      id: 'rev-q6',
      question: '在實驗中測得某金屬塊質量為 24.50 g，投入裝有 20.0 mL 水的量筒後液面升至 22.8 mL。依有效數字規則，該金屬密度應報告為？',
      options: [
        { id: 'a', text: '8.750 g/mL' },
        { id: 'b', text: '8.75 g/mL' },
        { id: 'c', text: '8.8 g/mL' },
        { id: 'd', text: '9 g/mL' }
      ],
      correctId: 'c',
      explanation: '體積 V = 22.8 − 20.0 = 2.8 mL（取 1 位小數，僅 2 位有效數字）；密度 d = 24.50 / 2.8 = 8.75 g/mL，依除法規則取 2 位有效數字為 8.8 g/mL。'
    },
    {
      id: 'rev-q7',
      question: '關於溫標轉換，當環境溫度從 20.0 °C 上升至 30.0 °C 時，其絕對溫度（K）與華氏溫度（°F）的「變化量（ΔT）」分別為多少？',
      options: [
        { id: 'a', text: 'ΔT = 10.0 K，ΔT = 18.0 °F' },
        { id: 'b', text: 'ΔT = 283.15 K，ΔT = 50.0 °F' },
        { id: 'c', text: 'ΔT = 10.0 K，ΔT = 10.0 °F' },
        { id: 'd', text: 'ΔT = 18.0 K，ΔT = 10.0 °F' }
      ],
      correctId: 'a',
      explanation: '克氏與攝氏每一度間距相同，故 ΔK = Δ°C = 10.0 K；華氏刻度較細，Δ°F = (9/5) × Δ°C = 18.0 °F。'
    },
    {
      id: 'rev-q8',
      question: '某能源裝置在 1 秒內釋放 4.184 kJ 的熱能，若全數用來提高一顆 2.0 kg 物體的動能（由靜止開始），該物體的動能與等效卡路里分別為？',
      options: [
        { id: 'a', text: '4184 J；1.000 Cal (kcal)' },
        { id: 'b', text: '4.184 J；1000 Cal (kcal)' },
        { id: 'c', text: '4184 J；1.000 cal' },
        { id: 'd', text: '418.4 J；100 cal' }
      ],
      correctId: 'a',
      explanation: '4.184 kJ = 4184 J；又 1 Cal (kcal) = 4.184 kJ，因此等效於 1.000 Cal。'
    },
    {
      id: 'rev-q9',
      question: '化學鍵結的長度常以皮米（pm）或奈米（nm）表示。若一個 C–C 單鍵鍵長為 154 pm，換算成奈米（nm）應為多少？',
      options: [
        { id: 'a', text: '15.4 nm' },
        { id: 'b', text: '1.54 nm' },
        { id: 'c', text: '0.154 nm' },
        { id: 'd', text: '0.0154 nm' }
      ],
      correctId: 'c',
      explanation: '1 nm = 10⁻⁹ m、1 pm = 10⁻¹² m，即 1 nm = 1000 pm，故 154 pm = 0.154 nm。'
    },
    {
      id: 'rev-q10',
      question: '用電解方式將兩份來自不同水源（蒸餾雨水與純化海水）的純水完全分解，兩者皆得到質量比 11.2% 氫與 88.8% 氧，且氫氣與氧氣體積比皆為 2:1。此實驗結果最直接驗證了哪一項化學基本概念？',
      options: [
        { id: 'a', text: '混合物的組成比例可以任意調整' },
        { id: 'b', text: '純化合物遵守定比定律，具有固定元素組成比例' },
        { id: 'c', text: '水的電解只是一種物理變化' },
        { id: 'd', text: '水是由氫氣與氧氣物理混合而成的均勻溶液' }
      ],
      correctId: 'b',
      explanation: '不同來源的純水經化學分解後元素質量比完全一致，直接驗證純化合物遵守「定比定律（Law of Constant Composition）」。'
    }
  ]
}
