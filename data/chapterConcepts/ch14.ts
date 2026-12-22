import type { ChapterConceptMap } from './types'

export const CH14_CONCEPT_MAP: ChapterConceptMap = {
  chapterNumber: 14,
  chapterKey: 'ch14',
  partLabel: 'Part IV · Kinetics, Equilibrium & Thermodynamics · Chapter 14',
  titleZh: '化學動力學',
  subtitleEn: 'Chemical Kinetics',
  introStory:
    '冬眠中的北極地松鼠體溫驟降至 3 °C，讓新陳代謝大幅放緩；而汽車安全氣囊卻必須在碰撞瞬間的數十毫秒內完成化學分解充氣。熱力學只能告訴我們反應「能不能」自發發生，卻無法決定「有多快」。本章將帶你從影響反應快慢的四大因素出發，建立速率定律與積分速率方程式、掌握半衰期直覺，再深入碰撞理論、阿瑞尼斯活化能、多步驟反應機構與催化劑／酵素的加速奧秘。',
  groups: [
    {
      id: 'rate-laws-basics',
      labelZh: '一、反應速率與速率定律',
      labelEn: 'Reaction Rates & Rate Laws',
      descriptionZh: '探討影響反應快慢的四大巨觀因素，學會量化平均與瞬時速率、比爾定律光譜監測，並透過初速率法決定實驗速率定律與級數。',
      color: 'teal'
    },
    {
      id: 'integrated-half-life',
      labelZh: '二、積分速率與半衰期',
      labelEn: 'Integrated Rate Laws & Half-Life',
      descriptionZh: '連結濃度與時間的演化關係，利用線性圖判別零／一／二級反應，並掌握半衰期在環境降解與臨床醫藥動力學上的應用。',
      color: 'amber'
    },
    {
      id: 'collision-mechanisms-catalysis',
      labelZh: '三、碰撞理論、反應機構與催化',
      labelEn: 'Collision Theory, Mechanisms & Catalysis',
      descriptionZh: '從微觀位向與動能分布詮釋活化能，利用阿瑞尼斯方程式定量預測溫度效應，拆解反應機構與速率決定步驟，並比較均相、異相與酵素催化。',
      color: 'emerald'
    }
  ],
  concepts: [
    {
      slug: 'c1-reaction-factors',
      badge: '14-1',
      groupId: 'rate-laws-basics',
      titleZh: '影響反應速率的四大因素',
      titleEn: 'Factors Affecting Reaction Rates',
      summaryZh: '理解反應物物理狀態與表面積、濃度、溫度及催化劑如何透過碰撞頻率與有效能障影響反應快慢。',
      estimatedMinutes: 5,
      learnSectionId: 'ch14-c1-learn',
      practiceSectionId: 'ch14-c1-practice',
      flashcards: [
        {
          id: 'c1-fc-1',
          termZh: '影響反應速率的四大因素',
          termEn: 'Four Factors Affecting Reaction Rate',
          definition: '影響化學反應快慢的四個主要因素為：(1) 反應物狀態與接觸表面積、(2) 反應物濃度（或分壓）、(3) 反應溫度、(4) 催化劑。',
          example: '將鋼絲絨放入純氧中比在空氣中燃燒更劇烈（濃度提高）；把生乳冷藏在 5 °C 可延長保存期限（溫度降低）。'
        },
        {
          id: 'c1-fc-2',
          termZh: '異相反應與表面積效應',
          termEn: 'Heterogeneous Reactions & Surface Area',
          definition: '在固液或固氣等異相反應中，反應只能發生在相與相的接觸界面上。將固體粉碎為細粉可大幅增加總表面積與碰撞頻率，進而加快反應。',
          example: '細碎藥粉比整顆藥錠更快溶解並被腸胃吸收；麵粉懸浮於空氣中遇火花甚至可能發生粉塵爆炸。'
        }
      ],
      quizQuestions: [
        {
          id: 'c1-q1',
          question: '將相同質量的鐵塊磨成極細的鐵粉後置於相同濃度的鹽酸中，反應速率明顯加快的最主要原因為何？',
          options: [
            { id: 'a', text: '降低該反應的活化能 Eₐ' },
            { id: 'b', text: '增加固液兩相之間的接觸表面積，提高碰撞頻率' },
            { id: 'c', text: '使反應的焓變 ΔH 變得更負' },
            { id: 'd', text: '改變鐵原子的電子組態與活性' }
          ],
          correctId: 'b',
          explanation: '磨成粉末不改變活化能 Eₐ 或反應熱 ΔH，而是大幅增加暴露在酸溶液中的固體表面積，使單位時間內的碰撞次數增加，反應加快。'
        },
        {
          id: 'c1-q2',
          question: '下列哪一項措施「主要」是透過降低活化門檻 Eₐ（而非僅提高碰撞頻率）來加速反應？',
          options: [
            { id: 'a', text: '將氣體反應物的壓力加倍' },
            { id: 'b', text: '攪拌異相混合液' },
            { id: 'c', text: '加入適當的催化劑' },
            { id: 'd', text: '將塊狀石灰石敲碎成小顆粒' }
          ],
          correctId: 'c',
          explanation: '提高壓力、攪拌與敲碎固體皆是增加分子間的碰撞頻率或接觸機會；只有催化劑能提供活化能 Eₐ 更低的新反應途徑，使高能有效碰撞比例大幅飆升。'
        },
        {
          id: 'c1-q3',
          question: '北極地松鼠在冬眠期間體溫可降至約 3 °C，其新陳代謝速率隨之大幅減慢。造成此現象最核心的動力學原因是什麼？',
          options: [
            { id: 'a', text: '低溫降低了分子的平均動能，使跨越活化能門檻的有效碰撞比例驟減' },
            { id: 'b', text: '低溫使體內酵素的活化能升高為原本的十倍' },
            { id: 'c', text: '低溫會直接讓所有放熱反應變成吸熱反應' },
            { id: 'd', text: '低溫減少了體內血液中的氧氣總質量' }
          ],
          correctId: 'a',
          explanation: '溫度下降會同時略微降低碰撞頻率並指數級減少動能 ≥ Eₐ 的分子比例，其中後者對反應速率的減緩影響最為顯著。'
        }
      ],
      problems: [
        {
          id: 'c1-p1',
          label: '實驗設計 · 分離驗證影響反應速率的四個變因',
          question: '某學生想探討「大理石（CaCO₃）與鹽酸反應生成 CO₂ 氣體」的速率如何受到 (a) 表面積、(b) 濃度、(c) 溫度影響。請針對這三組實驗設計控制變因方案，說明各組的操縱變因、控制變因、可量測的應變變因與預期結果。',
          solution: [
            '(a) 表面積實驗：操縱變因＝大理石粒徑（整塊 vs. 細碎顆粒）；控制變因＝CaCO₃ 總質量（例如皆為 2.0 g）、HCl 體積與濃度（例如 50 mL 1.0 M）、溫度（25 °C）。預期細碎顆粒組的 CO₂ 生成速率明顯較快。',
            '(b) 濃度實驗：操縱變因＝HCl 濃度（例如 0.5 M vs. 1.0 M vs. 2.0 M）；控制變因＝相同粒徑與質量的 CaCO₃、相同酸液體積、相同溫度。預期酸濃度越高，碰撞越頻繁，初期產生氣泡越快。',
            '(c) 溫度實驗：操縱變因＝水浴溫度（例如 15 °C vs. 25 °C vs. 40 °C）；控制變因＝相同粒徑與質量的 CaCO₃、相同濃度與體積的 HCl。預期溫度越高，跨越活化能的有效碰撞比例暴增，反應速率大幅上升。',
            '應變變因量測：可用排水集氣法搭配碼表記錄固定時間（如每 10 s）收集到的 CO₂ 體積，或將錐形瓶置於電子天平上記錄 CO₂ 逸失造成的總質量減少速率。'
          ]
        }
      ]
    },
    {
      slug: 'c2-reaction-rates',
      badge: '14-2',
      groupId: 'rate-laws-basics',
      titleZh: '平均／瞬時速率、計量與光譜',
      titleEn: 'Reaction Rates, Stoichiometry & Spectroscopy',
      summaryZh: '區分平均速率（割線斜率）與瞬時速率（切線斜率），運用計量係數換算統一反應速率，並以比爾定律光譜即時追蹤濃度。',
      estimatedMinutes: 6,
      learnSectionId: 'ch14-c2-learn',
      practiceSectionId: 'ch14-c2-practice',
      flashcards: [
        {
          id: 'reaction-rate-instant',
          termZh: '反應速率與瞬時速率',
          termEn: 'Reaction Rate & Instantaneous Rate',
          definition: '反應速率表示單位時間內反應物或產物濃度的變化量（通常單位為 M/s，並以正值表示）。瞬時速率是濃度–時間曲線在特定時刻的切線斜率量值。',
          example: '開車 160 km 花 2 小時，平均車速為 80 km/h；當下時速表上的數字則對應瞬時速率。'
        },
        {
          id: 'c2-fc-3',
          termZh: '統一反應速率與計量係數',
          termEn: 'Normalized Rate & Stoichiometry',
          definition: '對於一般反應 aA + bB → cC + dD，各物種濃度變化速率除以各自係數後皆相等，定義為統一反應速率：Rate = −(1/a)(Δ[A]/Δt) = −(1/b)(Δ[B]/Δt) = +(1/c)(Δ[C]/Δt) = +(1/d)(Δ[D]/Δt)。',
          example: '在 2 O₃ → 3 O₂ 中，每消耗 2 mol O₃ 生成 3 mol O₂，故 O₃ 消失速率是 O₂ 生成速率的 2/3 倍。'
        },
        {
          id: 'beers-law',
          termZh: '比爾定律光譜監測',
          termEn: "Beer's Law (A = εlc)",
          definition: '在特定波長下，溶液對光的吸收度 A 與有色物種的莫耳濃度 c、光徑 l 及莫耳吸光係數 ε 成正比，可用來即時追蹤反應濃度變化。',
          example: 'HI 分解生成紫紅色碘（I₂）時，溶液顏色越深、吸收度越高，代表 I₂ 濃度越大。'
        }
      ],
      quizQuestions: [
        {
          id: 'c2-q1',
          question: '在反應 N₂O₄(g) → 2 NO₂(g) 中，N₂O₄ 的消失速率與 NO₂ 的生成速率有何關係？',
          options: [
            { id: 'a', text: 'Rate = −Δ[N₂O₄]/Δt = Δ[NO₂]/Δt' },
            { id: 'b', text: 'Rate = −½ Δ[N₂O₄]/Δt = Δ[NO₂]/Δt' },
            { id: 'c', text: 'Rate = −Δ[N₂O₄]/Δt = ½ Δ[NO₂]/Δt' },
            { id: 'd', text: '兩者無法相互換算' }
          ],
          correctId: 'c',
          explanation: '每消耗 1 mol N₂O₄ 會生成 2 mol NO₂，因此 NO₂ 的生成速率是 N₂O₄ 消失速率的 2 倍；統一反應速率須除以各自係數：−Δ[N₂O₄]/Δt = (1/2)Δ[NO₂]/Δt。'
        },
        {
          id: 'c2-q2',
          question: '某反應進行時，若在濃度–時間曲線 [A] vs. t 上觀察 t = 0 s 與 t = 400 s 兩處，關於「瞬時速率」的敘述何者正確？',
          options: [
            { id: 'a', text: '通常 t = 0 s 時的切線較陡，代表初速率大於 t = 400 s 的瞬時速率' },
            { id: 'b', text: '兩處的切線斜率必定完全相同' },
            { id: 'c', text: 't = 400 s 時的切線斜率量值稱為平均速率' },
            { id: 'd', text: '反應物濃度隨時間下降，因此瞬時反應速率必須記為負值' }
          ],
          correctId: 'a',
          explanation: '一般反應物濃度隨時間遞減，使得曲線斜率由陡變緩；依慣例，反應速率以正值表示（對反應物加負號）。兩點間的割線斜率才是平均速率。'
        },
        {
          id: 'c2-q3',
          question: '使用分光光度計監測某有色產物生成，在光徑 l = 1.0 cm、莫耳吸光係數 ε = 2800 M⁻¹·cm⁻¹ 下測得吸收度 A = 0.56。該產物當下的濃度為何？',
          options: [
            { id: 'a', text: '2.0 × 10⁻⁴ M' },
            { id: 'b', text: '5.0 × 10⁻³ M' },
            { id: 'c', text: '1.6 × 10³ M' },
            { id: 'd', text: '2.0 × 10⁻² M' }
          ],
          correctId: 'a',
          explanation: '由比爾定律 A = εlc 可解得 c = A / (εl) = 0.56 / (2800 × 1.0) = 2.0 × 10⁻⁴ M。'
        }
      ],
      problems: [
        {
          id: 'c2-p1',
          label: '計算題 · 化學計量速率換算與比爾定律應用',
          question: '針對反應 2 N₂O₅(g) → 4 NO₂(g) + O₂(g)，在定溫定容容器內於 t = 0 s 至 t = 200 s 之間，[N₂O₅] 由 0.0200 M 降至 0.0120 M。(a) 計算這段期間 N₂O₅ 的平均消失速率、統一反應速率，以及 NO₂ 與 O₂ 的平均生成速率。(b) 若另一反應以光譜法追蹤紫紅色 I₂，已知 ε = 5600 M⁻¹·cm⁻¹、比色槽光徑 l = 1.0 cm，當測得吸收度 A = 0.448 時，求 [I₂] 濃度。',
          solution: [
            '(a) N₂O₅ 平均消失速率 = −Δ[N₂O₅]/Δt = −(0.0120 − 0.0200) / 200 = 0.0080 / 200 = 4.00 × 10⁻⁵ M/s。',
            '統一反應速率 = (1/2) × (4.00 × 10⁻⁵) = 2.00 × 10⁻⁵ M/s。',
            'NO₂ 平均生成速率 = 4 × (2.00 × 10⁻⁵) = 8.00 × 10⁻⁵ M/s；O₂ 平均生成速率 = 1 × (2.00 × 10⁻⁵) = 2.00 × 10⁻⁵ M/s。',
            '(b) 代入比爾定律 A = εlc：[I₂] = A / (εl) = 0.448 / (5600 × 1.0) = 8.00 × 10⁻⁵ M。'
          ]
        }
      ]
    },
    {
      slug: 'c3-rate-laws',
      badge: '14-3',
      groupId: 'rate-laws-basics',
      titleZh: '速率定律與初速率法',
      titleEn: 'Rate Laws & Method of Initial Rates',
      summaryZh: '學會從控制變因的初速率實驗數據推導反應級數、寫出速率定律、計算速率常數 k 與對應單位。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c3-learn',
      practiceSectionId: 'ch14-c3-practice',
      flashcards: [
        {
          id: 'rate-law-order',
          termZh: '速率定律與反應級數',
          termEn: 'Rate Law & Reaction Order',
          definition: '速率定律（Rate = k[A]ᵐ[B]ⁿ）描述速率如何隨反應物濃度變化；指數 m、n 稱為反應級數，必須由實驗測定，不可直接從平衡方程式係數照抄。',
          example: '若對 A 為二級反應，將 [A] 加倍會使反應速率變為 4 倍；對零級反應物而言，改變濃度則速率不變。'
        },
        {
          id: 'rate-constant-units',
          termZh: '速率常數與單位',
          termEn: 'Rate Constant (k) & Units',
          definition: '速率常數 k 反映反應本身在特定溫度與催化條件下的快慢，不受濃度影響，但會隨溫度與催化劑改變。其單位隨總級數而定：0 級 M·s⁻¹、1 級 s⁻¹、2 級 M⁻¹·s⁻¹、3 級 M⁻²·s⁻¹。',
          example: '當反應速率的單位為 M/s 且為總二級反應時，k = Rate/[A]² 的單位為 M⁻¹·s⁻¹。'
        }
      ],
      quizQuestions: [
        {
          id: 'c3-q1',
          question: '某取代反應的實驗速率定律為 Rate = k[(CH₃)₃CCl]。若將另一反應物 CH₃OH 的濃度加倍，反應速率會如何變化？',
          options: [
            { id: 'a', text: '維持不變' },
            { id: 'b', text: '變為原來的 2 倍' },
            { id: 'c', text: '變為原來的 4 倍' },
            { id: 'd', text: '減半' }
          ],
          correctId: 'a',
          explanation: 'CH₃OH 並未出現在速率定律中，表示對 CH₃OH 為零級反應，因此改變其濃度（只要仍足夠參與反應）不會改變反應速率。'
        },
        {
          id: 'c3-q2',
          question: '反應 NO₂(g) + CO(g) → NO(g) + CO₂(g) 測得：[NO₂]=0.10, [CO]=0.10 時速率 0.0050 M/s；[NO₂]=0.40, [CO]=0.10 時速率 0.080 M/s；[NO₂]=0.10, [CO]=0.20 時速率 0.0050 M/s。其速率定律與 k 值為何？',
          options: [
            { id: 'a', text: 'Rate = k[NO₂][CO]，k = 0.50 M⁻¹·s⁻¹' },
            { id: 'b', text: 'Rate = k[NO₂]²，k = 0.50 M⁻¹·s⁻¹' },
            { id: 'c', text: 'Rate = k[CO]²，k = 0.50 M⁻¹·s⁻¹' },
            { id: 'd', text: 'Rate = k[NO₂]²[CO]，k = 5.0 M⁻²·s⁻¹' }
          ],
          correctId: 'b',
          explanation: '固定 [CO] 將 [NO₂] 放大 4 倍，速率放大 16 倍（4²），故對 NO₂ 為 2 級；[CO] 加倍速率不變，故對 CO 為 0 級。代入第一組得 k = 0.0050 / (0.10)² = 0.50 M⁻¹·s⁻¹。'
        },
        {
          id: 'c3-q3',
          question: '某氣相反應在固定溫度下測得總反應級數為 3 級（速率單位為 M/s）。下列何者為該反應速率常數 k 的正確單位？',
          options: [
            { id: 'a', text: 's⁻¹' },
            { id: 'b', text: 'M·s⁻¹' },
            { id: 'c', text: 'M⁻¹·s⁻¹' },
            { id: 'd', text: 'M⁻²·s⁻¹' }
          ],
          correctId: 'd',
          explanation: '總級數 n 的 k 單位通式為 M^(1−n)·s⁻¹。當 n = 3 時，1 − 3 = −2，因此 k 的單位為 M⁻²·s⁻¹。'
        }
      ],
      problems: [
        {
          id: 'p1-no-o2-initial-rates',
          label: '初速率法 · 求速率定律與速率常數',
          question: '在固定溫度下研究反應 2 NO(g) + O₂(g) → 2 NO₂(g) 的 NO 消失初速率，得三組數據：(1) [NO]=0.0126 M, [O₂]=0.0125 M, 初速率=1.41×10⁻² M/s；(2) [NO]=0.0252 M, [O₂]=0.0125 M, 初速率=5.64×10⁻² M/s；(3) [NO]=0.0252 M, [O₂]=0.0250 M, 初速率=1.13×10⁻¹ M/s。請寫出速率定律、計算平均 k（含單位），並求 [NO]=0.0750 M、[O₂]=0.0100 M 時 O₂ 的消失速率。',
          solution: [
            '比較 (1) 與 (2)：[O₂] 固定，[NO] 加倍（2×），速率從 1.41×10⁻² 增為 5.64×10⁻²（4× = 2²），故對 NO 為二級反應。',
            '比較 (2) 與 (3)：[NO] 固定，[O₂] 加倍（2×），速率從 5.64×10⁻² 增為 1.13×10⁻¹（2× = 2¹），故對 O₂ 為一級反應。',
            '速率定律：Rate = −Δ[NO]/Δt = k[NO]²[O₂]（總級數為 3 級，k 單位為 M⁻²·s⁻¹）。',
            '代入三組計算並取平均：k ≈ 7.11 × 10³ M⁻²·s⁻¹。',
            '當 [NO]=0.0750 M、[O₂]=0.0100 M 時：−Δ[NO]/Δt = (7.11×10³)(0.0750)²(0.0100) = 0.400 M/s；依係數比 2:1，O₂ 消失速率為 0.400 / 2 = 0.200 M/s。'
          ]
        }
      ]
    },
    {
      slug: 'c4-integrated-rates',
      badge: '14-4',
      groupId: 'integrated-half-life',
      titleZh: '零／一／二級積分速率定律',
      titleEn: 'Integrated Rate Laws & Linear Plots',
      summaryZh: '掌握零、一、二級反應的濃度–時間積分式，透過 [A]、ln[A]、1/[A] 對時間作圖的線性檢驗找出反應級數與 k 值。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c4-learn',
      practiceSectionId: 'ch14-c4-practice',
      flashcards: [
        {
          id: 'integrated-rate-laws',
          termZh: '零／一／二級積分速率定律',
          termEn: 'Integrated Rate Laws',
          definition: '連結濃度與時間的方程式：零級 [A]ₜ = −kt + [A]₀、一級 ln[A]ₜ = −kt + ln[A]₀、二級 1/[A]ₜ = kt + 1/[A]₀。將對應座標對時間作圖會呈直線。',
          example: '若實驗數據的 1/[NO₂] 對 t 圖呈現完美直線，表示該反應對 NO₂ 為二級，斜率即等於 +k。'
        },
        {
          id: 'c4-fc-2',
          termZh: '線性圖判別反應級數口訣',
          termEn: 'Linear Plot Test for Reaction Order',
          definition: '將濃度數據轉換後對時間 t 作線性迴歸，比較決定係數 R²：[A] vs. t 為直線→零級（斜率 −k）；ln[A] vs. t 為直線→一級（斜率 −k）；1/[A] vs. t 為直線→二級（斜率 +k）。',
          example: 'NH₃ 在金屬表面完全飽和時進行零級催化分解，其 [NH₃] 對 t 直接呈現負斜率直線。'
        }
      ],
      quizQuestions: [
        {
          id: 'c4-q1',
          question: '某單一反應物分解反應 A → 產物，若以 ln[A] 對時間作圖得到一條斜率為 −3.0 × 10⁻² s⁻¹ 的直線，下列敘述何者正確？',
          options: [
            { id: 'a', text: '屬於二級反應，且 k = 3.0 × 10⁻² M⁻¹·s⁻¹' },
            { id: 'b', text: '屬於一級反應，且 k = 3.0 × 10⁻² s⁻¹' },
            { id: 'c', text: '屬於零級反應，且速率隨時間不變' },
            { id: 'd', text: '初始濃度 [A]₀ 一定等於 1.0 M' }
          ],
          correctId: 'b',
          explanation: 'ln[A] 對 t 呈直線代表一級反應，斜率為 −k，故 k = 3.0 × 10⁻² s⁻¹。截距是 ln[A]₀，題目未提供截距數值因此無法斷定 [A]₀ = 1.0 M。'
        },
        {
          id: 'c4-q2',
          question: '某二級反應 2 A → 產物 的速率常數 k = 0.50 M⁻¹·s⁻¹。若初始濃度 [A]₀ = 0.020 M，請問經過 t = 100 s 後，[A] 剩下多少？',
          options: [
            { id: 'a', text: '0.0050 M' },
            { id: 'b', text: '0.010 M' },
            { id: 'c', text: '0.015 M' },
            { id: 'd', text: '0.0020 M' }
          ],
          correctId: 'b',
          explanation: '代入二級積分速率定律 1/[A]ₜ = kt + 1/[A]₀ = (0.50)(100) + 1/0.020 = 50 + 50 = 100 M⁻¹，故 [A]ₜ = 1/100 = 0.010 M。'
        },
        {
          id: 'c4-q3',
          question: '某零級反應 A → 產物 的 k = 0.020 M·s⁻¹。若初始濃度 [A]₀ = 0.50 M，經過 t = 15 s 後，剩餘濃度 [A] 為何？',
          options: [
            { id: 'a', text: '0.20 M' },
            { id: 'b', text: '0.30 M' },
            { id: 'c', text: '0.37 M' },
            { id: 'd', text: '0.15 M' }
          ],
          correctId: 'a',
          explanation: '代入零級積分速率定律 [A]ₜ = −kt + [A]₀ = −(0.020)(15) + 0.50 = −0.30 + 0.50 = 0.20 M。'
        }
      ],
      problems: [
        {
          id: 'p2-first-order-insecticide',
          label: '一級積分速率與半衰期',
          question: '某殺蟲劑在 12 °C 湖水中的分解遵循一級動力學，k = 1.45 yr⁻¹。若意外排入使初始濃度達 5.0 × 10⁻⁷ g/cm³，請計算：(a) 1.00 年後的殘留濃度；(b) 濃度降至 3.0 × 10⁻⁷ g/cm³ 所需時間；(c) 此降解反應的半衰期。',
          solution: [
            '(a) 使用 ln[A]ₜ = −kt + ln[A]₀：ln[A]₁ = −(1.45)(1.00) + ln(5.0×10⁻⁷) = −1.45 − 14.51 = −15.96 ⇒ [A]₁ = e^(−15.96) ≈ 1.2 × 10⁻⁷ g/cm³。',
            '(b) t = −ln([A]ₜ / [A]₀) / k = −ln(3.0×10⁻⁷ / 5.0×10⁻⁷) / 1.45 = 0.5108 / 1.45 ≈ 0.35 yr。',
            '(c) 一級反應半衰期 t₁/₂ = ln(2) / k = 0.693 / 1.45 ≈ 0.48 yr（約 5.7 個月）。'
          ]
        }
      ]
    },
    {
      slug: 'c5-half-life',
      badge: '14-5',
      groupId: 'integrated-half-life',
      titleZh: '半衰期與環境醫藥動力學',
      titleEn: 'Half-Life & Real-World Decay Kinetics',
      summaryZh: '比較零、一、二級反應的半衰期公式與連續半衰期變化規律，並應用於大氣污染物降解與臨床藥物代謝估算。',
      estimatedMinutes: 6,
      learnSectionId: 'ch14-c5-learn',
      practiceSectionId: 'ch14-c5-practice',
      flashcards: [
        {
          id: 'half-life',
          termZh: '半衰期',
          termEn: 'Half-Life (t₁/₂)',
          definition: '反應物濃度降為初始值一半所需的時間。一級反應的 t₁/₂ = ln(2)/k ≈ 0.693/k，完全不受初始濃度影響；二級反應 t₁/₂ = 1/(k[A]₀)，越稀釋越長。',
          example: '大氣中溴甲烷（CH₃Br）降解半衰期約 0.8 年，每過 0.8 年剩餘量減半（50% → 25% → 12.5%）。'
        },
        {
          id: 'c5-fc-2',
          termZh: '連續半衰期的級數特徵',
          termEn: 'Successive Half-Lives by Order',
          definition: '零級反應 t₁/₂ = [A]₀/(2k)，每一輪耗時減半（t₁ → ½t₁ → ¼t₁）；一級反應每一輪耗時永遠固定相等（t₁ → t₁ → t₁）；二級反應 t₁/₂ = 1/(k[A]₀)，每一輪耗時加倍（t₁ → 2t₁ → 4t₁）。',
          example: '透過連續減半所需的時間是否固定、變短或變長，可以快速直覺判斷反應級數。'
        }
      ],
      quizQuestions: [
        {
          id: 'c5-q1',
          question: '某物質進行一級反應降解，經過 3 個半衰期後仍剩下 10.0 g。請問反應開始前原本有多少克？',
          options: [
            { id: 'a', text: '30.0 g' },
            { id: 'b', text: '40.0 g' },
            { id: 'c', text: '60.0 g' },
            { id: 'd', text: '80.0 g' }
          ],
          correctId: 'd',
          explanation: '每經過 1 個半衰期剩餘量減半，3 個半衰期後剩餘 (1/2)³ = 1/8。因此原量 = 10.0 g × 8 = 80.0 g。'
        },
        {
          id: 'c5-q2',
          question: '某臨床抗生素在體內遵循一級代謝，半衰期約 40 分鐘。給藥後 120 分鐘（不考慮再給藥），體內血藥濃度約為剛給藥時的百分之多少？',
          options: [
            { id: 'a', text: '50.0%' },
            { id: 'b', text: '25.0%' },
            { id: 'c', text: '12.5%' },
            { id: 'd', text: '6.25%' }
          ],
          correctId: 'c',
          explanation: '經過的半衰期數 = 120 / 40 = 3 次。一級反應每輪減半，剩餘比例 = (1/2)³ × 100% = 12.5%。'
        },
        {
          id: 'c5-q3',
          question: '某二級反應的速率常數 k = 2.0 M⁻¹·s⁻¹，若初始濃度 [A]₀ = 0.10 M，請問它的第一個半衰期與第二個半衰期（0.050 M → 0.025 M）分別為何？',
          options: [
            { id: 'a', text: '5.0 s 與 5.0 s' },
            { id: 'b', text: '5.0 s 與 10 s' },
            { id: 'c', text: '5.0 s 與 2.5 s' },
            { id: 'd', text: '10 s 與 20 s' }
          ],
          correctId: 'b',
          explanation: '二級反應 t₁/₂ = 1/(k[A]₀)。第一輪：1/(2.0 × 0.10) = 5.0 s；第二輪濃度減半為 0.050 M，t₁/₂ = 1/(2.0 × 0.050) = 10 s（加倍）。'
        }
      ],
      problems: [
        {
          id: 'c5-p1',
          label: '計算題 · 零／一／二級連續半衰期與溴甲烷降解',
          question: '請分別完成以下三題半衰期分析：(a) 農業燻蒸劑溴甲烷（CH₃Br）在大氣中的降解遵循一級動力學，半衰期約 0.80 yr，求速率常數 k 與 2.40 yr 後的剩餘百分比；(b) 某二級反應 k = 0.50 M⁻¹·s⁻¹、[A]₀ = 0.20 M，求濃度降至初始值 25%（0.050 M）所需的總時間；(c) 若改為零級反應 k = 0.010 M·s⁻¹、[A]₀ = 0.20 M，比較第一與第二個半衰期的長度。',
          solution: [
            '(a) 一級反應 k = ln(2) / t₁/₂ = 0.693 / 0.80 ≈ 0.87 yr⁻¹。2.40 yr = 3 個半衰期，剩餘比例 = (1/2)³ × 100% = 12.5%。',
            '(b) 二級反應第一輪 t₁/₂(1) = 1 / (0.50 × 0.20) = 10 s（0.20 → 0.10 M）；第二輪 t₁/₂(2) = 1 / (0.50 × 0.10) = 20 s（0.10 → 0.050 M）。總時間 = 10 + 20 = 30 s（可用 (1/0.050 − 1/0.20)/0.50 = 30 s 驗算）。',
            '(c) 零級反應第一輪 t₁/₂(1) = [A]₀ / (2k) = 0.20 / (2 × 0.010) = 10 s；第二輪濃度減半為 0.10 M，故 t₁/₂(2) = 0.10 / (2 × 0.010) = 5.0 s（每輪耗時減半）。'
          ]
        }
      ]
    },
    {
      slug: 'c6-collision-activation',
      badge: '14-6',
      groupId: 'collision-mechanisms-catalysis',
      titleZh: '碰撞理論、活化能與能量分布',
      titleEn: 'Collision Model, Activation Energy & Distribution',
      summaryZh: '從有效碰撞的位向與動能雙重條件出發，解讀單步位能剖面圖的正逆活化能與 ΔE，並觀察溫度如何改變動能分布高能尾部。',
      estimatedMinutes: 6,
      learnSectionId: 'ch14-c6-learn',
      practiceSectionId: 'ch14-c6-practice',
      flashcards: [
        {
          id: 'activation-energy-ts',
          termZh: '活化能與過渡態',
          termEn: 'Activation Energy (Ea) & Transition State',
          definition: '分子發生有效反應所必須克服的最低能量門檻稱為活化能 Eₐ；位於位能剖面圖最高峰、正在斷鍵與成鍵的極不穩定結構稱為過渡態（活化錯合物）。',
          example: '正反應快慢取決於 Eₐ 的高度，而非反應總吸放熱（ΔE）。'
        },
        {
          id: 'c6-fc-2',
          termZh: '有效碰撞與正逆活化能關係',
          termEn: 'Effective Collision & Reverse Activation Energy',
          definition: '有效碰撞必須同時滿足「正確的空間位向」與「足夠的碰撞動能（≥ Eₐ）」。正逆反應活化能與反應能變的關係為：Eₐ,rev = Eₐ,fwd − ΔE（放熱反應 ΔE < 0 時，Eₐ,rev > Eₐ,fwd）。',
          example: 'Cl + NOCl → NO + Cl₂ 中，Cl 原子必須撞擊 NOCl 的 Cl 端才能形成 Cl₂；若撞擊 O 端則會彈開。'
        }
      ],
      quizQuestions: [
        {
          id: 'c6-q1',
          question: '下列哪一項改變「一定」會讓某個化學反應的速率常數 k 增大？',
          options: [
            { id: 'a', text: '降低反應溫度' },
            { id: 'b', text: '降低活化能 Eₐ' },
            { id: 'c', text: '讓反應能量變化 ΔE 變得更負（更放熱）' },
            { id: 'd', text: '增加反應物初始濃度' }
          ],
          correctId: 'b',
          explanation: '由阿瑞尼斯方程式 k = A·e^(−Eₐ/RT) 可知，降低活化能 Eₐ 或升高溫度都會使 k 增大。改變 ΔE 不會直接決定正反應 k 值；改變濃度則會加快速率但不會改變 k。'
        },
        {
          id: 'c6-q2',
          question: '某單步驟放熱反應的正反應活化能為 Eₐ = 65 kJ/mol，反應總能量變化為 ΔE = −40 kJ/mol。則其逆反應活化能 Eₐ,rev 為何？',
          options: [
            { id: 'a', text: '25 kJ/mol' },
            { id: 'b', text: '40 kJ/mol' },
            { id: 'c', text: '65 kJ/mol' },
            { id: 'd', text: '105 kJ/mol' }
          ],
          correctId: 'd',
          explanation: '逆反應必須從較低能的產物一路爬回過渡態最高峰：Eₐ,rev = Eₐ,fwd − ΔE = 65 − (−40) = 105 kJ/mol。'
        },
        {
          id: 'c6-q3',
          question: '升高溫度之所以能讓大多數化學反應的速率大幅增加（遠超過碰撞次數增加的幅度），在馬克士威–波茲曼動能分布圖上最核心的詮釋是什麼？',
          options: [
            { id: 'a', text: '溫度升高會大幅降低該反應的活化能門檻 Eₐ' },
            { id: 'b', text: '分布曲線向右展平，使動能 ≥ Eₐ 的高能尾部面積呈指數級暴增' },
            { id: 'c', text: '溫度升高改變了每個分子碰撞時的幾何位向要求' },
            { id: 'd', text: '低能分子會在高溫下直接消失，只剩下高能分子' }
          ],
          correctId: 'b',
          explanation: '溫度不改變 Eₐ 本身，但會使動能分布峰向右移並展平，因此超過固定門檻 Eₐ 的分子比例 f = e^(−Eₐ/RT) 呈現指數型上升。'
        }
      ],
      problems: [
        {
          id: 'c6-p1',
          label: '計算題 · 正逆活化能與高能分子比例倍率',
          question: '請回答以下兩個關於碰撞理論與能量門檻的問題（R = 8.314 J/(mol·K)）：(a) 某單一步驟反應的正反應活化能 Eₐ,fwd = 85 kJ/mol，總能量變化 ΔE = −35 kJ/mol，請判斷吸放熱性並計算逆反應活化能 Eₐ,rev；(b) 對另一活化能 Eₐ = 100 kJ/mol 的反應，當溫度由 T₁ = 300 K 升至 T₂ = 320 K 時，動能 ≥ Eₐ 的分子比例 f = e^(−Eₐ/RT) 會變為原來的幾倍？',
          solution: [
            '(a) 由於 ΔE = −35 kJ/mol < 0，屬於放熱反應（產物位能低於反應物）。逆反應活化能 Eₐ,rev = Eₐ,fwd − ΔE = 85 − (−35) = 120 kJ/mol。',
            '(b) 兩溫度下的高能分子比例比值為 f₂/f₁ = exp[(−Eₐ/RT₂) − (−Eₐ/RT₁)] = exp[(Eₐ/R)(1/T₁ − 1/T₂)]。',
            '代入數值：(Eₐ/R) = 100,000 / 8.314 ≈ 1.203 × 10⁴ K；(1/300 − 1/320) = 2.083 × 10⁻⁴ K⁻¹。',
            '指數項 = (1.203 × 10⁴)(2.083 × 10⁻⁴) ≈ 2.506 ⇒ f₂/f₁ = e^(2.506) ≈ 12.3 倍。僅升溫 20 K，有效高能分子比例即暴增逾 12 倍！'
          ]
        }
      ]
    },
    {
      slug: 'c7-arrhenius',
      badge: '14-7',
      groupId: 'collision-mechanisms-catalysis',
      titleZh: '阿瑞尼斯方程式與圖解法',
      titleEn: 'Arrhenius Equation & Linear Plots',
      summaryZh: '掌握 k = A·e^(−Eₐ/RT) 的指數形式、ln k 對 1/T 的直線斜率求法，並熟練兩點式預測不同溫度下的速率常數與活化能。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c7-learn',
      practiceSectionId: 'ch14-c7-practice',
      flashcards: [
        {
          id: 'arrhenius-equation',
          termZh: '阿瑞尼斯方程式',
          termEn: 'Arrhenius Equation',
          definition: 'k = A·e^(−Eₐ/RT) 定量描述速率常數隨絕對溫度 T 的指數變化。取對數後得 ln k = −(Eₐ/R)(1/T) + ln A，斜率為 −Eₐ/R。',
          example: '生乳在 25 °C 下 6 小時變酸，在 5 °C 冰箱可撐 60 小時，顯示低溫顯著降低速率常數 k。'
        },
        {
          id: 'c7-fc-2',
          termZh: '兩點式阿瑞尼斯方程式',
          termEn: 'Two-Point Arrhenius Equation',
          definition: '已知同一反應在兩絕對溫度 T₁、T₂ 下的速率常數 k₁、k₂ 時，可消去頻率因子 A：ln(k₁/k₂) = (Eₐ/R)(1/T₂ − 1/T₁)，其中 R = 8.314 J/(mol·K)，Eₐ 需以 J/mol 代入。',
          example: '計算時務必將攝氏溫度轉換為克耳文（K = °C + 273.15），並統一 Eₐ 與 R 的能量單位（J）。'
        }
      ],
      quizQuestions: [
        {
          id: 'c7-q1',
          question: '在阿瑞尼斯方程式 k = A·e^(−Eₐ/RT) 中，關於頻率因子 A 的物理意義，下列敘述何者正確？',
          options: [
            { id: 'a', text: '代表反應總共放出的熱量' },
            { id: 'b', text: '同時反映分子碰撞頻率與正確位向的機率' },
            { id: 'c', text: '代表反應物的初始莫耳濃度' },
            { id: 'd', text: '永遠是一個與反應種類無關的萬有常數' }
          ],
          correctId: 'b',
          explanation: '頻率因子（指前因子）A 結合了碰撞頻率與位向因子，表示碰撞發生的頻繁程度及碰撞方向恰能促成反應的比例。'
        },
        {
          id: 'c7-q2',
          question: '某實驗將 ln k 對 1/T（單位：K⁻¹）作圖，得到一條斜率為 −1.20 × 10⁴ K 的直線。請問該反應的活化能 Eₐ 約為何？（R = 8.314 J/(mol·K)）',
          options: [
            { id: 'a', text: '10.0 kJ/mol' },
            { id: 'b', text: '49.9 kJ/mol' },
            { id: 'c', text: '99.8 kJ/mol' },
            { id: 'd', text: '144 kJ/mol' }
          ],
          correctId: 'c',
          explanation: '阿瑞尼斯直線斜率 m = −Eₐ/R，故 Eₐ = −m × R = (1.20 × 10⁴ K) × (8.314 J/(mol·K)) ≈ 9.98 × 10⁴ J/mol = 99.8 kJ/mol。'
        },
        {
          id: 'c7-q3',
          question: '某反應活化能 Eₐ = 50.0 kJ/mol（R = 8.314 J/(mol·K)）。若溫度從 300 K 升至 310 K，速率常數的比值 k₂ / k₁ 最接近下列哪一個數值？',
          options: [
            { id: 'a', text: '0.52' },
            { id: 'b', text: '1.03' },
            { id: 'c', text: '1.91' },
            { id: 'd', text: '10.0' }
          ],
          correctId: 'c',
          explanation: 'ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂) = (50000 / 8.314)(1/300 − 1/310) ≈ 6014 × 1.075 × 10⁻⁴ ≈ 0.647 ⇒ k₂/k₁ = e^(0.647) ≈ 1.91（近乎加倍！）。'
        }
      ],
      problems: [
        {
          id: 'p3-arrhenius-milk',
          label: '阿瑞尼斯兩點式估算活化能',
          question: '生乳在室溫 25 °C 下約 6.0 小時會變酸，但放在 5 °C 冰箱中可保存 60 小時才變酸。請估算導致牛奶變酸反應的活化能 Eₐ（單位：kJ/mol）。（已知 R = 8.314 J/(mol·K)）',
          solution: [
            '反應時間越短，反應速率常數越大，故速率常數比 k₂/k₁ = t₁/t₂ = 60 / 6.0 = 10。',
            '將溫度換算為絕對溫度：T₁ = 5 + 273.15 = 278.15 K；T₂ = 25 + 273.15 = 298.15 K。',
            '代入兩點式阿瑞尼斯方程式：ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)。',
            'ln(10) = 2.3026；(1/278.15 − 1/298.15) = 2.412 × 10⁻⁴ K⁻¹。',
            '解得 Eₐ = (8.314 × 2.3026) / (2.412 × 10⁻⁴) ≈ 7.94 × 10⁴ J/mol ≈ 79 kJ/mol。'
          ]
        }
      ]
    },
    {
      slug: 'c8-mechanisms',
      badge: '14-8',
      groupId: 'collision-mechanisms-catalysis',
      titleZh: '反應機構與速率決定步驟',
      titleEn: 'Reaction Mechanisms & Rate-Determining Step',
      summaryZh: '理解基本反應分子數、區分過渡態與中間產物，並能由第一步慢或前步快平衡的多步機構推導實驗速率定律。',
      estimatedMinutes: 7,
      learnSectionId: 'ch14-c8-learn',
      practiceSectionId: 'ch14-c8-practice',
      flashcards: [
        {
          id: 'elementary-intermediate-rds',
          termZh: '基本反應、中間產物與速率決定步驟',
          termEn: 'Elementary Step, Intermediate & RDS',
          definition: '反應機構由數個基本反應組成，每步的分子數決定該步速率定律；中間產物在途中生成並隨後消耗。整體反應快慢受制於最慢的「速率決定步驟（RDS）」。',
          example: '就像兩座串聯的收費站，整體車流量取決於最塞車的那一座。'
        },
        {
          id: 'c8-fc-2',
          termZh: '快平衡法消去中間產物',
          termEn: 'Fast Equilibrium Substitution',
          definition: '當最慢的速率決定步驟不是第一步，且其速率式含有中間產物時，可利用前面快速平衡步驟的正逆速率相等（k₁[反應物] = k₋₁[中間物]），將中間產物濃度以反應物濃度代換消去。',
          example: '最終寫出的理論速率定律絕對不可包含中間產物，必須只含原始反應物（或催化劑）濃度。'
        }
      ],
      quizQuestions: [
        {
          id: 'c8-q1',
          question: '已知反應 2 NO₂(g) + F₂(g) → 2 NO₂F(g) 的機構為：步驟 1（慢）：NO₂ + F₂ → NO₂F + F；步驟 2（快）：NO₂ + F → NO₂F。此機構預測的速率定律為何？',
          options: [
            { id: 'a', text: 'Rate = k[NO₂][F₂]' },
            { id: 'b', text: 'Rate = k[NO₂][F]' },
            { id: 'c', text: 'Rate = k[NO₂]²[F₂]' },
            { id: 'd', text: 'Rate = k[NO₂F]²' }
          ],
          correctId: 'a',
          explanation: '步驟 1 是最慢的速率決定步驟，直接以其基本反應分子數寫出速率定律：Rate = k₁[NO₂][F₂]。'
        },
        {
          id: 'c8-q2',
          question: '在多步驟反應的位能剖面圖中，關於「波峰」與「波谷」所代表的物種比較，下列敘述何者正確？',
          options: [
            { id: 'a', text: '波峰是中間產物（穩定可分離），波谷是過渡態' },
            { id: 'b', text: '波峰是過渡態（極不穩定無法分離），波谷是中間產物（先生成後消耗）' },
            { id: 'c', text: '兩個波峰中較低的那一個決定了總反應的速率決定步驟' },
            { id: 'd', text: '催化劑一定出現在位能圖的波谷位置' }
          ],
          correctId: 'b',
          explanation: '位能剖面圖中每一座山峰代表一個基本步驟的過渡態（活化錯合物），極不穩定；兩峰之間的山谷則代表中間產物，有一定壽命且有時可被偵測。'
        },
        {
          id: 'c8-q3',
          question: '關於「提出某反應機構並驗證其與實驗速率定律相符」的科學推論，下列何者最正確？',
          options: [
            { id: 'a', text: '只要預測的速率定律與實驗完全一致，就證明該機構是唯一絕對正確的路徑' },
            { id: 'b', text: '速率定律中可以保留中間產物的濃度作為最終結果' },
            { id: 'c', text: '速率定律只能證明某機構「與實驗一致」，無法排除其他能得出相同速率定律的替代機構' },
            { id: 'd', text: '三分子同時碰撞的基本反應在自然界中最常見' }
          ],
          correctId: 'c',
          explanation: '不同的反應機構有時會推導出完全相同的速率定律，因此相符只能說「合理／與實驗一致」；相反地，若與實驗不符則可立刻推翻該機構。'
        }
      ],
      problems: [
        {
          id: 'p4-fast-eq-mechanism',
          label: '快平衡反應機構推導',
          question: '針對反應 2 NO(g) + Br₂(g) → 2 NOBr(g)，有學者提出替代兩步驟機構：步驟 1（快，平衡）：NO + NO ⇌ N₂O₂（k₁, k₋₁）；步驟 2（慢）：N₂O₂ + Br₂ → 2 NOBr（k₂）。請推導此機構預測的速率定律，並說明它是否能被視為「絕對正確的唯一機構」。',
          solution: [
            '由慢步驟（步驟 2）寫出速率定律：Rate = k₂[N₂O₂][Br₂]，但式子中含有不穩定的中間產物 N₂O₂。',
            '假設快步驟 1 達成動態平衡：k₁[NO]² = k₋₁[N₂O₂]。',
            '解出中間產物濃度：[N₂O₂] = (k₁ / k₋₁)[NO]²。',
            '代回慢步驟得：Rate = k₂(k₁ / k₋₁)[NO]²[Br₂] = k[NO]²[Br₂]，與實驗結果完全吻合。',
            '由於經由 NOBr₂ 中間產物的機構也能推得相同的速率定律，我們只能說此機構「與實驗一致」，無法單靠速率定律證明它是唯一正確的路徑。'
          ]
        }
      ]
    },
    {
      slug: 'c9-catalysis',
      badge: '14-9',
      groupId: 'collision-mechanisms-catalysis',
      titleZh: '均相、異相催化與生物酵素',
      titleEn: 'Homogeneous, Heterogeneous & Enzyme Catalysis',
      summaryZh: '比較均相催化、異相固體表面吸附催化與生物酵素活性位專一性，並辨析催化劑與中間產物及平衡產率迷思。',
      estimatedMinutes: 6,
      learnSectionId: 'ch14-c9-learn',
      practiceSectionId: 'ch14-c9-practice',
      flashcards: [
        {
          id: 'catalysis-enzyme',
          termZh: '催化劑、吸附與酵素活性位',
          termEn: 'Catalyst, Adsorption & Active Site',
          definition: '催化劑透過提供較低活化能的新機構加速反應，本身不消耗且不改變平衡產率。異相催化仰賴氣體/溶質分子在固體表面的吸附；酵素則利用高專一性的活性位進行催化。',
          example: '肝臟中的過氧化氫酶（Catalase）能瞬間將有毒的 H₂O₂ 分解為水與氧氣。'
        },
        {
          id: 'c9-fc-2',
          termZh: '均相催化 vs. 異相催化',
          termEn: 'Homogeneous vs. Heterogeneous Catalysis',
          definition: '均相催化劑與反應物處於同一相態（如水溶液中的 Br⁻ 催化 H₂O₂ 分解）；異相催化劑與反應物處於不同相態（如固態 Pt／Pd 表面催化氣態乙烯氫化或汽車排氣轉化）。',
          example: '均相催化常與反應物均勻混合於溶液；異相催化則方便過濾分離並重複使用觸媒。'
        },
        {
          id: 'c9-fc-3',
          termZh: '催化劑與中間產物的分辨',
          termEn: 'Catalyst vs. Intermediate',
          definition: '催化劑在反應起點「先消耗、終點完全再生」，不出現於淨平衡方程式；中間產物則在反應途中「先生成、隨後被消耗」，同樣不出現於淨平衡方程式。',
          example: 'Br⁻ 催化 H₂O₂ 分解中，Br⁻ 是催化劑，而途中暫時出現使溶液呈棕黃色的 Br₂ 則是中間產物。'
        }
      ],
      quizQuestions: [
        {
          id: 'c9-q1',
          question: '關於「加入催化劑除了能加快反應速度，也能提高反應最終平衡產率（Yield）」這項說法，下列判斷何者正確？',
          options: [
            { id: 'a', text: '正確，因為催化劑降低產物的位能' },
            { id: 'b', text: '錯誤，催化劑只提供較低活化能途徑，不改變總反應 ΔH 與平衡產率' },
            { id: 'c', text: '正確，但只適用於異相固體表面催化' },
            { id: 'd', text: '錯誤，因為催化劑只降低正反應活化能、反而升高逆反應活化能' }
          ],
          correctId: 'b',
          explanation: '催化劑同時等量降低正、逆反應的活化能，加速達到平衡，但完全不改變反應物與產物的位能差（ΔH）或平衡時的產物比例。'
        },
        {
          id: 'c9-q2',
          question: '在人體 37 °C（310.15 K）的環境下，某酵素若將特定生化反應的活化能 Eₐ 降低約 29.7 kJ/mol，大約可使反應速率提升多少倍？（R = 8.314 J/(mol·K)）',
          options: [
            { id: 'a', text: '約 10 倍' },
            { id: 'b', text: '約 100 倍' },
            { id: 'c', text: '約 10³ 倍' },
            { id: 'd', text: '約 10⁵ 倍' }
          ],
          correctId: 'd',
          explanation: 'k_cat / k_uncat = exp(ΔEₐ / RT) = exp(29700 / (8.314 × 310.15)) = exp(11.52) ≈ 1.0 × 10⁵ 倍！'
        },
        {
          id: 'c9-q3',
          question: '下列關於汽車觸媒轉化器與生物酵素的敘述，何者「錯誤」？',
          options: [
            { id: 'a', text: '汽車觸媒轉化器使用 Pt、Pd、Rh 等金屬催化排氣，屬於異相催化' },
            { id: 'b', text: '鉛或硫化物若牢固吸附在觸媒表面活性位，會導致觸媒毒化失效' },
            { id: 'c', text: '酵素的活性位與特定受質互補，因此具有高度專一性' },
            { id: 'd', text: '酵素抑制劑占據活性位後，反而能進一步降低該反應的活化能' }
          ],
          correctId: 'd',
          explanation: '抑制劑會阻塞酵素的活性位，使受質無法結合並抑制反應速率，而非降低活化能。'
        }
      ],
      problems: [
        {
          id: 'p5-integrative-formic',
          label: '綜合應用 · 甲酸催化分解與熱化學',
          question: '氣態甲酸在 838 K 下依一級反應分解：HCOOH(g) → CO₂(g) + H₂(g)。已知起始分壓為 40 kPa，未催化時需 660 s 降至 20 kPa；加入固態 ZnO(s) 後分解大幅加速。若體積為 436 cm³ 且 ΔH°f(HCOOH) = −378.6 kJ/mol、ΔH°f(CO₂) = −393.5 kJ/mol，求：(a) k 值；(b) 催化類型；(c) 反應結束時總壓與總莫耳數；(d) 總反應 ΔH°。',
          solution: [
            '(a) 從 40 kPa 降至 20 kPa（一半）需 660 s，即半衰期 t₁/₂ = 660 s，故 k = 0.693 / 660 = 1.05 × 10⁻³ s⁻¹。',
            '(b) 固態 ZnO 與氣態甲酸處於不同相態，卻能加速反應，屬於「異相催化（Heterogeneous Catalysis）」。',
            '(c) 反應每消耗 1 mol 氣體就產生 2 mol 氣體，完全反應後總壓倍增為 80 kPa；n = PV/RT = (80 × 0.436) / (8.314 × 838) ≈ 5.01 × 10⁻³ mol。',
            '(d) ΔH° = [ΔH°f(CO₂) + ΔH°f(H₂)] − ΔH°f(HCOOH) = (−393.5 + 0) − (−378.6) = −14.9 kJ/mol（微幅放熱）。'
          ]
        }
      ]
    }
  ],
  reviewSectionId: 'ch14-review',
  reviewQuizQuestions: [
    {
      id: 'rev-q1',
      question: '在反應 4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g) 中，若測得某瞬間 NH₃ 的消耗速率為 4.0 × 10⁻³ M/s，則同一瞬間 H₂O 的生成速率為何？',
      options: [
        { id: 'a', text: '2.7 × 10⁻³ M/s' },
        { id: 'b', text: '4.0 × 10⁻³ M/s' },
        { id: 'c', text: '6.0 × 10⁻³ M/s' },
        { id: 'd', text: '2.4 × 10⁻² M/s' }
      ],
      correctId: 'c',
      explanation: '統一反應速率 = (1/4)(−Δ[NH₃]/Δt) = 1.0 × 10⁻³ M/s；H₂O 係數為 6，故生成速率 = 6 × 1.0 × 10⁻³ = 6.0 × 10⁻³ M/s。'
    },
    {
      id: 'rev-q2',
      question: '某實驗室將反應物 [A] 的濃度加倍且保持其他條件不變，結果發現反應初速率變為原來的 4 倍；而另一實驗中將溫度提高 20 K（不改濃度）使速率常數 k 增為 10 倍。下列敘述何者正確？',
      options: [
        { id: 'a', text: '對 A 為二級反應，且濃度加倍不會改變 k 值' },
        { id: 'b', text: '對 A 為二級反應，且濃度加倍會讓 k 值變為 4 倍' },
        { id: 'c', text: '對 A 為一級反應，且溫度提高會讓 k 值變小' },
        { id: 'd', text: '對 A 為零級反應，且溫度不影響 k 值' }
      ],
      correctId: 'a',
      explanation: '濃度加倍（2×）使速率增為 4 倍（2²），代表對 A 為二級反應。速率常數 k 不隨濃度改變，但會隨溫度升高與催化劑加入而改變。'
    },
    {
      id: 'rev-q3',
      question: '研究反應 A → 產物 時，將三組作圖比較得 R² 值如下：[A] vs. t（R² = 0.89）；ln[A] vs. t（R² = 0.96）；1/[A] vs. t（R² = 0.9997）。此反應的級數與速率常數 k 的單位應為何？',
      options: [
        { id: 'a', text: '零級，M·s⁻¹' },
        { id: 'b', text: '一級，s⁻¹' },
        { id: 'c', text: '二級，M⁻¹·s⁻¹' },
        { id: 'd', text: '三級，M⁻²·s⁻¹' }
      ],
      correctId: 'c',
      explanation: '1/[A] 對時間 t 的線性度最佳（R² = 0.9997），代表此反應為二級反應；二級反應的 k 單位為 M⁻¹·s⁻¹。'
    },
    {
      id: 'rev-q4',
      question: '已知某二級反應的初始濃度為 [A]₀ = 0.40 M，速率常數 k = 0.25 M⁻¹·s⁻¹。請問濃度下降到初始值的 25%（即 0.10 M）總共需要多少秒？',
      options: [
        { id: 'a', text: '10 s' },
        { id: 'b', text: '20 s' },
        { id: 'c', text: '30 s' },
        { id: 'd', text: '40 s' }
      ],
      correctId: 'c',
      explanation: '利用二級積分式 t = (1/[A]ₜ − 1/[A]₀) / k = (1/0.10 − 1/0.40) / 0.25 = (10 − 2.5) / 0.25 = 7.5 / 0.25 = 30 s（也可視為 t₁/₂(1) = 10 s 加上 t₁/₂(2) = 20 s）。'
    },
    {
      id: 'rev-q5',
      question: '某放射性同位素衰變為一級反應，其速率常數 k = 0.0231 day⁻¹。其半衰期最接近下列何者？',
      options: [
        { id: 'a', text: '15.0 day' },
        { id: 'b', text: '30.0 day' },
        { id: 'c', text: '43.3 day' },
        { id: 'd', text: '60.0 day' }
      ],
      correctId: 'b',
      explanation: '一級反應 t₁/₂ = ln(2) / k = 0.693 / 0.0231 = 30.0 day。'
    },
    {
      id: 'rev-q6',
      question: '生乳在 5 °C 冰箱可保存 60 小時才變酸，而在 25 °C 室溫下僅 6.0 小時便變酸。由此推估變酸反應的活化能 Eₐ 約為 79 kJ/mol，請問這樣的計算假設了什麼？',
      options: [
        { id: 'a', text: '速率常數 k 與變酸時間 t 成反比（k₂/k₁ = t₁/t₂），且在此溫度範圍內 Eₐ 近似定值' },
        { id: 'b', text: '牛奶變酸為零級反應，且不受溫度影響' },
        { id: 'c', text: '冰箱中的牛奶 ΔH 與室溫不同' },
        { id: 'd', text: '溫度必須使用攝氏度數代入阿瑞尼斯方程式' }
      ],
      correctId: 'a',
      explanation: '達到相同變酸程度所需的時間與速率常數成反比（t ∝ 1/k），且兩點式阿瑞尼斯方程式假設 Eₐ 與 A 在該小溫度區間內近似常數，同時 T 須代入絕對溫度 K。'
    },
    {
      id: 'rev-q7',
      question: '下列反應機構包含兩步：步驟 1（快，平衡）：A + A ⇌ A₂（k₁, k₋₁）；步驟 2（慢）：A₂ + B → C + A（k₂）。此機構預測的速率定律為何？',
      options: [
        { id: 'a', text: 'Rate = k[A][B]' },
        { id: 'b', text: 'Rate = k[A]²' },
        { id: 'c', text: 'Rate = k[A]²[B]' },
        { id: 'd', text: 'Rate = k[A₂][B]' }
      ],
      correctId: 'c',
      explanation: '慢步驟給出 Rate = k₂[A₂][B]。由快平衡得 [A₂] = (k₁/k₋₁)[A]²，代入並消去中間產物 A₂ 後得到 Rate = k[A]²[B]。'
    },
    {
      id: 'rev-q8',
      question: '在均相催化反應步驟中，步驟 1：X + H₂O₂ → XO + H₂O；步驟 2：XO + H₂O₂ → X + H₂O + O₂。請問 X 與 XO 分別屬於什麼？',
      options: [
        { id: 'a', text: 'X 為中間產物，XO 為催化劑' },
        { id: 'b', text: 'X 為催化劑，XO 為中間產物' },
        { id: 'c', text: '兩者皆為催化劑' },
        { id: 'd', text: '兩者皆為最終產物' }
      ],
      correctId: 'b',
      explanation: 'X 在步驟 1 被消耗、步驟 2 完全再生，因此 X 是催化劑；XO 在步驟 1 生成、步驟 2 被消耗，因此 XO 是中間產物。'
    },
    {
      id: 'rev-q9',
      question: '分光光度計監測某反應有色物種的吸收度隨時間上升。若已知 ε = 1800 M⁻¹·cm⁻¹、l = 1.0 cm，在 t = 50 s 時測得 A = 0.36，該物種在此刻的莫耳濃度為何？',
      options: [
        { id: 'a', text: '2.0 × 10⁻⁴ M' },
        { id: 'b', text: '5.0 × 10⁻³ M' },
        { id: 'c', text: '6.5 × 10² M' },
        { id: 'd', text: '2.0 × 10⁻⁵ M' }
      ],
      correctId: 'a',
      explanation: '依比爾定律 c = A / (εl) = 0.36 / (1800 × 1.0) = 2.0 × 10⁻⁴ M。'
    },
    {
      id: 'rev-q10',
      question: '比較下列四項敘述，哪一項「完全正確」地整合了動力學與熱力學的核心觀念？',
      options: [
        { id: 'a', text: '放熱幅度（−ΔH）越大的反應，活化能 Eₐ 一定越小且反應越快' },
        { id: 'b', text: '催化劑透過改變途徑降低 Eₐ 來加快達成平衡，但不會改變反應焓變 ΔH 或平衡常數' },
        { id: 'c', text: '只有提高反應溫度才能增加分子的碰撞頻率，濃度變化不會影響碰撞次數' },
        { id: 'd', text: '只要反應是一級反應，其速率常數 k 的數值就不會隨溫度改變' }
      ],
      correctId: 'b',
      explanation: 'ΔH 屬於熱力學（起點與終點能量差），不決定反應快慢；催化劑降低能障加速正逆兩方向反應，不改變 ΔH 與平衡位置。濃度提高會增加碰撞次數，且所有級數的 k 皆會隨溫度指數上升。'
    }
  ]
}
