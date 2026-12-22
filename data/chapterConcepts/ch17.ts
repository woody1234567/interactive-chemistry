import type { ChapterConceptMap } from './types'

export const CH17_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 17,
  chapterKey: 'ch17',
  partLabel: 'Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 17',
  titleZh: '水溶液平衡的進階主題',
  subtitleEn: 'Additional Aspects of Aqueous Equilibria',
  introStory:
    '從一匙醋酸鈉瞬間馴服醋酸的酸度、人體血液在劇烈運動時死守 pH 7.35–7.45 的生命防線，到實驗室裡精準辨識未知酸的滴定曲線、利用牙齒氟化物對抗酸蝕、以濃氨水化開不溶的氯化銀，以及從混合廢水中分群沉澱重金屬，這些都是多重離子平衡聯手上演的化學魔法。本章將帶你串聯同離子效應、緩衝系統、酸鹼滴定、溶解度積 Ksp 與錯離子平衡，掌握真實水溶液體系的定量預測與分離策略。',
  groups: [
    {
      id: 'common-ion-buffers',
      labelZh: '一、同離子效應與緩衝溶液',
      labelEn: 'Common-Ion Effect & Buffers',
      descriptionZh: '從勒沙特列原理理解同離子對弱電解質解離的抑制，運用 Henderson–Hasselbalch 方程式設計緩衝液，並透過壓力測試與血液緩衝系統掌握緩衝容量。',
      color: 'teal'
    },
    {
      id: 'titration-indicators',
      labelZh: '二、酸鹼滴定與指示劑',
      labelEn: 'Acid–Base Titrations & Indicators',
      descriptionZh: '拆解強酸強鹼、弱酸強鹼與弱鹼強酸滴定曲線的關鍵區間與半當量點，並學會挑選合適的酸鹼指示劑與判讀多元酸的雙台階曲線。',
      color: 'amber'
    },
    {
      id: 'solubility-analysis',
      labelZh: '三、溶解度積 Ksp、錯離子與定性分析',
      labelEn: 'Solubility Ksp, Complex Ions & Qualitative Analysis',
      descriptionZh: '掌握溶度積 Ksp 與溶解度的雙向換算、同離子與 pH 對難溶鹽的影響、錯離子形成與兩性氫氧化物行為，以及選擇性沉澱與陽離子分群分析。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-common-ion',
      badge: '17-1',
      groupId: 'common-ion-buffers',
      titleZh: '同離子效應實驗室',
      titleEn: 'Common-Ion Effect',
      summaryZh: '理解加入含共同離子的強電解質如何使弱酸或弱鹼解離平衡左移、大幅壓抑解離百分率，而平衡常數 Ka、Kb 保持不變。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c1-learn',
      practiceSectionId: 'ch17-c1-practice',
      flashcards: [
        {
          id: 'ch17-fc-1',
          termZh: '同離子效應',
          termEn: 'Common-Ion Effect',
          definition: '當弱電解質（弱酸、弱鹼或難溶鹽）與含有相同離子的強電解質共存於溶液時，弱電解質的解離或溶解程度會受到壓抑，而平衡常數 K 本身維持不變。',
          example: '在 0.30 M 醋酸中加入 0.30 M 醋酸鈉，CH₃COO⁻ 推動平衡左移，使 pH 從 2.64 升至 4.74。'
        },
        {
          id: 'c1-fc-2',
          termZh: '強酸壓抑弱酸解離',
          termEn: 'Suppression of Weak Acid by Strong Acid',
          definition: '在弱酸 HA 溶液中加入強酸（提供共同離子 H⁺），強酸完全解離產生高濃度 [H⁺]，會大幅降低弱酸的解離度與其共軛鹼 [A⁻] 濃度，溶液 pH 幾乎完全由強酸決定。',
          example: '0.20 M HF 加入 0.10 M HCl 後，pH 降至約 0.99，[F⁻] 由 1.13 × 10⁻² M 驟降至 1.33 × 10⁻³ M。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '在已達平衡的弱酸溶液 HA(aq) ⇌ H⁺(aq) + A⁻(aq) 中加入可溶性鹽 KA(s)，下列哪項敘述正確？',
          options: [
            { id: 'a', text: '平衡常數 Ka 會隨 pH 改變而變小' },
            { id: 'b', text: '未解離的 [HA] 濃度會下降' },
            { id: 'c', text: '溶液中的 [A⁻] 總濃度會下降' },
            { id: 'd', text: '平衡向左移動，[H⁺] 下降，溶液 pH 上升' }
          ],
          correctId: 'd',
          explanation: '加入 KA 提供同離子 A⁻，根據勒沙特列原理平衡向左移動，消耗 H⁺ 使 pH 上升；平衡常數 Ka 只與溫度有關，不會改變。'
        },
        {
          id: 'c1-q2',
          question: '已知氫氟酸 HF 的 Ka = 6.8 × 10⁻⁴。若將 0.20 M HF 與 0.10 M 強酸 HCl 混合，溶液中平衡的 [F⁻] 濃度最接近下列何者？',
          options: [
            { id: 'a', text: '0.20 M' },
            { id: 'b', text: '0.10 M' },
            { id: 'c', text: '1.2 × 10⁻² M' },
            { id: 'd', text: '1.3 × 10⁻³ M' }
          ],
          correctId: 'd',
          explanation: 'HCl 完全解離提供共同離子 [H⁺] ≈ 0.10 M，代入 Ka = [H⁺][F⁻]/[HF] 得 [F⁻] ≈ (6.8 × 10⁻⁴)(0.20)/(0.10) = 1.36 × 10⁻³ M（精確二次解為 1.33 × 10⁻³ M），遠低於純 0.20 M HF 中的 1.13 × 10⁻² M。'
        },
        {
          id: 'c1-q3',
          question: '在 0.10 M 氨水（NH₃，Kb = 1.8 × 10⁻⁵）中加入 0.10 M 氯化銨（NH₄Cl）後，關於平衡移動與常數的敘述，何者正確？',
          options: [
            { id: 'a', text: 'NH₄⁺ 推動平衡左移，[OH⁻] 下降、pH 下降至約 9.26，Kb 不變' },
            { id: 'b', text: 'NH₄⁺ 推動平衡右移，[OH⁻] 上升、pH 升至 11 以上' },
            { id: 'c', text: '因為加入的是酸性鹽，所以氨水的 Kb 會變大' },
            { id: 'd', text: '氨水與氯化銨沒有共同離子，pH 不會改變' }
          ],
          correctId: 'a',
          explanation: 'NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq) 與 NH₄Cl 共享同離子 NH₄⁺，外加 NH₄⁺ 使平衡左移壓抑解離，[OH⁻] ≈ Kb([NH₃]/[NH₄⁺]) = 1.8 × 10⁻⁵ M，pOH = 4.74、pH = 9.26，而 Kb 只隨溫度改變。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '應用題 · 強酸與弱酸共存之同離子抑制計算',
          question: '已知氫氟酸 HF 的 Ka = 6.8 × 10⁻⁴。請比較（a）純 0.20 M HF 水溶液，與（b）含 0.20 M HF 及 0.10 M HCl 的混合液中，平衡時的 [F⁻] 濃度、HF 解離百分率與溶液 pH，並計算解離率被壓抑了幾倍。',
          solution: [
            '1. (a) 純 0.20 M HF：列出 ICE 表解 x² + (6.8 × 10⁻⁴)x − (6.8 × 10⁻⁴)(0.20) = 0，得 [H⁺] = [F⁻] = x = 1.13 × 10⁻² M。',
            '2. 純 HF 解離百分率 = (1.13 × 10⁻² / 0.20) × 100% = 5.66%；pH = −log(1.13 × 10⁻²) = 1.95。',
            '3. (b) 混合 0.10 M HCl：HCl 完全解離使初始 [H⁺] = 0.10 M。代入 (0.10 + x)x / (0.20 − x) = 6.8 × 10⁻⁴，近似解為 x ≈ (6.8 × 10⁻⁴ × 0.20) / 0.10 = 1.36 × 10⁻³ M；精確二次解得 x = [F⁻] = 1.33 × 10⁻³ M。',
            '4. 混合液解離百分率 = (1.33 × 10⁻³ / 0.20) × 100% = 0.667%；總 [H⁺] = 0.1013 M，pH = 0.99。',
            '5. 抑制倍數 = 5.66% / 0.667% ≈ 8.5 倍，清楚展現同離子 H⁺ 對弱酸解離的強烈壓抑效果。'
          ]
        }
      ]
    },
    {
      slug: 'c2-buffer-henderson',
      badge: '17-2',
      groupId: 'common-ion-buffers',
      titleZh: '緩衝溶液與 H–H 方程式',
      titleEn: 'Buffers & Henderson–Hasselbalch Equation',
      summaryZh: '辨識有效緩衝溶液的組成條件，熟練 Henderson–Hasselbalch 方程式計算與配製，並判讀極稀緩衝液的近似失效極限。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c2-learn',
      practiceSectionId: 'ch17-c2-practice',
      flashcards: [
        {
          id: 'ch17-fc-2',
          termZh: '緩衝溶液',
          termEn: 'Buffered Solution (Buffer)',
          definition: '含有高濃度（通常 ≥ 10⁻³ M）且比例相當的弱共軛酸鹼對之溶液，能在加入少量強酸或強鹼時抵抗 pH 的劇烈變化。',
          example: '人體血液依靠 H₂CO₃ / HCO₃⁻ 緩衝系統，將血液 pH 穩定維持在 7.35–7.45 之間。'
        },
        {
          id: 'ch17-fc-3',
          termZh: '亨德森–哈塞爾巴赫方程式',
          termEn: 'Henderson–Hasselbalch Equation',
          definition: '用來快速估算緩衝溶液 pH 的公式：pH = pKa + log([base]/[acid])。當酸鹼濃度相等時 pH = pKa；但若溶液過稀（濃度未遠大於 Ka），則必須改解精確二次方程式。',
          example: '0.12 M 乳酸（pKa = 3.85）與 0.10 M 乳酸鈉混合液，pH = 3.85 + log(0.10/0.12) = 3.77。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '下列哪一組水溶液混合後可以發揮「緩衝溶液（Buffer）」的功能？',
          options: [
            { id: 'a', text: '0.20 M HBr 與 0.20 M NaBr' },
            { id: 'b', text: '0.20 M CH₃COOH 與 0.20 M NaNO₃' },
            { id: 'c', text: '0.20 M CH₃NH₂（甲胺，弱鹼）與 0.20 M CH₃NH₃Cl' },
            { id: 'd', text: '0.20 M HNO₃ 與 0.20 M NaNO₃' }
          ],
          correctId: 'c',
          explanation: '緩衝溶液必須由「弱酸或其弱鹼」搭配「其共軛夥伴」組成。HBr 與 HNO₃ 皆為強酸無法緩衝；CH₃NH₂ 與 CH₃NH₃⁺ 是弱鹼共軛酸對，可形成良好緩衝液。'
        },
        {
          id: 'c2-q2',
          question: '某發酵食品緩衝液含 0.12 M 乳酸（HC₃H₅O₃，Ka = 1.4 × 10⁻⁴，pKa = 3.85）與 0.10 M 乳酸鈉（NaC₃H₅O₃），以 Henderson–Hasselbalch 方程式估算其 pH 約為何？',
          options: [
            { id: 'a', text: '3.77' },
            { id: 'b', text: '3.85' },
            { id: 'c', text: '3.93' },
            { id: 'd', text: '4.74' }
          ],
          correctId: 'a',
          explanation: '代入 pH = pKa + log([base]/[acid]) = 3.85 + log(0.10 / 0.12) = 3.85 − 0.079 ≈ 3.77。因弱酸濃度略高於共軛鹼，pH 略低於 pKa。'
        },
        {
          id: 'c2-q3',
          question: '在什麼情況下，使用 Henderson–Hasselbalch 方程式計算緩衝溶液 pH 會產生明顯誤差（失效），必須改解精確二次方程式？',
          options: [
            { id: 'a', text: '當緩衝溶液的 [base] 與 [acid] 完全相等時' },
            { id: 'b', text: '當緩衝溶液非常稀薄，組分濃度未遠大於 Ka 或 Kb（解離量 x 不可忽略）時' },
            { id: 'c', text: '當目標 pH 小於 7 時' },
            { id: 'd', text: '當緩衝液由弱鹼與其共軛酸鹽配製時' }
          ],
          correctId: 'b',
          explanation: 'H–H 方程式假設平衡時 [HA] ≈ [HA]₀ 且 [A⁻] ≈ [A⁻]₀。當溶液過稀（例如 1.0 × 10⁻³ M CH₃COOH 配 1.0 × 10⁻⁴ M CH₃COONa），解離量 x 相較於初始濃度已不可忽略，H–H 預測 3.74 與精確解 4.06 相差逾 0.3 個 pH 單位。'
        }
      ],
      problems: [
        {
          id: 'ch17-p1',
          label: '應用題 · 緩衝溶液配製計算',
          question: '實驗室有 2.00 L、0.10 M 的氨水（NH₃，Kb = 1.8 × 10⁻⁵）。若想配製一個 pH = 9.00 的緩衝溶液，需要加入多少莫耳的固體氯化銨（NH₄Cl）？（假設加入固體不改變溶液體積）',
          solution: [
            '1. 由目標 pH = 9.00 算出 pOH = 14.00 − 9.00 = 5.00，因此 [OH⁻] = 1.0 × 10⁻⁵ M。',
            '2. 寫出氨水的鹼解離平衡式：Kb = [NH₄⁺][OH⁻] / [NH₃] = 1.8 × 10⁻⁵。',
            '3. 因同離子壓抑解離，平衡 [NH₃] ≈ 0.10 M，代入解出 [NH₄⁺] = (1.8 × 10⁻⁵)(0.10) / (1.0 × 10⁻⁵) = 0.18 M。',
            '4. 所需 NH₄Cl 莫耳數 = 0.18 mol/L × 2.00 L = 0.36 mol。'
          ]
        }
      ]
    },
    {
      slug: 'c3-buffer-stress-blood',
      badge: '17-3',
      groupId: 'common-ion-buffers',
      titleZh: '緩衝壓力測試與血液緩衝',
      titleEn: 'Buffer Capacity & Blood Buffer System',
      summaryZh: '掌握緩衝容量與有效緩衝範圍 pKa ± 1，學會「先中和計量、再算平衡」的兩步驟計算，並連結人體血液碳酸緩衝與血紅素釋氧。',
      estimatedMinutes: 7,
      learnSectionId: 'ch17-c3-learn',
      practiceSectionId: 'ch17-c3-practice',
      flashcards: [
        {
          id: 'ch17-fc-4',
          termZh: '緩衝容量與有效範圍',
          termEn: 'Buffer Capacity & pH Range',
          definition: '緩衝容量是指 pH 開始明顯變化前，緩衝液所能中和的強酸或強鹼總量（濃度越高容量越大）；有效緩衝範圍通常在 pKa ± 1（即 [base]/[acid] 介於 0.1 到 10 之間）。',
          example: '1.0 M 與 0.1 M 的等比例醋酸緩衝液 pH 皆為 4.74，但前者的緩衝容量是後者的 10 倍。'
        },
        {
          id: 'c3-fc-2',
          termZh: '血液碳酸緩衝系統',
          termEn: 'Carbonic Acid–Bicarbonate Blood Buffer',
          definition: '人體血液依靠 H⁺(aq) + HCO₃⁻(aq) ⇌ H₂CO₃(aq) ⇌ H₂O(l) + CO₂(g) 將 pH 嚴格維持在 7.35–7.45。正常血漿 [HCO₃⁻]/[H₂CO₃] ≈ 20:1（pKa1 = 6.1），對抗代謝產酸的能力極強。',
          example: '過度換氣會過度排出 CO₂、降低 [H₂CO₃]，使比值升高、血液 pH 上升而引發鹼中毒（Alkalosis）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '比較甲杯（1.0 L，1.0 M CH₃COOH + 1.0 M CH₃COONa）與乙杯（1.0 L，0.10 M CH₃COOH + 0.10 M CH₃COONa），兩者的初始 pH 與緩衝容量有何差異？',
          options: [
            { id: 'a', text: '甲杯 pH 較高，乙杯緩衝容量較大' },
            { id: 'b', text: '兩杯初始 pH 皆為 4.74，但甲杯的緩衝容量是乙杯的 10 倍' },
            { id: 'c', text: '兩杯初始 pH 皆為 4.74，且緩衝容量完全相同' },
            { id: 'd', text: '甲杯 pH 比乙杯低 1.0 個單位' }
          ],
          correctId: 'b',
          explanation: '兩杯的 [CH₃COO⁻]/[CH₃COOH] 比值皆為 1:1，故初始 pH 皆等於 pKa = 4.74。但甲杯酸鹼庫存濃度是乙杯的 10 倍，在耗盡緩衝組分前能中和 10 倍量的強酸或強鹼。'
        },
        {
          id: 'c3-q2',
          question: '計算「緩衝溶液加入少量強酸或強鹼後的新 pH」時，正確的兩步驟順序為何？',
          options: [
            { id: 'a', text: '直接把加入的強酸／強鹼濃度代入純水 pH 公式' },
            { id: 'b', text: '先以化學計量法讓強酸／強鹼與對應緩衝組分完全反應，再將反應後的新濃度／莫耳數代入平衡式或 H–H 方程式' },
            { id: 'c', text: '先改變 pKa 的數值，再計算初始比值' },
            { id: 'd', text: '忽略中和反應，只把體積相加稀釋原本濃度' }
          ],
          correctId: 'b',
          explanation: '強酸 H⁺ 與共軛鹼 A⁻（或強鹼 OH⁻ 與弱酸 HA）的中和反應幾乎完全進行，必須先扣除消耗量、加上生成量（步驟 1：計量），再重新計算新比例的平衡 pH（步驟 2：平衡）。'
        },
        {
          id: 'c3-q3',
          question: '人體血漿依靠 H₂CO₃ / HCO₃⁻（pKa1 = 6.1）維持 pH ≈ 7.40（[HCO₃⁻]/[H₂CO₃] ≈ 20:1）。若某人因緊張過度換氣，導致血中 CO₂ 與 [H₂CO₃] 減半，而 [HCO₃⁻] 暫時維持不變，其血液 pH 將如何變化？',
          options: [
            { id: 'a', text: '上升至約 7.70，引發鹼中毒（Alkalosis）' },
            { id: 'b', text: '下降至約 7.10，引發酸中毒（Acidosis）' },
            { id: 'c', text: '維持在 7.40 完全不變' },
            { id: 'd', text: '驟降至 6.10' }
          ],
          correctId: 'a',
          explanation: '[H₂CO₃] 減半使 [HCO₃⁻]/[H₂CO₃] 由 20:1 變為 40:1，pH = 6.1 + log(40) = 6.1 + 1.60 = 7.70 > 7.45，屬於呼吸性鹼中毒。'
        }
      ],
      problems: [
        {
          id: 'c3-p1',
          label: '應用題 · 緩衝溶液 vs 純水之抗強鹼壓力測試',
          question: '已知醋酸 CH₃COOH 的 Ka = 1.8 × 10⁻⁵（pKa = 4.74）。現將 5.0 mL 的 4.0 M NaOH（含 0.020 mol OH⁻）分別加入（a）1.000 L 的緩衝液（0.300 M CH₃COOH + 0.300 M CH₃COO⁻），以及（b）1.000 L 的純水中（混合後總體積皆為 1.005 L）。請分別計算兩杯溶液的 ΔpH 並比較差異。',
          solution: [
            '1. (a) 緩衝液初始狀態：[CH₃COOH] = [CH₃COO⁻] = 0.300 M，比值為 1，初始 pH = pKa = 4.74。',
            '2. 步驟 1（完全中和計量）：OH⁻ 與 CH₃COOH 完全反應，反應後 CH₃COOH = 0.300 − 0.020 = 0.280 mol，CH₃COO⁻ = 0.300 + 0.020 = 0.320 mol。',
            '3. 步驟 2（平衡 pH）：代入 H–H 方程式得 pH = 4.745 + log(0.320 / 0.280) = 4.745 + 0.058 = 4.80，ΔpH = +0.06。',
            '4. (b) 純水加入 0.020 mol NaOH：[OH⁻] = 0.020 mol / 1.005 L = 0.0199 M，pOH = −log(0.0199) = 1.70，pH = 14.00 − 1.70 = 12.30，ΔpH = +5.30。',
            '5. 比較結論：加入相同強鹼時，純水 pH 暴增 5.30 單位，而醋酸緩衝液僅上升 0.06 單位，充分展現緩衝系統抵抗劇烈 pH 變化的威力。'
          ]
        }
      ]
    },
    {
      slug: 'c4-acid-base-titration',
      badge: '17-4',
      groupId: 'titration-indicators',
      titleZh: '強弱酸鹼滴定曲線',
      titleEn: 'Strong & Weak Acid–Base Titration Curves',
      summaryZh: '分析滴定曲線的四大區間（初始點、緩衝區／半當量點、當量點、過量區），比較強酸與弱酸滴定曲線的異同與當量點酸鹼性。',
      estimatedMinutes: 7,
      learnSectionId: 'ch17-c4-learn',
      practiceSectionId: 'ch17-c4-practice',
      flashcards: [
        {
          id: 'ch17-fc-6',
          termZh: '半當量點',
          termEn: 'Half-Equivalence Point',
          definition: '在弱酸（或弱鹼）滴定中，加入當量點一半體積滴定劑的位置。此時 [HA] = [A⁻]，因此溶液 pH 直接等於該弱酸的 pKa。',
          example: '50 mL 弱酸需 50 mL NaOH 達當量點，則在加入 25 mL NaOH 時測得的 pH 即為 pKa。'
        },
        {
          id: 'c4-fc-2',
          termZh: '酸鹼滴定當量點 pH 判準',
          termEn: 'Equivalence Point pH Criteria',
          definition: '強酸＋強鹼當量點 pH = 7.00；弱酸＋強鹼因共軛鹼 A⁻ 水解使當量點 pH > 7；弱鹼＋強酸因共軛酸 BH⁺ 水解使當量點 pH < 7。',
          example: '0.100 M 醋酸以 0.100 M NaOH 滴定當量點 pH = 8.72；0.100 M NH₃ 以 0.100 M HCl 滴定當量點 pH = 5.28。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '以 0.100 M NaOH 滴定 50.0 mL 0.100 M 醋酸（CH₃COOH），為何當量點時的 pH 會大於 7？',
          options: [
            { id: 'a', text: '因為當量點時有過量的 NaOH 尚未反應' },
            { id: 'b', text: '因為中和生成的共軛鹼 CH₃COO⁻ 會與水發生水解產生 OH⁻' },
            { id: 'c', text: '因為當量點時仍有未反應的弱酸' },
            { id: 'd', text: '因為所有酸鹼滴定的當量點 pH 都大於 7' }
          ],
          correctId: 'b',
          explanation: '當量點時酸鹼莫耳數相等，只剩下 CH₃COONa 溶液；共軛鹼 CH₃COO⁻ 與水反應生成 CH₃COOH 與 OH⁻，使當量點呈弱鹼性（pH = 8.72）。'
        },
        {
          id: 'c4-q2',
          question: '若想直接從「弱酸以強鹼滴定」的 pH 曲線讀出未知弱酸的 pKa，應該查看哪一個位置？',
          options: [
            { id: 'a', text: '加入 0 mL 強鹼的起始點' },
            { id: 'b', text: '半當量點（加入當量點一半體積的強鹼處）' },
            { id: 'c', text: '當量點正中央' },
            { id: 'd', text: '過量強鹼的平坦高原區' }
          ],
          correctId: 'b',
          explanation: '在半當量點時，恰好有一半的弱酸 HA 轉變為共軛鹼 A⁻，[A⁻]/[HA] = 1，代入 Henderson–Hasselbalch 方程式得 pH = pKa + log(1) = pKa。'
        },
        {
          id: 'c4-q3',
          question: '以 0.100 M HCl 滴定 50.0 mL 0.100 M 氨水（NH₃，Kb = 1.8 × 10⁻⁵），當加入 50.0 mL HCl 到達當量點時，溶液 pH 最接近何者？',
          options: [
            { id: 'a', text: '1.00' },
            { id: 'b', text: '5.28' },
            { id: 'c', text: '7.00' },
            { id: 'd', text: '8.72' }
          ],
          correctId: 'b',
          explanation: '當量點時總體積 100.0 mL，生成 0.0500 M NH₄Cl。NH₄⁺ 的 Ka = Kw/Kb = 5.56 × 10⁻¹⁰，解得 [H⁺] = √(5.56 × 10⁻¹⁰ × 0.0500) = 5.27 × 10⁻⁶ M，pH = 5.28。'
        }
      ],
      problems: [
        {
          id: 'ch17-p2',
          label: '應用題 · 未知單質子弱酸的滴定鑑定',
          question: '秤取 0.2140 g 未知單質子弱酸溶於 25.0 mL 水中，以 0.0950 M NaOH 滴定，需 30.0 mL 達到當量點；且在加入 15.0 mL NaOH 時測得溶液 pH 為 6.50。請計算該未知酸的（a）莫耳質量與（b）解離常數 Ka。',
          solution: [
            '1. (a) 當量點時，弱酸莫耳數 = NaOH 莫耳數 = 0.0950 mol/L × 0.0300 L = 2.85 × 10⁻³ mol。',
            '2. 莫耳質量 = 0.2140 g / (2.85 × 10⁻³ mol) = 75.1 g/mol。',
            '3. (b) 加入 15.0 mL NaOH 恰好是當量點體積（30.0 mL）的一半，即「半當量點」。',
            '4. 在半當量點 pH = pKa = 6.50，因此 Ka = 10⁻⁶·⁵⁰ = 3.2 × 10⁻⁷。'
          ]
        }
      ]
    },
    {
      slug: 'c5-indicator-polyprotic',
      badge: '17-5',
      groupId: 'titration-indicators',
      titleZh: '指示劑選擇與多元酸滴定',
      titleEn: 'Indicators & Polyprotic Acid Titrations',
      summaryZh: '學會依據滴定曲線陡峭突躍區挑選指示劑使終點逼近當量點，並理解二元酸（如 H₃PO₃）的雙台階曲線與物種分布比例。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c5-learn',
      practiceSectionId: 'ch17-c5-practice',
      flashcards: [
        {
          id: 'ch17-fc-5',
          termZh: '當量點與終點',
          termEn: 'Equivalence Point vs. End Point',
          definition: '當量點是酸與鹼在化學計量上完全相等的理論點；終點則是酸鹼指示劑在實驗中實際發生變色的點。選對指示劑才能讓終點精準逼近當量點。',
          example: '弱酸以強鹼滴定時當量點 pH > 7（約 8.7），應選擇酚酞（變色區 8.3–10.0）而非甲基紅（4.2–6.0）。'
        },
        {
          id: 'c5-fc-2',
          termZh: '多元酸的分段滴定',
          termEn: 'Stepwise Polyprotic Acid Titration',
          definition: '當多元酸的相鄰解離常數差異足夠大（通常 pKa 差 ≥ 3–4）時，各個質子會依序被中和，在滴定曲線上呈現多個獨立的緩衝台階、半當量點（pKa1、pKa2…）與當量點。',
          example: '亞磷酸 H₃PO₃ 為二元酸（pKa1 = 1.3、pKa2 = 6.7），以等濃度 NaOH 滴定會在 50 mL 與 100 mL 出現兩個當量點。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '以 0.100 M HCl 滴定 50.0 mL 0.100 M 弱鹼 NH₃（當量點 pH = 5.28，突躍區約 pH 3.5–6.5）時，應選擇下列哪一種酸鹼指示劑最適合？',
          options: [
            { id: 'a', text: '甲基紅（變色區 pH 4.2–6.0）' },
            { id: 'b', text: '酚酞（變色區 pH 8.3–10.0）' },
            { id: 'c', text: '溴瑞香草酚藍（變色區 pH 6.0–7.6，偏中鹼性）' },
            { id: 'd', text: '任何指示劑都可以，因為強酸會覆蓋變色區間' }
          ],
          correctId: 'a',
          explanation: '指示劑的變色區間必須落在當量點附近的陡峭突躍區內。甲基紅（pH 4.2–6.0）正好包覆 NH₃/HCl 的當量點 5.28；若選用酚酞則會在抵達當量點前就提前變色。'
        },
        {
          id: 'c5-q2',
          question: '若在「0.100 M 醋酸以 0.100 M NaOH 滴定」（當量點 pH = 8.72）的實驗中誤用了甲基紅（變色區 pH 4.2–6.0），會發生什麼問題？',
          options: [
            { id: 'a', text: '溶液在遠未到達當量點前就提前變色，導致低估醋酸濃度' },
            { id: 'b', text: '溶液會大幅超過當量點才延後變色，導致高估醋酸濃度' },
            { id: 'c', text: '完全不會變色，因為醋酸無法與甲基紅反應' },
            { id: 'd', text: '終點誤差為零，因為甲基紅變色很明顯' }
          ],
          correctId: 'a',
          explanation: 'NaOH 滴定醋酸時 pH 由酸性往鹼性上升；甲基紅在 pH 4.2–6.0（還在緩衝區內）就已經由紅轉黃，遠早於當量點 pH 8.72，因此消耗體積偏小、低估待測酸濃度。'
        },
        {
          id: 'c5-q3',
          question: '以 0.10 M NaOH 滴定 50.0 mL 0.10 M 二元酸亞磷酸（H₃PO₃，pKa1 = 1.3，pKa2 = 6.7），在加入 75.0 mL NaOH 時，溶液中哪組物種濃度相等且 pH 約為何？',
          options: [
            { id: 'a', text: '[H₃PO₃] = [H₂PO₃⁻]，pH ≈ 1.3' },
            { id: 'b', text: '[H₂PO₃⁻] = [HPO₃²⁻]，pH ≈ 6.7' },
            { id: 'c', text: '[HPO₃²⁻] = [PO₃³⁻]，pH ≈ 12.0' },
            { id: 'd', text: '僅含 H₂PO₃⁻，pH ≈ 4.0' }
          ],
          correctId: 'b',
          explanation: '50 mL 為第一當量點（H₃PO₃ → H₂PO₃⁻），100 mL 為第二當量點（H₂PO₃⁻ → HPO₃²⁻）；因此 75 mL 為第二半當量點，此時 [H₂PO₃⁻] = [HPO₃²⁻]，pH ≈ pKa2 = 6.7。'
        }
      ],
      problems: [
        {
          id: 'ch17-p6',
          label: '實驗設計題 · 檢驗陳年 6.00 M NaOH 試劑瓶的真實濃度',
          question: '你在整理舊實驗室時發現一瓶標示「6.00 M NaOH」的玻璃瓶，只剩約 5 mL（可能因吸收空氣 CO₂、與玻璃 SiO₂ 反應或水分蒸發而濃度跑掉）。手邊只有無限純水、2.00 M HCl 儲備液、各式指示劑，以及最小刻度為 1 mL 的量測器材。請設計一個只消耗不到 1 mL 樣品、又能盡量準確測出 NaOH 真實濃度的滴定實驗。',
          solution: [
            '1. 精度痛點：量具最小刻度是 1 mL，若直接用 2.00 M HCl 滴定不到 1 mL 的 6 M NaOH，只花 2–3 mL 就會到終點，相對誤差高達 30%–50%！',
            '2. 關鍵解法（稀釋標準滴定劑）：先將 2.00 M HCl 精準稀釋 20 倍（例如取 10 mL 2.00 M HCl 加水定容至 200 mL），配成 0.100 M HCl。',
            '3. 取固定小量樣品（例如以精確 0.50 mL 或透過稀釋 1 mL 樣品後取部分），加入足量純水稀釋至約 50 mL 方便觀察，並滴入 2–3 滴酚酞或溴瑞香草酚藍指示劑。',
            '4. 以 0.100 M HCl 緩慢滴定至變色終點：若真實濃度接近 6 M，0.50 mL 樣品需消耗約 30 mL 的 0.100 M HCl，將體積讀取的相對誤差大幅壓低至約 3% 以內，再由 M₁V₁ = M₂V₂ 算出真實濃度！'
          ]
        }
      ]
    },
    {
      slug: 'c6-solubility-ksp',
      badge: '17-6',
      groupId: 'solubility-analysis',
      titleZh: '溶解度平衡與 Ksp 換算',
      titleEn: 'Solubility Equilibria & Ksp Conversions',
      summaryZh: '熟練質量溶解度、莫耳溶解度 s、離子濃度與溶度積 Ksp 的四步雙向換算，並破除「Ksp 越小溶解度一定越小」的迷思。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c6-learn',
      practiceSectionId: 'ch17-c6-practice',
      flashcards: [
        {
          id: 'ch17-fc-7',
          termZh: '溶度積常數',
          termEn: 'Solubility-Product Constant (Ksp)',
          definition: '難溶離子固體與其飽和溶液中離子之間的異相平衡常數，等於各離子濃度以其計量係數為次方的乘積（固體本身不列入）。只隨溫度改變。',
          example: 'CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)，Ksp = [Ca²⁺][F⁻]² = 3.9 × 10⁻¹¹（25 °C）。'
        },
        {
          id: 'c6-fc-2',
          termZh: '溶解度與 Ksp 的比較原則',
          termEn: 'Comparing Solubility vs. Ksp',
          definition: '只有「離子計量比完全相同」的難溶鹽（例如皆為 1:1 的 AgCl 與 BaSO₄），才能直接比較 Ksp 大小來判斷溶解度高低；不同計量比必須先各自求出莫耳溶解度 s。',
          example: 'CaF₂（1:2，Ksp = 3.9 × 10⁻¹¹）的 Ksp 小於 AgCl（1:1，Ksp = 1.8 × 10⁻¹⁰），但 s 反而高出 16 倍。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '磷酸銀 Ag₃PO₄(s) 在水中的溶度積常數（Ksp）正確表達式為何？',
          options: [
            { id: 'a', text: 'Ksp = [Ag⁺][PO₄³⁻]' },
            { id: 'b', text: 'Ksp = [Ag⁺]³[PO₄³⁻]' },
            { id: 'c', text: 'Ksp = 3[Ag⁺][PO₄³⁻]' },
            { id: 'd', text: 'Ksp = [Ag⁺]³[PO₄³⁻]³' }
          ],
          correctId: 'b',
          explanation: 'Ag₃PO₄(s) ⇌ 3 Ag⁺(aq) + PO₄³⁻(aq)，各離子濃度須以其化學計量係數作為次方，且固體不列入分母，故 Ksp = [Ag⁺]³[PO₄³⁻]。'
        },
        {
          id: 'c6-q2',
          question: '25 °C 時氟化鈣 CaF₂ 的 Ksp = 3.9 × 10⁻¹¹。若其莫耳溶解度為 s，則 Ksp 與 s 的關係式與純水中 s 的數值分別為何？',
          options: [
            { id: 'a', text: 'Ksp = s²，s = 6.2 × 10⁻⁶ M' },
            { id: 'b', text: 'Ksp = 2s³，s = 2.7 × 10⁻⁴ M' },
            { id: 'c', text: 'Ksp = 4s³，s = 2.1 × 10⁻⁴ M' },
            { id: 'd', text: 'Ksp = 4s²，s = 3.1 × 10⁻⁶ M' }
          ],
          correctId: 'c',
          explanation: 'CaF₂(s) ⇌ Ca²⁺ + 2 F⁻，故 Ksp = (s)(2s)² = 4s³。代入 Ksp = 3.9 × 10⁻¹¹ 得 s = ∛(9.75 × 10⁻¹²) = 2.14 × 10⁻⁴ M。'
        },
        {
          id: 'c6-q3',
          question: '比較 25 °C 下 AgCl（1:1，Ksp = 1.8 × 10⁻¹⁰）與 CaF₂（1:2，Ksp = 3.9 × 10⁻¹¹）在純水中的莫耳溶解度，下列何者正確？',
          options: [
            { id: 'a', text: '因為 CaF₂ 的 Ksp 較小，所以其莫耳溶解度一定低於 AgCl' },
            { id: 'b', text: 'CaF₂ 的莫耳溶解度（2.1 × 10⁻⁴ M）反而高於 AgCl（1.3 × 10⁻⁵ M）' },
            { id: 'c', text: '兩者都是難溶鹽，所以莫耳溶解度相同' },
            { id: 'd', text: '必須知道兩者的莫耳質量才能比較莫耳溶解度' }
          ],
          correctId: 'b',
          explanation: '兩者離子計量比不同（1:1 為 s²，1:2 為 4s³），不能直接比較 Ksp。計算得 s(AgCl) = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M，而 s(CaF₂) = 2.1 × 10⁻⁴ M，CaF₂ 反而是 AgCl 的約 16 倍。'
        }
      ],
      problems: [
        {
          id: 'ch17-p3',
          label: '應用題 · 由溶解度反推 Ksp',
          question: '25 °C 下，將過量固體鉻酸銀（Ag₂CrO₄）加入純水中充分攪拌至飽和，測得平衡時 [Ag⁺] = 1.3 × 10⁻⁴ M。請計算 Ag₂CrO₄ 的溶度積常數 Ksp。',
          solution: [
            '1. 寫出溶解平衡式：Ag₂CrO₄(s) ⇌ 2 Ag⁺(aq) + CrO₄²⁻(aq)，Ksp = [Ag⁺]²[CrO₄²⁻]。',
            '2. 依化學計量比 2:1，[CrO₄²⁻] = (1/2)[Ag⁺] = (1/2)(1.3 × 10⁻⁴ M) = 6.5 × 10⁻⁵ M。',
            '3. 代入 Ksp = (1.3 × 10⁻⁴)² × (6.5 × 10⁻⁵) = 1.1 × 10⁻¹²。'
          ]
        }
      ]
    },
    {
      slug: 'c7-solubility-factors',
      badge: '17-7',
      groupId: 'solubility-analysis',
      titleZh: '影響溶解度的因素與案例',
      titleEn: 'Factors Affecting Solubility',
      summaryZh: '探討同離子效應的次方壓抑、溶液 pH 對鹼性陰離子難溶鹽的影響，並連結海洋酸化、氟化物防蛀與鉛管腐蝕案例。',
      estimatedMinutes: 7,
      learnSectionId: 'ch17-c7-learn',
      practiceSectionId: 'ch17-c7-practice',
      flashcards: [
        {
          id: 'c7-fc-1',
          termZh: '同離子對難溶鹽的次方壓抑',
          termEn: 'Power-Law Common-Ion Suppression',
          definition: '難溶鹽在高次方離子的同離子溶液中溶解度下降得更為劇烈。例如 CaF₂ 的 Ksp = [Ca²⁺][F⁻]² 中 [F⁻] 為平方項，外加 F⁻ 的抑制力遠大於同濃度 Ca²⁺。',
          example: '在 0.010 M Ca²⁺ 中 CaF₂ 溶解度為 3.1 × 10⁻⁵ M；在 0.010 M F⁻ 中則驟降至 3.9 × 10⁻⁷ M。'
        },
        {
          id: 'c7-fc-2',
          termZh: 'pH 對溶解度的影響規則',
          termEn: 'pH Effect on Salt Solubility',
          definition: '凡含有「較強鹼性陰離子」（如 OH⁻、CO₃²⁻、PO₄³⁻、S²⁻、F⁻）的難溶鹽，加酸會質子化消耗陰離子而大幅提高溶解度；若陰離子為強酸共軛鹼（如 Cl⁻、Br⁻、I⁻、NO₃⁻），則幾乎不受 pH 影響。',
          example: '海水酸化（[H⁺] 上升）會消耗 CO₃²⁻ 生成 HCO₃⁻，威脅珊瑚礁的 CaCO₃ 外骨骼。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '下列哪一種難溶鹽在「酸性溶液（低 pH）」中的溶解度不會顯著高於純水？',
          options: [
            { id: 'a', text: 'CaCO₃（碳酸鈣）' },
            { id: 'b', text: 'Mg(OH)₂（氫氧化鎂）' },
            { id: 'c', text: 'BaF₂（氟化鋇）' },
            { id: 'd', text: 'AgCl（氯化銀）' }
          ],
          correctId: 'd',
          explanation: 'CO₃²⁻、OH⁻、F⁻ 皆為鹼性陰離子，加酸會質子化消耗陰離子而提高溶解度；但 Cl⁻ 是強酸 HCl 的共軛鹼，幾乎不具鹼性，因此 AgCl 的溶解度不受 pH 影響。'
        },
        {
          id: 'c7-q2',
          question: '已知 CaF₂ 的 Ksp = 3.9 × 10⁻¹¹。分別在 0.010 M NaF（提供 F⁻）與 0.010 M Ca(NO₃)₂（提供 Ca²⁺）中測量 CaF₂ 的莫耳溶解度，下列比較何者正確？',
          options: [
            { id: 'a', text: '在 NaF 中溶解度較高，因為 Na⁺ 不會參與平衡' },
            { id: 'b', text: '兩者完全相同，因為同離子濃度皆為 0.010 M' },
            { id: 'c', text: '在 NaF 中溶解度（3.9 × 10⁻⁷ M）遠低於在 Ca(NO₃)₂ 中（3.1 × 10⁻⁵ M），相差約 80 倍' },
            { id: 'd', text: '兩者溶解度都會高於純水中的 2.1 × 10⁻⁴ M' }
          ],
          correctId: 'c',
          explanation: 'Ksp = [Ca²⁺][F⁻]²：在 0.010 M F⁻ 中 s ≈ Ksp / (0.010)² = 3.9 × 10⁻⁷ M；在 0.010 M Ca²⁺ 中 (0.010)(2s)² ≈ Ksp，s ≈ √(3.9 × 10⁻¹¹ / 0.040) = 3.1 × 10⁻⁵ M。平方項使 F⁻ 的抑制效果強烈約 80 倍。'
        },
        {
          id: 'c7-q3',
          question: '含氟牙膏能保護牙齒琺瑯質抗酸蛀，下列哪一項化學解釋最正確？',
          options: [
            { id: 'a', text: 'F⁻ 與 Ca²⁺ 生成強鹼溶液，把口腔細菌全部殺死' },
            { id: 'b', text: 'F⁻ 將羥基磷灰石中的強鹼性 OH⁻ 置換成氟磷灰石（Ca₁₀(PO₄)₆F₂），F⁻ 鹼性較弱且溶解度更低，較能抵抗酸蝕' },
            { id: 'c', text: 'F⁻ 會在牙齒表面形成金屬氟薄膜阻止氧氣進入' },
            { id: 'd', text: '氟化物會提高口腔內糖分發酵速率，減少產酸時間' }
          ],
          correctId: 'b',
          explanation: '琺瑯質中的羥基磷灰石含 OH⁻，容易被細菌產生的酸溶解；引入 F⁻ 形成氟磷灰石後，因 F⁻ 是弱酸 HF 的共軛鹼、鹼性遠弱於 OH⁻ 且溶解度更低，抗酸溶解能力明顯提升。'
        }
      ],
      problems: [
        {
          id: 'ch17-p4',
          label: '應用題 · 緩衝 pH 下氫氧化物的溶解度',
          question: '已知氫氧化鎂 Mg(OH)₂ 的 Ksp = 1.8 × 10⁻¹¹。若將過量 Mg(OH)₂(s) 放入維持在 pH = 9.00 的緩衝溶液中，平衡時 [Mg²⁺] 的莫耳溶解度為何？',
          solution: [
            '1. 由緩衝液 pH = 9.00 得 pOH = 14.00 − 9.00 = 5.00，故 [OH⁻] = 1.0 × 10⁻⁵ M（由緩衝液固定）。',
            '2. 代入 Ksp = [Mg²⁺][OH⁻]² = 1.8 × 10⁻¹¹。',
            '3. [Mg²⁺] = (1.8 × 10⁻¹¹) / (1.0 × 10⁻⁵)² = 0.18 M（比純水中的 1.7 × 10⁻⁴ M 高出超過一千倍！）。'
          ]
        }
      ]
    },
    {
      slug: 'c8-complex-amphoteric',
      badge: '17-8',
      groupId: 'solubility-analysis',
      titleZh: '錯離子平衡與兩性行為',
      titleEn: 'Complex-Ion Equilibria & Amphoterism',
      summaryZh: '運用形成常數 Kf 與 Ksp 相乘預測錯離子助溶效應，並解讀 Al(OH)₃、Cr(OH)₃ 等兩性氫氧化物的 U 型溶解度曲線與拜耳法煉鋁。',
      estimatedMinutes: 6,
      learnSectionId: 'ch17-c8-learn',
      practiceSectionId: 'ch17-c8-practice',
      flashcards: [
        {
          id: 'ch17-fc-8',
          termZh: '錯離子與形成常數',
          termEn: 'Complex Ion & Formation Constant (Kf)',
          definition: '由中心金屬離子（路易斯酸）與配體（路易斯鹼，如 NH₃、CN⁻、OH⁻）鍵結形成的水溶性離子；其形成平衡常數 Kf 越大代表錯離子越穩定，越能顯著提高難溶金屬鹽的溶解度。',
          example: 'AgCl 在水中極難溶，但加入濃氨水形成 Ag(NH₃)₂⁺（Kf = 1.7 × 10⁷）後會迅速溶解。'
        },
        {
          id: 'ch17-fc-9',
          termZh: '兩性氫氧化物',
          termEn: 'Amphoteric Hydroxide',
          definition: '在純水中難溶，但同時能溶於強酸（酸鹼中和）與強鹼（形成羥基錯離子）的金屬氧化物或氫氧化物，如 Al(OH)₃、Zn(OH)₂、Cr(OH)₃。',
          example: 'Al(OH)₃ 加酸生成 Al³⁺，加過量 NaOH 生成可溶的 Al(OH)₄⁻，呈現 U 型溶解度曲線。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '在硝酸鉻(III)水溶液中逐滴加入 NaOH，先出現灰綠色沉澱，繼續加入過量 NaOH 後沉澱竟然完全消失變回澄清溶液，原因是什麼？',
          options: [
            { id: 'a', text: '沉澱是 NaOH，後來因體積變大而溶解' },
            { id: 'b', text: 'Cr(OH)₃ 是兩性氫氧化物，與過量 OH⁻ 反應形成可溶性錯離子 Cr(OH)₄⁻' },
            { id: 'c', text: '溶液升溫導致 Ksp 暴增' },
            { id: 'd', text: 'Cr³⁺ 被還原成金屬鉻消失' }
          ],
          correctId: 'b',
          explanation: 'Cr(OH)₃、Al(OH)₃、Zn(OH)₂ 皆具兩性，在過量強鹼中會與 OH⁻ 結合形成穩定的水溶性羥基錯離子 Cr(OH)₄⁻（Kf = 8 × 10²⁹）。'
        },
        {
          id: 'c8-q2',
          question: '已知 AgCl 的 Ksp = 1.8 × 10⁻¹⁰，Ag(NH₃)₂⁺ 的形成常數 Kf = 1.7 × 10⁷。則總反應 AgCl(s) + 2 NH₃(aq) ⇌ Ag(NH₃)₂⁺(aq) + Cl⁻(aq) 的平衡常數 K 為何？',
          options: [
            { id: 'a', text: 'K = Ksp + Kf ≈ 1.7 × 10⁷' },
            { id: 'b', text: 'K = Kf / Ksp ≈ 9.4 × 10¹⁶' },
            { id: 'c', text: 'K = Ksp × Kf ≈ 3.1 × 10⁻³' },
            { id: 'd', text: 'K = Ksp / Kf ≈ 1.1 × 10⁻¹⁷' }
          ],
          correctId: 'c',
          explanation: '將溶解平衡式與錯離子形成平衡式相加，總反應平衡常數等於兩者相乘：K = Ksp × Kf = (1.8 × 10⁻¹⁰)(1.7 × 10⁷) = 3.06 × 10⁻³，遠大於純水溶解度積 Ksp，解釋了氨水可溶解 AgCl。'
        },
        {
          id: 'c8-q3',
          question: '工業拜耳法（Bayer Process）精煉鋁土礦時，利用強鹼 NaOH 溶液分離 Al₂O₃ 與紅鏽雜質 Fe₂O₃ 的關鍵化學原理為何？',
          options: [
            { id: 'a', text: 'Fe₂O₃ 是兩性氧化物會溶解，Al₂O₃ 留在固體中' },
            { id: 'b', text: 'Al₂O₃ 具兩性會與強鹼形成可溶性 Al(OH)₄⁻，而非兩性的 Fe₂O₃ 維持固體被過濾去除' },
            { id: 'c', text: 'NaOH 會把 Al³⁺ 還原成液態金屬鋁' },
            { id: 'd', text: 'Al₂O₃ 在純水中極易溶解，不需要強鹼' }
          ],
          correctId: 'b',
          explanation: 'Al(OH)₃／Al₂O₃ 的溶解度隨 pH 呈 U 型曲線，在強鹼下形成水溶性 Al(OH)₄⁻；Fe(OH)₃／Fe₂O₃ 則不具兩性，在強鹼下保持紅泥固體，兩者可輕鬆過濾分離。'
        }
      ],
      problems: [
        {
          id: 'c8-p1',
          label: '應用題 · AgCl 在 1.0 M 氨水中的錯合溶解度計算',
          question: '已知 25 °C 下 AgCl 的 Ksp = 1.8 × 10⁻¹⁰，錯離子 Ag(NH₃)₂⁺ 的形成常數 Kf = 1.7 × 10⁷。請計算 AgCl 在 1.0 M NH₃(aq) 中的莫耳溶解度 s，並比較它比在純水中的溶解度提高了約幾倍？',
          solution: [
            '1. 將兩個平衡式相加得總反應：AgCl(s) + 2 NH₃(aq) ⇌ Ag(NH₃)₂⁺(aq) + Cl⁻(aq)。',
            '2. 總平衡常數 K = Ksp × Kf = (1.8 × 10⁻¹⁰)(1.7 × 10⁷) = 3.06 × 10⁻³。',
            '3. 列出 ICE 表：平衡時 [Ag(NH₃)₂⁺] = [Cl⁻] = s，[NH₃] = 1.0 − 2s，代入 K = s² / (1.0 − 2s)² = 3.06 × 10⁻³。',
            '4. 兩邊開根號：s / (1.0 − 2s) = √(3.06 × 10⁻³) = 0.0553，解得 s = 0.0553 / (1 + 2 × 0.0553) = 0.0498 M ≈ 0.050 M。',
            '5. 純水中 AgCl 的溶解度 = √(1.8 × 10⁻¹⁰) = 1.34 × 10⁻⁵ M；放大倍率 = 0.0498 / (1.34 × 10⁻⁵) ≈ 3,700 倍。'
          ]
        }
      ]
    },
    {
      slug: 'c9-precipitation-analysis',
      badge: '17-9',
      groupId: 'solubility-analysis',
      titleZh: '沉澱預測與陽離子定性分析',
      titleEn: 'Precipitation & Qualitative Analysis',
      summaryZh: '比較混合稀釋後的離子積 Q 與 Ksp 預測是否沉澱，計算選擇性沉澱的安全濃度視窗，並操作五大群陽離子定性分析流程。',
      estimatedMinutes: 7,
      learnSectionId: 'ch17-c9-learn',
      practiceSectionId: 'ch17-c9-practice',
      flashcards: [
        {
          id: 'ch17-fc-10',
          termZh: '選擇性沉澱',
          termEn: 'Selective Precipitation',
          definition: '利用不同難溶鹽 Ksp 的巨大差異，控制沉澱劑濃度或溶液 pH，使混合液中的某一種離子先沉澱析出，而另一種離子仍留在溶液中達成有效分離。',
          example: '在含 Ag⁺ 與 Pb²⁺ 的溶液中緩慢加入 Cl⁻，AgCl 會在 [Cl⁻] = 1.8 × 10⁻⁸ M 就先沉澱，遠早於 PbCl₂。'
        },
        {
          id: 'c9-fc-2',
          termZh: '離子積 Q 與沉澱預測',
          termEn: 'Reaction Quotient (Q) vs. Ksp',
          definition: '混合兩種溶液後，必須先以總體積重新計算各離子稀釋濃度，再求離子積 Q：Q < Ksp 為未飽和（不沉澱），Q = Ksp 剛好飽和，Q > Ksp 為過飽和（產生沉澱）。',
          example: '混合等體積或不等體積的 Pb²⁺ 與 SO₄²⁻ 溶液後若 Q > 6.3 × 10⁻⁷，便會析出白色 PbSO₄。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '在陽離子定性分析中，為何必須先在酸性條件（pH ≈ 1–2）通入 H₂S，濾除沉澱後才調成鹼性（pH ≈ 8）再通入硫化物？',
          options: [
            { id: 'a', text: '因為把 pH 調高比調低更省試劑' },
            { id: 'b', text: '若一開始就用 pH 8，[S²⁻] 過高會讓第 2 群與第 3 群金屬硫化物一起沉澱，無法分群' },
            { id: 'c', text: '因為 H₂S 在鹼性下不會溶解' },
            { id: 'd', text: '因為第 2 群金屬在鹼性下完全不會沉澱' }
          ],
          correctId: 'b',
          explanation: '酸性環境會壓抑 H₂S 解離，使 [S²⁻] 極低，只讓 Ksp 極小的第 2 群（如 CuS）沉澱；濾除後再調至 pH 8 提高 [S²⁻]，才能選擇性沉澱第 3 群（如 ZnS）。'
        },
        {
          id: 'c9-q2',
          question: '將 0.10 L 的 8.0 × 10⁻³ M Pb(NO₃)₂ 與 0.40 L 的 5.0 × 10⁻³ M Na₂SO₄ 混合（已知 PbSO₄ 的 Ksp = 6.3 × 10⁻⁷）。混合後離子積 Q 與沉澱結果為何？',
          options: [
            { id: 'a', text: 'Q = 4.0 × 10⁻⁵ > Ksp，產生沉澱' },
            { id: 'b', text: 'Q = 6.4 × 10⁻⁶ > Ksp，產生白色 PbSO₄ 沉澱' },
            { id: 'c', text: 'Q = 6.4 × 10⁻⁸ < Ksp，不會沉澱' },
            { id: 'd', text: 'Q = 6.3 × 10⁻⁷ = Ksp，剛好飽和' }
          ],
          correctId: 'b',
          explanation: '總體積 V = 0.10 + 0.40 = 0.50 L。稀釋後 [Pb²⁺] = (0.10 × 8.0 × 10⁻³)/0.50 = 1.6 × 10⁻³ M，[SO₄²⁻] = (0.40 × 5.0 × 10⁻³)/0.50 = 4.0 × 10⁻³ M。Q = (1.6 × 10⁻³)(4.0 × 10⁻³) = 6.4 × 10⁻⁶ > 6.3 × 10⁻⁷，故會產生沉澱。'
        },
        {
          id: 'c9-q3',
          question: '在經典五大群陽離子定性分析流程中，加入「6 M HCl」最先分離出的第 1 群沉澱主要包含下列哪一組離子？',
          options: [
            { id: 'a', text: 'Cu²⁺ 與 Cd²⁺（酸不溶硫化物）' },
            { id: 'b', text: 'Ag⁺ 與 Pb²⁺（難溶氯化物）' },
            { id: 'c', text: 'Ca²⁺ 與 Ba²⁺（難溶磷酸鹽）' },
            { id: 'd', text: 'Na⁺ 與 K⁺（焰色試驗辨識）' }
          ],
          correctId: 'b',
          explanation: '第 1 群加入 6 M HCl，利用難溶氯化物 AgCl(s) 與 PbCl₂(s) 的白色沉澱率先分離 Ag⁺ 與 Pb²⁺；後續再依序以酸／鹼硫化物、磷酸鹽與焰色試驗分辨第 2–5 群。'
        }
      ],
      problems: [
        {
          id: 'ch17-p5',
          label: '應用題 · 選擇性沉澱視窗計算',
          question: '一杯混合液含 1.0 × 10⁻² M Ag⁺ 與 2.0 × 10⁻² M Pb²⁺。緩慢加入 Cl⁻ 時，已知 AgCl 的 Ksp = 1.8 × 10⁻¹⁰、PbCl₂ 的 Ksp = 1.7 × 10⁻⁵。哪一種鹽先沉澱？[Cl⁻] 控制在什麼範圍內可只讓第一種鹽沉澱？',
          solution: [
            '1. 使 AgCl 開始沉澱所需 [Cl⁻] = Ksp / [Ag⁺] = (1.8 × 10⁻¹⁰) / (1.0 × 10⁻²) = 1.8 × 10⁻⁸ M。',
            '2. 使 PbCl₂ 開始沉澱所需 [Cl⁻] = √(Ksp / [Pb²⁺]) = √(1.7 × 10⁻⁵ / 2.0 × 10⁻²) = 2.9 × 10⁻² M。',
            '3. AgCl 所需 [Cl⁻] 遠小於 PbCl₂，因此 AgCl 最先沉澱。',
            '4. 只要將 [Cl⁻] 維持在 1.8 × 10⁻⁸ M 到 2.9 × 10⁻² M 之間，即可把 Ag⁺ 幾乎完全沉澱分離而 Pb²⁺ 仍留在溶液中。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch17-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '下列關於「同離子效應」對弱酸解離與難溶鹽溶解平衡的共同影響，哪一項敘述最正確？',
      options: [
        { id: 'a', text: '都會使平衡向右移動，提高解離度或溶解度' },
        { id: 'b', text: '都會使平衡常數（Ka 或 Ksp）數值減小' },
        { id: 'c', text: '都會依據勒沙特列原理使平衡向左移動，壓抑解離或溶解，且常數 Ka／Ksp 不變' },
        { id: 'd', text: '只有加入強酸才會產生同離子效應，可溶性鹽類不會' }
      ],
      correctId: 'c',
      explanation: '無論是弱酸 HA 或難溶鹽 CaF₂，加入共同離子都會使平衡向左移動（壓抑解離或降低溶解度），但平衡常數 Ka 與 Ksp 只取決於溫度，數值維持不變。'
    },
    {
      id: 'rev-q2',
      question: '若想在生化實驗室配製 pH = 7.40 的緩衝溶液，下列哪一組緩衝系統的 pKa 最理想且具有最大的緩衝效能？',
      options: [
        { id: 'a', text: 'HF / F⁻（pKa = 3.17）' },
        { id: 'b', text: 'CH₃COOH / CH₃COO⁻（pKa = 4.74）' },
        { id: 'c', text: 'H₂PO₄⁻ / HPO₄²⁻（pKa = 7.21）' },
        { id: 'd', text: 'NH₄⁺ / NH₃（pKa = 9.25）' }
      ],
      correctId: 'c',
      explanation: '最佳緩衝系統的 pKa 應盡量接近目標 pH（有效範圍約 pKa ± 1）。H₂PO₄⁻/HPO₄²⁻ 的 pKa = 7.21 最接近 7.40，這也是細胞內液與 PBS 緩衝液選用磷酸鹽系統的原因。'
    },
    {
      id: 'rev-q3',
      question: '關於弱酸 HA 以強鹼 NaOH 滴定的過程，哪一個敘述將「緩衝區、半當量點、當量點與指示劑」串聯得最正確？',
      options: [
        { id: 'a', text: '半當量點前不存在緩衝區，當量點 pH = 7.00，適用甲基紅' },
        { id: 'b', text: '當量點前形成 HA/A⁻ 緩衝區，半當量點 pH = pKa，當量點因 A⁻ 水解呈鹼性，應選酚酞' },
        { id: 'c', text: '半當量點 pH 必為 7.00，當量點 pH = pKa，任何指示劑皆適用' },
        { id: 'd', text: '當量點後弱酸曲線仍遠高於強酸曲線，不會重合' }
      ],
      correctId: 'b',
      explanation: '弱酸滴定在當量點前共存 HA 與 A⁻ 形成緩衝區；半當量點 [HA] = [A⁻] 故 pH = pKa；當量點僅剩共軛鹼 A⁻ 水解使 pH > 7，需挑選變色區落在鹼性突躍段的酚酞。'
    },
    {
      id: 'rev-q4',
      question: '某學生用 0.10 M NaOH 滴定 50 mL 0.10 M 醋酸緩衝液（初始含 0.005 mol 醋酸與 0.005 mol 醋酸鈉），與另一杯單純滴定 50 mL 0.10 M 醋酸相比，下列關於緩衝容量與 pH 變化的判斷何者正確？',
      options: [
        { id: 'a', text: '滴入少量 NaOH 時，醋酸緩衝液的 pH 變化明顯小於純水，但在加入 0.005 mol NaOH 後緩衝組分即耗盡' },
        { id: 'b', text: '醋酸緩衝液無論加入多少 NaOH，pH 永遠不會超過 5.0' },
        { id: 'c', text: '緩衝溶液一旦超過 pKa ± 1 範圍，其平衡常數 Ka 就會失效歸零' },
        { id: 'd', text: '當 NaOH 加入量超過 0.005 mol 後，醋酸緩衝液仍可繼續維持 pH = 4.74' }
      ],
      correctId: 'a',
      explanation: '0.005 mol 弱酸最多只能中和 0.005 mol OH⁻；超過該用量後緩衝容量即耗盡（Overwhelmed），過量 OH⁻ 會主導溶液使 pH 驟升。'
    },
    {
      id: 'rev-q5',
      question: '在人體運動時，肌肉大量消耗 O₂、釋出 CO₂ 並使體溫微升。結合血紅素平衡 HbH⁺(aq) + O₂(aq) ⇌ HbO₂(aq) + H⁺(aq)（放熱反應），這三個變化對氧氣釋放的影響為何？',
      options: [
        { id: 'a', text: '三者皆會推動平衡左移，協同促進血紅素在運動組織釋放更多 O₂' },
        { id: 'b', text: 'CO₂ 使 pH 上升而鎖住 O₂，只有溫度升高才幫助釋氧' },
        { id: 'c', text: '耗氧與產酸互相抵銷，血紅素釋氧效率維持不變' },
        { id: 'd', text: '放熱反應升溫會使平衡右移，把更多 O₂ 綁回血紅素' }
      ],
      correctId: 'a',
      explanation: '肌肉 [O₂] 降低、CO₂ 增加使 [H⁺] 上升、以及放熱反應遇到體溫升高，三項擾動全部遵循勒沙特列原理將平衡向左推移，精準促使 HbO₂ 釋放 O₂。'
    },
    {
      id: 'rev-q6',
      question: '在 50.0 mL 0.10 M H₃PO₃（pKa1 = 1.3，pKa2 = 6.7）以 0.10 M NaOH 滴定的實驗中，哪一個說法是正確的？',
      options: [
        { id: 'a', text: 'H₃PO₃ 共有 3 個可解離質子，因此曲線會出現三個當量點' },
        { id: 'b', text: '加入 25.0 mL NaOH 時 pH ≈ 1.3，加入 75.0 mL NaOH 時 pH ≈ 6.7，分別對應 pKa1 與 pKa2' },
        { id: 'c', text: '加入 100.0 mL NaOH 時溶液主要物種為未解離的 H₃PO₃' },
        { id: 'd', text: '兩次半當量點之間沒有任何緩衝作用' }
      ],
      correctId: 'b',
      explanation: '亞磷酸 H₃PO₃ 有 1 個 H 直接接在磷上不可解離，故屬二元酸，只具兩個當量點（50 mL、100 mL），半當量點位於 25 mL（pH = pKa1 = 1.3）與 75 mL（pH = pKa2 = 6.7）。'
    },
    {
      id: 'rev-q7',
      question: '25 °C 下三種難溶鹽的 Ksp 分別為：AgCl（1:1）= 1.8 × 10⁻¹⁰、BaSO₄（1:1）= 1.1 × 10⁻¹⁰、Ag₂CrO₄（2:1）= 1.1 × 10⁻¹²。若將三者依「純水莫耳溶解度 s 由大到小」排序，何者正確？',
      options: [
        { id: 'a', text: 'AgCl > BaSO₄ > Ag₂CrO₄' },
        { id: 'b', text: 'Ag₂CrO₄ > AgCl > BaSO₄' },
        { id: 'c', text: 'BaSO₄ > AgCl > Ag₂CrO₄' },
        { id: 'd', text: 'Ag₂CrO₄ > BaSO₄ > AgCl' }
      ],
      correctId: 'b',
      explanation: '計算各鹽莫耳溶解度：AgCl 為 √(1.8 × 10⁻¹⁰) = 1.34 × 10⁻⁵ M；BaSO₄ 為 √(1.1 × 10⁻¹⁰) = 1.05 × 10⁻⁵ M；Ag₂CrO₄ 為 ∛(1.1 × 10⁻¹² / 4) = 6.50 × 10⁻⁵ M。因此順序為 Ag₂CrO₄ > AgCl > BaSO₄！'
    },
    {
      id: 'rev-q8',
      question: '手邊有 AgCl(s) 與 Mg(OH)₂(s) 兩種白色沉澱。若想只用「強酸（HNO₃）」或「濃氨水（NH₃）」就讓它們各自溶解並加以區分，下列操作何者最正確？',
      options: [
        { id: 'a', text: 'AgCl 加強酸溶解；Mg(OH)₂ 加濃氨水溶解' },
        { id: 'b', text: 'Mg(OH)₂ 加強酸溶解（酸鹼中和）；AgCl 加濃氨水溶解（形成錯離子 Ag(NH₃)₂⁺）' },
        { id: 'c', text: '兩者都能迅速溶於稀 HNO₃' },
        { id: 'd', text: '兩者都無法溶於任何酸或配體試劑' }
      ],
      correctId: 'b',
      explanation: 'OH⁻ 為強鹼性陰離子，加 HNO₃ 可溶解 Mg(OH)₂；Cl⁻ 為強酸共軛鹼不受酸影響，但 Ag⁺ 可與 NH₃ 形成穩定錯離子 Ag(NH₃)₂⁺（Kf = 1.7 × 10⁷）使 AgCl 溶解。'
    },
    {
      id: 'rev-q9',
      question: '比較自來水鉛管腐蝕事件中的三個因素，下列何者會「加速」老舊鉛管內的保護層溶解並釋出更多鉛離子？',
      options: [
        { id: 'a', text: '添加適量磷酸鹽（PO₄³⁻）抑制劑以形成難溶鈍化層' },
        { id: 'b', text: '將水質 pH 維持在偏鹼性（約 pH 8.0）' },
        { id: 'c', text: '停加磷酸鹽、水質偏酸（pH 下降），並含有高濃度 Cl⁻ 形成可溶性錯離子 PbCl₃⁻／PbCl₄²⁻' },
        { id: 'd', text: '降低水中氯離子濃度並嚴格控制 pH 穩定' }
      ],
      correctId: 'c',
      explanation: '缺乏磷酸鹽保護層、pH 下降溶解鹼性陰離子保護膜（Pb₃(PO₄)₂ 與 PbCO₃），加上高濃度 Cl⁻ 錯合拉出 Pb²⁺，三重因素聯手導致鉛濃度暴增。'
    },
    {
      id: 'rev-q10',
      question: '一杯未知水溶液中可能同時含 Ag⁺、Cu²⁺、Fe³⁺ 與 K⁺。若依序執行：① 加 6 M HCl 過濾 → ② 酸性條件通入 H₂S 過濾 → ③ 調至弱鹼性（pH ≈ 8）加入 (NH₄)₂S 過濾，則最終留在濾液中的陽離子與各步驟沉澱對應何者正確？',
      options: [
        { id: 'a', text: '① 得 AgCl；② 得 CuS；③ 得 Fe(OH)₃；濾液僅留 K⁺' },
        { id: 'b', text: '① 得 CuS；② 得 AgCl；③ 得 K₂S；濾液留 Fe³⁺' },
        { id: 'c', text: '① 得 Fe(OH)₃；② 得 AgCl；③ 得 CuS；濾液留 K⁺' },
        { id: 'd', text: 'Ag⁺ 與 Cu²⁺ 會一起在步驟 ③ 才沉澱' }
      ],
      correctId: 'a',
      explanation: '第 1 群加 6 M HCl 沉澱白色 AgCl；第 2 群在酸性低 [S²⁻] 下沉澱黑色 CuS；第 3 群在弱鹼性下沉澱紅棕色 Fe(OH)₃；第 5 群的 K⁺ 不沉澱，最終留在濾液中以紫色焰色鑑定。'
    }
  ]
}
