import type { ChapterConceptMap } from './types'

export const CH04_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 4,
  chapterKey: 'ch04',
  partLabel: 'Part I · Foundations & Stoichiometry · Chapter 4',
  titleZh: '水溶液中的反應',
  subtitleEn: 'Reactions in Aqueous Solution',
  introStory:
    '從浴室水龍頭的皂垢、胃藥舒緩胃酸逆流，到鐵橋生鏽與食品工廠檢測鹼液濃度，生活中無數變化都發生在水溶液之中。本章帶你從微觀水合離子出發，掌握沉澱、酸鹼中和與氧化還原三大反應類型，並學會以莫耳濃度、稀釋定律與滴定分析精準定量溶液中的化學反應。',
  groups: [
    {
      id: 'electrolytes-precipitation',
      labelZh: '一、電解質與沉澱反應',
      labelEn: 'Electrolytes & Precipitation',
      descriptionZh: '理解水分子如何水合離子並區分強弱與非電解質，掌握溶解度規則、複分解沉澱與淨離子方程式。',
      color: 'teal'
    },
    {
      id: 'acid-base-redox',
      labelZh: '二、酸鹼與氧化還原',
      labelEn: 'Acids, Bases & Redox',
      descriptionZh: '釐清質子轉移的酸鹼本質、中和與產氣反應，並建立氧化數記帳與金屬活性序列置換判別能力。',
      color: 'amber'
    },
    {
      id: 'concentration-titration',
      labelZh: '三、濃度計算與滴定分析',
      labelEn: 'Concentration & Titration',
      descriptionZh: '熟練莫耳濃度、離子濃度拆解與稀釋定律，並運用滴定當量點與限量試劑進行溶液定量分析。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-electrolytes',
      badge: '4-1',
      groupId: 'electrolytes-precipitation',
      titleZh: '水溶液與強弱電解質',
      titleEn: 'Aqueous Solutions & Electrolytes',
      summaryZh: '從導電測試與微觀水合視角區分強電解質、弱電解質與非電解質，並由離子比例與電中性反推化學式。',
      estimatedMinutes: 6,
      learnSectionId: 'ch04-c1-learn',
      practiceSectionId: 'ch04-c1-practice',
      flashcards: [
        {
          id: 'fc-1',
          termZh: '強電解質 vs 弱電解質',
          termEn: 'Strong vs. Weak Electrolyte',
          definition: '強電解質溶於水後幾乎 100% 解離為離子（單箭頭 →）；弱電解質僅小部分游離，與中性分子達成動態平衡（雙箭頭 ⇌）。',
          example: 'NaCl、HCl 為強電解質；CH₃COOH、NH₃ 為弱電解質；蔗糖與乙醇為非電解質。'
        },
        {
          id: 'fc-2',
          termZh: '水合作用（溶劑化）',
          termEn: 'Solvation',
          definition: '極性水分子以帶部分負電的氧端（δ⁻）包圍陽離子、帶部分正電的氫端（δ⁺）包圍陰離子，穩定分散離子並防止其重新結合。',
          example: 'NaCl 晶體溶於水形成水合 Na⁺(aq) 與 Cl⁻(aq)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '下列哪一組物質溶於水後「全部」都是強電解質？',
          options: [
            { id: 'a', text: 'KBr、SO₂、CaCl₂' },
            { id: 'b', text: 'HCl、NH₃、NaOH' },
            { id: 'c', text: 'NaNO₃、HCl、Rb₂SO₄' },
            { id: 'd', text: 'CH₃COOH、C₂H₅OH、KCl' }
          ],
          correctId: 'c',
          explanation: 'NaNO₃ 與 Rb₂SO₄ 皆為水溶性離子化合物，HCl 為七大強酸之一，三者皆為強電解質。NH₃ 與 CH₃COOH 為弱電解質，C₂H₅OH 為非電解質。'
        },
        {
          id: 'c1-q2',
          question: '當 NaCl 晶體溶於水形成 Na⁺(aq) 與 Cl⁻(aq) 時，水分子（H₂O）如何排列以穩定這兩種離子？',
          options: [
            { id: 'a', text: '氧端（δ⁻）朝向 Cl⁻，氫端（δ⁺）朝向 Na⁺' },
            { id: 'b', text: '氧端（δ⁻）朝向 Na⁺，氫端（δ⁺）朝向 Cl⁻' },
            { id: 'c', text: '氧端與氫端隨機排列，不受離子電荷影響' },
            { id: 'd', text: '水分子必須先斷裂成 H⁺ 與 OH⁻ 才能包圍離子' }
          ],
          correctId: 'b',
          explanation: '水分子是極性分子，氧原子電負度較大帶部分負電（δ⁻），會吸引陽離子 Na⁺；氫原子帶部分正電（δ⁺），會吸引陰離子 Cl⁻。'
        },
        {
          id: 'c1-q3',
          question: '關於物質的「水溶解度」與「電解質強弱」，下列敘述何者正確？',
          options: [
            { id: 'a', text: '溶解度越高的物質，一定是越強的電解質' },
            { id: 'b', text: '醋酸（CH₃COOH）與水可無限互溶，因此是強電解質' },
            { id: 'c', text: 'Ca(OH)₂ 溶解度雖低，但溶入水中的部分幾乎完全解離，仍屬強電解質' },
            { id: 'd', text: '純水導電能力極強，因此是強電解質' }
          ],
          correctId: 'c',
          explanation: '電解質強弱取決於「已溶解部分的解離比例」，而非溶解度高低。醋酸易溶卻僅約 1% 解離（弱電解質）；Ca(OH)₂ 難溶但溶解部分完全解離（強電解質）。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 微觀粒子盒電中性驗證與導電性判別',
          question: '某透明無色水溶液進行導電測試時燈泡大亮；微觀粒子盒（省略水分子）中觀察到 4 個帶 3+ 電荷的陽離子與 6 個帶 2− 電荷的陰離子。(a) 驗證溶液是否符合電中性，並寫出最簡陽陰離子數量比；(b) 若陽離子為 Al³⁺、陰離子為 SO₄²⁻，寫出該溶質的化學式與完全解離方程式；(c) 說明為何同濃度的蔗糖（C₁₂H₂₂O₁₁）水溶液無法使燈泡發亮。',
          solution: [
            '1. 電中性驗證：總正電荷 = 4 × (+3) = +12；總負電荷 = 6 × (−2) = −12。總電荷 = (+12) + (−12) = 0，符合電中性。陽陰離子數量比為 4 : 6 = 2 : 3。',
            '2. 化學式與解離方程式：依 2 : 3 比例組成 Al₂(SO₄)₃（硫酸鋁，水溶性強電解質）。完全解離方程式為：Al₂(SO₄)₃(s) → 2 Al³⁺(aq) + 3 SO₄²⁻(aq)。',
            '3. 蔗糖不導電原因：蔗糖屬於分子化合物（非電解質），溶於水時僅以完整中性 C₁₂H₂₂O₁₁ 分子分散在水中，不會產生可自由移動的帶電離子來傳導電流。'
          ]
        }
      ]
    },
    {
      slug: 'c2-precipitation',
      badge: '4-2',
      groupId: 'electrolytes-precipitation',
      titleZh: '沉澱反應與淨離子式',
      titleEn: 'Precipitation & Net Ionic Equations',
      summaryZh: '熟練常見離子化合物的溶解度規則與例外，能正確預測複分解沉澱並消去旁觀離子寫出淨離子方程式。',
      estimatedMinutes: 7,
      learnSectionId: 'ch04-c2-learn',
      practiceSectionId: 'ch04-c2-practice',
      flashcards: [
        {
          id: 'fc-3',
          termZh: '沉澱反應與複分解',
          termEn: 'Precipitation / Metathesis Reaction',
          definition: '兩種可溶離子溶液混合後，陰陽離子交換夥伴（AX + BY → AY + BX），若產生溶解度低於 0.01 mol/L 的固體即析出沉澱。',
          example: 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)（鮮黃色）+ 2 KNO₃(aq)。'
        },
        {
          id: 'fc-4',
          termZh: '旁觀離子與淨離子方程式',
          termEn: 'Spectator Ions & Net Ionic Equation',
          definition: '在完全離子方程式兩側形態完全相同的離子稱為旁觀離子；將其消去後僅保留實際參與變化的物種，即為淨離子方程式。',
          example: '強酸強鹼中和的淨離子方程式皆為 H⁺(aq) + OH⁻(aq) → H₂O(l)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '混合下列哪一組水溶液時會產生沉澱？',
          options: [
            { id: 'a', text: 'KOH(aq) 與 MgSO₄(aq)' },
            { id: 'b', text: 'NaOH(aq) 與 KNO₃(aq)' },
            { id: 'c', text: 'NH₄Cl(aq) 與 Rb₂CO₃(aq)' },
            { id: 'd', text: 'NaCl(aq) 與 K₂SO₄(aq)' }
          ],
          correctId: 'a',
          explanation: 'KOH 與 MgSO₄ 交換離子後產生 Mg(OH)₂(s) 白色沉澱（Mg²⁺ 不在氫氧化物可溶例外中）；其餘選項產物全為鹼金屬、NH₄⁺ 或 NO₃⁻ 鹽類，皆可溶。'
        },
        {
          id: 'c2-q2',
          question: '將 BaCl₂(aq) 與 K₂SO₄(aq) 混合產生白色沉澱時，該反應的「旁觀離子」與「淨離子方程式」何者正確？',
          options: [
            { id: 'a', text: '旁觀離子：Ba²⁺、SO₄²⁻；淨離子式：K⁺(aq) + Cl⁻(aq) → KCl(s)' },
            { id: 'b', text: '旁觀離子：K⁺、Cl⁻；淨離子式：Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)' },
            { id: 'c', text: '旁觀離子：K⁺、Cl⁻；淨離子式：BaCl₂(aq) + SO₄²⁻(aq) → BaSO₄(s) + 2 Cl⁻(aq)' },
            { id: 'd', text: '無旁觀離子，全部離子皆參與沉澱' }
          ],
          correctId: 'b',
          explanation: 'SO₄²⁻ 遇 Ba²⁺ 為硫酸鹽難溶例外，析出白色 BaSO₄(s)；K⁺(aq) 與 Cl⁻(aq) 在方程式兩側形態不變，屬於旁觀離子。'
        },
        {
          id: 'c2-q3',
          question: '依據常見溶解度規則，下列哪一種離子化合物在水中「可溶」？',
          options: [
            { id: 'a', text: 'AgCl' },
            { id: 'b', text: 'PbSO₄' },
            { id: 'c', text: 'CaCO₃' },
            { id: 'd', text: 'Ba(OH)₂' }
          ],
          correctId: 'd',
          explanation: '氫氧化物通常難溶，但鹼金屬、NH₄⁺ 以及 Ca²⁺、Sr²⁺、Ba²⁺ 為可溶例外，故 Ba(OH)₂ 可溶。AgCl（鹵化物例外）、PbSO₄（硫酸鹽例外）、CaCO₃（碳酸鹽）皆難溶。'
        }
      ],
      problems: [
        {
          id: 'p2',
          label: '應用題 · 兩溶液混合之限量試劑與剩餘離子濃度',
          question: '將 105.0 mL 的 0.300 M NaOH(aq) 與 150.0 mL 的 0.060 M AlCl₃(aq) 混合（假設體積具加成性，Al(OH)₃ 莫耳質量 78.00 g/mol）。求：(a) 沉澱物與限量試劑為何？(b) 生成幾克沉澱？(c) 反應後溶液中各殘留離子濃度？',
          solution: [
            '1. 平衡方程式：3 NaOH(aq) + AlCl₃(aq) → Al(OH)₃(s) + 3 NaCl(aq)。沉澱物為 Al(OH)₃(s)。',
            '2. 初始莫耳數：n(OH⁻) = 0.1050 × 0.300 = 0.0315 mol；n(Al³⁺) = 0.1500 × 0.060 = 0.0090 mol。',
            '3. 限量試劑：0.0090 mol Al³⁺ 僅需 3 × 0.0090 = 0.0270 mol OH⁻，故 AlCl₃ 為限量試劑，剩餘 OH⁻ = 0.0315 − 0.0270 = 0.0045 mol。',
            '4. 沉澱質量：0.0090 mol × 78.00 g/mol = 0.70 g Al(OH)₃(s)。',
            '5. 總體積 V = 0.1050 + 0.1500 = 0.2550 L；剩餘離子濃度：[Al³⁺] ≈ 0 M；[OH⁻] = 0.0045 / 0.2550 = 0.018 M；[Na⁺] = 0.0315 / 0.2550 = 0.124 M；[Cl⁻] = (3 × 0.0090) / 0.2550 = 0.106 M。'
          ]
        }
      ]
    },
    {
      slug: 'c3-acids-bases',
      badge: '4-3',
      groupId: 'acid-base-redox',
      titleZh: '酸鹼本質與電解質判別',
      titleEn: 'Acids, Bases & Electrolyte Classification',
      summaryZh: '理解酸（質子給予者）與鹼（質子接受者）的本質，區分強酸、弱酸、強鹼、分子弱鹼與含羥基的非電解質。',
      estimatedMinutes: 6,
      learnSectionId: 'ch04-c3-learn',
      practiceSectionId: 'ch04-c3-practice',
      flashcards: [
        {
          id: 'fc-5',
          termZh: '質子給予者與接受者',
          termEn: 'Acids (Proton Donors) & Bases (Proton Acceptors)',
          definition: '酸在水中解離出 H⁺(aq)（質子）；鹼能接收 H⁺ 或增加溶液中 OH⁻(aq) 的濃度。',
          example: 'HCl 釋出 H⁺；NH₃ 從水分子接收 H⁺ 生成 NH₄⁺ 與 OH⁻。'
        },
        {
          id: 'fc-6',
          termZh: '單質子酸與雙質子酸',
          termEn: 'Monoprotic & Diprotic Acids',
          definition: '每分子能解離 1 顆 H⁺ 稱單質子酸，能解離 2 顆稱雙質子酸。雙質子酸分兩步解離，通常僅第一步完全進行。',
          example: 'H₂SO₄ 第一步完全變 HSO₄⁻，第二步 HSO₄⁻ ⇌ H⁺ + SO₄²⁻ 僅部分解離。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '氨（NH₃）分子本身不含 OH⁻，但溶於水後卻呈鹼性，原因是？',
          options: [
            { id: 'a', text: 'NH₃ 直接分解產生 H⁺ 與 OH⁻' },
            { id: 'b', text: 'NH₃ 扮演質子接受者，從 H₂O 接收 H⁺ 產生 NH₄⁺ 與 OH⁻' },
            { id: 'c', text: 'NH₃ 是離子化合物，溶於水完全解離為強鹼' },
            { id: 'd', text: 'NH₃ 會釋出電子將水分子還原成 OH⁻' }
          ],
          correctId: 'b',
          explanation: '反應式 NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq) 中，NH₃ 接收來自 H₂O 的質子（H⁺），增加溶液中 OH⁻ 濃度；因僅約 1% 進行，屬弱鹼與弱電解質。'
        },
        {
          id: 'c3-q2',
          question: '關於 0.10 M 硫酸（H₂SO₄，雙質子強酸）水溶液中的主要物種與濃度關係，下列何者正確？',
          options: [
            { id: 'a', text: '兩個質子都 100% 解離，故 [H⁺] = 0.20 M 且無 HSO₄⁻' },
            { id: 'b', text: '主要為未解離的 H₂SO₄ 中性分子' },
            { id: 'c', text: '第一步完全解離、第二步僅部分平衡，故 [HSO₄⁻] ＞ [SO₄²⁻] 且 0.10 M ＜ [H⁺] ＜ 0.20 M' },
            { id: 'd', text: '硫酸只解離一次，完全不會產生 SO₄²⁻' }
          ],
          correctId: 'c',
          explanation: 'H₂SO₄(aq) → H⁺(aq) + HSO₄⁻(aq) 完全進行，但第二步 HSO₄⁻(aq) ⇌ H⁺(aq) + SO₄²⁻(aq) 僅部分解離，因此溶液中 HSO₄⁻ 多於 SO₄²⁻。'
        },
        {
          id: 'c3-q3',
          question: '下列關於 CH₃COOH、C₂H₅OH 與 HF 的分類判別，何者「全部」正確？',
          options: [
            { id: 'a', text: 'CH₃COOH：弱酸（弱電解質）；C₂H₅OH：非電解質；HF：弱酸（弱電解質）' },
            { id: 'b', text: 'CH₃COOH：強酸（強電解質）；C₂H₅OH：強鹼（強電解質）；HF：強酸' },
            { id: 'c', text: 'CH₃COOH：非電解質；C₂H₅OH：弱鹼；HF：強酸' },
            { id: 'd', text: 'CH₃COOH：四質子弱酸；C₂H₅OH：弱酸；HF：弱電解質' }
          ],
          correctId: 'a',
          explanation: 'CH₃COOH 僅羧基（−COOH）的 1 個 H 可部分解離（單質子弱酸）；C₂H₅OH 的 −OH 鍵結在碳上不解離（非電解質）；HF 雖具強腐蝕性但不在七大強酸內，屬弱酸。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '應用題 · 未知水溶液分類與解離方程式撰寫',
          question: '實驗桌上有四瓶標籤清楚但未標示類別的水溶液：NH₄NO₃(aq)、HNO₃(aq)、CH₃COOH(aq)、CH₃OH(aq)。(a) 請先依「離子／分子化合物」分類，再判斷各物質屬於強電解質、弱電解質或非電解質；(b) 分別寫出四者溶於水後的主要方程式（正確使用 → 或 ⇌）；(c) 說明為何 CH₃OH 與 NaOH 都有 OH，性質卻截然不同。',
          solution: [
            '1. 電解質分類：NH₄NO₃（離子鹽類）→ 強電解質；HNO₃（分子強酸，七大強酸之一）→ 強電解質；CH₃COOH（分子弱酸）→ 弱電解質；CH₃OH（醇類分子化合物）→ 非電解質。',
            '2. 水中方程式：\n   • NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)\n   • HNO₃(aq) → H⁺(aq) + NO₃⁻(aq)\n   • CH₃COOH(aq) ⇌ H⁺(aq) + CH₃COO⁻(aq)\n   • CH₃OH(l) → CH₃OH(aq)（維持中性分子不解離）',
            '3. CH₃OH vs NaOH 差異：NaOH 是離子化合物，由 Na⁺ 與 OH⁻ 組成，溶於水直接釋放自由的 OH⁻ 而呈強鹼性；CH₃OH 是共價分子，其 −OH 基團透過共價鍵接在碳原子上，入水不會斷裂釋出 OH⁻，故呈中性且不導電。'
          ]
        }
      ]
    },
    {
      slug: 'c4-neutralization',
      badge: '4-4',
      groupId: 'acid-base-redox',
      titleZh: '酸鹼中和、產氣與制酸劑',
      titleEn: 'Neutralization, Gas Formation & Antacids',
      summaryZh: '掌握強/弱酸鹼與難溶鹼的中和淨離子方程式，辨識碳酸鹽與硫化物產氣反應，並比較常見胃藥制酸劑的中和能力。',
      estimatedMinutes: 6,
      learnSectionId: 'ch04-c4-learn',
      practiceSectionId: 'ch04-c4-practice',
      flashcards: [
        {
          id: 'fc-7',
          termZh: '酸鹼中和與氣體生成',
          termEn: 'Neutralization & Gas Formation',
          definition: '酸與金屬氫氧化物反應生成水與鹽；若酸與碳酸鹽（CO₃²⁻ / HCO₃⁻）或硫化物（S²⁻）反應，則會分別釋放 CO₂(g) 或 H₂S(g)。',
          example: '小蘇打 NaHCO₃ 中和胃酸或實驗室酸液潑灑時會冒泡產生 CO₂(g)。'
        },
        {
          id: 'fc-13',
          termZh: '制酸劑中和容量',
          termEn: 'Antacid Neutralizing Capacity',
          definition: '制酸劑利用鹼性有效成分消耗胃液中的 H⁺；不同成分每莫耳可中和的 H⁺ 數不同，且氫氧化物類不產生 CO₂ 脹氣。',
          example: '每 1 mol Mg(OH)₂ 中和 2 mol H⁺；每 1 mol Al(OH)₃ 中和 3 mol H⁺，皆不產生氣體。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '含氫氧化鋁 Al(OH)₃(s) 的胃藥制酸劑與胃酸（HCl）反應，正確的淨離子方程式為何？',
          options: [
            { id: 'a', text: 'HCl(aq) + Al(OH)₃(s) → H₂O(l) + AlCl₃(aq)' },
            { id: 'b', text: '3 HCl(aq) + Al(OH)₃(s) → 3 H₂O(l) + AlCl₃(aq)' },
            { id: 'c', text: '3 H⁺(aq) + Al(OH)₃(s) → 3 H₂O(l) + Al³⁺(aq)' },
            { id: 'd', text: 'H⁺(aq) + OH⁻(aq) → H₂O(l)' }
          ],
          correctId: 'c',
          explanation: 'Al(OH)₃(s) 為不溶固體不可拆成離子，HCl 與 AlCl₃ 為可溶強電解質，消去旁觀離子 3 Cl⁻ 後得到 3 H⁺(aq) + Al(OH)₃(s) → 3 H₂O(l) + Al³⁺(aq)。'
        },
        {
          id: 'c4-q2',
          question: '將弱酸醋酸 CH₃COOH(aq) 與強鹼氫氧化鋇 Ba(OH)₂(aq) 混合中和，正確的淨離子方程式為何？',
          options: [
            { id: 'a', text: 'H⁺(aq) + OH⁻(aq) → H₂O(l)' },
            { id: 'b', text: 'CH₃COOH(aq) + OH⁻(aq) → H₂O(l) + CH₃COO⁻(aq)' },
            { id: 'c', text: '2 CH₃COOH(aq) + Ba(OH)₂(aq) → 2 H₂O(l) + Ba(CH₃COO)₂(aq)' },
            { id: 'd', text: 'CH₃COO⁻(aq) + H⁺(aq) → CH₃COOH(aq)' }
          ],
          correctId: 'b',
          explanation: '寫淨離子方程式時，弱酸 CH₃COOH 必須保留完整分子式不可拆開；Ba(OH)₂ 與 Ba(CH₃COO)₂ 為可溶強電解質，消去旁觀離子 Ba²⁺ 並約分後得 CH₃COOH(aq) + OH⁻(aq) → H₂O(l) + CH₃COO⁻(aq)。'
        },
        {
          id: 'c4-q3',
          question: '下列哪一種離子化合物與稀鹽酸 HCl(aq) 反應時，會產生具有「臭雞蛋氣味」的氣體？',
          options: [
            { id: 'a', text: 'NaHCO₃' },
            { id: 'b', text: 'CaCO₃' },
            { id: 'c', text: 'Mg(OH)₂' },
            { id: 'd', text: 'Na₂S' }
          ],
          correctId: 'd',
          explanation: '硫離子 S²⁻ 與 H⁺ 反應會生成臭雞蛋味且具毒性的 H₂S(g)（2 H⁺ + S²⁻ → H₂S↑）；碳酸鹽類產生無味的 CO₂(g)；Mg(OH)₂ 中和後不產氣。'
        }
      ],
      problems: [
        {
          id: 'p1',
          label: '應用題 · 實驗室硫酸潑灑緊急中和（氣體生成計量）',
          question: '實驗桌打翻了 27.0 mL 的 6.0 M H₂SO₄，需撒上固體碳酸氫鈉（NaHCO₃，莫耳質量 84.01 g/mol）直到不再冒出 CO₂ 氣泡為止。依據反應 2 NaHCO₃(s) + H₂SO₄(aq) → Na₂SO₄(aq) + 2 H₂O(l) + 2 CO₂(g)，至少需要多少公克的 NaHCO₃？',
          solution: [
            '1. 計算潑灑硫酸莫耳數：n(H₂SO₄) = 0.0270 L × 6.0 mol/L = 0.162 mol。',
            '2. 依方程式 1 mol H₂SO₄ 需 2 mol NaHCO₃：n(NaHCO₃) = 2 × 0.162 = 0.324 mol。',
            '3. 換算質量：m(NaHCO₃) = 0.324 mol × 84.01 g/mol ≈ 27 g（兩位有效數字）。'
          ]
        },
        {
          id: 'p5',
          label: '實驗設計 · 鑑別三瓶標籤脫落的白色粉末（Na₂S、NaHCO₃、NaCl）',
          question: '整理實驗室時發現三瓶未貼標籤的白色固體，旁邊掉落了三張標籤：「硫化鈉 Na₂S」、「碳酸氫鈉 NaHCO₃」與「氯化鈉 NaCl」。如何只用簡單的化學試劑設計一套鑑定流程？',
          solution: [
            '1. 步驟一（取少量各溶於水，於抽氣櫃中分別滴加稀鹽酸 HCl(aq)）：\n   • 產生「無色無味」氣泡（CO₂(g)）者 ⇒ 必為 NaHCO₃（H⁺ + HCO₃⁻ → H₂O + CO₂↑）。\n   • 產生「臭雞蛋氣味」氣體（H₂S(g)，或使醋酸鉛試紙變黑）者 ⇒ 必為 Na₂S（2 H⁺ + S²⁻ → H₂S↑）。\n   • 無氣泡、無反應者 ⇒ 必為 NaCl。',
            '2. 交叉驗證（沉澱反應）：對未反應的 NaCl 水溶液滴加 AgNO₃(aq)，會立即產生白色 AgCl(s) 沉澱，進一步確認 Cl⁻ 存在！'
          ]
        }
      ]
    },
    {
      slug: 'c5-oxidation-numbers',
      badge: '4-5',
      groupId: 'acid-base-redox',
      titleZh: '氧化還原與氧化數記帳',
      titleEn: 'Redox & Oxidation Numbers',
      summaryZh: '建立失去電子為氧化、獲得電子為還原的核心概念，並熟練氧化數 4 大記帳規則與過氧化物／氫化物例外。',
      estimatedMinutes: 6,
      learnSectionId: 'ch04-c5-learn',
      practiceSectionId: 'ch04-c5-practice',
      flashcards: [
        {
          id: 'fc-8',
          termZh: '氧化與還原',
          termEn: 'Oxidation & Reduction (Redox)',
          definition: '失去電子（氧化數上升）稱為氧化；獲得電子（氧化數下降）稱為還原。兩者必定同時成對發生。',
          example: 'Mg(s) + 2 H⁺(aq) → Mg²⁺(aq) + H₂(g) 中，Mg 被氧化，H⁺ 被還原。'
        },
        {
          id: 'fc-9',
          termZh: '氧化數（氧化態）',
          termEn: 'Oxidation Number',
          definition: '用來追蹤電子轉移的假想電荷記帳值：元素態為 0、F 恆為 −1、O 通常 −2（過氧化物 −1）、H 通常 +1（金屬氫化物 −1）。',
          example: 'SO₄²⁻ 中 S 為 +6；H₂O₂ 中 O 為 −1；NaH 中 H 為 −1。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '下列哪一種物質中，氧原子（O）的氧化數為 −1？',
          options: [
            { id: 'a', text: 'O₂' },
            { id: 'b', text: 'H₂O' },
            { id: 'c', text: 'H₂SO₄' },
            { id: 'd', text: 'H₂O₂' }
          ],
          correctId: 'd',
          explanation: '過氧化氫（H₂O₂）含有過氧根 O₂²⁻，每個氧的氧化數為 −1；O₂ 中為 0，H₂O 與 H₂SO₄ 中為 −2。'
        },
        {
          id: 'c5-q2',
          question: '在重鉻酸根離子 Cr₂O₇²⁻ 中，鉻原子（Cr）的氧化數為何？',
          options: [
            { id: 'a', text: '+3' },
            { id: 'b', text: '+6' },
            { id: 'c', text: '+7' },
            { id: 'd', text: '+12' }
          ],
          correctId: 'b',
          explanation: '設 Cr = x，依多原子離子總和等於電荷：2x + 7(−2) = −2 ⇒ 2x − 14 = −2 ⇒ 2x = +12 ⇒ x = +6。'
        },
        {
          id: 'c5-q3',
          question: '在反應 2 Ca(s) + O₂(g) → 2 CaO(s) 中，下列關於電子轉移與氧化還原的敘述何者正確？',
          options: [
            { id: 'a', text: 'Ca 獲得電子被氧化；O₂ 失去電子被還原' },
            { id: 'b', text: '每個 Ca 失去 2 個電子（0 → +2，被氧化）；每個 O 獲得 2 個電子（0 → −2，被還原）' },
            { id: 'c', text: '只有 Ca 發生氧化，沒有物種被還原' },
            { id: 'd', text: '所有原子的氧化數皆未改變，不屬於氧化還原反應' }
          ],
          correctId: 'b',
          explanation: '反應物 Ca 與 O₂ 為元素態（氧化數 0），生成物 CaO 中 Ca 為 +2（氧化數上升，失去 2e⁻ 被氧化）、O 為 −2（氧化數下降，獲得 2e⁻ 被還原）。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '應用題 · 氧化數計算與氧化還原物種判定',
          question: '(a) 分別計算下列物種中畫底線或指定元素的氧化數：K₂Cr₂O₇ 中的 Cr、NO₃⁻ 中的 N、CaH₂ 中的 H、OF₂ 中的 O；(b) 判斷反應 Fe₂O₃(s) + 3 CO(g) → 2 Fe(s) + 3 CO₂(g) 中，哪個元素被氧化、哪個元素被還原？',
          solution: [
            '1. K₂Cr₂O₇（Cr）：2(+1) + 2x + 7(−2) = 0 ⇒ 2x = +12 ⇒ Cr = +6。',
            '2. NO₃⁻（N）：x + 3(−2) = −1 ⇒ N = +5。',
            '3. CaH₂（H）：Ca 為第 2 族恆為 +2，故 +2 + 2x = 0 ⇒ H = −1（金屬氫化物例外）。',
            '4. OF₂（O）：F 恆為 −1 且優先權最高，故 x + 2(−1) = 0 ⇒ O = +2（極罕見正價例外）。',
            '5. 高爐煉鐵反應判別：Fe₂O₃ 中 Fe 為 +3，生成 Fe(s) 變為 0（氧化數下降，獲得電子 → Fe 被還原）；CO 中 C 為 +2，生成 CO₂ 中 C 變為 +4（氧化數上升，失去電子 → C 被氧化）；O 兩側皆為 −2 未改變。'
          ]
        }
      ]
    },
    {
      slug: 'c6-activity-series',
      badge: '4-6',
      groupId: 'acid-base-redox',
      titleZh: '金屬活性序列與置換',
      titleEn: 'Activity Series & Displacement',
      summaryZh: '依據金屬活性序列預測金屬與酸或金屬鹽溶液能否自發發生置換反應，並理解硝酸等氧化性酸的特殊行為。',
      estimatedMinutes: 5,
      learnSectionId: 'ch04-c6-learn',
      practiceSectionId: 'ch04-c6-practice',
      flashcards: [
        {
          id: 'fc-10',
          termZh: '金屬活性序列',
          termEn: 'Activity Series',
          definition: '依金屬「由易到難被氧化」排列的清單。序列上方的金屬可被下方元素的離子（或 H⁺）氧化，發生置換反應。',
          example: 'Cu 在 Ag 上方，故 Cu 可置換 Ag⁺；但 Cu 在 H₂ 下方，不與 HCl 產生 H₂。'
        },
        {
          id: 'fc-14',
          termZh: '非氧化性酸 vs 氧化性酸（HNO₃）',
          termEn: 'HCl vs. Oxidizing Acids (HNO₃)',
          definition: '稀 HCl 主要依靠 H⁺ 作為氧化劑，只能溶解位於 H₂ 上方的金屬；硝酸（HNO₃）中的 NO₃⁻（N 為 +5）本身是強氧化劑，可氧化銅等部分低活性金屬。',
          example: 'Cu 與 HCl 無反應，但溶於濃 HNO₃ 產生紅棕色 NO₂(g) 與藍色 Cu²⁺(aq)。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '依據金屬活性序列（K > Ca > Al > Fe > Pb > H₂ > Cu > Ag），下列哪一組金屬與離子會自發發生氧化還原置換反應？',
          options: [
            { id: 'a', text: 'Ca(s) 與 K⁺(aq)' },
            { id: 'b', text: 'Fe(s) 與 Al³⁺(aq)' },
            { id: 'c', text: 'Ag(s) 與 Cu²⁺(aq)' },
            { id: 'd', text: 'Fe(s) 與 Pb²⁺(aq)' }
          ],
          correctId: 'd',
          explanation: '只有排在序列上方的金屬能被下方元素的離子氧化。Fe 位於 Pb 上方，故 Fe(s) + Pb²⁺(aq) → Fe²⁺(aq) + Pb(s) 會自發進行。'
        },
        {
          id: 'c6-q2',
          question: '下列哪一種金屬浸入稀鹽酸 HCl(aq) 時「不會」產生 H₂(g) 氣泡？',
          options: [
            { id: 'a', text: 'Mg(s)' },
            { id: 'b', text: 'Zn(s)' },
            { id: 'c', text: 'Fe(s)' },
            { id: 'd', text: 'Cu(s)' }
          ],
          correctId: 'd',
          explanation: '在金屬活性序列中，Mg、Zn、Fe 皆位於氫（H₂）上方，可被 H⁺ 氧化並放出 H₂ 氣泡；Cu 位於 H₂ 下方，因此不與稀鹽酸發生置換反應。'
        },
        {
          id: 'c6-q3',
          question: '銅（Cu）在活性序列中位於 H₂ 下方，不與鹽酸反應，卻能溶於硝酸（HNO₃）產生紅棕色 NO₂ 氣體，其真正原因為何？',
          options: [
            { id: 'a', text: '硝酸中的 H⁺ 濃度永遠大於鹽酸' },
            { id: 'b', text: '硝酸根 NO₃⁻（N 氧化數 +5）本身是強氧化劑，能直接氧化 Cu 為 Cu²⁺' },
            { id: 'c', text: 'Cu 在硝酸中會先轉變成活性比 H₂ 更高的金屬' },
            { id: 'd', text: '銅與硝酸發生的是酸鹼中和反應而非氧化還原' }
          ],
          correctId: 'b',
          explanation: '硝酸之所以能溶解銅，是因為 NO₃⁻（氮氧化數 +5）扮演強氧化劑，直接將 Cu 氧化成 Cu²⁺ 並自身還原產生 NO₂(g)，而非靠 H⁺ 產生 H₂(g)。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '實驗設計 · 判斷未知金屬活性順序與儲槽選材',
          question: '實驗室有三種未知金屬 X、Y、Z 與其鹽溶液（含 X²⁺、Y²⁺、Z⁺）。實驗觀察如下：① X(s) 投入稀鹽酸 HCl(aq) 冒出氣泡，且能使 Y²⁺(aq) 與 Z⁺(aq) 析出金屬；② Y(s) 投入稀鹽酸無反應，但能置換出 Z⁺(aq)；③ Z(s) 對 HCl(aq) 與 Y²⁺(aq) 皆無反應。(a) 排定 X、Y、Z 與 H₂ 的活性順序（由易氧化到難氧化）；(b) 若工廠想選用其中一種金屬儲槽盛裝 XCl₂(aq) 溶液，應選哪一種？為什麼？',
          solution: [
            '1. 由實驗結果推導：\n   • ① X 能與 H⁺ 反應，且置換 Y²⁺ 與 Z⁺ ⇒ X > H₂、X > Y、X > Z。\n   • ② Y 不與 H⁺ 反應但置換 Z⁺ ⇒ H₂ > Y > Z。\n   • ③ Z 皆無反應 ⇒ 活性最低。\n   綜合順序（由易到難被氧化）：X > H₂ > Y > Z。',
            '2. 儲槽選材：欲盛裝 XCl₂(aq)（含 X²⁺ 離子），儲槽金屬的活性必須「低於」X，才不會被 X²⁺ 氧化腐蝕。因此 Y 或 Z 儲槽皆可安全盛裝（實務上常兼顧成本選擇 Y）。若反過來用 X 槽裝 Y²⁺ 溶液，則會發生 X(s) + Y²⁺(aq) → X²⁺(aq) + Y(s) 而穿孔。'
          ]
        }
      ]
    },
    {
      slug: 'c7-molarity-dilution',
      badge: '4-7',
      groupId: 'concentration-titration',
      titleZh: '莫耳濃度與溶液稀釋',
      titleEn: 'Molarity & Solution Dilution',
      summaryZh: '掌握莫耳濃度 M = mol / L、液體溶質密度換算、電解質各別離子濃度拆解，以及稀釋守恆定律 M₁V₁ = M₂V₂。',
      estimatedMinutes: 7,
      learnSectionId: 'ch04-c7-learn',
      practiceSectionId: 'ch04-c7-practice',
      flashcards: [
        {
          id: 'fc-11',
          termZh: '莫耳濃度與稀釋定律',
          termEn: 'Molarity & Dilution (M₁V₁ = M₂V₂)',
          definition: '莫耳濃度 M = mol / L。加水稀釋時溶液體積變大、濃度變小，但溶質的總莫耳數保持不變。',
          example: '取 15 mL 之 3.0 M H₂SO₄ 稀釋至 450 mL，可得 0.10 M 溶液。'
        },
        {
          id: 'fc-15',
          termZh: '強電解質的離子濃度換算',
          termEn: 'Ion Concentrations from Formula Subscripts',
          definition: '強電解質完全解離時，各離子的莫耳濃度等於化合物莫耳濃度乘以化學式中的離子下標數。',
          example: '0.20 M Ca(NO₃)₂(aq) 中，[Ca²⁺] = 0.20 M、[NO₃⁻] = 0.40 M，總離子濃度 = 0.60 M。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '等體積的下列三種水溶液中，哪一杯所含的「溶質粒子（離子或分子）總數」最多？',
          options: [
            { id: 'a', text: '1.00 M FeCl₃(aq)' },
            { id: 'b', text: '1.50 M HCl(aq)' },
            { id: 'c', text: '2.00 M C₆H₁₂O₆(aq)（葡萄糖）' },
            { id: 'd', text: '三杯完全一樣多' }
          ],
          correctId: 'a',
          explanation: 'FeCl₃ 解離為 1 Fe³⁺ + 3 Cl⁻（共 4 份離子，總濃度 4.00 M）；HCl 解離為 2 份離子（總濃度 3.00 M）；葡萄糖為非電解質（總濃度 2.00 M）。'
        },
        {
          id: 'c7-q2',
          question: '欲由 1.00 M 葡萄糖儲備液配製 500.0 mL 的 0.0175 M 稀釋溶液，需移取多少毫升儲備液？',
          options: [
            { id: 'a', text: '1.75 mL' },
            { id: 'b', text: '8.75 mL' },
            { id: 'c', text: '17.5 mL' },
            { id: 'd', text: '57.1 mL' }
          ],
          correctId: 'b',
          explanation: '代入稀釋定律 M₁V₁ = M₂V₂：(1.00 M)(V₁) = (0.0175 M)(500.0 mL)，解得 V₁ = 8.75 mL。'
        },
        {
          id: 'c7-q3',
          question: '將 1.64 g 固體硝酸鈣 Ca(NO₃)₂（莫耳質量 164.1 g/mol）溶於水並定容至 250.0 mL，溶液中硝酸根離子 [NO₃⁻] 約為何？',
          options: [
            { id: 'a', text: '0.0200 M' },
            { id: 'b', text: '0.0400 M' },
            { id: 'c', text: '0.0800 M' },
            { id: 'd', text: '0.160 M' }
          ],
          correctId: 'c',
          explanation: 'n(Ca(NO₃)₂) = 1.64 g ÷ 164.1 g/mol ≈ 0.0100 mol；化合物濃度 = 0.0100 mol ÷ 0.2500 L = 0.0400 M。因每單位解離出 2 個 NO₃⁻，故 [NO₃⁻] = 2 × 0.0400 = 0.0800 M。'
        }
      ],
      problems: [
        {
          id: 'c7-p1',
          label: '應用題 · 標準溶液配製、離子濃度與稀釋操作',
          question: '實驗室需先將 14.20 g 無水硫酸鈉 Na₂SO₄（莫耳質量 142.04 g/mol）溶於水並以定量瓶定容至 250.0 mL 作為儲備液。(a) 計算該儲備液中 Na₂SO₄ 的莫耳濃度，以及 [Na⁺] 與 [SO₄²⁻]；(b) 若欲由該儲備液配製 500.0 mL 的 0.0500 M Na₂SO₄ 溶液，需移取多少 mL 儲備液？(c) 說明實驗室稀釋濃酸時應遵守的「酸入水」安全守則原因。',
          solution: [
            '1. 儲備液濃度：n(Na₂SO₄) = 14.20 g ÷ 142.04 g/mol = 0.09997 mol ≈ 0.1000 mol。M(Na₂SO₄) = 0.09997 mol ÷ 0.2500 L = 0.400 M。依解離式 Na₂SO₄ → 2 Na⁺ + SO₄²⁻，得 [Na⁺] = 0.800 M、[SO₄²⁻] = 0.400 M。',
            '2. 稀釋移取體積：代入 M₁V₁ = M₂V₂ ⇒ (0.400 M)(V₁) = (0.0500 M)(500.0 mL) ⇒ V₁ = 62.5 mL。將 62.5 mL 儲備液移入 500 mL 定量瓶後加水至頸部標線搖勻。',
            '3. 酸入水安全原因：濃硫酸等強酸溶於水會瞬間釋放大量熱能；將酸緩慢倒入大量水中可由水吸收熱量分散，若反過來「水入酸」，局部高溫可能導致酸液沸騰噴濺傷人。'
          ]
        }
      ]
    },
    {
      slug: 'c8-titration',
      badge: '4-8',
      groupId: 'concentration-titration',
      titleZh: '溶液計量與滴定分析',
      titleEn: 'Solution Stoichiometry & Titration',
      summaryZh: '利用已知濃度的標準溶液進行酸鹼或沉澱滴定，精準捕捉當量點並結合化學計量與限量試劑完成定量分析。',
      estimatedMinutes: 8,
      learnSectionId: 'ch04-c8-learn',
      practiceSectionId: 'ch04-c8-practice',
      flashcards: [
        {
          id: 'fc-12',
          termZh: '滴定與當量點',
          termEn: 'Titration & Equivalence Point',
          definition: '以已知精確濃度的標準溶液逐滴與待測溶液反應，兩者恰好達化學計量完全反應的瞬間即為當量點，常由指示劑變色標示。',
          example: '酚酞在酸性中無色、鹼性中呈粉紅色，可用於酸鹼滴定終點判斷。'
        },
        {
          id: 'fc-16',
          termZh: '反滴定（Back Titration）',
          termEn: 'Back Titration',
          definition: '當待測固體溶解緩慢或難溶時，先加入精確過量的第一種標準試劑使其完全反應，再用第二種標準溶液滴定「剩餘未反應」的試劑以反推待測物含量。',
          example: '分析不純 Mg(OH)₂ 樣品時，先加過量標準 HCl 溶解，再用標準 NaOH 滴定過量 HCl。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '滴定實驗中，27.3 mL 未知濃度的 HCl(aq) 恰好中和 134.5 mL 的 0.0165 M Ba(OH)₂(aq)，則該 HCl 溶液的濃度約為多少？',
          options: [
            { id: 'a', text: '0.0813 M' },
            { id: 'b', text: '0.163 M' },
            { id: 'c', text: '0.325 M' },
            { id: 'd', text: '0.0444 M' }
          ],
          correctId: 'b',
          explanation: '反應式 2 HCl + Ba(OH)₂ → BaCl₂ + 2 H₂O。n(Ba(OH)₂) = 0.1345 L × 0.0165 M = 2.219 × 10⁻³ mol；需 2 倍莫耳數的 HCl = 4.439 × 10⁻³ mol；M(HCl) = 4.439 × 10⁻³ / 0.0273 L ≈ 0.163 M。'
        },
        {
          id: 'c8-q2',
          question: '在酸鹼滴定中，所謂的「當量點（Equivalence Point）」最精確的定義為何？',
          options: [
            { id: 'a', text: '滴定管中剩餘體積恰好等於待測液體積的瞬間' },
            { id: 'b', text: '加入的標準液莫耳數與待測物莫耳數剛好符合平衡方程式化學計量比例的瞬間' },
            { id: 'c', text: '滴定前溶液剛開始搖晃的瞬間' },
            { id: 'd', text: '指示劑顏色不再隨繼續滴加而變深之後' }
          ],
          correctId: 'b',
          explanation: '當量點代表標準溶液與待測物恰好依平衡方程式係數比完全消耗（不一定等於 1:1，例如 H₂SO₄ 與 NaOH 為 1:2）；若超過當量點則標準液過量。'
        },
        {
          id: 'c8-q3',
          question: '依反應 K₃PO₄(aq) + 3 AgNO₃(aq) → Ag₃PO₄(s) + 3 KNO₃(aq)，若混合含 0.0100 mol K₃PO₄ 與 0.0240 mol AgNO₃ 的溶液，限量試劑與 Ag₃PO₄(s) 理論產量分別為何？',
          options: [
            { id: 'a', text: 'K₃PO₄ 為限量試劑；產量 0.0100 mol' },
            { id: 'b', text: 'AgNO₃ 為限量試劑；產量 0.00800 mol' },
            { id: 'c', text: 'AgNO₃ 為限量試劑；產量 0.0240 mol' },
            { id: 'd', text: '兩者剛好完全反應；產量 0.0100 mol' }
          ],
          correctId: 'b',
          explanation: '0.0100 mol K₃PO₄ 需消耗 3 × 0.0100 = 0.0300 mol AgNO₃，但實際僅有 0.0240 mol AgNO₃，故 AgNO₃ 為限量試劑；依 3 : 1 係數比，理論產量 = 0.0240 ÷ 3 = 0.00800 mol Ag₃PO₄(s)。'
        }
      ],
      problems: [
        {
          id: 'p3',
          label: '應用題 1 · 滴定鑑定未知鹼金屬氫氧化物 (MOH)',
          question: '將 4.36 g 未知的第 1 族鹼金屬氫氧化物（MOH）溶於水，以 2.50 M HCl(aq) 滴定，加入 17.0 mL 時達當量點。求該化合物的莫耳質量並鑑定其陽離子（原子量：Li 6.94、Na 22.99、K 39.10、Rb 85.47、Cs 132.91；OH = 17.01）。',
          solution: [
            '1. 反應式為 1 : 1：MOH(aq) + HCl(aq) → MCl(aq) + H₂O(l)。',
            '2. n(HCl) = n(MOH) = 0.0170 L × 2.50 mol/L = 0.0425 mol。',
            '3. 莫耳質量 MM = 4.36 g ÷ 0.0425 mol = 102.6 g/mol。',
            '4. 扣除 OH⁻ 質量：102.6 − 17.01 = 85.6 g/mol，與銣（Rb，85.47 g/mol）最接近，故陽離子為 Rb⁺（化合物為 RbOH）。'
          ]
        },
        {
          id: 'p4',
          label: '應用題 2 · 不純鎂乳樣品之反滴定（Back Titration）分析',
          question: '取 0.5895 g 不純的氫氧化鎂 Mg(OH)₂（莫耳質量 58.32 g/mol）樣品，先以過量的 100.0 mL、0.2050 M HCl 完全溶解反應；剩餘未反應的酸液再用 0.1020 M NaOH 反滴定，消耗 19.85 mL 達當量點。假設雜質不與酸反應，求樣品中 Mg(OH)₂ 的質量百分率。',
          solution: [
            '1. 加入 HCl 總莫耳數：0.1000 L × 0.2050 M = 0.02050 mol。',
            '2. 過量 HCl 莫耳數（等於消耗之 NaOH）：0.01985 L × 0.1020 M = 0.002025 mol。',
            '3. 與 Mg(OH)₂ 反應的 HCl：0.02050 − 0.002025 = 0.01848 mol。',
            '4. 依 Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O，n(Mg(OH)₂) = 0.01848 ÷ 2 = 0.009238 mol。',
            '5. 質量 = 0.009238 mol × 58.32 g/mol = 0.5387 g；質量百分率 = (0.5387 / 0.5895) × 100% = 91.39%。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch04-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列哪一種物質同時屬於「分子化合物」與「強電解質」？',
      options: [
        { id: 'a', text: 'NaCl' },
        { id: 'b', text: 'HCl' },
        { id: 'c', text: 'CH₃COOH' },
        { id: 'd', text: 'C₁₂H₂₂O₁₁' }
      ],
      correctId: 'b',
      explanation: 'HCl 由非金屬共價鍵結屬於分子化合物，但它也是七大強酸之一，溶於水幾乎 100% 游離為 H⁺ 與 Cl⁻，因此同時是強電解質。NaCl 是離子化合物；CH₃COOH 是弱電解質；蔗糖是非電解質。'
    },
    {
      id: 'rev-q2',
      question: '將 100.0 mL 的 0.200 M AgNO₃(aq) 與 100.0 mL 的 0.100 M NaCl(aq) 混合（假設體積具加成性），沉澱物與反應後殘留的 [Ag⁺] 分別為何？',
      options: [
        { id: 'a', text: 'AgCl(s)；[Ag⁺] = 0.0500 M' },
        { id: 'b', text: 'AgCl(s)；[Ag⁺] = 0.100 M' },
        { id: 'c', text: 'NaNO₃(s)；[Ag⁺] = 0.0500 M' },
        { id: 'd', text: '無沉澱；[Ag⁺] = 0.100 M' }
      ],
      correctId: 'a',
      explanation: 'n(Ag⁺) = 0.1000 × 0.200 = 0.0200 mol；n(Cl⁻) = 0.1000 × 0.100 = 0.0100 mol。Cl⁻ 全數與等量 Ag⁺ 沉澱為 AgCl(s)，剩餘 Ag⁺ = 0.0100 mol；總體積 = 0.2000 L，故 [Ag⁺] = 0.0100 / 0.2000 = 0.0500 M。'
    },
    {
      id: 'rev-q3',
      question: '將氫氟酸 HF(aq)（弱酸）與氫氧化鉀 KOH(aq)（強鹼）混合中和，正確的淨離子方程式為何？',
      options: [
        { id: 'a', text: 'H⁺(aq) + OH⁻(aq) → H₂O(l)' },
        { id: 'b', text: 'HF(aq) + OH⁻(aq) → H₂O(l) + F⁻(aq)' },
        { id: 'c', text: 'HF(aq) + KOH(aq) → H₂O(l) + KF(aq)' },
        { id: 'd', text: 'H⁺(aq) + K⁺(aq) + F⁻(aq) + OH⁻(aq) → H₂O(l) + KF(s)' }
      ],
      correctId: 'b',
      explanation: 'HF 為弱酸必須保留分子式不可拆開；KOH 與 KF 為可溶強電解質，消去旁觀離子 K⁺ 後得到 HF(aq) + OH⁻(aq) → H₂O(l) + F⁻(aq)。'
    },
    {
      id: 'rev-q4',
      question: '下列哪一個化學反應「不屬於」氧化還原反應？',
      options: [
        { id: 'a', text: 'Mg(s) + 2 HCl(aq) → MgCl₂(aq) + H₂(g)' },
        { id: 'b', text: 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq)' },
        { id: 'c', text: '2 Ca(s) + O₂(g) → 2 CaO(s)' },
        { id: 'd', text: 'Cu(s) + 2 AgNO₃(aq) → Cu(NO₃)₂(aq) + 2 Ag(s)' }
      ],
      correctId: 'b',
      explanation: '複分解沉澱反應 Pb(NO₃)₂ + 2 KI → PbI₂ + 2 KNO₃ 中，所有元素的氧化數皆未改變（Pb 維持 +2、K +1、I −1、N +5、O −2），因此不是氧化還原反應。'
    },
    {
      id: 'rev-q5',
      question: '比較各 1.00 mol 的四種胃藥制酸劑與足量胃酸 HCl 反應，哪一種能中和「最多莫耳的 H⁺」且「不產生 CO₂ 氣體」？',
      options: [
        { id: 'a', text: 'NaHCO₃' },
        { id: 'b', text: 'CaCO₃' },
        { id: 'c', text: 'Mg(OH)₂' },
        { id: 'd', text: 'Al(OH)₃' }
      ],
      correctId: 'd',
      explanation: 'NaHCO₃ 與 CaCO₃ 皆會產生 CO₂（分別中和 1 mol 與 2 mol H⁺）；Mg(OH)₂ 不產氣但每莫耳中和 2 mol H⁺；Al(OH)₃ 不產氣且每莫耳可中和 3 mol H⁺。'
    },
    {
      id: 'rev-q6',
      question: '已知金屬活性序列為 Mg > Zn > Fe > H₂ > Cu > Ag。哪一種金屬能與稀鹽酸 HCl(aq) 反應放出 H₂(g)，且其二價陽離子（M²⁺）又可被固體 Mg 還原析出？',
      options: [
        { id: 'a', text: 'Cu' },
        { id: 'b', text: 'Ag' },
        { id: 'c', text: 'Mg' },
        { id: 'd', text: 'Fe' }
      ],
      correctId: 'd',
      explanation: '符合條件的金屬必須位於 H₂ 上方且位於 Mg 下方。Cu 與 Ag 在 H₂ 下方不與 HCl 反應；Mg 無法置換自身離子；Fe 位於 Mg 與 H₂ 之間，兩條件皆滿足。'
    },
    {
      id: 'rev-q7',
      question: '取 50.0 mL 的 0.400 M K₂SO₄(aq) 儲備液，加水稀釋至總體積 200.0 mL 後，溶液中鉀離子濃度 [K⁺] 為何？',
      options: [
        { id: 'a', text: '0.100 M' },
        { id: 'b', text: '0.200 M' },
        { id: 'c', text: '0.400 M' },
        { id: 'd', text: '0.800 M' }
      ],
      correctId: 'b',
      explanation: '先由稀釋定律求稀釋後 K₂SO₄ 濃度：M₂ = 0.400 × (50.0 / 200.0) = 0.100 M。再依 K₂SO₄ → 2 K⁺ + SO₄²⁻，可得 [K⁺] = 2 × 0.100 = 0.200 M。'
    },
    {
      id: 'rev-q8',
      question: '將 25.0 mL 純乙醇 C₂H₅OH（密度 0.789 g/mL，莫耳質量 46.07 g/mol）溶於水並定容至 500.0 mL，所得溶液的莫耳濃度約為何？',
      options: [
        { id: 'a', text: '0.428 M' },
        { id: 'b', text: '0.856 M' },
        { id: 'c', text: '1.09 M' },
        { id: 'd', text: '1.71 M' }
      ],
      correctId: 'b',
      explanation: '先以密度換質量：m = 25.0 mL × 0.789 g/mL = 19.725 g；莫耳數 n = 19.725 ÷ 46.07 ≈ 0.428 mol；莫耳濃度 M = 0.428 mol ÷ 0.5000 L ≈ 0.856 M。'
    },
    {
      id: 'rev-q9',
      question: '以 0.100 M NaOH(aq) 滴定 25.0 mL 未知濃度的 H₂SO₄(aq)，消耗 50.0 mL NaOH 達完全中和當量點，則該 H₂SO₄(aq) 的濃度為何？',
      options: [
        { id: 'a', text: '0.0500 M' },
        { id: 'b', text: '0.100 M' },
        { id: 'c', text: '0.200 M' },
        { id: 'd', text: '0.400 M' }
      ],
      correctId: 'b',
      explanation: '平衡方程式 H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O。n(NaOH) = 0.0500 L × 0.100 M = 0.00500 mol；n(H₂SO₄) = 0.00500 ÷ 2 = 0.00250 mol；M(H₂SO₄) = 0.00250 ÷ 0.0250 L = 0.100 M。'
    },
    {
      id: 'rev-q10',
      question: '某無色未知水溶液經三項測試：① 投入鋅片 Zn(s) 無氣泡；② 滴加 AgNO₃(aq) 產生白色沉澱；③ 滴加 Na₂CO₃(aq) 產生白色沉澱。此溶液最可能是下列何者？',
      options: [
        { id: 'a', text: 'NaCl(aq)' },
        { id: 'b', text: 'CaCl₂(aq)' },
        { id: 'c', text: 'Ca(NO₃)₂(aq)' },
        { id: 'd', text: 'HCl(aq)' }
      ],
      correctId: 'b',
      explanation: 'HCl 與 Zn 會產生 H₂ 氣泡（排除 d）；Ca(NO₃)₂ 遇 AgNO₃ 無沉澱（排除 c）；NaCl 遇 Na₂CO₃ 無沉澱（排除 a）。唯有 CaCl₂ 不與 Zn 反應（Ca 活性高於 Zn），且分別產生 AgCl(s) 與 CaCO₃(s) 白色沉澱。'
    }
  ]
}
