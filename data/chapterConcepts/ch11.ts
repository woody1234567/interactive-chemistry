import type { ChapterConceptMap } from './types'

export const CH11_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 11,
  chapterKey: 'ch11',
  partLabel: 'Part III · States of Matter & Solutions · Chapter 11',
  titleZh: '液體與分子間作用力',
  subtitleEn: 'Liquids and Intermolecular Forces',
  introStory:
    '為什麼同為雙原子非極性分子的鹵素，在室溫下氯氣（Cl₂）是氣體、溴（Br₂）是液體，而碘（I₂）卻是固體？為什麼冰塊會浮在水面、水黽能站在水上而不沉、乾冰常壓下只會昇華不會融化，而一層薄薄的有機分子又能點亮手機螢幕？這一切都源於「分子間作用力」與熱動能的微妙拔河。本單元將帶你從凡得瓦力與氫鍵出發，掌握黏度、表面張力、加熱曲線與蒸氣壓計算，並解讀相圖與液晶材料背後的微觀密碼。',
  groups: [
    {
      id: 'intermolecular-forces',
      labelZh: '一、分子間作用力',
      labelEn: 'Intermolecular Forces',
      descriptionZh: '理解物質三態與凝態的微觀拔河，比較倫敦分散力、偶極–偶極力、氫鍵與離子–偶極力，並掌握沸點排序策略。',
      color: 'teal'
    },
    {
      id: 'liquid-properties-phase-energy',
      labelZh: '二、液體性質與相變能量',
      labelEn: 'Liquid Properties & Phase Change Energy',
      descriptionZh: '探究黏度、表面張力與毛細現象的巨觀表現，定量計算加熱曲線相變焓，並運用克勞修斯–克拉佩龍方程式預測蒸氣壓與沸點。',
      color: 'amber'
    },
    {
      id: 'phase-diagrams-liquid-crystals',
      labelZh: '三、相圖與液晶材料',
      labelEn: 'Phase Diagrams & Liquid Crystals',
      descriptionZh: '學會判讀 P–T 相圖中的三相點、臨界點與超臨界流體，並認識液晶相態排列及扭轉向列型 LCD 的光電調控原理。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-states-comparison',
      badge: '11-1',
      groupId: 'intermolecular-forces',
      titleZh: '三態微觀比較與拔河',
      titleEn: 'Molecular Comparison of Gases, Liquids, and Solids',
      summaryZh: '從粒子熱動能與分子間吸引力的平衡，比較固、液、氣三態的可壓縮性、流動性，以及溫度與壓力如何改變相態。',
      estimatedMinutes: 6,
      learnSectionId: 'ch11-c1-learn',
      practiceSectionId: 'ch11-c1-practice',
      flashcards: [
        {
          id: 'c1-fc-1',
          termZh: '凝態與三態的微觀拔河',
          termEn: 'Condensed Phases & KE–IMF Balance',
          definition: '液態與固態的粒子緊密相鄰、幾乎不可壓縮，合稱為凝態（Condensed Phases）。物質處於何種相態，取決於粒子平均熱動能（傾向分散）與分子間吸引力（傾向聚集）之間的強弱對抗。',
          example: '室溫常壓下，分子間吸引力弱的 Cl₂ 為氣體、較強的 Br₂ 為液體，最強的 I₂ 則為固體。'
        },
        {
          id: 'c1-fc-2',
          termZh: '溫度、壓力與氣體液化',
          termEn: 'Effect of T and P on Phase & Liquefaction',
          definition: '降溫會降低分子平均動能、加壓會縮短分子間距並增強有效吸引力，兩者都有助於氣體凝結為液態；但前提是溫度必須低於該物質的臨界溫度（T_c）。',
          example: '丙烷（C₃H₈）的 T_c 為 370 K（約 97 °C）高於室溫，因此在鋼瓶中加壓至約 950 kPa 以上即可在室溫下液化儲存。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在 298 K 與 101.3 kPa 下，氯氣（Cl₂）為氣體、溴（Br₂）為液體、碘（I₂）為固體。造成此現象最根本的原因為何？',
          options: [
            { id: 'a', text: '三者在室溫下的分子平均熱動能差異極大' },
            { id: 'b', text: '分子內共價鍵鍵能依 Cl₂ < Br₂ < I₂ 遞增' },
            { id: 'c', text: '分子間分散力依 Cl₂ < Br₂ < I₂ 遞增，對熱動能的勝出程度不同' },
            { id: 'd', text: '氯是離子化合物，而碘是非極性共價分子' }
          ],
          correctId: 'c',
          explanation: '相同溫度下三種氣體分子的平均動能相等；但隨著電子數與體積由 Cl₂ → Br₂ → I₂ 增加，極化率與分散力大幅增強，使室溫下分子間吸引力逐漸勝過熱動能。'
        },
        {
          id: 'c1-q2',
          question: '關於「凝態（Condensed Phases）」物質的敘述，下列何者正確？',
          options: [
            { id: 'a', text: '凝態專指液態與氣態，兩者皆具有極佳流動性' },
            { id: 'b', text: '凝態包含液態與固態，粒子彼此緊密接觸且幾乎不可壓縮' },
            { id: 'c', text: '凝態物質的粒子間距離遠大於粒子本身直徑' },
            { id: 'd', text: '凝態物質在密閉容器中都會自動膨脹以充滿整個容器' }
          ],
          correctId: 'b',
          explanation: '液態與固態粒子緊密堆疊、空隙極小，因此幾乎不可壓縮、也不會自動膨脹充滿容器，合稱為凝態。'
        },
        {
          id: 'c1-q3',
          question: '已知室溫為 298 K，下列氣體的臨界溫度（T_c）分別為：N₂ = 126.1 K、O₂ = 154.4 K、CH₄ = 190.0 K、C₃H₈ = 370.0 K。哪一種氣體「可以」在室溫下單靠加壓就液化？',
          options: [
            { id: 'a', text: 'N₂' },
            { id: 'b', text: 'O₂' },
            { id: 'c', text: 'CH₄' },
            { id: 'd', text: 'C₃H₈' }
          ],
          correctId: 'd',
          explanation: '只有當環境溫度低於物質的臨界溫度（T_c）時，單靠加壓才能使氣體液化。四者中唯有丙烷（C₃H₈）的 T_c（370.0 K）高於 298 K。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '概念應用題 · 鹵素三態差異與丙烷鋼瓶液化',
          question: '已知 Cl₂（熔點 172 K、沸點 239 K）、Br₂（熔點 266 K、沸點 332 K）、I₂（熔點 387 K、沸點 458 K）與丙烷 C₃H₈（沸點 231 K、臨界溫度 T_c = 370 K、101.3 kPa 下汽化焓 ΔH_vap = 18.8 kJ/mol）。(a) 請判斷四者在 298 K、101.3 kPa 下的物理狀態；(b) 解釋為何家用瓦斯桶能在室溫將丙烷以液態儲存，並說明將鋼瓶打開減壓時為何會有「冷冰冰」的現象。',
          solution: [
            '(a) 在 298 K、101.3 kPa 下比較溫度與熔／沸點：',
            '• Cl₂：298 K > 沸點 239 K → 氣態。',
            '• Br₂：熔點 266 K < 298 K < 沸點 332 K → 液態。',
            '• I₂：298 K < 熔點 387 K → 固態。',
            '• C₃H₈：298 K > 沸點 231 K → 氣態。',
            '(b) 丙烷的臨界溫度（370 K）高於室溫（298 K），在鋼瓶中加壓可縮短分子間距、提高沸點至高於 298 K，因此能穩定液化儲存。當打開閥門減壓時，液態丙烷大量汽化為氣體；由於汽化需吸收汽化熱（ΔH_vap = 18.8 kJ/mol），會從剩餘液體與鋼瓶外壁吸熱，使瓶身變冷甚至結霜。'
          ]
        }
      ]
    },
    {
      slug: 'c2-van-der-waals',
      badge: '11-2',
      groupId: 'intermolecular-forces',
      titleZh: '凡得瓦力：分散力與偶極力',
      titleEn: 'Van der Waals Forces: Dispersion & Dipole–Dipole',
      summaryZh: '區分分子內化學鍵與分子間作用力，理解瞬時偶極、極化率、分子量與分子形狀對分散力的影響，以及極性分子的偶極–偶極力。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c2-learn',
      practiceSectionId: 'ch11-c2-practice',
      flashcards: [
        {
          id: 'fc-dispersion',
          termZh: '倫敦分散力與極化率',
          termEn: 'London Dispersion Forces & Polarizability',
          definition: '存在於所有原子與分子間的微弱靜電吸引，源自電子雲瞬間偏斜產生的瞬時偶極與誘導偶極。電子雲越容易變形（極化率越大），分散力越強。',
          example: '隨分子量與電子數增加，鹵素沸點依序上升：Cl₂（氣態）< Br₂（液態）< I₂（固態）；長鏈正戊烷沸點也高於球狀新戊烷。'
        },
        {
          id: 'c2-fc-2',
          termZh: '分子內化學鍵 vs. 分子間作用力',
          termEn: 'Intramolecular vs. Intermolecular Forces',
          definition: '分子內共價鍵將原子結合成分子，決定化學穩定性，能量高達數百 kJ/mol；分子間作用力則吸引相鄰分子，決定沸點、熔點與黏度等物理性質，能量通常僅為共價鍵的數個百分比。',
          example: '打斷 H–Cl 共價鍵需 431 kJ/mol，而將液態 HCl 汽化只需克服約 16 kJ/mol 的分子間作用力。'
        },
        {
          id: 'c2-fc-3',
          termZh: '偶極–偶極作用力',
          termEn: 'Dipole–Dipole Forces',
          definition: '存在於具有永久偶極矩的極性分子之間的靜電吸引。相鄰分子的正端（δ+）與負端（δ−）相互吸引的排列停留時間較長，因此產生淨吸引力。',
          example: '分子量相近（約 41–46 u）的物質，偶極矩 μ 越大沸點越高：丙烷（0.1 D, 231 K）< 二甲醚（1.3 D, 248 K）< 乙醛（2.7 D, 294 K）< 乙腈（3.9 D, 355 K）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '正戊烷與新戊烷的分子式皆為 C₅H₁₂（皆為非極性），但正戊烷沸點（309.4 K）高於新戊烷（282.7 K），主要原因為何？',
          options: [
            { id: 'a', text: '正戊烷可以形成分子間氫鍵' },
            { id: 'b', text: '正戊烷為細長鏈狀，分子間接觸表面積較大，分散力較強' },
            { id: 'c', text: '正戊烷的分子量比新戊烷大' },
            { id: 'd', text: '新戊烷的碳–氫共價鍵較弱' }
          ],
          correctId: 'b',
          explanation: '兩者為同分異構物，分子量與極性相同，但細長的正戊烷分子能沿著整個碳鏈互相貼合接觸，使倫敦分散力顯著大於緊湊近球形的新戊烷。'
        },
        {
          id: 'c2-q2',
          question: '將液態氯化氫（HCl）加熱至沸騰變為氣態 HCl 時，必須克服的主要作用力為何？能量級距約多少？',
          options: [
            { id: 'a', text: '打斷分子內的 H–Cl 共價鍵，約 431 kJ/mol' },
            { id: 'b', text: '克服 HCl 分子間的作用力，約 16 kJ/mol' },
            { id: 'c', text: '打斷 H⁺ 與 Cl⁻ 之間的離子鍵，約 780 kJ/mol' },
            { id: 'd', text: '克服氯原子之間的氫鍵，約 40 kJ/mol' }
          ],
          correctId: 'b',
          explanation: '沸騰屬於物理相變，分子本身結構不會解體。因此只需要克服相鄰 HCl 分子間的偶極–偶極力與分散力（約 16 kJ/mol），遠小於分子內 H–Cl 共價鍵能（431 kJ/mol）。'
        },
        {
          id: 'c2-q3',
          question: '已知丙烷（CH₃CH₂CH₃, MW 44, μ = 0.1 D）、二甲醚（CH₃OCH₃, MW 46, μ = 1.3 D）、乙醛（CH₃CHO, MW 44, μ = 2.7 D）與乙腈（CH₃CN, MW 41, μ = 3.9 D）。由於四者分子量相近且皆無法形成分子間氫鍵，預測沸點由低到高的正確順序為？',
          options: [
            { id: 'a', text: '乙腈 < 乙醛 < 二甲醚 < 丙烷' },
            { id: 'b', text: '丙烷 < 二甲醚 < 乙醛 < 乙腈' },
            { id: 'c', text: '二甲醚 < 丙烷 < 乙腈 < 乙醛' },
            { id: 'd', text: '乙醛 < 丙烷 < 二甲醚 < 乙腈' }
          ],
          correctId: 'b',
          explanation: '當分子量相近時，各分子的倫敦分散力差異不大；此時永久偶極矩（μ）越大，偶極–偶極吸引力越強，沸點越高，故順序為丙烷（231 K）< 二甲醚（248 K）< 乙醛（294 K）< 乙腈（355 K）。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '綜合比較題 · 分散力、極化率、形狀與偶極矩的沸點判斷',
          question: '請針對下列三組物質，各自排出沸點由低到高的順序，並用「極化率／電子數」、「分子接觸表面積」或「偶極矩」說明理由：(a) Ar、Ne、Xe、Kr；(b) 正戊烷（CH₃CH₂CH₂CH₂CH₃）與新戊烷（C(CH₃)₄）；(c) 丙烷（CH₃CH₂CH₃, MW 44, μ = 0.1 D）與乙腈（CH₃CN, MW 41, μ = 3.9 D）。',
          solution: [
            '(a) 順序：Ne（27 K）< Ar（87 K）< Kr（121 K）< Xe（166 K）。四者皆為非極性單原子鈍氣，僅具倫敦分散力；隨週期數往下電子數增加、電子雲體積變大且更易變形（極化率上升），分散力逐漸增強，沸點依序升高。',
            '(b) 順序：新戊烷（282.7 K）< 正戊烷（309.4 K）。兩者分子式同為 C₅H₁₂（分子量與非極性相同），但正戊烷呈細長鏈狀，相鄰分子的接觸表面積遠大於緊湊近球形的新戊烷，可產生更多點的分散力吸引，因此沸點較高。',
            '(c) 順序：丙烷（231 K）< 乙腈（355 K）。兩者分子量相近（分散力接近）且皆不含 O–H/N–H/F–H 氫鍵，但乙腈偶極矩（3.9 D）遠大於近非極性的丙烷（0.1 D），額外擁有強烈的偶極–偶極作用力，因此沸點高出 124 K。'
          ]
        }
      ]
    },
    {
      slug: 'c3-hydrogen-bond',
      badge: '11-3',
      groupId: 'intermolecular-forces',
      titleZh: '氫鍵、離子–偶極力與排序',
      titleEn: 'Hydrogen Bonding, Ion–Dipole Forces & IMF Ranking',
      summaryZh: '精準辨識氫鍵形成要件，解釋第 14–17 族氫化物沸點異常與冰浮水面的結構秘密，並整合四大作用力進行沸點排序。',
      estimatedMinutes: 8,
      learnSectionId: 'ch11-c3-learn',
      practiceSectionId: 'ch11-c3-practice',
      flashcards: [
        {
          id: 'fc-hbond',
          termZh: '氫鍵',
          termEn: 'Hydrogen Bonding',
          definition: '一種特別強的偶極–偶極作用力（10–40 kJ/mol），發生在直接鍵結於 N、O 或 F 的氫原子，與鄰近分子中 N、O 或 F 的孤對電子之間。',
          example: '使 H₂O、HF、NH₃ 擁有異常高的沸點，並造成冰晶形成開放六角孔洞、密度小於液態水而浮於水面。'
        },
        {
          id: 'fc-ion-dipole',
          termZh: '離子–偶極力',
          termEn: 'Ion–Dipole Forces',
          definition: '存在於離子與極性分子之間的強靜電吸引（常超過 50 kJ/mol），陽離子吸引偶極負端、陰離子吸引偶極正端。',
          example: '食鹽（NaCl）溶於水時，水分子的氧端（δ−）包圍 Na⁺、氫端（δ+）包圍 Cl⁻ 形成水合離子。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '下列哪一個純物質的同類分子之間「能夠」形成氫鍵？',
          options: [
            { id: 'a', text: '氟甲烷（CH₃F）' },
            { id: 'b', text: '硫化氫（H₂S）' },
            { id: 'c', text: '聯胺（H₂NNH₂）' },
            { id: 'd', text: '甲烷（CH₄）' }
          ],
          correctId: 'c',
          explanation: '形成氫鍵必須有「直接鍵結於 N、O 或 F 的氫原子」與鄰近 N/O/F 的孤對電子。CH₃F 的 F 接在碳上而非氫上；H₂S 的硫電負度不夠高；只有聯胺（H₂NNH₂）同時具備 N–H 鍵與 N 孤對電子。'
        },
        {
          id: 'c3-q2',
          question: '0 °C 的冰密度（0.917 g/mL）小於 0 °C 的液態水（1.00 g/mL），因此冰會浮在水面上。其微觀結構原因為何？',
          options: [
            { id: 'a', text: '冰晶中的水分子質量比液態水小' },
            { id: 'b', text: '水結冰時形成由氫鍵穩定的開放六角形晶格，內部含有大量空隙' },
            { id: 'c', text: '液態水中的氫鍵比固態冰更強且完全靜止不動' },
            { id: 'd', text: '水結冰時 O–H 共價鍵會斷裂並產生氫氣氣泡' }
          ],
          correctId: 'b',
          explanation: '凝固時水分子透過氫鍵形成具有方向性的開放式六角孔洞結構，體積膨脹約 9%，使單位體積質量（密度）下降而浮於液態水上方。'
        },
        {
          id: 'c3-q3',
          question: '氯化鈉（NaCl）溶於水形成水合離子時，周圍水分子的排列取向應為下列何者？',
          options: [
            { id: 'a', text: 'Na⁺ 吸引水分子的 H 端（δ+），Cl⁻ 吸引 O 端（δ−）' },
            { id: 'b', text: 'Na⁺ 與 Cl⁻ 都只吸引水分子的 O 端（δ−）' },
            { id: 'c', text: 'Na⁺ 吸引水分子的 O 端（δ−），Cl⁻ 吸引 H 端（δ+）' },
            { id: 'd', text: '水分子與離子間僅有分散力，因此呈現隨機取向' }
          ],
          correctId: 'c',
          explanation: '根據離子–偶極力的異性相吸原則，帶正電的 Na⁺ 會吸引水分子帶局部負電的氧端（δ−）朝內；帶負電的 Cl⁻ 則會吸引帶局部正電的氫端（δ+）朝內。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '實戰排序與機制題 · 沸點預測與雙氫鍵二聚體',
          question: '(a) 請將 H₂、Ne、CO、HF、BaCl₂ 五種物質依「正常沸點由低到高」排列，並指出每種物質的主導作用力；(b) 乙酸（CH₃COOH, MW = 60 u, 沸點 391 K）與 1-丙醇（CH₃CH₂CH₂OH, MW = 60 u, 沸點 370 K）分子量相同且皆具 –OH 基團，請解釋為何乙酸沸點高出 21 K。',
          solution: [
            '(a) 沸點由低到高排序：H₂（20 K）< Ne（27 K）< CO（83 K）< HF（293 K）< BaCl₂（1813 K）。',
            '• H₂：非極性、分子量最小（2 u），分散力最弱。',
            '• Ne：非極性單原子（20 u），分散力大於 H₂ 但小於極性分子。',
            '• CO：具弱偶極矩（MW = 28 u），有分散力＋偶極–偶極力。',
            '• HF：MW 與 Ne 相近（20 u），但含 H–F 鍵與 F 孤對電子，可形成強烈分子間氫鍵。',
            '• BaCl₂：離子晶體，需克服極強的離子鍵（遠強於一般分子間作用力），故沸點最高。',
            '(b) 乙酸分子同時具有 –OH 與 C=O 基團，兩分子迎面靠近時能同時形成「兩條氫鍵」組成穩定的雙氫鍵二聚體（Dimer）；相較之下，1-丙醇在相同一對分子間通常僅能形成一條氫鍵，因此汽化乙酸需要更高的能量與溫度。'
          ]
        }
      ]
    },
    {
      slug: 'c4-liquid-properties',
      badge: '11-4',
      groupId: 'liquid-properties-phase-energy',
      titleZh: '黏度、表面張力與毛細現象',
      titleEn: 'Viscosity, Surface Tension & Capillary Action',
      summaryZh: '連結分子間作用力與液體巨觀性質，探討碳鏈與溫度對黏度的影響、離子液體特性，以及內聚力與附著力造成的彎月面與毛細高度。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c4-learn',
      practiceSectionId: 'ch11-c4-practice',
      flashcards: [
        {
          id: 'fc-viscosity',
          termZh: '黏度',
          termEn: 'Viscosity',
          definition: '液體抵抗流動的程度（單位 kg/(m·s)）。分子間作用力越強、分子鏈越長越容易纏結，黏度越高；溫度升高時黏度會下降。',
          example: '乙二醇因有兩個 –OH 基團形成多重氫鍵，黏度遠高於分子量相近的 1-丙醇。'
        },
        {
          id: 'fc-surface-capillary',
          termZh: '表面張力與毛細現象',
          termEn: 'Surface Tension & Capillary Action',
          definition: '表面張力是液體表面分子受淨向內拉力而傾向縮小表面積的性質；當液體與管壁的附著力大於液體內聚力時，液面在細管中上升並呈凹彎月面。',
          example: '水在玻璃細管中形成凹面並上升；水銀因金屬鍵內聚力遠大於附著力，在玻璃管中呈凸面並下降。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '關於液體黏度（Viscosity）的影響因素，下列哪一項敘述是「錯誤」的？',
          options: [
            { id: 'a', text: '對直鏈烷烴而言，碳鏈越長、越易纏結，黏度越高' },
            { id: 'b', text: '升高溫度會提高分子平均動能，使液體黏度下降' },
            { id: 'c', text: '分子間能形成多重氫鍵的液體，通常具有較高黏度' },
            { id: 'd', text: '所有室溫下的離子液體都因為靜電力強而完全不能流動' }
          ],
          correctId: 'd',
          explanation: '體積大且形狀不對稱的有機陽離子（例如 bmim⁺）搭配多原子陰離子難以緊密堆積成晶體，可形成室溫液態且具流動性的「離子液體」。其他三項皆符合黏度變化規律。'
        },
        {
          id: 'c4-q2',
          question: '在沒有重力干擾或體積很小的情況下，水滴傾向聚集成球形、且水黽能停留在水面上而不下沉，其微觀原因是？',
          options: [
            { id: 'a', text: '液體內部每個分子受到淨向外的推力' },
            { id: 'b', text: '液體表面分子上方缺乏液體分子，受到淨向內的拉力，使表面積趨於最小' },
            { id: 'c', text: '水與空氣之間的附著力大於水分子間的內聚力' },
            { id: 'd', text: '水分子表面的 O–H 共價鍵比內部更短' }
          ],
          correctId: 'b',
          explanation: '內部水分子受四面八方均勻吸引、合力為零；但表面水分子缺少上方鄰居，承受淨向內拉力而展現表面張力（水約 7.29 × 10⁻² J/m²），使液體自動縮小表面積而形成球狀水滴。'
        },
        {
          id: 'c4-q3',
          question: '將一根潔淨的玻璃細管垂直插入水中時，管內形成「凹彎月面」且液面上升；若改將玻璃細管插入水銀中，則形成「凸彎月面」且液面下降。此對比最適合如何解釋？',
          options: [
            { id: 'a', text: '水對玻璃的附著力＞水的內聚力；水銀的內聚力≫對玻璃的附著力' },
            { id: 'b', text: '水對玻璃的內聚力＞水的附著力；水銀對玻璃的附著力≫內聚力' },
            { id: 'c', text: '水銀的密度比水小，因此受地心引力影響較弱' },
            { id: 'd', text: '毛細現象只與管徑有關，與液體種類和管壁極性無關' }
          ],
          correctId: 'a',
          explanation: '極性玻璃壁（SiO₂）與水之間能形成強烈附著力（大於水分子內聚力），使水爬升形成凹面；水銀原子間具極強金屬鍵（內聚力遠大於與玻璃的附著力），故排斥管壁形成凸面並產生毛細下降。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '定量計算 · 毛細管液面上升與下降高度',
          question: '毛細管液面高度公式為 h = (2γ cos θ) / (ρ g r)，其中 g = 9.81 m/s²。(a) 計算 20 °C 純水（γ = 0.0729 N/m，ρ = 998 kg/m³，與潔淨玻璃接觸角 θ = 0°）在半徑 r = 0.50 mm 與 r = 0.25 mm 玻璃細管中的上升高度（mm）；(b) 若在 r = 0.50 mm 的玻璃管中改裝水銀（γ = 0.46 N/m，ρ = 13534 kg/m³，θ = 140°），求液面高度變化並說明物理意義。',
          solution: [
            '(a) 當 r = 0.50 mm = 5.0 × 10⁻⁴ m，且 cos 0° = 1：',
            'h = (2 × 0.0729 × 1) / (998 × 9.80665 × 5.0 × 10⁻⁴) = 0.1458 / 4.8935 = 0.02979 m ≈ 29.8 mm。',
            '由於 h 與半徑 r 成反比，當半徑減半為 r = 0.25 mm 時，上升高度倍增為 h ≈ 59.6 mm（約 6.0 cm）。',
            '(b) 水銀在 r = 0.50 mm 玻璃管中，cos 140° ≈ −0.7660：',
            'h = (2 × 0.46 × (−0.7660)) / (13534 × 9.80665 × 5.0 × 10⁻⁴) = −0.7048 / 66.362 = −0.01062 m ≈ −10.6 mm。',
            '負號代表水銀的金屬鍵內聚力遠勝於對玻璃的附著力（接觸角大於 90°），液面呈凸彎月面並比外部基準液面「下降」約 10.6 mm。'
          ]
        }
      ]
    },
    {
      slug: 'c5-heating-curve',
      badge: '11-5',
      groupId: 'liquid-properties-phase-energy',
      titleZh: '相變能量與加熱曲線',
      titleEn: 'Phase Changes & Heating Curves',
      summaryZh: '解讀加熱曲線的升溫斜線與等溫平台期，比較熔化焓、汽化焓與昇華焓的黑斯定律關係，並計算多區段總焓變。',
      estimatedMinutes: 8,
      learnSectionId: 'ch11-c5-learn',
      practiceSectionId: 'ch11-c5-practice',
      flashcards: [
        {
          id: 'c5-fc-1',
          termZh: '相變焓與黑斯定律',
          termEn: 'Enthalpies of Phase Change & Hess’s Law',
          definition: '熔化（ΔH_fus）、汽化（ΔH_vap）與昇華（ΔH_sub）皆為吸熱過程（ΔH > 0）；逆過程（凝固、凝結、凝華）則為等量放熱。依黑斯定律必滿足 ΔH_sub = ΔH_fus + ΔH_vap。',
          example: '水的 ΔH_fus ≈ 6 kJ/mol、ΔH_vap ≈ 41 kJ/mol，故 ΔH_sub ≈ 47 kJ/mol（在 0 °C 附近精確值約 51 kJ/mol）；且 ΔH_vap 遠大於 ΔH_fus。'
        },
        {
          id: 'c5-fc-2',
          termZh: '加熱曲線的斜線與平台',
          termEn: 'Sloped Regions vs. Plateaus on Heating Curves',
          definition: '斜線段代表單一相態升溫（q = m·C_s·ΔT），熱能提高分子平均動能；水平平台段代表兩相共存的等溫相變（q = n·ΔH），熱能全用於克服分子間吸引力以增加位能。',
          example: '以固定功率加熱冰塊至水蒸氣時，100 °C 的汽化平台（DE）遠長於 0 °C 的熔化平台（BC）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '將一塊冰持續以固定功率加熱，當溫度到達 0 °C 正在融化期間，溫度計讀數維持不變的原因為何？',
          options: [
            { id: 'a', text: '冰塊在此溫度完全停止吸收熱量' },
            { id: 'b', text: '加入的熱能全部用來打斷水分子內部的 O–H 共價鍵' },
            { id: 'c', text: '加入的熱能用來克服分子間吸引力以改變排列，而非增加平均動能' },
            { id: 'd', text: '水的比熱在 0 °C 時變為無窮小' }
          ],
          correctId: 'c',
          explanation: '溫度反映的是粒子平均動能。在相變平台期（熔化或汽化），吸收的熱能用於克服分子間作用力（提高位能），因此溫度保持恆定直到相變完成。'
        },
        {
          id: 'c5-q2',
          question: '對同一種純物質（例如水或丙酮）而言，為什麼莫耳汽化焓（ΔH_vap）總是「遠大於」莫耳熔化焓（ΔH_fus）？',
          options: [
            { id: 'a', text: '因為汽化發生在較高溫度，物質的分子量會增加' },
            { id: 'b', text: '因為熔化只需鬆動晶格讓分子滑動，而汽化須幾乎完全克服所有分子間吸引力' },
            { id: 'c', text: '因為液態水的比熱小於冰塊的比熱' },
            { id: 'd', text: '因為凝結是吸熱反應，所以 ΔH_vap 必須比較大' }
          ],
          correctId: 'b',
          explanation: '固態轉變為液態後分子仍然緊密接觸，僅破壞部分規則排列；而液態變為氣態必須讓分子彼此完全分離（拉開極大距離），因此所需的 ΔH_vap 遠大於 ΔH_fus。'
        },
        {
          id: 'c5-q3',
          question: '剛從游泳池走出來時，即使氣溫與池水相近仍會覺得明顯發冷，其最正確的熱化學解釋為何？',
          options: [
            { id: 'a', text: '皮膚表面的水蒸發屬放熱反應，會釋放冷能' },
            { id: 'b', text: '空氣與皮膚直接發生化學反應吸收熱量' },
            { id: 'c', text: '皮膚表面的水滴蒸發時需吸收汽化熱（ΔH_vap > 0），熱量由體表提供而造成降溫' },
            { id: 'd', text: '風吹使水分子的 ΔH_vap 變為負值' }
          ],
          correctId: 'c',
          explanation: '蒸發（汽化）是強吸熱過程。液態水變成水蒸氣時會從周圍的皮膚吸走大量汽化熱，導致體表溫度快速下降，也就是常見的蒸發冷卻效應。'
        }
      ],
      problems: [
        {
          id: 'prob-heating-water',
          label: '加熱曲線定量計算 · 冰轉水蒸氣總焓變',
          question: '在定壓 101.3 kPa 下，將 1.00 mol（18.0 g）初始溫度為 −25 °C 的冰塊，加熱轉換為 125 °C 的水蒸氣，總共需要吸收多少千焦（kJ）的熱量？（已知比熱：冰 2.03、液態水 4.18、水蒸氣 1.84 J/(g·K)；ΔH_fus = 6.01 kJ/mol，ΔH_vap = 40.67 kJ/mol）',
          solution: [
            '將整個過程拆解為 5 個連續區段並加總（應用黑斯定律）：',
            '1. 冰由 −25 °C 升溫至 0 °C（ΔT = 25 K）：q₁ = 18.0 g × 2.03 J/(g·K) × 25 K = 914 J = 0.91 kJ。',
            '2. 冰於 0 °C 等溫熔化：q₂ = 1.00 mol × 6.01 kJ/mol = 6.01 kJ。',
            '3. 液態水由 0 °C 升溫至 100 °C（ΔT = 100 K）：q₃ = 18.0 g × 4.18 J/(g·K) × 100 K = 7524 J = 7.52 kJ。',
            '4. 液態水於 100 °C 等溫汽化：q₄ = 1.00 mol × 40.67 kJ/mol = 40.67 kJ。',
            '5. 水蒸氣由 100 °C 升溫至 125 °C（ΔT = 25 K）：q₅ = 18.0 g × 1.84 J/(g·K) × 25 K = 828 J = 0.83 kJ。',
            '總吸收熱量 ΔH = 0.91 + 6.01 + 7.52 + 40.67 + 0.83 = 55.94 ≈ 56.0 kJ（其中汽化熱佔了超過 72%！）。'
          ]
        },
        {
          id: 'prob-evap-cooling',
          label: '蒸發冷卻應用 · 陶壺冷卻飲用水',
          question: '在炎熱乾燥地區，人們常利用多孔陶壺讓少量水分由壺壁蒸發來冷卻壺內飲用水。若蒸發 60 g 的水（該溫區汽化熱為 2.4 kJ/g），能將多少克的水由 35 °C 冷卻至 20 °C？（水的比熱為 4.18 J/(g·K)）',
          solution: [
            '1. 計算 60 g 水蒸發時從壺內吸走的總熱量：q_evap = 60 g × 2.4 kJ/g = 144 kJ = 1.44 × 10⁵ J。',
            '2. 設被冷卻的飲用水質量為 m（g），溫度下降 ΔT = 35 − 20 = 15 K，放出熱量 q_cool = m × 4.18 J/(g·K) × 15 K = 62.7 m（J）。',
            '3. 依能量守恆 q_cool = q_evap：62.7 m = 1.44 × 10⁵ → m ≈ 2.30 × 10³ g = 2.3 kg。',
            '結論：只要犧牲蒸發 60 g 的水，就足以把約 2.3 公升的飲用水降溫 15 °C！'
          ]
        }
      ]
    },
    {
      slug: 'c6-vapor-pressure',
      badge: '11-6',
      groupId: 'liquid-properties-phase-energy',
      titleZh: '蒸氣壓與克勞修斯–克拉佩龍',
      titleEn: 'Vapor Pressure & Clausius–Clapeyron Equation',
      summaryZh: '從動態平衡與表面分子動能分布理解蒸氣壓與沸騰條件，並熟練運用克勞修斯–克拉佩龍方程式求汽化焓或沸點。',
      estimatedMinutes: 8,
      learnSectionId: 'ch11-c6-learn',
      practiceSectionId: 'ch11-c6-practice',
      flashcards: [
        {
          id: 'fc-vapor-pressure',
          termZh: '蒸氣壓與正常沸點',
          termEn: 'Vapor Pressure & Normal Boiling Point',
          definition: '液體與其蒸氣在密閉空間達成動態平衡（蒸發速率＝凝結速率）時的蒸氣分壓。當蒸氣壓等於 101.3 kPa（1 atm）時的溫度稱為正常沸點。',
          example: '高山氣壓低於 101.3 kPa，水在不到 100 °C 就沸騰；壓力鍋則透過增壓提高水的沸點以加速烹煮。'
        },
        {
          id: 'c6-fc-2',
          termZh: '克勞修斯–克拉佩龍方程式',
          termEn: 'Clausius–Clapeyron Equation',
          definition: '描述蒸氣壓 P 與絕對溫度 T 之間的指數關係：ln P = −ΔH_vap / (RT) + C。以 ln P 對 1/T 作圖可得斜率為 −ΔH_vap / R 的直線；雙點形式為 ln(P₁/P₂) = −(ΔH_vap/R)(1/T₁ − 1/T₂)。',
          example: '已知液體在兩組溫壓下的數據，即可反推莫耳汽化焓 ΔH_vap（計算時 T 務必轉為 K，R = 8.314 J/(mol·K)）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '在高山露營煮水泡茶時，水明明已經劇烈沸騰，喝起來卻覺得不夠燙，最正確的化學解釋是？',
          options: [
            { id: 'a', text: '高山氣壓顯著低於 101.3 kPa，水在較低溫度時蒸氣壓即等於外界氣壓而沸騰' },
            { id: 'b', text: '高山氧氣稀薄，使水的氫鍵變弱' },
            { id: 'c', text: '高山空氣乾燥導致水完全不會達到沸點' },
            { id: 'd', text: '高山氣壓較低使水的沸點高於 100 °C' }
          ],
          correctId: 'a',
          explanation: '液體沸騰的條件是「蒸氣壓＝外界氣壓」。高山大氣壓較低（例如 84 kPa），水只需加熱到約 95 °C 蒸氣壓就足以抗衡大氣壓而沸騰。'
        },
        {
          id: 'c6-q2',
          question: '在相同溫度（例如 25 °C）下，乙醚（C₂H₅OC₂H₅）、乙醇（CH₃CH₂OH）、水（H₂O）與乙二醇（HOCH₂CH₂OH）四種液體的「平衡蒸氣壓」由大到小排序應為？',
          options: [
            { id: 'a', text: '乙二醇 > 水 > 乙醇 > 乙醚' },
            { id: 'b', text: '乙醚 > 乙醇 > 水 > 乙二醇' },
            { id: 'c', text: '水 > 乙醇 > 乙醚 > 乙二醇' },
            { id: 'd', text: '乙醇 > 乙醚 > 乙二醇 > 水' }
          ],
          correctId: 'b',
          explanation: '分子間作用力越弱，液體分子越容易逃逸成蒸氣，揮發性越高、平衡蒸氣壓越大。作用力強度：乙醚（無氫鍵）< 乙醇（單 –OH）< 水（強氫鍵網絡）< 乙二醇（雙 –OH 多重氫鍵），因此蒸氣壓順序完全相反。'
        },
        {
          id: 'c6-q3',
          question: '根據克勞修斯–克拉佩龍方程式，若將液體蒸氣壓的自然對數（ln P）對絕對溫度的倒數（1/T）作圖，所得直線的斜率等於什麼？',
          options: [
            { id: 'a', text: 'ΔH_vap / R' },
            { id: 'b', text: '−ΔH_vap / R' },
            { id: 'c', text: '−R / ΔH_vap' },
            { id: 'd', text: 'ΔH_vap × R' }
          ],
          correctId: 'b',
          explanation: '方程式 ln P = (−ΔH_vap / R)(1/T) + C 為標準直線方程式 y = mx + b，因此斜率 m = −ΔH_vap / R（為負值，汽化焓越大斜率越陡）。'
        }
      ],
      problems: [
        {
          id: 'prob-clausius-octane',
          label: 'Clausius–Clapeyron 方程式 · 辛烷汽化焓與正常沸點',
          question: '汽油主要成分之一辛烷（C₈H₁₈）在 25 °C 時的蒸氣壓為 1.86 kPa，在 75 °C 時的蒸氣壓為 19.3 kPa。請利用雙點克勞修斯–克拉佩龍方程式計算：(a) 辛烷的莫耳汽化焓 ΔH_vap（kJ/mol）；(b) 估算辛烷的正常沸點（101.3 kPa）。',
          solution: [
            '(a) 先將溫度轉換為絕對溫度：T₁ = 25 + 273.15 = 298.15 K，T₂ = 75 + 273.15 = 348.15 K。',
            '代入雙點方程式 ln(P₁ / P₂) = −(ΔH_vap / R)(1/T₁ − 1/T₂)：',
            '左側 ln(1.86 / 19.3) = ln(0.09637) = −2.3395。',
            '溫度倒數差 (1/298.15 − 1/348.15) = 0.0033540 − 0.0028723 = 4.817 × 10⁻⁴ K⁻¹。',
            '解得 ΔH_vap = (−8.314 J/(mol·K) × −2.3395) / (4.817 × 10⁻⁴ K⁻¹) = 40,380 J/mol ≈ 40.4 kJ/mol。',
            '(b) 令 P₂ = 101.3 kPa、P₁ = 19.3 kPa（T₁ = 348.15 K），代入求 T₂：',
            'ln(19.3 / 101.3) = −1.658 = −(40380 / 8.314)(1/348.15 − 1/T₂) → 1/T₂ = 0.0028723 − 0.0003414 = 0.002531 K⁻¹ → T₂ ≈ 395 K ≈ 122 °C（與實測值 125.7 °C 相當接近）。'
          ]
        }
      ]
    },
    {
      slug: 'c7-phase-diagram',
      badge: '11-7',
      groupId: 'phase-diagrams-liquid-crystals',
      titleZh: '相圖與超臨界流體',
      titleEn: 'Phase Diagrams & Supercritical Fluids',
      summaryZh: '判讀 H₂O、CO₂ 與 CH₄ 的 P–T 相圖，分析三相點、臨界點、熔化曲線斜率意義，並了解乾冰昇華、冷凍乾燥與超臨界萃取。',
      estimatedMinutes: 7,
      learnSectionId: 'ch11-c7-learn',
      practiceSectionId: 'ch11-c7-practice',
      flashcards: [
        {
          id: 'fc-triple-critical',
          termZh: '三相點、臨界點與超臨界流體',
          termEn: 'Triple Point, Critical Point & Supercritical Fluid',
          definition: '三相點是固、液、氣三態同時共存的唯一溫壓點；超過臨界溫度（T_c）與臨界壓力（P_c）後，氣液界線消失成為超臨界流體。',
          example: 'CO₂ 三相點壓力高達 517.8 kPa，故常壓乾冰只昇華不融化；超過 31.1 °C 與 7.40 MPa 即成超臨界 CO₂ 萃取溶劑。'
        },
        {
          id: 'c7-fc-2',
          termZh: '熔化曲線斜率與固液密度',
          termEn: 'Slope of Melting Curve & Density',
          definition: '絕大多數物質固態比液態緻密，熔化曲線呈正斜率（加壓提高熔點）。水是著名例外：冰的密度小於液態水，因此熔化曲線呈負斜率（向左傾斜），大幅加壓會降低熔點。',
          example: 'CO₂ 與 CH₄ 的熔化曲線皆向右傾（正斜率）；只有 H₂O 的熔化曲線向左傾（負斜率）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '為何固態二氧化碳（乾冰）在 101.3 kPa（一大氣壓）下加熱時會直接昇華成氣體，而不融化成液體？',
          options: [
            { id: 'a', text: 'CO₂ 的臨界溫度低於室溫' },
            { id: 'b', text: 'CO₂ 的熔化曲線呈負斜率' },
            { id: 'c', text: 'CO₂ 的三相點壓力（517.8 kPa）高於 101.3 kPa，常壓下液態不穩定' },
            { id: 'd', text: 'CO₂ 分子間具有極強的離子鍵' }
          ],
          correctId: 'c',
          explanation: '唯有壓力高於三相點壓力時，物質才會存在穩定的液態區。CO₂ 三相點在 517.8 kPa（約 5.1 atm），因此在常壓（101.3 kPa）加熱只會跨越昇華曲線由固態直接變氣態。'
        },
        {
          id: 'c7-q2',
          question: '在水的 P–T 相圖中，固–液熔化曲線微微向左傾斜（負斜率）。這項特徵直接對應下列哪一個物理事實？',
          options: [
            { id: 'a', text: '固態冰的密度小於液態水，因此大幅加壓會使冰的熔點略微下降' },
            { id: 'b', text: '固態冰的密度大於液態水，加壓會使冰更穩定' },
            { id: 'c', text: '水的蒸氣壓隨溫度升高而下降' },
            { id: 'd', text: '水在 101.3 kPa 下不會出現液態' }
          ],
          correctId: 'a',
          explanation: '加壓有利於體積較小（密度較大）的相態。由於液態水比冰緻密，增加壓力會促使冰融化，因此在相圖上固–液界線向左傾斜（負斜率）。'
        },
        {
          id: 'c7-q3',
          question: '食品工業常使用「冷凍乾燥」保存咖啡粉或蔬果。在水的相圖（三相點 0.01 °C、0.611 kPa）上，此製程必須在何種壓力條件下操作？',
          options: [
            { id: 'a', text: '壓力必須高於臨界壓力 22.06 MPa，使水變成超臨界流體' },
            { id: 'b', text: '壓力必須低於三相點壓力 0.611 kPa，使冰直接昇華為水蒸氣' },
            { id: 'c', text: '壓力必須維持在 101.3 kPa 並加熱至 100 °C' },
            { id: 'd', text: '壓力必須介於 10 kPa 與 50 kPa 之間，使冰先融化再蒸發' }
          ],
          correctId: 'b',
          explanation: '抽真空使壓力低於水的三相點（0.611 kPa）後，液態區不存在；稍微加溫時，食物中的冰會跨越昇華曲線直接昇華成水蒸氣，保留食物原有的多孔結構與風味。'
        }
      ],
      problems: [
        {
          id: 'prob-titan-methane',
          label: '相圖與行星化學 · 土衛六泰坦上的甲烷',
          question: '土星最大衛星泰坦（Titan）表面條件約為 T = −178 °C、P = 162 kPa。已知甲烷（CH₄）的三相點為 (−182.5 °C, 11.7 kPa)、臨界點為 (−82.6 °C, 4599 kPa)、正常沸點為 −161.5 °C。(a) 泰坦表面的甲烷應處於何種相態？(b) 若氣球由泰坦表面等溫上升（壓力大幅降低），甲烷會發生什麼相變？',
          solution: [
            '(a) 泰坦表面壓力 162 kPa 高於甲烷三相點（11.7 kPa）且高於一大氣壓；溫度 −178 °C 介於甲烷熔點（約 −182 °C）與該壓力下的沸點（略高於 −161.5 °C）之間，因此泰坦表面存在穩定的「液態」甲烷（形成甲烷湖泊與河流）。',
            '(b) 若等溫向上飛升使外界壓力持續下降，在相圖上相當於由液態區「垂直向下」移動，最終會跨越液–氣蒸氣壓曲線，使液態甲烷「汽化（蒸發）」成為氣態甲烷。'
          ]
        }
      ]
    },
    {
      slug: 'c8-liquid-crystal',
      badge: '11-8',
      groupId: 'phase-diagrams-liquid-crystals',
      titleZh: '液晶相態與 LCD 原理',
      titleEn: 'Liquid Crystals & LCD Operation',
      summaryZh: '辨識向列型、近晶 A/C 型與膽固醇型液晶的分子秩序，診斷適合形成液晶的分子結構特徵，並掌握 TN-LCD 的電場光閥機制。',
      estimatedMinutes: 6,
      learnSectionId: 'ch11-c8-learn',
      practiceSectionId: 'ch11-c8-practice',
      flashcards: [
        {
          id: 'fc-liquid-crystal',
          termZh: '液晶（向列型／近晶型／膽固醇型）',
          termEn: 'Liquid Crystals',
          definition: '由具剛性細長棒狀骨架與極性基團的分子所形成的中間相態，兼具液體流動性與固體部分方向／分層秩序，易受電場與溫度調控。',
          example: '扭轉向列型液晶（TN-LCD）在斷電時將偏振光旋轉 90° 呈亮態，通電拉直後阻擋光線呈暗態。'
        },
        {
          id: 'c8-fc-2',
          termZh: '液晶分子結構要件與澄清點',
          termEn: 'Structural Requirements & Clearing Point',
          definition: '典型液晶分子須具備：(1) 細長棒狀外型、(2) 苯環或雙鍵提供的剛性骨架、(3) 極性基團協助偶極對齊。當溫度升高超過「澄清點」時，液晶秩序瓦解成為清澈的等向性液體。',
          example: '剛性偶氮苯酯類可形成液晶；柔性高度支鏈烷烴或高熔點離子鹽則不易形成液晶相。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '相較於向列型（Nematic）液晶，近晶 A 型（Smectic A）液晶為何被視為「更有序」的相態？',
          options: [
            { id: 'a', text: '近晶 A 型分子呈現完全球形排列' },
            { id: 'b', text: '近晶 A 型分子不僅長軸平行對齊，末端還排列成整齊的層狀平面' },
            { id: 'c', text: '近晶 A 型分子完全失去流動性變成剛性晶體' },
            { id: 'd', text: '近晶 A 型只存在於高於澄清點的溫度' }
          ],
          correctId: 'b',
          explanation: '向列型液晶僅有長軸方向一致但末端錯開；近晶 A 型則同時具備長軸平行與「分層排列」兩種秩序，且分子長軸垂直於層平面。'
        },
        {
          id: 'c8-q2',
          question: '在常見的扭轉向列型液晶顯示器（TN-LCD）中，當兩片相互垂直的偏光片之間「施加電壓（通電）」時，該像素為何呈現暗態（黑色）？',
          options: [
            { id: 'a', text: '通電會將液晶分子燒毀變成不透明炭黑' },
            { id: 'b', text: '液晶分子順著電場拉直，不再將偏振光旋轉 90°，導致光線被後方偏光片擋住' },
            { id: 'c', text: '通電使液晶進入近晶型，並將光線旋轉 180°' },
            { id: 'd', text: '通電會關閉液晶背後的金屬電極導電性' }
          ],
          correctId: 'b',
          explanation: '斷電時向列型液晶自然扭轉 90°，可將通過垂直偏光片的光線轉為水平偏振光並穿透後方水平偏光片（亮態）；通電後極性棒狀分子順電場排齊、不再旋轉偏振方向，光線便被水平偏光片阻擋（暗態）。'
        },
        {
          id: 'c8-q3',
          question: '下列哪一種分子結構特徵最適合設計成為液晶材料？',
          options: [
            { id: 'a', text: '具高度支鏈且全為單鍵的非極性烷烴' },
            { id: 'b', text: '由極強離子鍵鎖定在三維晶格的無機鹽類' },
            { id: 'c', text: '具有細長棒狀剛性骨架（如苯環與雙鍵）及極性官能基的分子' },
            { id: 'd', text: '極小且對稱的球形單原子惰性氣體' }
          ],
          correctId: 'c',
          explanation: '細長棒狀與剛性結構（苯環、N=N 或 C=C 雙鍵）讓分子像筆桿般容易平行堆疊，極性基團則提供偶極–偶極吸引力並使其能對外加電場產生響應。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '材料設計與光電原理 · 液晶候選分子診斷與高溫失靈',
          question: '某團隊篩選三種分子作為顯示器液晶候選物：甲、3,3-二甲基戊烷（CH₃CH₂–C(CH₃)₂–CH₂CH₃）；乙、偶氮苯酯衍生物（CH₃CH₂–Ph–N=N–Ph–COOCH₃）；丙、苯乙酸鈉（Ph–CH₂–COO⁻ Na⁺）。(a) 哪一種最適合作為液晶材料？請說明另外兩種失敗的結構原因；(b) 若裝有乙物質的液晶螢幕放在烈日下暴曬而超過「澄清點」，螢幕會發生什麼變化？',
          solution: [
            '(a) 乙（偶氮苯酯衍生物）最適合。它同時具備液晶分子的三大要件：細長棒狀外型、芳香環與 N=N 雙鍵構成的剛性骨架，以及具極性的 –COOCH₃ 基團協助偶極–偶極對齊與電場響應。',
            '• 甲失敗原因：全為單鍵（過於柔性可自由旋轉）、高度支鏈化阻礙平行堆疊，且非極性缺乏對齊作用力。',
            '• 丙失敗原因：屬於離子鹽，離子鍵過強將粒子鎖死在三維晶格中，熔點極高且不具細長剛性棒狀特徵。',
            '(b) 當溫度高於澄清點時，分子熱動能徹底勝過維繫排列的微弱分子間作用力，液晶轉變為完全隨機取向的「等向性液體（Isotropic Liquid）」，失去旋轉光線偏振方向的能力。在 TN-LCD 的兩片垂直偏光片之間，光線無法通過而會導致螢幕局部變黑／失靈（降溫後秩序可恢復）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch11-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列關於「分子內化學鍵」與「分子間作用力」的跨概念比較，何者正確？',
      options: [
        { id: 'a', text: '把水煮沸時必須先打斷 H–O 共價鍵，產生獨立的 H 原子與 O 原子' },
        { id: 'b', text: '分子間作用力強度通常只有共價鍵的數個百分比，卻主導沸點、黏度與蒸氣壓' },
        { id: 'c', text: 'HCl 分子間的氫鍵強度約為 431 kJ/mol' },
        { id: 'd', text: '非極性分子之間不存在任何分子間作用力' }
      ],
      correctId: 'b',
      explanation: '沸騰、熔化與黏度變化只牽涉分子間作用力（如分散力、偶極力、氫鍵），不會破壞分子內的共價鍵；而所有原子與分子間都存在倫敦分散力。'
    },
    {
      id: 'rev-q2',
      question: '將 Ne、Ar、Kr、Xe 與 Cl₂、Br₂、I₂ 一起觀察，下列哪一項敘述「同時」結合了微觀作用力與巨觀現象？',
      options: [
        { id: 'a', text: '電子數越多，電子雲極化率越大、分散力越強，因此室溫下鹵素由氣態漸變為液態與固態' },
        { id: 'b', text: '鹵素因為原子半徑變大，偶極矩大幅增加，所以沸點升高' },
        { id: 'c', text: '鈍氣因為能形成離子鍵，所以沸點隨原子序下降' },
        { id: 'd', text: 'Cl₂ 在室溫是氣體是因為它的熱動能遠高於同溫度的 I₂' }
      ],
      correctId: 'a',
      explanation: '同溫下各物質平均熱動能相同；但隨著電子數增加，極化率與分散力增強，使鹵素在室溫呈現 Cl₂（氣）→ Br₂（液）→ I₂（固）的狀態遞變。'
    },
    {
      id: 'rev-q3',
      question: '綜合考慮各種作用力強度，下列四種物質的「正常沸點」由低到高排序何者正確？',
      options: [
        { id: 'a', text: 'NaCl < CH₃OH < H₂S < CH₄' },
        { id: 'b', text: 'CH₄ < H₂S < CH₃OH < NaCl' },
        { id: 'c', text: 'H₂S < CH₄ < NaCl < CH₃OH' },
        { id: 'd', text: 'CH₄ < CH₃OH < H₂S < NaCl' }
      ],
      correctId: 'b',
      explanation: 'CH₄ 為小分子非極性（僅微弱分散力）< H₂S 為弱極性無氫鍵（分散力＋偶極力）< CH₃OH 具 O–H 鍵可形成氫鍵 < NaCl 為離子晶體（強離子鍵），沸點依序遞增。'
    },
    {
      id: 'rev-q4',
      question: '比較 C₅H₁₂ 的兩種異構物（正戊烷、新戊烷）與分子量相近（約 74 u）的 1-丁醇（CH₃CH₂CH₂CH₂OH），沸點由高到低順序為何？',
      options: [
        { id: 'a', text: '1-丁醇 > 正戊烷 > 新戊烷' },
        { id: 'b', text: '正戊烷 > 新戊烷 > 1-丁醇' },
        { id: 'c', text: '新戊烷 > 正戊烷 > 1-丁醇' },
        { id: 'd', text: '1-丁醇 > 新戊烷 > 正戊烷' }
      ],
      correctId: 'a',
      explanation: '1-丁醇具 O–H 氫鍵，沸點遠高於兩者；正戊烷與新戊烷皆為非極性 C₅H₁₂，但細長鏈狀的正戊烷接觸表面積大、分散力強，故沸點高於近球形的新戊烷。'
    },
    {
      id: 'rev-q5',
      question: '雖然氟（F）的電負度高於氧（O），但在第 16、17 族氫化物中，H₂O 的沸點（373 K）卻明顯高於 HF（293 K），主要原因為何？',
      options: [
        { id: 'a', text: 'H₂O 的分子量（18 u）遠大於 HF（20 u）' },
        { id: 'b', text: '每個 H₂O 具有兩個 O–H 鍵與兩對孤對電子，平均可參與更多氫鍵形成立體網絡' },
        { id: 'c', text: 'HF 分子間無法形成氫鍵' },
        { id: 'd', text: 'H₂O 的 O–H 共價鍵比 H–F 共價鍵更強' }
      ],
      correctId: 'b',
      explanation: '水分子含 2 個氫原子與氧上 2 對孤對電子，能構築密集的三維四配位氫鍵網絡；而 HF 僅有 1 個氫原子，平均氫鍵數量受限於 H 的數目，因此整體沸點低於水。'
    },
    {
      id: 'rev-q6',
      question: '已知三種液體在室溫下的分子間作用力強度為：乙二醇（雙 –OH）> 乙醇（單 –OH）> 乙醚（無氫鍵）。下列關於其巨觀物理性質的預測，何者「全部正確」？',
      options: [
        { id: 'a', text: '黏度：乙二醇最高；平衡蒸氣壓：乙醚最高；正常沸點：乙二醇最高' },
        { id: 'b', text: '黏度：乙醚最高；平衡蒸氣壓：乙二醇最高；正常沸點：乙醚最高' },
        { id: 'c', text: '黏度：乙醇最高；平衡蒸氣壓：乙醇最高；表面張力：乙醚最高' },
        { id: 'd', text: '三者的黏度與蒸氣壓皆會隨溫度升高而同時增加' }
      ],
      correctId: 'a',
      explanation: '分子間作用力越強，黏度、表面張力與沸點越高，但分子越不易逃逸，因此平衡蒸氣壓（揮發性）越低。另外升溫會使黏度下降、蒸氣壓上升。'
    },
    {
      id: 'rev-q7',
      question: '某固體在定壓下的加熱曲線包含 AB（固體升溫）、BC（熔化平台）、CD（液體升溫）、DE（汽化平台）、EF（氣體升溫），且已知 ΔH_fus = 6 kJ/mol、ΔH_vap = 41 kJ/mol。下列敘述何者正確？',
      options: [
        { id: 'a', text: '該物質的昇華焓 ΔH_sub = 41 − 6 = 35 kJ/mol' },
        { id: 'b', text: '在 AB、CD、EF 三個區段中，加入的熱量主要用來增加粒子平均動能' },
        { id: 'c', text: 'BC 平台的長度應約為 DE 平台長度的 7 倍' },
        { id: 'd', text: 'DE 平台期內液體與氣體的質量比例保持不變' }
      ],
      correctId: 'b',
      explanation: '斜線段（AB、CD、EF）溫度升高，代表熱能提高分子平均動能。依黑斯定律 ΔH_sub = ΔH_fus + ΔH_vap = 47 kJ/mol；DE 平台長度約為 BC 的 7 倍，且期間液態逐漸減少、氣態逐漸增加。'
    },
    {
      id: 'rev-q8',
      question: '已知水的正常沸點為 100.0 °C（373.15 K，P₁ = 101.3 kPa），莫耳汽化焓 ΔH_vap = 40.67 kJ/mol。利用克勞修斯–克拉佩龍方程式估算，在 80.0 °C（353.15 K）時水的蒸氣壓最接近下列哪一個數值？（R = 8.314 J/(mol·K)）',
      options: [
        { id: 'a', text: '21.5 kPa' },
        { id: 'b', text: '48.2 kPa' },
        { id: 'c', text: '81.1 kPa' },
        { id: 'd', text: '154.0 kPa' }
      ],
      correctId: 'b',
      explanation: '代入 ln(P₂ / 101.3) = −(40670 / 8.3145) × (1/353.15 − 1/373.15) = −4891.5 × 1.5177 × 10⁻⁴ = −0.7424，得 P₂ = 101.3 × e^(−0.7424) ≈ 48.2 kPa。'
    },
    {
      id: 'rev-q9',
      question: '比較 H₂O 與 CO₂ 的相圖，在 101.3 kPa 的常壓環境下，分別將固態冰與乾冰緩慢加熱，兩者經歷的相變路徑差異為何？',
      options: [
        { id: 'a', text: '兩者都會先融化成液體再沸騰成氣體' },
        { id: 'b', text: '冰會經歷固→液→氣；乾冰因 101.3 kPa 低於三相點（517.8 kPa）而直接固→氣昇華' },
        { id: 'c', text: '冰會直接昇華；乾冰則會融化成液體' },
        { id: 'd', text: '兩者都會在室溫下直接進入超臨界流體區' }
      ],
      correctId: 'b',
      explanation: '水的三相點壓力僅 0.611 kPa（遠低於 101.3 kPa），故常壓加熱依序跨越熔化線與汽化線（固→液→氣）；CO₂ 的三相點壓力高達 517.8 kPa，常壓加熱只會跨越昇華線直接由固態變氣態。'
    },
    {
      id: 'rev-q10',
      question: '將某種棒狀極性液晶材料從室溫緩慢升溫，其分子排列與秩序的正確演變順序應為？',
      options: [
        { id: 'a', text: '等向性液體 → 向列型 → 近晶型 → 結晶固體' },
        { id: 'b', text: '結晶固體 → 近晶型（分層且平行）→ 向列型（僅長軸平行）→ 等向性液體（隨機）' },
        { id: 'c', text: '結晶固體 → 向列型 → 近晶型 → 超臨界流體' },
        { id: 'd', text: '近晶型 → 結晶固體 → 等向性液體 → 向列型' }
      ],
      correctId: 'b',
      explanation: '隨著溫度升高，熱動能依序破壞不同層級的分子間排列秩序：由三維有序的固體先失去晶格固定位置形成具層狀秩序的近晶型，再失去分層秩序變成僅方向一致的向列型，最後超過澄清點成為完全隨機的等向性液體。'
    }
  ]
}
