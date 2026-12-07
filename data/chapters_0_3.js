window.LA = window.LA || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.LA.chapters.push(
  // =========================================================================
  // CH 00: Vectors, Linearity, Dot Products & Norms
  // =========================================================================
  {
    id: "ch0", num: "00", part: "p1", tagColor: "sky",
    sourceBadge: { hu: "I. Rész • Vektorok & Normák", en: "Part I • Vectors & Norms", zh: "第一部分 • 向量与范数", de: "Teil I • Vektoren & Normen" },
    shortTitle: { hu: "Vektorok, Skaláris szorzat & Normák", en: "Vectors, Dot Products & Norms", zh: "向量、点积与范数", de: "Vektoren, Skalarprodukt & Normen" },
    title: { hu: "00. Linearitás, vektorok, skaláris szorzat és normák", en: "00. Linearity, Vectors, Dot Products & Norms", zh: "00. 线性、向量、点积与范数", de: "00. Linearität, Vektoren, Skalarprodukt & Normen" },
    lead: {
      hu: "Miért a vektor az informatika és a gépi tanulás univerzális adatszerkezete? Lineáris kombinációk, belső szorzat, L₁/L₂/L∞ normák és koszinusz-hasonlóság.",
      en: "Why vectors are the universal data representation of computing and ML: linear combinations, inner products, L₁/L₂/L∞ norms, and cosine similarity.",
      zh: "为什么向量是计算机与机器学习的通用数据语言？深入理解线性组合、内积、L₁/L₂/L∞ 范数与余弦相似度。",
      de: "Warum Vektoren die universelle Datenstruktur von Informatik & ML sind: Linearkombinationen, Skalarprodukt, L₁/L₂/L∞-Normen und Kosinus-Ähnlichkeit."
    },
    sections: [
      {
        id: "ch0-s1", num: "0.1",
        title: { hu: "Mi a vektor és mi a linearitás?", en: "What Are Vectors & Linearity?", zh: "什么是向量与线性？", de: "Was sind Vektoren & Linearität?" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A számítástudományban egy <strong>n-dimenziós vektor</strong> <code>x = [x₁, x₂, …, xₙ]ᵀ ∈ ℝⁿ</code> egyszerre három dolgot jelent: (1) egy <em>számtömböt</em> (pl. egy kép pixelei vagy egy 1536 dimenziós szöveg-beágyazás), (2) egy <em>origóból mutató nyilat</em> (irány + hossz), és (3) egy <em>pontot</em> az n-dimenziós jellemzőtérben.</p><p>A teljes lineáris algebra mindössze <strong>két műveletből</strong> épül fel: <strong>vektorösszeadás</strong> (<code>u + v</code>) és <strong>skalárral szorzás</strong> (<code>αu</code>). E kettő kombinációja a <strong>lineáris kombináció</strong>.</p>",
              en: "<p>In computer science, an <strong>n-dimensional vector</strong> <code>x = [x₁, x₂, …, xₙ]ᵀ ∈ ℝⁿ</code> wears three hats at once: (1) a <em>numeric array</em> (image pixels, feature record, or 1536-D text embedding), (2) a <em>directed arrow</em> from the origin, and (3) a <em>point</em> in feature space.</p><p>All of linear algebra grows out of just <strong>two operations</strong>: <strong>vector addition</strong> (<code>u + v</code>) and <strong>scalar multiplication</strong> (<code>αu</code>). Putting them together gives a <strong>linear combination</strong>.</p>",
              zh: "<p>在计算机科学中，<strong>n 维向量</strong> <code>x = [x₁, x₂, …, xₙ]ᵀ ∈ ℝⁿ</code> 同时具备三重身份：(1) <em>数值数组</em>（图像像素、特征记录或 1536 维语义嵌入）；(2) 从原点出发的<em>有向箭头</em>；(3) 特征空间中的<em>一个点</em>。</p><p>整座线性代数大厦仅由<strong>两种运算</strong>筑起：<strong>向量加法</strong>（<code>u + v</code>）与<strong>标量数乘</strong>（<code>αu</code>），二者的结合就是<strong>线性组合</strong>。</p>",
              de: "<p>In der Informatik trägt ein <strong>n-dimensionaler Vektor</strong> <code>x = [x₁, …, xₙ]ᵀ ∈ ℝⁿ</code> drei Rollen zugleich: (1) ein <em>Zahlenarray</em> (Pixel, Merkmalsvektor, 1536D-Embedding), (2) ein <em>gerichteter Pfeil</em> ab dem Ursprung und (3) ein <em>Punkt</em> im Merkmalsraum.</p><p>Die gesamte lineare Algebra entsteht aus nur <strong>zwei Operationen</strong>: <strong>Addition</strong> (<code>u + v</code>) und <strong>Skalarmultiplikation</strong> (<code>αu</code>) — zusammen die <strong>Linearkombination</strong>.</p>"
            }
          },
          {
            type: "formula",
            formula: "w = c₁v₁ + c₂v₂ + ⋯ + cₖvₖ   |   uᵀv = ∑ᵢ₌₁ⁿ uᵢvᵢ = ‖u‖₂ ‖v‖₂ cos θ",
            caption: {
              hu: "Lineáris kombináció és skaláris szorzat: az algebrai összeg (∑ uᵢvᵢ) pontosan egyenlő a geometriai vetülettel (‖u‖‖v‖ cos θ).",
              en: "Linear combination and dot product: the algebraic sum (∑ uᵢvᵢ) equals the geometric projection product (‖u‖‖v‖ cos θ).",
              zh: "线性组合与点积：代数乘积之和（∑ uᵢvᵢ）精确等于几何投影乘积（‖u‖‖v‖ cos θ）。",
              de: "Linearkombination und Skalarprodukt: die algebraische Summe (∑ uᵢvᵢ) entspricht exakt dem geometrischen Produkt (‖u‖‖v‖ cos θ)."
            }
          },
          {
            type: "callout", variant: "beginner",
            content: {
              hu: "<strong>Geometriai lényeg:</strong> A belső szorzat <code>uᵀv</code> előjele azonnal elárulja a két vektor viszonyát: <code>&gt; 0</code> hegyesszög (hasonló irány), <code>= 0</code> derékszög (független / ortogonális), <code>&lt; 0</code> tompaszög (ellentétes irány). Egy neurális háló egyetlen neuronja nem más, mint egy belső szorzat: <code>y = σ(wᵀx + b)</code>!",
              en: "<strong>Geometric takeaway:</strong> The sign of <code>uᵀv</code> immediately classifies the angle: <code>&gt; 0</code> acute (aligned), <code>= 0</code> perpendicular (orthogonal), <code>&lt; 0</code> obtuse (opposing). A single artificial neuron is literally a dot product plus bias: <code>y = σ(wᵀx + b)</code>!",
              zh: "<strong>几何直觉：</strong> 点积 <code>uᵀv</code> 的符号直接判断夹角：大于 0 为锐角（同向），等于 0 为直角（正交），小于 0 为钝角（反向）。人工神经元的本质就是一次点积加偏置：<code>y = σ(wᵀx + b)</code>！",
              de: "<strong>Geometrische Intuition:</strong> Das Vorzeichen von <code>uᵀv</code> klassifiziert den Winkel: <code>&gt; 0</code> spitz (gleichgerichtet), <code>= 0</code> orthogonal (90°), <code>&lt; 0</code> stumpf. Ein künstliches Neuron ist im Kern ein Skalarprodukt: <code>y = σ(wᵀx + b)</code>!"
            }
          }
        ]
      },
      {
        id: "ch0-s2", num: "0.2",
        title: { hu: "Normák geometriája: L₁, L₂ és L∞ egységgömbök", en: "Geometry of Norms: L₁, L₂ & L∞ Unit Balls", zh: "范数的几何：L₁、L₂ 与 L∞ 单位球", de: "Geometrie der Normen: L₁-, L₂- & L∞-Einheitskugeln" },
        blocks: [
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 220" width="100%" style="max-width:640px;">
              <defs><marker id="arr0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#818cf8"/></marker></defs>
              <g transform="translate(110,112)">
                <line x1="-80" y1="0" x2="80" y2="0" stroke="currentColor" opacity="0.25"/>
                <line x1="0" y1="-80" x2="0" y2="80" stroke="currentColor" opacity="0.25"/>
                <polygon points="0,-64 64,0 0,64 -64,0" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.4"/>
                <text x="0" y="-76" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">L₁ (‖x‖₁ ≤ 1)</text>
                <text x="0" y="88" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">|x₁| + |x₂| ≤ 1 • Sparse/Lasso</text>
              </g>
              <g transform="translate(320,112)">
                <line x1="-80" y1="0" x2="80" y2="0" stroke="currentColor" opacity="0.25"/>
                <line x1="0" y1="-80" x2="0" y2="80" stroke="currentColor" opacity="0.25"/>
                <circle cx="0" cy="0" r="64" fill="rgba(129,140,248,0.16)" stroke="#818cf8" stroke-width="2.4"/>
                <line x1="0" y1="0" x2="45" y2="-45" stroke="#818cf8" stroke-width="2" marker-end="url(#arr0)"/>
                <text x="0" y="-76" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="700">L₂ (‖x‖₂ ≤ 1)</text>
                <text x="0" y="88" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">√(x₁² + x₂²) ≤ 1 • Ridge/LSQ</text>
              </g>
              <g transform="translate(530,112)">
                <line x1="-80" y1="0" x2="80" y2="0" stroke="currentColor" opacity="0.25"/>
                <line x1="0" y1="-80" x2="0" y2="80" stroke="currentColor" opacity="0.25"/>
                <rect x="-64" y="-64" width="128" height="128" fill="rgba(45,212,191,0.15)" stroke="#2dd4bf" stroke-width="2.4"/>
                <text x="0" y="-76" text-anchor="middle" fill="#2dd4bf" font-size="13" font-weight="700">L∞ (‖x‖∞ ≤ 1)</text>
                <text x="0" y="88" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">max(|x₁|,|x₂|) ≤ 1 • Max-error</text>
              </g>
            </svg>`,
            caption: {
              hu: "Az L₁ (rombusz), L₂ (kör) és L∞ (négyzet) egységgömbök ℝ²-ben: az L₁ csúcsai a tengelyeken fekszenek, ezért kényszerít ki ritka (sok 0 súlyú) ML modelleket (Lasso).",
              en: "L₁ (diamond), L₂ (circle), and L∞ (square) unit balls in ℝ²: the sharp corners of L₁ lie on coordinate axes, promoting sparse solutions (Lasso).",
              zh: "ℝ² 中的 L₁（菱形）、L₂（圆）与 L∞（正方形）单位球：L₁ 尖角落在坐标轴上，因此 Lasso 正则化天然产生稀疏解。",
              de: "Einheitskugeln für L₁ (Raute), L₂ (Kreis) und L∞ (Quadrat) in ℝ²: Die Ecken der L₁-Raute auf den Achsen erzeugen Sparsity (Lasso)."
            }
          },
          {
            type: "table",
            headers: {
              hu: ["Norma / Metrika", "Képlet", "Geometriai alak", "Tipikus CS / ML felhasználás"],
              en: ["Norm / Metric", "Formula", "Unit Ball Shape", "Typical CS / ML Application"],
              zh: ["范数 / 度量", "公式", "单位球形状", "典型 CS / ML 应用"],
              de: ["Norm / Metrik", "Formel", "Einheitskugel", "Typische CS-/ML-Anwendung"]
            },
            rows: {
              hu: [
                ["<code>L₁</code> (Manhattan)", "∑ |xᵢ|", "Rombusz / oktaéder", "Lasso-regularizáció, ritka kódolás, robusztus hiba"],
                ["<code>L₂</code> (Euklideszi)", "√(∑ xᵢ²)", "Kör / gömb (forgatásinvariáns)", "Legkisebb négyzetek, Ridge, PCA, gradiens módszer"],
                ["<code>L∞</code> (Csebisev)", "maxᵢ |xᵢ|", "Négyzet / hiperkocka", "Legrosszabb esetű (adversarial) zajkorlát ‖δ‖∞ ≤ ε"],
                ["Koszinusz-hasonlóság", "uᵀv / (‖u‖₂‖v‖₂)", "Egységgömb szöge", "RAG vektoradatbázisok, LLM embedding keresés"]
              ],
              en: [
                ["<code>L₁</code> (Manhattan)", "∑ |xᵢ|", "Diamond / cross-polytope", "Lasso regularization, sparse feature selection"],
                ["<code>L₂</code> (Euclidean)", "√(∑ xᵢ²)", "Circle / sphere (rotation-invariant)", "Least squares, Ridge regression, PCA, gradient descent"],
                ["<code>L∞</code> (Chebyshev)", "maxᵢ |xᵢ|", "Square / hypercube", "Worst-case error bounds, adversarial perturbations ‖δ‖∞ ≤ ε"],
                ["Cosine Similarity", "uᵀv / (‖u‖₂‖v‖₂)", "Angle on unit sphere", "RAG vector databases, LLM semantic search"]
              ],
              zh: [
                ["<code>L₁</code>（曼哈顿范数）", "∑ |xᵢ|", "菱形 / 正轴体", "Lasso 正则化、特征选择、稀疏编码"],
                ["<code>L₂</code>（欧氏范数）", "√(∑ xᵢ²)", "圆 / 球（旋转不变）", "最小二乘、岭回归、PCA、梯度下降"],
                ["<code>L∞</code>（切比雪夫）", "maxᵢ |xᵢ|", "正方形 / 超立方体", "最坏误差上界、对抗样本扰动约束 ‖δ‖∞ ≤ ε"],
                ["余弦相似度", "uᵀv / (‖u‖₂‖v‖₂)", "单位球面夹角", "RAG 向量检索、大语言模型语义相似度"]
              ],
              de: [
                ["<code>L₁</code> (Manhattan)", "∑ |xᵢ|", "Raute / Oktaeder", "Lasso-Regularisierung, Sparse Coding"],
                ["<code>L₂</code> (Euklidisch)", "√(∑ xᵢ²)", "Kreis / Kugel (rotationsinvariant)", "Kleinste Quadrate, Ridge, PCA, Gradientenabstieg"],
                ["<code>L∞</code> (Maximum)", "maxᵢ |xᵢ|", "Quadrat / Hyperwürfel", "Maximalfehler-Schranken, Adversarial Perturbations"],
                ["Kosinus-Ähnlichkeit", "uᵀv / (‖u‖₂‖v‖₂)", "Winkel auf Einheitskugel", "RAG-Vektordatenbanken, Embedding-Suche"]
              ]
            }
          },
          { type: "simulator", simId: "vectorNormLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 01: Matrices, 4 Views of Multiplication & Outer Products
  // =========================================================================
  {
    id: "ch1", num: "01", part: "p1", tagColor: "emerald",
    sourceBadge: { hu: "I. Rész • Mátrixműveletek", en: "Part I • Matrix Algebra", zh: "第一部分 • 矩阵代数", de: "Teil I • Matrixalgebra" },
    shortTitle: { hu: "Mátrixok & 4-féle Mátrixszorzás", en: "Matrices & 4 Views of AB", zh: "矩阵与四种乘法视角", de: "Matrizen & 4 Sichten auf AB" },
    title: { hu: "01. Mátrixok, lineáris leképezések és a szorzás 4 nézete", en: "01. Matrices, Linear Maps & the 4 Views of Multiplication", zh: "01. 矩阵、线性映射与矩阵乘法的四种视角", de: "01. Matrizen, Lineare Abbildungen & 4 Sichten auf AB" },
    lead: {
      hu: "Hogyan válik a mátrix egyszerű számtáblázatból a tér aktív transzformátorává? A mátrixszorzás 4 ekvivalens arca és a rang-1 külső szorzatok ereje.",
      en: "How a matrix transforms from a static grid of numbers into an active geometric operator — plus the 4 equivalent views of AB and rank-1 outer products.",
      zh: "矩阵如何从静态数表蜕变为空间几何算子？掌握矩阵乘法的四种等价视角与秩-1 外积分解。",
      de: "Wie aus einer Zahlentabelle ein geometrischer Operator wird — samt der 4 äquivalenten Sichten auf AB und Rang-1-Außenprodukten."
    },
    sections: [
      {
        id: "ch1-s1", num: "1.1",
        title: { hu: "A mátrix mint lineáris leképezés", en: "A Matrix as a Linear Transformation", zh: "作为线性变换的矩阵", de: "Die Matrix als lineare Abbildung" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Egy <code>m × n</code>-es <code>A</code> mátrix egy <code>ℝⁿ → ℝᵐ</code> lineáris leképezést kódol. A legfontosabb geometriai felismerés: <strong><code>A</code> oszlopai pontosan megmondják, hová kerülnek a sztenderd bázisvektorok (<code>e₁, e₂, …, eₙ</code>)</strong>! Mivel minden <code>x = x₁e₁ + ⋯ + xₙeₙ</code>, a linearitás miatt:</p>",
              en: "<p>An <code>m × n</code> matrix <code>A</code> encodes a linear map <code>ℝⁿ → ℝᵐ</code>. The central geometric insight: <strong>the columns of <code>A</code> tell you exactly where the standard basis vectors (<code>e₁, e₂, …, eₙ</code>) land</strong>! Since every <code>x = x₁e₁ + ⋯ + xₙeₙ</code>, linearity immediately gives:</p>",
              zh: "<p>一个 <code>m × n</code> 矩阵 <code>A</code> 编码了一个 <code>ℝⁿ → ℝᵐ</code> 线性映射。最核心的几何洞察在于：<strong><code>A</code> 的各列恰好指明了标准基向量（<code>e₁, …, eₙ</code>）变换后的落点</strong>！由线性性质立得：</p>",
              de: "<p>Eine <code>m × n</code>-Matrix <code>A</code> kodiert eine lineare Abbildung <code>ℝⁿ → ℝᵐ</code>. Die zentrale geometrische Einsicht: <strong>Die Spalten von <code>A</code> geben exakt an, wohin die Standardbasisvektoren (<code>e₁, …, eₙ</code>) abgebildet werden</strong>! Durch Linearität folgt:</p>"
            }
          },
          {
            type: "formula",
            formula: "A x = x₁ a₁ + x₂ a₂ + ⋯ + xₙ aₙ     (aⱼ = A eⱼ = A j-edik oszlopa)",
            caption: {
              hu: "Oszlop-szemlélet: Ax az A oszlopainak x koordinátáival súlyozott lineáris kombinációja.",
              en: "Column picture: Ax is a linear combination of A's columns weighted by the entries of x.",
              zh: "列视角：Ax 是矩阵 A 各列以 x 分量为权重的线性组合。",
              de: "Spaltensicht: Ax ist die Linearkombination der Spalten von A mit den Gewichten xⱼ."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 205" width="100%" style="max-width:640px;">
              <rect x="16" y="20" width="142" height="165" rx="12" fill="rgba(129,140,248,0.09)" stroke="#818cf8" stroke-width="1.5"/>
              <text x="87" y="42" text-anchor="middle" fill="#818cf8" font-size="12.5" font-weight="700">1. Entry Dot</text>
              <text x="87" y="66" text-anchor="middle" fill="currentColor" font-size="12" font-family="monospace">(AB)ᵢⱼ = rowᵢ·colⱼ</text>
              <rect x="34" y="84" width="42" height="12" rx="3" fill="#818cf8" opacity="0.65"/>
              <rect x="108" y="84" width="12" height="44" rx="3" fill="#2dd4bf" opacity="0.75"/>
              <text x="87" y="152" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">1 entry at a time</text>
              <text x="87" y="168" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10.5">O(mnp) total ops</text>

              <rect x="172" y="20" width="142" height="165" rx="12" fill="rgba(45,212,191,0.09)" stroke="#2dd4bf" stroke-width="1.5"/>
              <text x="243" y="42" text-anchor="middle" fill="#2dd4bf" font-size="12.5" font-weight="700">2. Column View</text>
              <text x="243" y="66" text-anchor="middle" fill="currentColor" font-size="12" font-family="monospace">colⱼ(AB) = A·bⱼ</text>
              <rect x="200" y="84" width="14" height="44" rx="3" fill="#818cf8" opacity="0.45"/>
              <rect x="220" y="84" width="14" height="44" rx="3" fill="#818cf8" opacity="0.75"/>
              <text x="255" y="110" fill="#2dd4bf" font-size="13" font-weight="700">→ C(A)</text>
              <text x="243" y="152" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">Cols of AB ∈ C(A)</text>
              <text x="243" y="168" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10.5">rank(AB) ≤ rank(A)</text>

              <rect x="328" y="20" width="142" height="165" rx="12" fill="rgba(96,165,250,0.09)" stroke="#60a5fa" stroke-width="1.5"/>
              <text x="399" y="42" text-anchor="middle" fill="#60a5fa" font-size="12.5" font-weight="700">3. Row View</text>
              <text x="399" y="66" text-anchor="middle" fill="currentColor" font-size="12" font-family="monospace">rowᵢ(AB) = aᵢᵀ·B</text>
              <rect x="352" y="86" width="94" height="12" rx="3" fill="#60a5fa" opacity="0.5"/>
              <rect x="352" y="106" width="94" height="12" rx="3" fill="#60a5fa" opacity="0.8"/>
              <text x="399" y="152" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">Rows of AB ∈ C(Bᵀ)</text>
              <text x="399" y="168" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10.5">Elimination = E·A</text>

              <rect x="484" y="20" width="142" height="165" rx="12" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="1.5"/>
              <text x="555" y="42" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">4. Outer Sum</text>
              <text x="555" y="66" text-anchor="middle" fill="currentColor" font-size="12" font-family="monospace">∑ₖ aₖ bₖᵀ</text>
              <rect x="510" y="84" width="10" height="42" rx="2" fill="#fbbf24"/>
              <text x="528" y="110" fill="currentColor" font-size="13">×</text>
              <rect x="542" y="99" width="44" height="10" rx="2" fill="#c084fc"/>
              <text x="555" y="152" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">Sum of rank-1 layers</text>
              <text x="555" y="168" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10.5">Foundation of SVD/LoRA</text>
            </svg>`,
            caption: {
              hu: "A mátrixszorzás 4 egyenértékű értelmezése — a haladó gépi tanulás és numerikus könyvtárak (BLAS) mind a négyet kihasználják.",
              en: "Four equivalent views of AB — modern ML theory and high-performance BLAS kernels exploit all four perspectives.",
              zh: "矩阵乘法 AB 的四种等价视角——现代机器学习理论与高性能 BLAS 计算库同时利用了这四种结构。",
              de: "Vier äquivalente Sichten auf AB — moderne ML-Theorie und BLAS-Kernels nutzen alle vier Perspektiven."
            }
          }
        ]
      },
      {
        id: "ch1-s2", num: "1.2",
        title: { hu: "Blokkmátrixok, asszociativitás és a nem-kommutativitás", en: "Block Matrices, Associativity & Non-Commutativity", zh: "分块矩阵、结合律与非交换性", de: "Blockmatrizen, Assoziativität & Nicht-Kommutativität" },
        blocks: [
          {
            type: "callout", variant: "case",
            content: {
              hu: "<strong>Miért fontos az asszociativitás (A(BC) = (AB)C) a kódban?</strong> Ha <code>A ∈ ℝ¹⁰⁰⁰ˣ¹⁰</code>, <code>B ∈ ℝ¹⁰ˣ¹⁰⁰⁰</code>, és <code>x ∈ ℝ¹⁰⁰⁰</code>, akkor <code>(AB)x</code> kiszámítása <code>10⁷</code> szorzás és egy 1000×1000-es mátrix memóriafoglalása, míg <code>A(Bx)</code> mindössze <code>2·10⁴</code> művelet (<strong>500× gyorsabb!</strong>) — pontosan ugyanezzel az ötlettel működik az alacsony rangú figyelem (attention) és a LoRA!",
              en: "<strong>Why associativity A(BC) = (AB)C matters in code:</strong> If <code>A ∈ ℝ¹⁰⁰⁰ˣ¹⁰</code>, <code>B ∈ ℝ¹⁰ˣ¹⁰⁰⁰</code>, and <code>x ∈ ℝ¹⁰⁰⁰</code>, computing <code>(AB)x</code> takes <code>10⁷</code> ops and a 1000×1000 matrix, whereas <code>A(Bx)</code> takes only <code>2·10⁴</code> ops (<strong>500× faster!</strong>) — the exact principle behind LoRA fine-tuning!",
              zh: "<strong>为何结合律 A(BC) = (AB)C 在工程中价值千金？</strong> 若 <code>A ∈ ℝ¹⁰⁰⁰ˣ¹⁰</code>、<code>B ∈ ℝ¹⁰ˣ¹⁰⁰⁰</code>、<code>x ∈ ℝ¹⁰⁰⁰</code>，先算 <code>(AB)x</code> 需 10⁷ 次运算，而算 <code>A(Bx)</code> 仅需 2×10⁴ 次（<strong>提速 500 倍！</strong>）——这正是大模型 LoRA 微调的核心原理。",
              de: "<strong>Warum Assoziativität A(BC) = (AB)C im Code entscheidend ist:</strong> Bei <code>A(1000×10)</code>, <code>B(10×1000)</code>, <code>x(1000)</code> kostet <code>(AB)x</code> 10⁷ Operationen, <code>A(Bx)</code> aber nur 2·10⁴ (<strong>500× schneller!</strong>) — exakt das Prinzip hinter LoRA!"
            }
          },
          { type: "simulator", simId: "matrixMultLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 02: Transposes, Special Matrices & Determinants
  // =========================================================================
  {
    id: "ch2", num: "02", part: "p1", tagColor: "gold",
    sourceBadge: { hu: "I. Rész • Transzponált & Determináns", en: "Part I • Transposes & Determinants", zh: "第一部分 • 转置与行列式", de: "Teil I • Transponierte & Determinante" },
    shortTitle: { hu: "Transzponált, Gram & Determináns", en: "Transposes, Gram & Determinants", zh: "转置、格拉姆与行列式", de: "Transponierte, Gram & Determinante" },
    title: { hu: "02. Transzponálás, speciális mátrixok és a determináns geometriája", en: "02. Transposes, Special Matrices & Geometry of Determinants", zh: "02. 转置、特殊矩阵与行列式的几何意义", de: "02. Transponierte, Spezielle Matrizen & Geometrie der Determinante" },
    lead: {
      hu: "Szimmetrikus, ferdeszimmetrikus, permutációs és háromszög mátrixok; a Gram-mátrix (AᵀA); és a determináns mint előjeles terület/térfogat-skálázás.",
      en: "Symmetric, skew-symmetric, permutation, and triangular matrices; the Gram matrix AᵀA; and determinants as signed area/volume scaling factors.",
      zh: "对称、反对称、置换与三角矩阵；格拉姆矩阵 AᵀA；以及作为有向面积/体积缩放因子的行列式。",
      de: "Symmetrische, schiefsymmetrische, Permutations- und Dreiecksmatrizen; die Gram-Matrix AᵀA; Determinanten als vorzeichenbehaftetes Volumen."
    },
    sections: [
      {
        id: "ch2-s1", num: "2.1",
        title: { hu: "Transzponálás és alapvető mátrixcsaládok", en: "Transposes & Essential Matrix Families", zh: "转置与核心矩阵家族", de: "Transponierung & zentrale Matrixfamilien" },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Mátrixtípus", "Definíció", "Kulcstulajdonság", "Szerepe a kurzusban"],
              en: ["Matrix Type", "Definition", "Key Property", "Role in the Course"],
              zh: ["矩阵类型", "定义", "关键性质", "课程中的作用"],
              de: ["Matrixtyp", "Definition", "Schlüsseleigenschaft", "Rolle im Kurs"]
            },
            rows: {
              hu: [
                ["Diagonális (<code>D</code>)", "Dᵢⱼ = 0 (i ≠ j)", "det = ∏ dᵢᵢ, Dᵏ = diag(dᵢᵢᵏ)", "Tengelymenti skálázás, Λ és Σ"],
                ["Háromszög (<code>L, U</code>)", "Uᵢⱼ=0 (i&gt;j) / Lᵢⱼ=0 (i&lt;j)", "det = főátló szorzata; O(n²) megoldás", "PA = LU, QR, Cholesky"],
                ["Permutációs (<code>P</code>)", "Minden sorban/oszlopban egy 1", "P⁻¹ = Pᵀ, det(P) = ±1", "Sorcsere főelem-kiválasztásnál"],
                ["Szimmetrikus (<code>S</code>)", "Sᵀ = S", "Valós sajátértékek, ortogonális bázis", "Gram AᵀA, kovariancia, Hesse"],
                ["Ferdeszimmetrikus", "Kᵀ = −K", "Főátló 0, xᵀKx = 0 ∀x", "Infinitézimális 3D forgatások"]
              ],
              en: [
                ["Diagonal (<code>D</code>)", "Dᵢⱼ = 0 (i ≠ j)", "det = ∏ dᵢᵢ, Dᵏ = diag(dᵢᵢᵏ)", "Pure axis scaling, Λ and Σ"],
                ["Triangular (<code>L, U</code>)", "Zero below or above diagonal", "det = product of diagonal; O(n²) solve", "PA = LU, QR, Cholesky"],
                ["Permutation (<code>P</code>)", "One 1 per row and column", "P⁻¹ = Pᵀ, det(P) = ±1", "Row swaps in partial pivoting"],
                ["Symmetric (<code>S</code>)", "Sᵀ = S", "Real eigenvalues, orthogonal eigenvectors", "Gram AᵀA, covariance, Hessian"],
                ["Skew-Symmetric", "Kᵀ = −K", "Zero diagonal, xᵀKx = 0 ∀x", "Infinitesimal 3D rotations"]
              ],
              zh: [
                ["对角矩阵 (<code>D</code>)", "Dᵢⱼ = 0 (i ≠ j)", "det = ∏ dᵢᵢ，Dᵏ = diag(dᵢᵢᵏ)", "沿轴缩放，Λ 与 Σ"],
                ["三角矩阵 (<code>L, U</code>)", "上三角或下三角全零", "det 等于主对角乘积，O(n²) 回代", "PA = LU、QR、Cholesky"],
                ["置换矩阵 (<code>P</code>)", "每行每列恰有一个 1", "P⁻¹ = Pᵀ，det(P) = ±1", "部分主元换行记录"],
                ["对称矩阵 (<code>S</code>)", "Sᵀ = S", "实特征值、正交特征向量", "格拉姆 AᵀA、协方差、海森"],
                ["反对称矩阵", "Kᵀ = −K", "对角为 0，xᵀKx = 0 ∀x", "三维刚体无穷小旋转"]
              ],
              de: [
                ["Diagonal (<code>D</code>)", "Dᵢⱼ = 0 (i ≠ j)", "det = ∏ dᵢᵢ, Dᵏ = diag(dᵢᵢᵏ)", "Reine Achsenskalierung, Λ & Σ"],
                ["Dreieck (<code>L, U</code>)", "Nullen unter/über Diagonale", "det = Diagonalprodukt; O(n²)-Lösung", "PA = LU, QR, Cholesky"],
                ["Permutation (<code>P</code>)", "Genau eine 1 je Zeile/Spalte", "P⁻¹ = Pᵀ, det(P) = ±1", "Zeilentausch bei Pivotisierung"],
                ["Symmetrisch (<code>S</code>)", "Sᵀ = S", "Reelle Eigenwerte, orthogonale Basis", "Gram AᵀA, Kovarianz, Hesse"],
                ["Schiefsymmetrisch", "Kᵀ = −K", "Diagonale 0, xᵀKx = 0 ∀x", "Infinitesimale 3D-Rotationen"]
              ]
            }
          }
        ]
      },
      {
        id: "ch2-s2", num: "2.2",
        title: { hu: "A determináns mint előjeles terület és térfogat", en: "Determinant as Signed Area & Volume", zh: "行列式：有向面积与体积缩放", de: "Determinante als orientierte Fläche & Volumen" },
        blocks: [
          {
            type: "formula",
            formula: "det([[a, b], [c, d]]) = ad − bc    |    det(A) = (−1)ˢ ∏ᵢ uᵢᵢ   (LU-val O(n³))",
            caption: {
              hu: "2×2-es determináns (paralelogramma előjeles területe) és gyors n×n-es számítás LU-felbontásból (s a sorcserék száma).",
              en: "2×2 determinant (signed parallelogram area) and O(n³) computation from LU pivots (s = row swaps).",
              zh: "2×2 行列式（平行四边形有向面积）及基于 LU 主元的 O(n³) 高效求法（s 为换行次数）。",
              de: "2×2-Determinante (orientierte Parallelogrammfläche) und O(n³)-Berechnung über LU-Pivots (s = Zeilentausche)."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 205" width="100%" style="max-width:640px;">
              <g transform="translate(115,155)">
                <line x1="-25" y1="0" x2="115" y2="0" stroke="currentColor" opacity="0.3"/>
                <line x1="0" y1="20" x2="0" y2="-115" stroke="currentColor" opacity="0.3"/>
                <rect x="0" y="-65" width="65" height="65" fill="rgba(129,140,248,0.16)" stroke="#818cf8" stroke-width="2" stroke-dasharray="4 3"/>
                <text x="32" y="-28" text-anchor="middle" fill="#818cf8" font-size="12" font-weight="700">Area = 1</text>
                <text x="45" y="34" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11.5">Unit Square [e₁, e₂]</text>
              </g>
              <text x="262" y="110" text-anchor="middle" fill="#fbbf24" font-size="18" font-weight="800">A →</text>
              <g transform="translate(330,155)">
                <line x1="-25" y1="0" x2="260" y2="0" stroke="currentColor" opacity="0.3"/>
                <line x1="0" y1="20" x2="0" y2="-125" stroke="currentColor" opacity="0.3"/>
                <polygon points="0,0 135,-25 185,-115 50,-90" fill="rgba(45,212,191,0.18)" stroke="#2dd4bf" stroke-width="2.4"/>
                <line x1="0" y1="0" x2="135" y2="-25" stroke="#818cf8" stroke-width="2.6"/>
                <line x1="0" y1="0" x2="50" y2="-90" stroke="#fbbf24" stroke-width="2.6"/>
                <text x="142" y="-18" fill="#818cf8" font-size="12" font-weight="700">a₁</text>
                <text x="40" y="-96" fill="#fbbf24" font-size="12" font-weight="700">a₂</text>
                <text x="95" y="-54" text-anchor="middle" fill="#2dd4bf" font-size="12.5" font-weight="700">Area = |det A|</text>
                <text x="118" y="34" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11.5">det &gt; 0: CCW • det &lt; 0: Flipped • det = 0: Flat</text>
              </g>
            </svg>`,
            caption: {
              hu: "A determináns az egységnégyzetet eltorzító paralelogramma előjeles területe: ha a₁ és a₂ egy egyenesbe esik, a terület 0 (szinguláris).",
              en: "The determinant equals the signed area of the transformed unit square: collinear columns flatten area to 0 (singular).",
              zh: "行列式等于单位正方形经变换后形成的平行四边形有向面积：两列共线时面积坍缩为 0（奇异）。",
              de: "Die Determinante ist die orientierte Fläche des transformierten Einheitsquadrats: kollineare Spalten kollabieren zu Fläche 0."
            }
          },
          { type: "simulator", simId: "detAreaLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 03: Linear Systems, Gaussian Elimination & PA = LU
  // =========================================================================
  {
    id: "ch3", num: "03", part: "p2", tagColor: "violet",
    sourceBadge: { hu: "II. Rész • Elimináció & LU", en: "Part II • Elimination & LU", zh: "第二部分 • 高斯消元与 LU", de: "Teil II • Elimination & LU" },
    shortTitle: { hu: "Egyenletrendszerek & PA = LU", en: "Linear Systems & PA = LU", zh: "线性方程组与 PA = LU", de: "Lineare Systeme & PA = LU" },
    title: { hu: "03. Lineáris egyenletrendszerek, Gauss-elimináció és PA = LU", en: "03. Linear Systems, Gaussian Elimination & PA = LU", zh: "03. 线性方程组、高斯消元与 PA = LU 分解", de: "03. Lineare Systeme, Gauß-Elimination & PA = LU" },
    lead: {
      hu: "Két egymást kiegészítő geometria (sor-kép vs. oszlop-kép), az elemi sorműveletek mátrix-nyelve, részleges főelem-kiválasztás és a PA = LU faktorizáció.",
      en: "Row picture vs. column picture, elementary elimination matrices, partial pivoting for numerical stability, and the PA = LU factorization.",
      zh: "行图像与列图像双重视角、初等消元矩阵、保障数值稳定的部分主元选取以及 PA = LU 分解。",
      de: "Zeilen- vs. Spaltensicht, elementare Eliminationsmatrizen, Spaltenpivotisierung für Stabilität und die PA = LU-Faktorisierung."
    },
    sections: [
      {
        id: "ch3-s1", num: "3.1",
        title: { hu: "Sor-kép vs. Oszlop-kép és a 3 megoldási kimenet", en: "Row Picture vs. Column Picture & the 3 Outcomes", zh: "行视角 vs 列视角与解的三种情形", de: "Zeilen- vs. Spaltensicht & die 3 Lösungsfälle" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Az <code>Ax = b</code> egyenletrendszer két különböző, de teljesen egyenértékű geometriai képet mutat:</p><ul><li><strong>Sor-kép (Row picture):</strong> Minden egyenlet egy hipersík (2D-ben egyenes, 3D-ben sík). A megoldás az összes hipersík <em>közös metszéspontja</em>.</li><li><strong>Oszlop-kép (Column picture):</strong> Olyan <code>x₁, …, xₙ</code> súlyokat keresünk, amelyekkel az <code>A</code> oszlopvektorainak kombinációja pontosan kiadja <code>b</code>-t: <code>x₁a₁ + ⋯ + xₙaₙ = b</code>.</li></ul><p>Bármely lineáris rendszernek pontosan <strong>három kimenetele</strong> lehet: <strong>(1) egyetlen egyedi megoldás</strong>, <strong>(2) végtelen sok megoldás</strong> (ha van szabad változó és a rendszer konzisztens), vagy <strong>(3) nincs megoldás</strong> (ha <code>0 = c ≠ 0</code> ellentmondás adódik).</p>",
              en: "<p>Every linear system <code>Ax = b</code> offers two equivalent geometric lenses:</p><ul><li><strong>Row picture:</strong> Each row defines a hyperplane (lines in 2D, planes in 3D). Solutions are their <em>common intersections</em>.</li><li><strong>Column picture:</strong> Find weights <code>x₁, …, xₙ</code> combining the columns of <code>A</code> to hit target <code>b</code>: <code>x₁a₁ + ⋯ + xₙaₙ = b</code>.</li></ul><p>Every linear system has exactly <strong>one of three outcomes</strong>: <strong>(1) unique solution</strong>, <strong>(2) infinitely many solutions</strong> (free variables + consistency), or <strong>(3) no solution</strong> (contradiction <code>0 = c ≠ 0</code>).</p>",
              zh: "<p>线性方程组 <code>Ax = b</code> 有两种等价的几何视角：</p><ul><li><strong>行图像：</strong> 每个方程是一条直线（二维）或平面（三维），解是所有超平面的<em>交点</em>。</li><li><strong>列图像：</strong> 寻找权重 <code>x₁, …, xₙ</code>，使矩阵 <code>A</code> 的各列线性组合精准命中目标 <code>b</code>。</li></ul><p>任意线性方程组的解必然且仅属于<strong>三种情形之一</strong>：<strong>唯一解</strong>、<strong>无穷多解</strong>或<strong>无解</strong>。</p>",
              de: "<p>Jedes System <code>Ax = b</code> besitzt zwei geometrische Blickwinkel:</p><ul><li><strong>Zeilensicht:</strong> Jede Gleichung ist eine Hyperebene (Gerade in 2D); Lösungen sind gemeinsame <em>Schnittpunkte</em>.</li><li><strong>Spaltensicht:</strong> Suche Gewichte <code>x₁, …, xₙ</code>, sodass <code>x₁a₁ + ⋯ + xₙaₙ = b</code> gilt.</li></ul><p>Es gibt stets genau <strong>drei Ausgänge</strong>: <strong>eindeutige Lösung</strong>, <strong>unendlich viele Lösungen</strong> oder <strong>keine Lösung</strong>.</p>"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 190" width="100%" style="max-width:640px;">
              <g transform="translate(108,100)">
                <rect x="-92" y="-82" width="184" height="164" rx="12" fill="rgba(45,212,191,0.08)" stroke="#2dd4bf" stroke-width="1.4"/>
                <line x1="-65" y1="35" x2="65" y2="-40" stroke="#818cf8" stroke-width="2.4"/>
                <line x1="-60" y1="-45" x2="65" y2="30" stroke="#fbbf24" stroke-width="2.4"/>
                <circle cx="2" cy="-5" r="5" fill="#2dd4bf"/>
                <text x="0" y="-58" text-anchor="middle" fill="#2dd4bf" font-size="12.5" font-weight="700">1. Unique Solution</text>
                <text x="0" y="66" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">det(A) ≠ 0 • r = n = 2</text>
              </g>
              <g transform="translate(320,100)">
                <rect x="-92" y="-82" width="184" height="164" rx="12" fill="rgba(129,140,248,0.08)" stroke="#818cf8" stroke-width="1.4"/>
                <line x1="-65" y1="32" x2="65" y2="-36" stroke="#818cf8" stroke-width="5" opacity="0.45"/>
                <line x1="-65" y1="32" x2="65" y2="-36" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 4"/>
                <text x="0" y="-58" text-anchor="middle" fill="#818cf8" font-size="12.5" font-weight="700">2. Infinitely Many</text>
                <text x="0" y="66" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">Coincident • 0 = 0 (free var)</text>
              </g>
              <g transform="translate(532,100)">
                <rect x="-92" y="-82" width="184" height="164" rx="12" fill="rgba(251,113,133,0.08)" stroke="#fb7185" stroke-width="1.4"/>
                <line x1="-65" y1="18" x2="55" y2="-46" stroke="#818cf8" stroke-width="2.4"/>
                <line x1="-55" y1="44" x2="65" y2="-20" stroke="#fbbf24" stroke-width="2.4"/>
                <text x="0" y="-58" text-anchor="middle" fill="#fb7185" font-size="12.5" font-weight="700">3. No Solution</text>
                <text x="0" y="66" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="11">Parallel • 0 = c ≠ 0</text>
              </g>
            </svg>`,
            caption: {
              hu: "Egy 2×2-es rendszer három lehetséges geometriai helyzete a sor-képben: metsző, egybeeső vagy párhuzamos egyenesek.",
              en: "The three possible geometric configurations in the 2D row picture: intersecting, coincident, or parallel distinct lines.",
              zh: "二维行视角下的三种几何情形：相交（唯一解）、重合（无穷多解）、平行分离（无解）。",
              de: "Die drei geometrischen Fälle in 2D: schneidende, identische oder echt parallele Geraden."
            }
          }
        ]
      },
      {
        id: "ch3-s2", num: "3.2",
        title: { hu: "Gauss-elimináció mint PA = LU mátrixfelbontás", en: "Gaussian Elimination as PA = LU Factorization", zh: "作为 PA = LU 分解的高斯消元", de: "Gauß-Elimination als PA = LU-Faktorisierung" },
        blocks: [
          {
            type: "formula",
            formula: "P A = L U   ⇒   (1) L y = P b  (forward, O(n²))   →   (2) U x = y  (back-sub, O(n²))",
            caption: {
              hu: "A szorzók lᵢⱼ = aᵢⱼ / pivot közvetlenül L alsó háromszögébe kerülnek — nem kell őket megfordítani, ha sorrendben eliminálunk!",
              en: "Elimination multipliers lᵢⱼ = aᵢⱼ / pivot drop directly into the lower triangle of L!",
              zh: "消元乘子 lᵢⱼ = aᵢⱼ / 主元直接按原位填入下三角矩阵 L 中！",
              de: "Die Eliminationsmultiplikatoren lᵢⱼ landen direkt im unteren Dreieck von L!"
            }
          },
          {
            type: "callout", variant: "defense",
            content: {
              hu: "<strong>Numerikus szabály #1 (Részleges főelem-kiválasztás):</strong> Ha a pivot <code>0</code> vagy <code>10⁻¹⁵</code>, a <code>lᵢⱼ</code> szorzó óriásira nő és elrontja a dupla pontosságú biteket. Ezért minden lépésben felcseréljük az aktuális sort az oszlop alatta lévő legnagyobb <code>|aᵢⱼ|</code> sorával (ezt rögzíti a <code>P</code> permutációs mátrix).",
              en: "<strong>Numerical Rule #1 (Partial Pivoting):</strong> Dividing by a zero or tiny <code>10⁻¹⁵</code> pivot creates huge multipliers that wipe out floating-point precision. Always swap in the largest-magnitude entry below the diagonal (tracked by permutation matrix <code>P</code>).",
              zh: "<strong>数值黄金法则（部分主元）：</strong> 除以零或 <code>10⁻¹⁵</code> 级极小主元会摧毁浮点精度。每步务必选取当前列对角及下方绝对值最大行交换到主元位（由置换矩阵 <code>P</code> 记录）。",
              de: "<strong>Numerische Regel #1 (Spaltenpivotisierung):</strong> Winzige Pivots zerstören Gleitkomma-Genauigkeit. Stets die Zeile mit dem betragsgrößten Eintrag nach oben tauschen (gespeichert in <code>P</code>)."
            }
          },
          { type: "simulator", simId: "gaussElimLab" }
        ]
      }
    ]
  }
);
