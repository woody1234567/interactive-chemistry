export interface ChapterMeta {
  number: number
  part: string
  titleZh: string
  titleEn: string
  description: string
  status: 'available' | 'coming-soon'
  estimatedMinutes?: number
  interactiveCount?: number
  totalProgressUnits?: number
}

export const CHAPTERS: ChapterMeta[] = [
  {
    number: 1,
    part: 'Part I: 巨觀化學與計量基礎 (Foundations & Stoichiometry)',
    titleZh: '緒論：物質、能量與測量',
    titleEn: 'Introduction: Matter, Energy, and Measurement',
    description: '從物質的分類、物理與化學變化、動能與位能，到 SI 單位、有效數字與因次分析，建立化學實驗與定量思維的起點。',
    status: 'available',
    estimatedMinutes: 40,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 2,
    part: 'Part I: 巨觀化學與計量基礎 (Foundations & Stoichiometry)',
    titleZh: '原子、分子與離子',
    titleEn: 'Atoms, Molecules, and Ions',
    description: '探索道耳頓原子說、原子結構發現史、同位素與平均原子量計算、週期表結構以及無機與簡單有機化合物的命名規則。',
    status: 'available',
    estimatedMinutes: 55,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 3,
    part: 'Part I: 巨觀化學與計量基礎 (Foundations & Stoichiometry)',
    titleZh: '化學反應與化學計量',
    titleEn: 'Chemical Reactions and Stoichiometry',
    description: '透過平衡化學方程式、亞佛加厥數與莫耳質量換算、實驗式與分子式推導、限量試劑與產率計算，掌握化學定量核心。',
    status: 'available',
    estimatedMinutes: 50,
    interactiveCount: 7,
    totalProgressUnits: 15
  },
  {
    number: 4,
    part: 'Part I: 巨觀化學與計量基礎 (Foundations & Stoichiometry)',
    titleZh: '水溶液中的反應',
    titleEn: 'Reactions in Aqueous Solution',
    description: '解析強弱電解質、沉澱反應與溶解度規則、酸鹼中和、氧化還原與活性序列，以及莫耳濃度、稀釋與滴定分析。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 8,
    totalProgressUnits: 17
  },
  {
    number: 5,
    part: 'Part I: 巨觀化學與計量基礎 (Foundations & Stoichiometry)',
    titleZh: '熱化學',
    titleEn: 'Thermochemistry',
    description: '結合熱力學第一定律、焓變與吸放熱反應、咖啡杯與彈卡計量熱實驗、黑斯定律、標準生成焓、鍵能估算與食物燃料熱值。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 6,
    part: 'Part II: 原子結構與化學鍵結 (Atomic Structure & Bonding)',
    titleZh: '原子的電子結構',
    titleEn: 'Electronic Structure of Atoms',
    description: '從光的波動性、量子化光子、波耳模型與德布羅意物質波，進入量子數、軌域形狀、包立不相容原理與電子組態。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 7,
    part: 'Part II: 原子結構與化學鍵結 (Atomic Structure & Bonding)',
    titleZh: '元素的週期性質',
    titleEn: 'Periodic Properties of the Elements',
    description: '透過有效核電荷（Zeff）、原子與離子半徑、游離能、電子親和力與金屬/非金屬/類金屬趨勢，解讀週期表的規律密碼。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 8,
    part: 'Part II: 原子結構與化學鍵結 (Atomic Structure & Bonding)',
    titleZh: '化學鍵結的基本概念',
    titleEn: 'Basic Concepts of Chemical Bonding',
    description: '從三大化學鍵與路易斯點符號出發，探索離子鍵晶格能與波恩–哈伯循環、共價鍵極性與偶極矩、形式電荷、共振結構、八隅體例外與鍵能反應焓估算。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 9,
    part: 'Part II: 原子結構與化學鍵結 (Atomic Structure & Bonding)',
    titleZh: '分子幾何與鍵結理論',
    titleEn: 'Molecular Geometry and Bonding Theories',
    description: '運用 VSEPR 模型預測 3D 分子形狀與極性，並透過混成軌域（sp, sp2, sp3）、σ/π 鍵與分子軌域（MO）理論解釋成鍵。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 8,
    totalProgressUnits: 17
  },
  {
    number: 10,
    part: 'Part III: 物質的狀態與溶液 (States of Matter & Solutions)',
    titleZh: '氣體',
    titleEn: 'Gases',
    description: '操作波以耳、查理與亞佛加厥定律、理想氣體方程式、道耳頓分壓定律、氣體動力論速率分布與凡得瓦真實氣體修正。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 11,
    part: 'Part III: 物質的狀態與溶液 (States of Matter & Solutions)',
    titleZh: '液體與分子間作用力',
    titleEn: 'Liquids and Intermolecular Forces',
    description: '比較分散力、偶極–偶極力、氫鍵與離子–偶極力，並探討黏度、表面張力、毛細現象、加熱曲線、蒸氣壓、相圖（H₂O、CO₂ 與 CH₄）與液晶原理。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 8,
    totalProgressUnits: 17
  },
  {
    number: 12,
    part: 'Part III: 物質的狀態與溶液 (States of Matter & Solutions)',
    titleZh: '固體與現代材料',
    titleEn: 'Solids and Modern Materials',
    description: '探索晶胞與晶格堆積、金屬能帶與半導體摻雜（p/n 型）、離子晶體、共價網狀固體、高分子聚合物與奈米材料。',
    status: 'available',
    estimatedMinutes: 60,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 13,
    part: 'Part III: 物質的狀態與溶液 (States of Matter & Solutions)',
    titleZh: '溶液的性質',
    titleEn: 'Properties of Solutions',
    description: '理解溶解熱力學、亨利定律與溶解度曲線、多種濃度換算，以及蒸氣壓下降、沸點上升、凝固點下降與滲透壓等依數性質與膠體世界。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 14,
    part: 'Part IV: 反應動力學、平衡與熱力學 (Kinetics, Equilibrium & Thermodynamics)',
    titleZh: '化學動力學',
    titleEn: 'Chemical Kinetics',
    description: '透過反應速率定律、零/一/二級積分速率與半衰期、碰撞理論與阿瑞尼斯活化能、反應機構與催化劑，掌握反應快慢關鍵。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 15,
    part: 'Part IV: 反應動力學、平衡與熱力學 (Kinetics, Equilibrium & Thermodynamics)',
    titleZh: '化學平衡',
    titleEn: 'Chemical Equilibrium',
    description: '動態模擬 Kc 與 Kp 平衡常數、K 的數量級與方程式變換、異相平衡、反應商 Q 與進行方向預測、ICE 表二次求解、勒沙特列原理與哈伯法／汽車觸媒工程權衡。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 16,
    part: 'Part IV: 反應動力學、平衡與熱力學 (Kinetics, Equilibrium & Thermodynamics)',
    titleZh: '酸鹼平衡',
    titleEn: 'Acid–Base Equilibria',
    description: '深入布忍斯特–羅瑞共軛酸鹼對、水的自解離與 pH/pOH 尺度、強弱酸鹼 Ka/Kb 與解離百分率、多元酸物種分布、鹽類水解、結構趨勢與路易斯酸鹼。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 17,
    part: 'Part IV: 反應動力學、平衡與熱力學 (Kinetics, Equilibrium & Thermodynamics)',
    titleZh: '水溶液平衡的進階主題',
    titleEn: 'Additional Aspects of Aqueous Equilibria',
    description: '互動模擬同離子效應、緩衝溶液與亨德森–哈塞爾巴赫方程式、強弱酸鹼滴定曲線與指示劑選擇，以及難溶鹽 Ksp、錯離子與選擇性沉澱。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 18,
    part: 'Part IV: 反應動力學、平衡與熱力學 (Kinetics, Equilibrium & Thermodynamics)',
    titleZh: '環境化學',
    titleEn: 'Chemistry of the Environment',
    description: '從大氣層光化學反應、臭氧層破洞、酸雨與溫室氣體，到全球水循環、溶氧與淨水技術，以及綠色化學 12 原則實踐。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 19,
    part: 'Part IV: 反應動力學、平衡與熱力學 (Kinetics, Equilibrium & Thermodynamics)',
    titleZh: '化學熱力學',
    titleEn: 'Chemical Thermodynamics',
    description: '解析自發過程與可逆路徑、熵（ΔS）與熱力學第二與第三定律、波茲曼微觀狀態、吉布斯自由能（ΔG = ΔH − TΔS）、溫度轉折、非標準條件與平衡常數 K 以及偶合反應。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 20,
    part: 'Part IV: 反應動力學、平衡與熱力學 (Kinetics, Equilibrium & Thermodynamics)',
    titleZh: '電化學',
    titleEn: 'Electrochemistry',
    description: '練習半反應法平衡氧化還原方程式、伏打電池與標準還原電位、自由能與平衡常數轉換、能斯特方程式與濃差電池、各式商用電池與燃料電池、腐蝕陰極保護與電解定量。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 21,
    part: 'Part V: 核化學、元素專論與生命化學 (Nuclear, Descriptive & Biological)',
    titleZh: '核化學',
    titleEn: 'Nuclear Chemistry',
    description: '探討放射性衰變與核方程式、中子質子比穩定帶與魔數、核蛻變與加速器、半衰期與放射性定年、輻射偵測與 PET 示蹤、質能互換與核束縛能，以及核分裂、核融合與輻射生物防護。',
    status: 'available',
    estimatedMinutes: 65,
    interactiveCount: 9,
    totalProgressUnits: 19
  },
  {
    number: 22,
    part: 'Part V: 核化學、元素專論與生命化學 (Nuclear, Descriptive & Biological)',
    titleZh: '非金屬化學',
    titleEn: 'Chemistry of the Nonmetals',
    description: '系統性認識第二週期 π 鍵差異、氫氣與氫經濟、鈍氣與氙幾何、鹵素氧化力、氧與臭氧、硫氮磷含氧酸與縮合、無機碳、矽酸鹽網狀結構與缺電子硼烷。',
    status: 'available',
    estimatedMinutes: 80,
    interactiveCount: 11,
    totalProgressUnits: 23
  },
  {
    number: 23,
    part: 'Part V: 核化學、元素專論與生命化學 (Nuclear, Descriptive & Biological)',
    titleZh: '過渡金屬與配位化學',
    titleEn: 'Transition Metals and Coordination Chemistry',
    description: '認識過渡金屬氧化態與磁性、配位錯合物與螯合效應、幾何與光學異構物，以及晶場理論（Δo）如何解釋錯合物的顏色與高低自旋。',
    status: 'coming-soon'
  },
  {
    number: 24,
    part: 'Part V: 核化學、元素專論與生命化學 (Nuclear, Descriptive & Biological)',
    titleZh: '生命化學：有機與生物化學',
    titleEn: 'The Chemistry of Life: Organic and Biological Chemistry',
    description: '從碳混成幾何、烷烯炔與芳香烴、11 大官能基與氧化階梯、縮合皂化與對掌性，延伸至胺基酸與蛋白質結構、醣類、脂質雙層膜與核酸（DNA/RNA）的分子基礎。',
    status: 'available',
    estimatedMinutes: 85,
    interactiveCount: 11,
    totalProgressUnits: 23
  }
]
