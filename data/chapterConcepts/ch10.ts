import type { ChapterConceptMap } from './types'

export const CH10_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 10,
  chapterKey: 'ch10',
  partLabel: 'Part III · States of Matter & Solutions · Chapter 10',
  titleZh: '氣體',
  subtitleEn: 'Gases',
  introStory:
    '從日常每一次深呼吸、高空氣象氣球升空、汽車安全氣囊瞬間充氣，到跨國高壓天然氣管線，氣體無所不在。由於常溫常壓下氣體分子彼此相距遙遠，不同氣體竟遵循著驚人一致的巨觀定律；本單元將帶你從壓力測量與三大基礎定律出發，建立理想氣體方程式與分壓計算，再潛入微觀的氣體動力論與真實氣體凡得瓦修正模型。',
  groups: [
    {
      id: 'gas-basics-laws',
      labelZh: '一、氣體性質與基礎定律',
      labelEn: 'Gas Properties & Basic Laws',
      descriptionZh: '理解氣體微觀空隙與蒸氣差異，學會氣壓計與 U 形管壓力計判讀，並掌握波以耳、查理與亞佛加厥三大基礎定律。',
      color: 'teal'
    },
    {
      id: 'ideal-gas-mixtures',
      labelZh: '二、理想氣體、計量與分壓',
      labelEn: 'Ideal Gas, Stoichiometry & Mixtures',
      descriptionZh: '熟練理想氣體方程式與聯合氣體定律，將氣體性質串聯密度、莫耳質量測定、化學計量及道耳頓分壓定律。',
      color: 'amber'
    },
    {
      id: 'kmt-real-gases',
      labelZh: '三、氣體動力論與真實氣體',
      labelEn: 'Kinetic Theory & Real Gases',
      descriptionZh: '從微觀角度解讀溫度與分子速率分布、格雷姆逸散與擴散定律、平均自由徑，並運用凡得瓦方程式修正真實氣體偏差。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-gas-characteristics',
      badge: '10-1',
      groupId: 'gas-basics-laws',
      titleZh: '氣體特性與微觀空隙',
      titleEn: 'Characteristics of Gases & Microscopic Space',
      summaryZh: '比較固、液、氣三態的可壓縮性、佔有體積比例與混溶行為，並區分氣體與蒸氣。',
      estimatedMinutes: 5,
      learnSectionId: 'ch10-c1-learn',
      practiceSectionId: 'ch10-c1-practice',
      flashcards: [
        {
          id: 'c1-fc-1',
          termZh: '氣體的可壓縮性與均勻混合',
          termEn: 'Compressibility & Homogeneous Mixing of Gases',
          definition: '常溫常壓下氣體分子僅佔容器體積約 0.1%，其餘約 99.9% 皆為空隙，因此極易壓縮，且任意兩種以上氣體皆能自發均勻混合。',
          example: '液態水與汽油互不相溶，但水蒸氣與汽油蒸氣在杯中上方空間會完全均勻混合。'
        },
        {
          id: 'c1-fc-2',
          termZh: '氣體（Gas）與蒸氣（Vapor）',
          termEn: 'Gas vs. Vapor',
          definition: '常溫常壓下原本即為氣態的物質稱為氣體；常溫常壓下原本為液態或固態、因蒸發或昇華而成為氣態的物質稱為蒸氣。',
          example: 'N₂、O₂、CO₂ 為氣體；H₂O(g)（水蒸氣）與汽油蒸氣則常稱為蒸氣。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '關於氣體與液體的物理性質比較，下列哪一項敘述是「錯誤」的？',
          options: [
            { id: 'a', text: '氣體的密度遠低於液體' },
            { id: 'b', text: '氣體的可壓縮性遠高於液體' },
            { id: 'c', text: '因為液態水與液態四氯化碳互不相溶，所以它們的蒸氣也無法均勻混合' },
            { id: 'd', text: '氣體佔有的體積取決於其容器的體積' }
          ],
          correctId: 'c',
          explanation: '任何兩種以上的氣體或蒸氣，無論其液態是否互溶，因為氣態分子相距極遠，皆會自發形成均勻混合物。'
        },
        {
          id: 'c1-q2',
          question: '在常溫常壓（約 25 °C、101.3 kPa）下，氣體分子本身所佔的體積大約佔整個容器體積的多少？',
          options: [
            { id: 'a', text: '約 0.1%（絕大部分為空隙）' },
            { id: 'b', text: '約 25%' },
            { id: 'c', text: '約 60%–65%' },
            { id: 'd', text: '約 70%–74%' }
          ],
          correctId: 'a',
          explanation: '氣體分子彼此相距極遠，分子本體僅佔總體積約 0.1%，約 99.9% 都是空隙；這也是氣體極易壓縮、密度極低且物理行為高度相似的根本原因。'
        },
        {
          id: 'c1-q3',
          question: '下列關於室溫下常見氣體與「蒸氣（Vapor）」的敘述，何者最正確？',
          options: [
            { id: 'a', text: '室溫下的氣體多半由高莫耳質量的金屬原子構成' },
            { id: 'b', text: '酒精在室溫下揮發成的氣態分子常稱為酒精蒸氣' },
            { id: 'c', text: '蒸氣因為來自液體，所以不可被壓縮' },
            { id: 'd', text: 'N₂ 與 O₂ 因為化學性質不同，因此無法用相同的物理氣體定律近似' }
          ],
          correctId: 'b',
          explanation: '常溫常壓下原本是液態或固態的物質，轉為氣態時常稱為「蒸氣」（如水蒸氣、乙醇蒸氣）。室溫氣體則幾乎全由低莫耳質量的非金屬分子組成。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 可壓縮性比較與微觀解釋實驗設計',
          question: '請設計一個使用兩支相同刻度無針頭針筒（一支裝入 20 mL 純水、一支裝入 20 mL 空氣）的簡易比較實驗，說明操作方式、預期觀察到的體積差異，並從微觀粒子距離與分子間作用力角度解釋兩種物質的行為反差。',
          solution: [
            '1. 實驗操作：將兩支針筒均排至 20 mL 刻度，用手指或橡膠塞完全封住針筒出口，在相同施力下緩慢向下推壓活塞，並記錄可壓縮的體積刻度與鬆手後的復原情形。',
            '2. 預期觀察：裝水的針筒活塞幾乎推不動，體積維持在 20 mL；裝空氣的針筒則可明顯下壓（例如壓縮至 10 mL），且鬆手後活塞會自動彈回接近 20 mL。',
            '3. 微觀解釋：液態水分子彼此緊密接觸（佔體積約 60%–65%），電子雲間強烈的排斥力使其幾乎不可壓縮；空氣分子在常溫常壓下僅佔總體積約 0.1%，約 99.9% 為空隙，外力能輕易縮小分子間距，而鬆手後高速運動的分子撞擊活塞將其推回原位。'
          ]
        }
      ]
    },
    {
      slug: 'c2-pressure-manometer',
      badge: '10-2',
      groupId: 'gas-basics-laws',
      titleZh: '壓力、氣壓計與壓力計',
      titleEn: 'Pressure, Barometer & Manometer',
      summaryZh: '熟練常見壓力單位換算，理解液柱靜水壓力 P = dhg，並能判讀托里切利氣壓計與開口式 U 形管壓力計。',
      estimatedMinutes: 6,
      learnSectionId: 'ch10-c2-learn',
      practiceSectionId: 'ch10-c2-practice',
      flashcards: [
        {
          id: 'ch10-fc-1',
          termZh: '標準大氣壓與壓力單位',
          termEn: 'Standard Atmospheric Pressure',
          definition: '海平面處能支撐 760 mm 高水銀柱的壓力；SI 單位為帕斯卡（1 Pa = 1 N/m²）。',
          example: '1 atm = 760 mm Hg = 760 torr = 101.325 kPa = 1.01325 bar ≈ 14.7 psi。'
        },
        {
          id: 'c2-fc-2',
          termZh: '開口式 U 形管壓力計判讀口訣',
          termEn: 'Open-End Manometer Rule',
          definition: '比較氣體端與開口端的液面高度差 Δh = h_open − h_gas；誰把水銀壓得比較低，誰的壓力就比較大。',
          example: '開口端較高時 P_gas = P_atm + |Δh|；氣體端較高時 P_gas = P_atm − |Δh|。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '若以開口式水銀 U 形管壓力計測量燒瓶內氣體壓力，已知當時大氣壓為 760 torr，且開口端水銀液面比燒瓶端高出 35 mm，則燒瓶內氣體壓力為何？',
          options: [
            { id: 'a', text: '725 torr' },
            { id: 'b', text: '760 torr' },
            { id: 'c', text: '795 torr' },
            { id: 'd', text: '35 torr' }
          ],
          correctId: 'c',
          explanation: '開口端液面較高代表燒瓶內氣體把水銀推向大氣端，因此氣體壓力大於大氣壓：P_gas = 760 + 35 = 795 torr。'
        },
        {
          id: 'c2-q2',
          question: '已知標準大氣壓 1 atm = 101.325 kPa = 760 torr。若某高壓容器的壓力為 1.50 atm，分別換算為 kPa 與 torr 應為何？',
          options: [
            { id: 'a', text: '67.55 kPa、507 torr' },
            { id: 'b', text: '151.99 kPa、1140 torr' },
            { id: 'c', text: '102.83 kPa、761.5 torr' },
            { id: 'd', text: '150.0 kPa、1500 torr' }
          ],
          correctId: 'b',
          explanation: '1.50 atm × 101.325 kPa/atm = 151.99 kPa；1.50 atm × 760 torr/atm = 1140 torr。'
        },
        {
          id: 'c2-q3',
          question: '在托里切利氣壓計實驗中，若將原本的水銀（密度 13.6 g/cm³）改換成純水（密度 1.00 g/cm³），在 1 atm 大氣壓下所需的玻璃管至少須高於多少公尺？',
          options: [
            { id: 'a', text: '0.76 m' },
            { id: 'b', text: '1.36 m' },
            { id: 'c', text: '約 10.3 m' },
            { id: 'd', text: '約 13.6 m' }
          ],
          correctId: 'c',
          explanation: '由靜水壓力平衡 P = d·h·g 可得 h = P/(dg) = 101,325 / (1000 × 9.81) ≈ 10.33 m，相當於超過三層樓高，這也是氣壓計選用高密度水銀的原因。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '應用題 · 液柱氣壓計高度與深海潛水總壓計算',
          question: '已知重力加速度 g = 9.81 m/s²、標準大氣壓為 101.3 kPa。(1) 若改用乙醇（密度 790 kg/m³）製作托里切利氣壓計，需要多高的乙醇液柱才能支撐 101.325 kPa？(2) 一名潛水員在海水（密度 1025 kg/m³）中下潛至 25.0 m 深處，水面氣壓為 101.3 kPa，其身體承受的總壓力為多少 kPa 與 atm？',
          solution: [
            '1. 乙醇氣壓計液柱高度：由 P = d·h·g 得 h = P / (d·g) = 101,325 Pa / (790 kg/m³ × 9.81 m/s²) = 13.07 m（比水柱 10.33 m 更高，因為乙醇密度比水小）。',
            '2. 25.0 m 深海的水柱壓力：P_water = d·h·g = 1025 × 25.0 × 9.81 = 251,381 Pa ≈ 251.4 kPa。',
            '3. 潛水員承受總壓：P_total = P_atm + P_water = 101.3 + 251.4 = 352.7 kPa。',
            '4. 換算為 atm：352.7 kPa / 101.325 kPa/atm ≈ 3.48 atm。'
          ]
        }
      ]
    },
    {
      slug: 'c3-gas-laws',
      badge: '10-3',
      groupId: 'gas-basics-laws',
      titleZh: '三大基礎氣體定律',
      titleEn: "Boyle's, Charles's & Avogadro's Laws",
      summaryZh: '操作可動活塞模擬波以耳定律（P–V）、查理定律（V–T 與絕對零度）及亞佛加厥定律（V–n）。',
      estimatedMinutes: 7,
      learnSectionId: 'ch10-c3-learn',
      practiceSectionId: 'ch10-c3-practice',
      flashcards: [
        {
          id: 'ch10-fc-2',
          termZh: '波以耳定律',
          termEn: "Boyle's Law",
          definition: '定溫、定莫耳數下，氣體的體積與壓力成反比（PV = 定值，P₁V₁ = P₂V₂）。',
          example: '吸氣時橫膈膜下降使肺部體積變大、壓力降低，外界空氣便自然壓入肺中。'
        },
        {
          id: 'ch10-fc-3',
          termZh: '查理定律與絕對零度',
          termEn: "Charles's Law & Absolute Zero",
          definition: '定壓、定莫耳數下，氣體體積與絕對溫度（Kelvin）成正比（V₁/T₁ = V₂/T₂）；外推體積為零處即為 0 K（−273.15 °C）。',
          example: '加熱熱氣球內空氣使其膨脹、密度降低而獲得升力。'
        },
        {
          id: 'c3-fc-3',
          termZh: '亞佛加厥定律',
          termEn: "Avogadro's Law",
          definition: '同溫同壓下，氣體體積與莫耳數成正比（V ∝ n）；相同體積的任何理想氣體皆含有相同數目的分子。',
          example: 'STP 下 1.00 mol He（4.0 g）與 1.00 mol N₂（28.0 g）雖然質量不同，但體積皆為 22.41 L。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '密閉可動活塞氣缸中裝有 25 °C 的理想氣體，下列哪一種操作會使氣體壓力「恰好變為原來的 2 倍」？',
          options: [
            { id: 'a', text: '定溫下將活塞拉起使體積變為原來的 2 倍' },
            { id: 'b', text: '定容下將氣體由 25 °C 加熱至 50 °C' },
            { id: 'c', text: '定溫下將活塞壓下使體積減半' },
            { id: 'd', text: '定溫定容下抽出容器內一半的氣體' }
          ],
          correctId: 'c',
          explanation: '依波以耳定律，定溫下體積減半會使壓力變為 2 倍。注意選項 (b) 從 25 °C 升至 50 °C 是 298 K → 323 K，絕對溫度僅增加約 8.4%，並非 2 倍！'
        },
        {
          id: 'c3-q2',
          question: '某氣球在定壓、20 °C 下體積為 3.00 L。若將其加熱至 100 °C（假設氣球可自由膨脹且不漏氣），最終體積最接近下列何者？',
          options: [
            { id: 'a', text: '15.0 L' },
            { id: 'b', text: '3.82 L' },
            { id: 'c', text: '2.36 L' },
            { id: 'd', text: '6.00 L' }
          ],
          correctId: 'b',
          explanation: '套用查理定律前務必換算為絕對溫度 K：T₁ = 20 + 273.15 = 293.15 K，T₂ = 100 + 273.15 = 373.15 K；V₂ = 3.00 × (373.15 / 293.15) = 3.82 L。'
        },
        {
          id: 'c3-q3',
          question: '在 STP（0 °C、101.325 kPa）條件下，兩個同體積的氣球分別裝滿氦氣（He, 4.00 g/mol）與氮氣（N₂, 28.01 g/mol）。下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩氣球內的氣體總質量相同' },
            { id: 'b', text: '氦氣球內的原子數是氮氣球內分子數的 7 倍' },
            { id: 'c', text: '兩氣球內的氣體莫耳數與粒子數完全相同' },
            { id: 'd', text: '氮氣球內體積是氦氣球的 7 倍' }
          ],
          correctId: 'c',
          explanation: '依亞佛加厥假說，同溫同壓下相同體積的任何理想氣體含有相同莫耳數與相同粒子數；差異僅在於總質量（N₂ 總質量約為 He 的 7 倍）。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '應用題 · 波以耳壓縮與查理加熱兩階段體積計算',
          question: '一密閉可動活塞氣缸內裝有一定量理想氣體，初始壓力 P₁ = 100 kPa、體積 V₁ = 6.00 L、溫度 T₁ = 27 °C。(1) 先維持定溫，將外加壓力增至 240 kPa，求壓縮後的體積 V₂。(2) 接著回到初始狀態（6.00 L、27 °C），改為定壓加熱至 127 °C，求加熱後的體積 V₃。',
          solution: [
            '1. 定溫壓縮（波以耳定律）：P₁V₁ = P₂V₂ ⇒ V₂ = (100 kPa × 6.00 L) / 240 kPa = 2.50 L。',
            '2. 溫度換算（查理定律必須使用 Kelvin）：T₁ = 27 + 273.15 = 300.15 K；T₃ = 127 + 273.15 = 400.15 K。',
            '3. 定壓加熱（查理定律）：V₁/T₁ = V₃/T₃ ⇒ V₃ = 6.00 L × (400.15 / 300.15) = 8.00 L。'
          ]
        }
      ]
    },
    {
      slug: 'c4-ideal-combined',
      badge: '10-4',
      groupId: 'ideal-gas-mixtures',
      titleZh: '理想氣體與聯合定律',
      titleEn: 'Ideal Gas Equation & Combined Gas Law',
      summaryZh: '整合三大定律得到 PV = nRT 與聯合氣體定律 P₁V₁/T₁ = P₂V₂/T₂，並熟練氣體常數 R 的單位配對。',
      estimatedMinutes: 7,
      learnSectionId: 'ch10-c4-learn',
      practiceSectionId: 'ch10-c4-practice',
      flashcards: [
        {
          id: 'ch10-fc-4',
          termZh: '理想氣體方程式與 STP',
          termEn: 'Ideal Gas Equation & STP',
          definition: '結合波以耳、查理與亞佛加厥定律得 PV = nRT；標準溫壓（STP）指 0 °C（273.15 K）與 101.325 kPa（1 atm）。',
          example: '任何 1.00 mol 理想氣體在 STP 下皆佔有 22.41 L（莫耳體積）。'
        },
        {
          id: 'c4-fc-2',
          termZh: '聯合氣體定律',
          termEn: 'Combined Gas Law',
          definition: '當密封系統的氣體莫耳數 n 固定不變時，P₁V₁ / T₁ = P₂V₂ / T₂（T 必須為絕對溫度 K）。',
          example: '可用於同時存在壓力與溫度變化的高空氣象氣球，或體積固定的噴霧罐受熱爆壓估算。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '在標準溫壓（STP：0 °C、101.325 kPa）下，2.00 mol 理想氣體所佔的體積為何？',
          options: [
            { id: 'a', text: '11.21 L' },
            { id: 'b', text: '22.41 L' },
            { id: 'c', text: '44.83 L' },
            { id: 'd', text: '48.93 L' }
          ],
          correctId: 'c',
          explanation: 'STP 下 1.00 mol 理想氣體莫耳體積為 22.41 L，故 2.00 mol 為 2.00 × 22.414 = 44.83 L（也可由 V = nRT/P = 2.00 × 8.314 × 273.15 / 101.325 算得）。'
        },
        {
          id: 'c4-q2',
          question: '一隻剛性（體積固定 0.50 L）的噴霧罐在 25 °C 時內部氣壓為 152 kPa。若誤丟入高溫焚化爐使溫度升至 450 °C，罐內壓力將暴增至約多少？（假設罐體尚未破裂）',
          options: [
            { id: 'a', text: '2736 kPa' },
            { id: 'b', text: '368.7 kPa' },
            { id: 'c', text: '152.0 kPa' },
            { id: 'd', text: '62.7 kPa' }
          ],
          correctId: 'b',
          explanation: '體積與莫耳數固定時 P₁/T₁ = P₂/T₂；T₁ = 298.15 K、T₂ = 723.15 K，故 P₂ = 152 × (723.15 / 298.15) ≈ 368.7 kPa（超過原壓力 2.4 倍），不可誤用 450/25！'
        },
        {
          id: 'c4-q3',
          question: '將 0.500 mol 理想氣體封入 10.0 L、27 °C（300.15 K）的鋼瓶中，已知 R = 8.314 L·kPa/(mol·K)。瓶內氣體壓力為何？',
          options: [
            { id: 'a', text: '11.2 kPa' },
            { id: 'b', text: '124.8 kPa' },
            { id: 'c', text: '249.5 kPa' },
            { id: 'd', text: '1.23 kPa' }
          ],
          correctId: 'b',
          explanation: '由 PV = nRT 得 P = nRT/V = (0.500 × 8.314 × 300.15) / 10.0 ≈ 124.8 kPa。注意計算時選用的 R 單位必須與 P、V 匹配。'
        }
      ],
      problems: [
        {
          id: 'c4-p1',
          label: '應用題 · 聯合氣體定律預測高空氣象氣球體積',
          question: '一個氣象觀測氣球在海平面（P₁ = 101.3 kPa、T₁ = 22 °C）充入體積為 6.00 L 的氦氣。氣球升至高空後，環境氣壓降至 P₂ = 45.6 kPa，溫度降至 T₂ = −21 °C。假設氣球不漏氣且可自由膨脹，請計算氣球在高空的體積 V₂，並說明為何氣球是膨脹而非收縮。',
          solution: [
            '1. 溫度換算為絕對溫度 K：T₁ = 22 + 273.15 = 295.15 K；T₂ = −21 + 273.15 = 252.15 K。',
            '2. 套用聯合氣體定律 P₁V₁/T₁ = P₂V₂/T₂，整理得 V₂ = (P₁V₁T₂) / (T₁P₂)。',
            '3. 代入數值：V₂ = (101.3 × 6.00 × 252.15) / (295.15 × 45.6) = 153,257 / 13,459 ≈ 11.4 L。',
            '4. 物理意義檢查：壓力降為原本的 45%（推動膨脹 2.22 倍），而絕對溫度僅降為原本的 85%（推動收縮 0.85 倍）；壓力降幅效應遠大於降溫效應，因此氣球整體顯著膨脹至 11.4 L。'
          ]
        }
      ]
    },
    {
      slug: 'c5-density-stoich',
      badge: '10-5',
      groupId: 'ideal-gas-mixtures',
      titleZh: '密度、莫耳質量與計量',
      titleEn: 'Gas Density, Molar Mass & Stoichiometry',
      summaryZh: '推導 d = Pℳ/(RT) 解釋氣體浮沉，運用抽真空燒瓶數據測定莫耳質量，並連結化學反應計量。',
      estimatedMinutes: 7,
      learnSectionId: 'ch10-c5-learn',
      practiceSectionId: 'ch10-c5-practice',
      flashcards: [
        {
          id: 'ch10-fc-5',
          termZh: '氣體密度與莫耳質量關係',
          termEn: 'Gas Density & Molar Mass',
          definition: '由 PV = nRT 推得 d = Pℳ/(RT) 與 ℳ = dRT/P，密度與壓力及莫耳質量成正比、與絕對溫度成反比。',
          example: 'CO₂（44 g/mol）比空氣（29 g/mol）重，故滅火器噴出的 CO₂ 會下沉覆蓋火源。'
        },
        {
          id: 'c5-fc-2',
          termZh: '氣體反應計量三步驟',
          termEn: 'Gas Stoichiometry Pipeline',
          definition: '先由 PV = nRT 求出氣體莫耳數，再利用平衡方程式係數比換算反應物莫耳數，最後乘以莫耳質量得到質量。',
          example: '汽車安全氣囊利用 2 NaN₃(s) → 2 Na(s) + 3 N₂(g) 精準估算所需疊氮化鈉克數。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '已知平均空氣的莫耳質量約為 28.97 g/mol。在同溫同壓下，下列哪一種氣體的密度最大，最容易下沉堆積在低處？',
          options: [
            { id: 'a', text: 'He（4.00 g/mol）' },
            { id: 'b', text: 'CH₄（16.04 g/mol）' },
            { id: 'c', text: 'N₂（28.01 g/mol）' },
            { id: 'd', text: 'CO₂（44.01 g/mol）' }
          ],
          correctId: 'd',
          explanation: '由 d = Pℳ/(RT) 可知，同溫同壓下氣體密度正比於莫耳質量 ℳ；CO₂（44.01 g/mol）遠重於空氣，故密度最大（STP 下約 1.96 g/L）且會下沉。'
        },
        {
          id: 'c5-q2',
          question: '在 STP（0 °C = 273.15 K、101.325 kPa）下，測得某未知氣體的密度為 1.96 g/L（R = 8.314 L·kPa/mol·K）。此氣體的莫耳質量最接近下列何者？',
          options: [
            { id: 'a', text: '16.0 g/mol' },
            { id: 'b', text: '28.0 g/mol' },
            { id: 'c', text: '32.0 g/mol' },
            { id: 'd', text: '44.0 g/mol' }
          ],
          correctId: 'd',
          explanation: '套用 ℳ = dRT/P = (1.96 × 8.314 × 273.15) / 101.325 ≈ 43.9 g/mol，最接近 CO₂（44.01 g/mol）。'
        },
        {
          id: 'c5-q3',
          question: '疊氮化鈉分解反應為 2 NaN₃(s) → 2 Na(s) + 3 N₂(g)。若 1.00 mol NaN₃ 完全分解，所產生的 N₂(g) 在 STP 下體積約為多少？',
          options: [
            { id: 'a', text: '14.9 L' },
            { id: 'b', text: '22.4 L' },
            { id: 'c', text: '33.6 L' },
            { id: 'd', text: '67.2 L' }
          ],
          correctId: 'c',
          explanation: '係數比為 2 mol NaN₃ : 3 mol N₂，故 1.00 mol NaN₃ 生成 1.50 mol N₂；在 STP 下體積為 1.50 × 22.414 ≈ 33.6 L。'
        }
      ],
      problems: [
        {
          id: 'ch10-p1',
          label: '題目 1 · 理想氣體與汽車安全氣囊計量',
          question: '汽車安全氣囊依靠疊氮化鈉急速分解產生氮氣：2 NaN₃(s) → 2 Na(s) + 3 N₂(g)。若氣囊容積為 36.0 L，需充入 116.5 kPa、26 °C 的 N₂(g)，至少需要分解多少克 NaN₃（莫耳質量 65.0 g/mol）？',
          solution: [
            '1. 先將溫度換算為絕對溫度：T = 26 + 273.15 = 299.15 K。',
            '2. 由理想氣體方程式求所需 N₂ 莫耳數（使用 R = 8.314 L·kPa/mol·K）：n(N₂) = PV / RT = (116.5 × 36.0) / (8.314 × 299.15) = 1.69 mol N₂。',
            '3. 依平衡方程式係數比（2 mol NaN₃ : 3 mol N₂）：n(NaN₃) = 1.69 × (2 / 3) = 1.12 mol NaN₃。',
            '4. 換算成質量：m(NaN₃) = 1.12 mol × 65.0 g/mol ≈ 73 g NaN₃。'
          ]
        }
      ]
    },
    {
      slug: 'c6-dalton-partial',
      badge: '10-6',
      groupId: 'ideal-gas-mixtures',
      titleZh: '混合氣體與道耳頓分壓',
      titleEn: "Dalton's Law & Partial Pressures",
      summaryZh: '運用道耳頓分壓定律、莫耳分率與雙球連通混合計算分壓，並學會排水集氣法扣除飽和水蒸氣壓。',
      estimatedMinutes: 6,
      learnSectionId: 'ch10-c6-learn',
      practiceSectionId: 'ch10-c6-practice',
      flashcards: [
        {
          id: 'ch10-fc-6',
          termZh: '道耳頓分壓定律與莫耳分率',
          termEn: "Dalton's Law & Mole Fraction",
          definition: '混合氣體總壓等於各成分分壓之和（Pₜ = P₁ + P₂ + …），且每種氣體的分壓等於其莫耳分率乘以總壓（Pᵢ = XᵢPₜ）。',
          example: '乾燥空氣中 N₂ 莫耳分率為 0.78，故在 101.3 kPa 下 N₂ 分壓為 79.0 kPa。'
        },
        {
          id: 'c6-fc-2',
          termZh: '排水集氣法校正',
          termEn: 'Collecting Gas Over Water',
          definition: '以排水集氣法收集難溶於水的氣體時，集氣瓶內總壓包含乾燥氣體分壓與該溫度下的飽和水蒸氣壓：P_total = P_gas + P_H₂O。',
          example: '帶入 PV = nRT 計算收集氣體莫耳數前，務必先扣除 P_H₂O。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '乾燥空氣的莫耳組成約為 78% N₂、21% O₂ 與 1% Ar。若當時大氣總壓為 100.0 kPa，則 O₂ 的分壓為何？',
          options: [
            { id: 'a', text: '78.0 kPa' },
            { id: 'b', text: '21.0 kPa' },
            { id: 'c', text: '1.0 kPa' },
            { id: 'd', text: '100.0 kPa' }
          ],
          correctId: 'b',
          explanation: '依 Pᵢ = XᵢPₜ，O₂ 的莫耳分率 X(O₂) = 0.21，故 P(O₂) = 0.21 × 100.0 kPa = 21.0 kPa。'
        },
        {
          id: 'c6-q2',
          question: '兩個定溫玻璃球由細管閥門隔開：左球容積 2.0 L、裝有 100 kPa 的 N₂；右球容積 3.0 L、裝有 200 kPa 的 O₂。打開閥門待氣體充分均勻混合後，系統總壓為何？（忽略細管體積）',
          options: [
            { id: 'a', text: '150 kPa' },
            { id: 'b', text: '160 kPa' },
            { id: 'c', text: '300 kPa' },
            { id: 'd', text: '140 kPa' }
          ],
          correctId: 'b',
          explanation: '總體積 Vₜ = 2.0 + 3.0 = 5.0 L。由波以耳定律分別求混合後分壓：P(N₂) = 100 × 2.0 / 5.0 = 40 kPa；P(O₂) = 200 × 3.0 / 5.0 = 120 kPa；故 Pₜ = 40 + 120 = 160 kPa。'
        },
        {
          id: 'c6-q3',
          question: '在 23 °C 下以排水集氣法收集 H₂(g)，調整內外水面等高後測得大氣總壓為 100.4 kPa。已知 23 °C 時飽和水蒸氣壓為 2.8 kPa，則乾燥 H₂ 的分壓為何？',
          options: [
            { id: 'a', text: '103.2 kPa' },
            { id: 'b', text: '100.4 kPa' },
            { id: 'c', text: '97.6 kPa' },
            { id: 'd', text: '2.8 kPa' }
          ],
          correctId: 'c',
          explanation: '集氣瓶內總壓等於乾燥氣體與水蒸氣分壓之和，故 P(H₂) = P_total − P(H₂O) = 100.4 − 2.8 = 97.6 kPa。'
        }
      ],
      problems: [
        {
          id: 'ch10-p2',
          label: '題目 2 · 道耳頓分壓定律與混合氣體',
          question: '將 6.00 g O₂（32.0 g/mol）與 9.00 g CH₄（16.0 g/mol）同時裝入 15.0 L、0 °C（273.15 K）的密閉容器中。請求出兩種氣體各自的分壓（kPa）與容器總壓。',
          solution: [
            '1. 分別求出兩氣體的莫耳數：n(O₂) = 6.00 / 32.0 = 0.1875 mol；n(CH₄) = 9.00 / 16.0 = 0.5625 mol。',
            '2. 計算 O₂ 分壓：P(O₂) = nRT / V = (0.1875 × 8.314 × 273.15) / 15.0 = 28.4 kPa。',
            '3. 計算 CH₄ 分壓：P(CH₄) = (0.5625 × 8.314 × 273.15) / 15.0 = 85.2 kPa。',
            '4. 依道耳頓分壓定律求總壓：P_total = 28.4 + 85.2 = 113.6 kPa。'
          ]
        }
      ]
    },
    {
      slug: 'c7-kmt-speed',
      badge: '10-7',
      groupId: 'kmt-real-gases',
      titleZh: '氣體動力論與速率分布',
      titleEn: 'Kinetic-Molecular Theory & Molecular Speeds',
      summaryZh: '理解氣體動力論五大假設、平均動能只與絕對溫度相關，以及馬克士威–波茲曼速率分布與 u_rms 計算。',
      estimatedMinutes: 7,
      learnSectionId: 'ch10-c7-learn',
      practiceSectionId: 'ch10-c7-practice',
      flashcards: [
        {
          id: 'ch10-fc-7',
          termZh: '方均根速率與氣體動力論',
          termEn: 'Root-Mean-Square Speed (u_rms)',
          definition: '具備整體平均動能之分子的速率 u_rms = √(3RT/ℳ)；同溫下所有氣體平均動能相同，但質量越輕跑得越快。',
          example: '25 °C 下 N₂ 的 u_rms 約為 515 m/s，而較輕的 He 則高達約 1363 m/s。'
        },
        {
          id: 'c7-fc-2',
          termZh: '馬克士威–波茲曼三種特徵速率',
          termEn: 'u_mp < u_av < u_rms',
          definition: '氣體分子的速率呈右偏鐘形分布，三種特徵速率永遠滿足 u_mp（最可能）< u_av（平均）< u_rms（方均根）；升高溫度會使曲線峰值下降並向右展寬。',
          example: '計算 u_rms = √(3RT/ℳ) 時，R 須用 8.314 J/(mol·K)，ℳ 須換算為 kg/mol。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '在 25 °C 時，兩個同體積鋼瓶分別裝有 1.0 mol 丙烷（C₃H₈, 44 g/mol）與 2.0 mol 甲烷（CH₄, 16 g/mol）。下列敘述何者正確？',
          options: [
            { id: 'a', text: '兩瓶氣體分子具有相同的方均根速率 u_rms' },
            { id: 'b', text: '兩瓶氣體分子具有相同的平均動能' },
            { id: 'c', text: '兩瓶內的氣體壓力完全相同' },
            { id: 'd', text: '丙烷分子比甲烷分子運動得更快' }
          ],
          correctId: 'b',
          explanation: '依氣體動力論，分子的平均動能只取決於絕對溫度；兩瓶同為 25 °C，因此平均動能相同。較輕的 CH₄ 速率較快，且莫耳數較多故壓力較大。'
        },
        {
          id: 'c7-q2',
          question: '若將某密封容器中的 N₂ 氣體的絕對溫度從 300 K 升高至 1200 K（變為原來的 4 倍），則其分子的方均根速率 u_rms 會如何變化？',
          options: [
            { id: 'a', text: '維持不變' },
            { id: 'b', text: '變為原來的 2 倍' },
            { id: 'c', text: '變為原來的 4 倍' },
            { id: 'd', text: '變為原來的 16 倍' }
          ],
          correctId: 'b',
          explanation: '由 u_rms = √(3RT/ℳ) 可知，u_rms 與絕對溫度的平方根成正比；溫度變為 4 倍時，u_rms 變為 √4 = 2 倍。'
        },
        {
          id: 'c7-q3',
          question: '同溫下比較氦氣（He, 4.0 g/mol）與氧氣（O₂, 32.0 g/mol）的分子速率分布曲線，下列敘述何者正確？',
          options: [
            { id: 'a', text: 'He 的 u_rms 約為 O₂ 的 2.83 倍，且曲線峰值較低、分布較寬' },
            { id: 'b', text: 'He 的 u_rms 約為 O₂ 的 8 倍，且曲線峰值較高、分布較窄' },
            { id: 'c', text: 'O₂ 較重，因此 O₂ 的分布曲線會比 He 更向右延伸' },
            { id: 'd', text: '兩種氣體的 u_mp、u_av 與 u_rms 大小順序為 u_rms < u_av < u_mp' }
          ],
          correctId: 'a',
          explanation: 'u_rms(He)/u_rms(O₂) = √(32.0/4.0) = √8 ≈ 2.83。較輕分子平均速率較高，因此分布曲線向右展寬、峰值相對降低；且永遠滿足 u_mp < u_av < u_rms。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '應用題 · 同溫下 N₂ 與 He 的平均動能與 u_rms 計算',
          question: '在 25 °C（298.15 K）時，請分別計算 N₂（28.014 g/mol）與 He（4.003 g/mol）的：(1) 莫耳平均動能 E_k（kJ/mol）；(2) 方均根速率 u_rms（m/s），已知 R = 8.314 J/(mol·K)，並求出 u_rms(He) / u_rms(N₂) 比值。',
          solution: [
            '1. 莫耳平均動能（只取決於絕對溫度）：E_k = (3/2)RT = 1.5 × 8.314 × 298.15 = 3718 J/mol ≈ 3.72 kJ/mol；N₂ 與 He 的平均動能完全相同。',
            '2. 莫耳質量須換算為 SI 單位 kg/mol：ℳ(N₂) = 0.028014 kg/mol，ℳ(He) = 0.004003 kg/mol。',
            '3. N₂ 方均根速率：u_rms(N₂) = √(3 × 8.314 × 298.15 / 0.028014) ≈ 515 m/s。',
            '4. He 方均根速率：u_rms(He) = √(3 × 8.314 × 298.15 / 0.004003) ≈ 1363 m/s。',
            '5. 速率比值：1363 / 515 ≈ 2.65（等同 √(28.014/4.003) = 2.65），顯示較輕的氦原子移動速度遠快於氮分子。'
          ]
        }
      ]
    },
    {
      slug: 'c8-effusion-diffusion',
      badge: '10-8',
      groupId: 'kmt-real-gases',
      titleZh: '逸散、擴散與平均自由徑',
      titleEn: "Effusion, Diffusion, Graham's Law & Mean Free Path",
      summaryZh: '比較逸散與擴散，應用格雷姆定律計算速率比或反推未知氣體，並解釋平均自由徑為何拖慢擴散。',
      estimatedMinutes: 6,
      learnSectionId: 'ch10-c8-learn',
      practiceSectionId: 'ch10-c8-practice',
      flashcards: [
        {
          id: 'ch10-fc-8',
          termZh: '格雷姆逸散定律與平均自由徑',
          termEn: "Graham's Law & Mean Free Path",
          definition: '氣體經針孔逸散的速率與莫耳質量平方根成反比（r₁/r₂ = √(ℳ₂/ℳ₁)）；平均自由徑則是分子連續兩次碰撞間的平均直線距離。',
          example: '氦氣球比氬氣球更快消氣；海平面空氣平均自由徑僅約 60 nm，故擴散比分子速率慢得多。'
        },
        {
          id: 'c8-fc-2',
          termZh: '逸散（Effusion）vs. 擴散（Diffusion）',
          termEn: 'Effusion vs. Diffusion',
          definition: '逸散是氣體經由容器上的微小針孔逃逸到真空或低壓空間；擴散是氣體分子在另一種氣體中不斷碰撞並均勻散開的過程。',
          example: '氣體分子雖以數百 m/s 移動，但因頻繁碰撞改變方向，使香水味需數分鐘才飄散至整個房間。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '一支長 100 cm 的玻璃管兩端同時通入 HCl(g)（36.5 g/mol）與 NH₃(g)（17.0 g/mol），兩者相遇會生成白色 NH₄Cl(s) 煙環。請問白色煙環會出現在何處？',
          options: [
            { id: 'a', text: '剛好在玻璃管正中央（50 cm 處）' },
            { id: 'b', text: '靠近 HCl 端（約 41 cm 處）' },
            { id: 'c', text: '靠近 NH₃ 端（約 59 cm 處）' },
            { id: 'd', text: '整個玻璃管均勻同時出現' }
          ],
          correctId: 'b',
          explanation: '依格雷姆定律，較輕的 NH₃ 擴散速率約為 HCl 的 √(36.5/17.0) ≈ 1.46 倍，因此 NH₃ 走得更遠，煙環會偏向較重的 HCl 一側形成。'
        },
        {
          id: 'c8-q2',
          question: '兩個完全相同的乳膠氣球分別充入同溫同壓的氦氣（He, 4.00 g/mol）與氬氣（Ar, 39.95 g/mol）。氦氣球透過微小孔洞逸散消氣的速率約為氬氣球的幾倍？',
          options: [
            { id: 'a', text: '約 1.0 倍（一樣快）' },
            { id: 'b', text: '約 3.16 倍' },
            { id: 'c', text: '約 10.0 倍' },
            { id: 'd', text: '約 0.32 倍（較慢）' }
          ],
          correctId: 'b',
          explanation: '依格雷姆逸散定律：r(He)/r(Ar) = √(ℳ(Ar)/ℳ(He)) = √(39.95/4.003) ≈ 3.16 倍。'
        },
        {
          id: 'c8-q3',
          question: '關於氣體分子的「平均自由徑（Mean Free Path, λ）」，下列敘述何者正確？',
          options: [
            { id: 'a', text: '環境壓力越低（空氣越稀薄），平均自由徑越大' },
            { id: 'b', text: '壓力升高時，分子彼此更遠，因此平均自由徑變長' },
            { id: 'c', text: '海平面空氣分子每秒約只碰撞 1 次，所以擴散極慢' },
            { id: 'd', text: '香水在空氣中擴散的速度等於分子的方均根速率' }
          ],
          correctId: 'a',
          explanation: '平均自由徑與壓力成反比（分子越稀薄越不易撞到鄰居）。海平面處空氣分子平均自由徑僅約 60–70 nm、每秒碰撞約 10¹⁰ 次，故擴散遠慢於分子瞬時速率。'
        }
      ],
      problems: [
        {
          id: 'ch10-p3',
          label: '題目 3 · 格雷姆定律反推未知氣體',
          question: '某種由同核雙原子分子構成的未知氣體，在相同溫度與壓力下透過針孔的逸散速率為 O₂（32.0 g/mol）的 0.355 倍。請求出此未知氣體的莫耳質量並鑑定其分子式。',
          solution: [
            '1. 套用格雷姆逸散定律：r_x / r(O₂) = √(ℳ(O₂) / ℳ_x) = 0.355。',
            '2. 兩邊平方：32.0 / ℳ_x = (0.355)² = 0.1260。',
            '3. 解出未知氣體莫耳質量：ℳ_x = 32.0 / 0.1260 = 254 g/mol。',
            '4. 因為該氣體為同核雙原子分子，單一原子量為 254 / 2 = 127 g/mol，查週期表可知該氣體為碘蒸氣 I₂(g)。'
          ]
        }
      ]
    },
    {
      slug: 'c9-real-gases',
      badge: '10-9',
      groupId: 'kmt-real-gases',
      titleZh: '真實氣體與凡得瓦修正',
      titleEn: 'Real Gases & van der Waals Equation',
      summaryZh: '解讀壓縮因子 Z = PV/(nRT) 曲線，理解分子間吸引力 a 與排除體積 b 的影響並計算凡得瓦壓力。',
      estimatedMinutes: 7,
      learnSectionId: 'ch10-c9-learn',
      practiceSectionId: 'ch10-c9-practice',
      flashcards: [
        {
          id: 'ch10-fc-9',
          termZh: '凡得瓦方程式',
          termEn: 'van der Waals Equation',
          definition: '(P + n²a/V²)(V − nb) = nRT；常數 a 修正分子間吸引力造成的壓力下降，常數 b 修正分子自身佔有的有限體積。',
          example: '真實氣體在「高壓、低溫」下最容易偏離理想氣體行為；高溫低壓下則最接近理想。'
        },
        {
          id: 'c9-fc-2',
          termZh: '壓縮因子 Z = PV / (nRT)',
          termEn: 'Compressibility Factor (Z)',
          definition: '理想氣體恆有 Z = 1；真實氣體若 Z < 1 代表分子間吸引力佔主導（壓力低於理想值），若 Z > 1 則代表分子自身體積排斥佔主導（壓力高於理想值）。',
          example: '中壓下 CO₂ 的 Z 值會明顯低於 1；極高壓下所有氣體因體積空間受限，Z 都會升至 1 以上。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '在下列哪一組溫度與壓力條件下，氫氣（H₂）最容易顯著偏離理想氣體行為？',
          options: [
            { id: 'a', text: '70 K、101.3 kPa' },
            { id: 'b', text: '70 K、506.6 kPa' },
            { id: 'c', text: '350 K、101.3 kPa' },
            { id: 'd', text: '350 K、202.7 kPa' }
          ],
          correctId: 'b',
          explanation: '真實氣體在「低溫、高壓」下偏離理想行為最劇烈：高壓使分子間距縮小（分子體積不可忽略），低溫使分子動能下降而更易受分子間吸引力牽制。'
        },
        {
          id: 'c9-q2',
          question: '當某真實氣體在特定條件下的壓縮因子 Z = PV/(nRT) 小於 1（例如 Z = 0.72）時，下列推論何者正確？',
          options: [
            { id: 'a', text: '該氣體完全遵守理想氣體方程式' },
            { id: 'b', text: '分子間吸引力佔主導，使實際壓力低於理想氣體預測值' },
            { id: 'c', text: '分子自身佔有的有限體積佔主導，使實際壓力高於理想預測值' },
            { id: 'd', text: '升高溫度會讓分子間吸引力顯著增強' }
          ],
          correctId: 'b',
          explanation: 'Z < 1 表示真實氣體的 PV 值（或壓力）低於理想預測值，主因是分子間吸引力拉扯即將撞牆的分子，使撞擊力道減弱。'
        },
        {
          id: 'c9-q3',
          question: '比較 He（a = 3.46, b = 0.0237）與 CCl₄（a = 2067, b = 0.1383）的凡得瓦常數（單位：a 為 L²·kPa/mol²、b 為 L/mol），下列哪一項解讀最合理？',
          options: [
            { id: 'a', text: 'He 分子體積較大，且分子間吸引力遠強於 CCl₄' },
            { id: 'b', text: 'CCl₄ 分子較大且分子間吸引力遠強於 He，因此更容易液化並偏離理想行為' },
            { id: 'c', text: '凡得瓦常數 a 修正分子自身體積，b 修正分子間吸引力' },
            { id: 'd', text: '常數 a 越大代表氣體越接近理想氣體' }
          ],
          correctId: 'b',
          explanation: '凡得瓦常數 a 反映分子間吸引力強度，b 反映分子自身體積大小。CCl₄ 的 a 與 b 遠大於 He，顯示其分子大、分子間作用力強，較易偏離理想行為。'
        }
      ],
      problems: [
        {
          id: 'ch10-p4',
          label: '題目 4 · 凡得瓦方程式與真實氣體偏差',
          question: '將 10.00 mol Cl₂(g) 裝入 22.41 L、0.0 °C（273.15 K）的鋼瓶中。已知 Cl₂ 的凡得瓦常數 a = 658 L²·kPa/mol²、b = 0.0562 L/mol。請分別計算理想氣體預測壓力與凡得瓦修正壓力，並說明哪一項效應佔主導。',
          solution: [
            '1. 理想氣體預測壓力：P_ideal = nRT / V = (10.00 × 8.314 × 273.15) / 22.41 = 1013.4 kPa。',
            '2. 體積排除項：nRT / (V − nb) = (10.00 × 8.314 × 273.15) / (22.41 − 10.00 × 0.0562) = 1039.5 kPa（比理想值高 26.1 kPa）。',
            '3. 分子間引力減壓項：n²a / V² = (100 × 658) / (22.41)² = 131.0 kPa。',
            '4. 凡得瓦真實壓力：P_real = 1039.5 − 131.0 = 908.5 kPa。由於引力減壓項（−131.0 kPa）大於體積增壓項（+26.1 kPa），分子間吸引力佔主導，使真實壓力低於理想預測值約 10.4%。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch10-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '加熱碳酸鈣 CaCO₃(s) → CaO(s) + CO₂(g) 產生 0.010 mol CO₂(g)。若於 100.0 kPa、300.0 K 下收集（R = 8.314 L·kPa/mol·K），該 CO₂ 氣體的體積約為何？',
      options: [
        { id: 'a', text: '0.025 L' },
        { id: 'b', text: '0.249 L' },
        { id: 'c', text: '2.49 L' },
        { id: 'd', text: '22.4 L' }
      ],
      correctId: 'b',
      explanation: '由 PV = nRT 得 V = nRT/P = (0.010 × 8.314 × 300.0) / 100.0 ≈ 0.249 L（約 249 mL）。'
    },
    {
      id: 'rev-q2',
      question: '下列哪一組氣體性質與微觀原因的配對「錯誤」？',
      options: [
        { id: 'a', text: '氣體易於壓縮 ↔ 分子本體僅佔容器體積約 0.1%' },
        { id: 'b', text: '同溫下所有氣體平均動能相同 ↔ 氣體動力論指出 E_k = (3/2)RT' },
        { id: 'c', text: '室溫下分子每秒飛數百公尺但擴散緩慢 ↔ 平均自由徑極短且碰撞頻繁' },
        { id: 'd', text: '高壓低溫下真實氣體更接近理想氣體 ↔ 分子間距縮小可消除吸引力' }
      ],
      correctId: 'd',
      explanation: '真實氣體是在「高溫、低壓」下最接近理想氣體行為；高壓低溫反而會強化分子間吸引力與分子體積排斥，造成最劇烈的偏離。'
    },
    {
      id: 'rev-q3',
      question: '某未知氣體在相同溫度與壓力下透過針孔的逸散速率恰好為 O₂（32.0 g/mol）的 2.00 倍。此未知氣體的莫耳質量為何？',
      options: [
        { id: 'a', text: '4.0 g/mol' },
        { id: 'b', text: '8.0 g/mol' },
        { id: 'c', text: '16.0 g/mol' },
        { id: 'd', text: '64.0 g/mol' }
      ],
      correctId: 'b',
      explanation: '依格雷姆定律 r_x / r(O₂) = √(32.0 / ℳ_x) = 2.00，兩邊平方得 32.0 / ℳ_x = 4.00，故 ℳ_x = 8.0 g/mol。'
    },
    {
      id: 'rev-q4',
      question: '將 2.0 mol He 與 1.0 mol N₂ 裝入 10.0 L、300.0 K 的鋼瓶中（R = 8.314 L·kPa/mol·K）。He 的莫耳分率與分壓分別為何？',
      options: [
        { id: 'a', text: 'X(He) = 0.333、P(He) = 249.4 kPa' },
        { id: 'b', text: 'X(He) = 0.667、P(He) = 498.8 kPa' },
        { id: 'c', text: 'X(He) = 0.667、P(He) = 748.3 kPa' },
        { id: 'd', text: 'X(He) = 0.500、P(He) = 374.1 kPa' }
      ],
      correctId: 'b',
      explanation: '總莫耳數 nₜ = 3.0 mol，故 X(He) = 2.0/3.0 = 0.667；總壓 Pₜ = (3.0 × 8.314 × 300.0)/10.0 = 748.3 kPa，因此 P(He) = (2/3) × 748.3 = 498.8 kPa。'
    },
    {
      id: 'rev-q5',
      question: '比較同一種氣體 O₂ 在 27 °C（300 K）與 327 °C（600 K）時的行為，下列敘述何者正確？',
      options: [
        { id: 'a', text: '600 K 時的平均動能與 u_rms 皆為 300 K 的 2 倍' },
        { id: 'b', text: '600 K 時的平均動能為 2 倍，u_rms 約為 1.41 倍（√2 倍）' },
        { id: 'c', text: '600 K 時若維持定壓，密度會變為原來的 2 倍' },
        { id: 'd', text: '升溫至 600 K 會讓 O₂ 更容易偏離理想氣體行為' }
      ],
      correctId: 'b',
      explanation: 'E_k 正比於 T（變為 2 倍），而 u_rms 正比於 √T（變為 √2 ≈ 1.41 倍）；定壓升溫時氣體膨脹，密度變為原來的一半，且高溫更接近理想氣體。'
    },
    {
      id: 'rev-q6',
      question: '在 200.0 kPa、27 °C（300.15 K）下，莫耳質量為 32.0 g/mol 的氧氣 O₂ 密度約為何？（R = 8.314 L·kPa/mol·K）',
      options: [
        { id: 'a', text: '1.28 g/L' },
        { id: 'b', text: '2.56 g/L' },
        { id: 'c', text: '5.13 g/L' },
        { id: 'd', text: '14.3 g/L' }
      ],
      correctId: 'b',
      explanation: '由 d = Pℳ/(RT) = (200.0 × 32.0) / (8.314 × 300.15) = 6400 / 2495.4 ≈ 2.56 g/L。'
    },
    {
      id: 'rev-q7',
      question: '以開口式水銀 U 形管壓力計測量某反應槽氣壓，當時大氣壓為 760 torr，觀察到開口端水銀面比反應槽端高出 190 mm。換算為 atm 後，反應槽內氣壓為何？',
      options: [
        { id: 'a', text: '0.75 atm' },
        { id: 'b', text: '1.00 atm' },
        { id: 'c', text: '1.25 atm' },
        { id: 'd', text: '1.90 atm' }
      ],
      correctId: 'c',
      explanation: '開口端較高代表氣體壓力大於大氣壓：P_gas = 760 + 190 = 950 torr；換算為 atm：950 / 760 = 1.25 atm。'
    },
    {
      id: 'rev-q8',
      question: '在相同溫度下，氫氣 H₂（2.0 g/mol）與甲烷 CH₄（16.0 g/mol）相比，H₂ 的方均根速率 u_rms 約為 CH₄ 的幾倍？',
      options: [
        { id: 'a', text: '2.00 倍' },
        { id: 'b', text: '2.83 倍' },
        { id: 'c', text: '4.00 倍' },
        { id: 'd', text: '8.00 倍' }
      ],
      correctId: 'b',
      explanation: '同溫下 u_rms(H₂)/u_rms(CH₄) = √(ℳ(CH₄)/ℳ(H₂)) = √(16.0/2.0) = √8 ≈ 2.83 倍。'
    },
    {
      id: 'rev-q9',
      question: '以排水集氣法收集化學反應產生的氣體，若學生忘記扣除該溫度下的飽和水蒸氣壓，直接用外界大氣壓代入 PV = nRT 計算氣體莫耳數，結果會產生什麼誤差？',
      options: [
        { id: 'a', text: '算出的乾燥氣體莫耳數會偏高' },
        { id: 'b', text: '算出的乾燥氣體莫耳數會偏低' },
        { id: 'c', text: '毫無影響，因為水蒸氣不產生壓力' },
        { id: 'd', text: '只影響溫度數值，不影響莫耳數' }
      ],
      correctId: 'a',
      explanation: '集氣瓶內總壓 P_total = P_gas + P_H₂O > P_gas；若未扣除 P_H₂O，代入的壓力值偏大，算出的乾燥氣體莫耳數便會偏高。'
    },
    {
      id: 'rev-q10',
      question: '在凡得瓦方程式 (P + n²a/V²)(V − nb) = nRT 中，若將同一莫耳數的某氣體在極高壓下壓縮至極小體積（遠小於理想條件），此時下列敘述何者正確？',
      options: [
        { id: 'a', text: '可完全忽略 b 項，壓力必然低於理想氣體預測值' },
        { id: 'b', text: '自由移動空間 (V − nb) 大幅縮減，體積排除效應佔主導，使壓縮因子 Z 升至 1 以上' },
        { id: 'c', text: '壓縮因子 Z 永遠固定等於 1' },
        { id: 'd', text: '氣體分子平均自由徑會暴增至數十公分' }
      ],
      correctId: 'b',
      explanation: '極高壓下容器體積縮小至接近分子排除體積 nb，分子排斥效應導致自由空間劇減、實際壓力高於理想預測值，壓縮因子 Z 會明顯升至 1 以上。'
    }
  ]
}
