window.LA = window.LA || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.LA.chapters.push(
  // =========================================================================
  // CH 08: Orthogonal Projections, Least Squares & Linear Regression
  // =========================================================================
  {
    id: "ch8", num: "08", part: "p3", tagColor: "sky",
    sourceBadge: { hu: "III. Rész • Projekció & Regresszió", en: "Part III • Projections & Regression", zh: "第三部分 • 投影与最小二乘", de: "Teil III • Projektion & Regression" },
    shortTitle: { hu: "Projekciók & Legkisebb négyzetek", en: "Projections & Least Squares", zh: "正交投影与最小二乘回归", de: "Projektion & Kleinste Quadrate" },
    title: { hu: "08. Ortogonális projekciók, legkisebb négyzetek és lineáris regresszió", en: "08. Orthogonal Projections, Least Squares & Linear Regression", zh: "08. 正交投影、最小二乘法与线性回归", de: "08. Orthogonale Projektion, Kleinste Quadrate & Lineare Regression" },
    lead: {
      hu: "Amikor több adatpontunk (egyenletünk) van, mint paraméterünk (m ≫ n), az Ax = b nem oldható meg pontosan. Hogyan találja meg a merőleges vetület a legjobb közelítést?",
      en: "When noisy data yields far more equations than parameters (m ≫ n), Ax = b has no exact solution. Orthogonal projection delivers the optimal least-squares fit.",
      zh: "当观测数据远多于未知参数（m ≫ n）导致 Ax = b 无精确解时，正交投影如何给出全局最优的最小二乘拟合？",
      de: "Bei verrauschten Daten (m ≫ n) hat Ax = b keine exakte Lösung — die orthogonale Projektion liefert den optimalen Fit."
    },
    sections: [
      {
        id: "ch8-s1", num: "8.1",
        title: { hu: "Vetület az oszloptérre és a Normálegyenlet", en: "Projecting onto C(A) & the Normal Equations", zh: "向列空间投影与正规方程", de: "Projektion auf C(A) & Normalengleichungen" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Mivel a valós megfigyelések <code>b ∈ ℝᵐ</code> zajosak, szinte sosem esnek bele az <code>n</code>-dimenziós modell-altérbe <code>C(A)</code>. A lehető legközelebbi elérhető vektor <code>p = Ax̂ ∈ C(A)</code> az, amelyre a <strong>reziduális hiba</strong> <code>e = b − Ax̂</code> <em>merőleges az egész oszloptérre</em> — azaz <code>e ∈ N(Aᵀ)</code>:</p>",
              en: "<p>Real observations <code>b ∈ ℝᵐ</code> contain noise, so <code>b</code> almost never lies inside the <code>n</code>-dimensional column space <code>C(A)</code>. The closest reachable vector <code>p = Ax̂ ∈ C(A)</code> makes the <strong>residual</strong> <code>e = b − Ax̂</code> perpendicular to every column of <code>A</code> — meaning <code>e ∈ N(Aᵀ)</code>:</p>",
              zh: "<p>真实观测数据 <code>b ∈ ℝᵐ</code> 总含噪声，几乎不可能恰好落在列空间 <code>C(A)</code> 内。距离最近的可达预测 <code>p = Ax̂</code> 必然使<strong>残差</strong> <code>e = b − Ax̂</code> 垂直于 <code>A</code> 的每一列，即 <code>e ∈ N(Aᵀ)</code>：</p>",
              de: "<p>Reale Messwerte <code>b ∈ ℝᵐ</code> sind verrauscht und liegen fast nie in <code>C(A)</code>. Der nächste erreichbare Punkt <code>p = Ax̂</code> stellt sicher, dass das <strong>Residuum</strong> <code>e = b − Ax̂</code> senkrecht auf <code>C(A)</code> steht:</p>"
            }
          },
          {
            type: "formula",
            formula: "Aᵀ(b − Ax̂) = 0   ⟺   AᵀA x̂ = Aᵀb   |   P = A(AᵀA)⁻¹Aᵀ   |   (QR-rel: R x̂ = Qᵀb)",
            caption: {
              hu: "Normálegyenlet, projekciós mátrix P (P² = P, Pᵀ = P) és a numerikusan stabil QR-megoldó.",
              en: "Normal equations, projection matrix P (P² = P, Pᵀ = P), and the numerically superior QR solver.",
              zh: "正规方程、正交投影矩阵 P（满足 P² = P 与 Pᵀ = P）以及数值更稳定的 QR 求解形式。",
              de: "Normalengleichungen, Projektionsmatrix P (P² = P, Pᵀ = P) und die numerisch stabilere QR-Lösung."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 205" width="100%" style="max-width:640px;">
              <polygon points="85,150 475,150 560,92 170,92" fill="rgba(129,140,248,0.14)" stroke="#818cf8" stroke-width="1.8"/>
              <text x="505" y="138" text-anchor="end" fill="#818cf8" font-size="13" font-weight="700">Column Space  C(A)</text>
              <circle cx="195" cy="126" r="4" fill="currentColor"/>
              <text x="184" y="142" fill="currentColor" font-size="12">0</text>
              <line x1="195" y1="126" x2="365" y2="30" stroke="#fbbf24" stroke-width="2.8"/>
              <text x="372" y="28" fill="#fbbf24" font-size="13" font-weight="700">b (observed data)</text>
              <line x1="195" y1="126" x2="365" y2="118" stroke="#2dd4bf" stroke-width="3"/>
              <text x="374" y="124" fill="#2dd4bf" font-size="13" font-weight="700">p = Pb = Ax̂</text>
              <line x1="365" y1="118" x2="365" y2="30" stroke="#fb7185" stroke-width="2.5" stroke-dasharray="5 3"/>
              <text x="376" y="76" fill="#fb7185" font-size="12.5" font-weight="700">e = b − p ∈ N(Aᵀ)</text>
              <polyline points="351,118.5 351,104 365,103.5" fill="none" stroke="#fb7185" stroke-width="1.8"/>
              <text x="320" y="185" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="11.5">Pythagoras: ‖b‖₂² = ‖p‖₂² + ‖e‖₂²   •   R² = 1 − SSE / SST</text>
            </svg>`,
            caption: {
              hu: "Geometriai alapötlet: a b megfigyelést merőlegesen vetítjük az oszloptér síkjára; a hiba e = b − p a bal nulltérben áll.",
              en: "Geometric essence of least squares: drop a perpendicular from b onto C(A); residual e = b − p lies in N(Aᵀ).",
              zh: "最小二乘的几何本质：从数据向量 b 向列空间 C(A) 作垂线，残差 e = b − p 位于左零空间 N(Aᵀ)。",
              de: "Geometrischer Kern: Lot von b auf C(A) fällen; das Residuum e = b − p liegt im Linksnullraum N(Aᵀ)."
            }
          },
          { type: "simulator", simId: "leastSquaresLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 09: Eigenvalues, Eigenvectors, Diagonalization & Matrix Powers
  // =========================================================================
  {
    id: "ch9", num: "09", part: "p4", tagColor: "emerald",
    sourceBadge: { hu: "IV. Rész • Sajátértékek & Dinamika", en: "Part IV • Eigenvalues & Dynamics", zh: "第四部分 • 特征值与动力学", de: "Teil IV • Eigenwerte & Dynamik" },
    shortTitle: { hu: "Sajátértékek, Diagonalizáció & Aᵏ", en: "Eigenvalues, Diagonalization & Aᵏ", zh: "特征值、对角化与矩阵幂", de: "Eigenwerte, Diagonalisierung & Aᵏ" },
    title: { hu: "09. Sajátértékek, sajátvektorok, diagonalizáció és dinamikus rendszerek", en: "09. Eigenvalues, Eigenvectors, Diagonalization & Matrix Powers", zh: "09. 特征值、特征向量、对角化与动态系统", de: "09. Eigenwerte, Eigenvektoren, Diagonalisierung & Dynamik" },
    lead: {
      hu: "A mátrix változatlan tengelyei (As = λs): hogyan oldja meg a diagonalizáció A = SΛS⁻¹ egy csapásra a rekurziókat (Fibonacci), a mátrixhatványokat és a differenciálegyenleteket?",
      en: "Invariant axes of a linear operator (As = λs): characteristic polynomial, trace/determinant shortcuts, defectiveness (shears), and decoupling Aᵏ = SΛᵏS⁻¹.",
      zh: "线性算子的不变主轴（As = λs）：特征多项式、迹与行列式捷径、亏损矩阵（剪切）以及通过 A = SΛS⁻¹ 解耦矩阵高次幂。",
      de: "Invariante Achsen eines Operators (As = λs): charakteristisches Polynom, Spur/Determinante, Scherungen und Entkopplung via Aᵏ = SΛᵏS⁻¹."
    },
    sections: [
      {
        id: "ch9-s1", num: "9.1",
        title: { hu: "As = λs geometriája, nyom, determináns és Aᵏ = SΛᵏS⁻¹", en: "Geometry of As = λs, Trace, Determinant & Aᵏ = SΛᵏS⁻¹", zh: "As = λs 的几何、迹与行列式及矩阵幂", de: "Geometrie von As = λs, Spur, Determinante & Aᵏ" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A legtöbb vektort az <code>A</code> mátrix elcsavarja a saját irányából, de léteznek kitüntetett <strong>sajátvektorok</strong> (<code>s ≠ 0</code>), amelyek pontosan az eredeti egyenesükön maradnak, csak <code>λ</code>-szorosára nyúlnak vagy zsugorodnak: <code>As = λs ⟺ (A − λI)s = 0</code>.</p><p>Mivel nemnulla <code>s</code>-t keresünk, <code>A − λI</code>-nek szingulárisnak kell lennie: <code>det(A − λI) = 0</code>. Gyors ellenőrzés mindig: <strong><code>∑ λᵢ = tr(A)</code></strong> és <strong><code>∏ λᵢ = det(A)</code></strong>!</p>",
              en: "<p>A matrix <code>A</code> rotates most vectors off their lines, yet special <strong>eigenvectors</strong> (<code>s ≠ 0</code>) stay on their own span and merely stretch by <code>λ</code>: <code>As = λs ⟺ (A − λI)s = 0</code>.</p><p>Requiring nonzero <code>s</code> makes <code>A − λI</code> singular: <code>det(A − λI) = 0</code>. Two instant sanity checks always hold: <strong><code>∑ λᵢ = tr(A)</code></strong> and <strong><code>∏ λᵢ = det(A)</code></strong>!</p>",
              zh: "<p>矩阵 <code>A</code> 会让绝大多数向量偏离原方向，唯独<strong>特征向量</strong>（<code>s ≠ 0</code>）仍停留在原直线上，仅缩放 <code>λ</code> 倍：<code>(A − λI)s = 0</code>。</p><p>存在非零解要求 <code>det(A − λI) = 0</code>。两条黄金校验恒成立：<strong>特征值之和 = 迹 tr(A)</strong>，<strong>特征值之积 = 行列式 det(A)</strong>！</p>",
              de: "<p>Die meisten Vektoren werden durch <code>A</code> gedreht; nur <strong>Eigenvektoren</strong> (<code>s ≠ 0</code>) bleiben auf ihrer Geraden und werden mit <code>λ</code> skaliert: <code>(A − λI)s = 0</code>.</p><p>Zwei sofortige Kontrollen gelten immer: <strong><code>∑ λᵢ = tr(A)</code></strong> und <strong><code>∏ λᵢ = det(A)</code></strong>!</p>"
            }
          },
          {
            type: "formula",
            formula: "A S = S Λ   ⇒   A = S Λ S⁻¹   ⇒   Aᵏ = S Λᵏ S⁻¹   |   xₖ = c₁ λ₁ᵏ s₁ + ⋯ + cₙ λₙᵏ sₙ",
            caption: {
              hu: "Diagonalizációval a 100. lépés (A¹⁰⁰x₀) nem 100 mátrixszorzás, hanem egyszerűen λᵢ¹⁰⁰! Így kapjuk a Fibonacci-számok zárt képletét (λ₁ = φ ≈ 1.618).",
              en: "Diagonalization turns A¹⁰⁰x₀ into scalar powers λᵢ¹⁰⁰ — yielding the closed-form Fibonacci formula (λ₁ = φ ≈ 1.618)!",
              zh: "对角化把 A¹⁰⁰x₀ 化为纯标量幂 λᵢ¹⁰⁰，直接给出斐波那契数列的通项公式（主特征值 φ ≈ 1.618）！",
              de: "Diagonalisierung macht aus A¹⁰⁰x₀ reine Skalarpotenzen λᵢ¹⁰⁰ — daraus folgt die geschlossene Fibonacci-Formel (φ ≈ 1.618)!"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 190" width="100%" style="max-width:640px;">
              <g transform="translate(115,105)">
                <circle cx="0" cy="0" r="56" fill="rgba(129,140,248,0.12)" stroke="#818cf8" stroke-width="1.8" stroke-dasharray="4 3"/>
                <line x1="-65" y1="0" x2="65" y2="0" stroke="currentColor" opacity="0.25"/>
                <line x1="0" y1="-65" x2="0" y2="65" stroke="currentColor" opacity="0.25"/>
                <line x1="0" y1="0" x2="40" y2="-40" stroke="#2dd4bf" stroke-width="2.8"/>
                <line x1="0" y1="0" x2="-40" y2="-40" stroke="#fbbf24" stroke-width="2.8"/>
                <text x="44" y="-44" fill="#2dd4bf" font-size="12" font-weight="700">s₁</text>
                <text x="-52" y="-44" fill="#fbbf24" font-size="12" font-weight="700">s₂</text>
                <text x="0" y="76" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">Unit Circle (Input)</text>
              </g>
              <text x="275" y="105" text-anchor="middle" fill="#818cf8" font-size="16" font-weight="800">A (λ₁=2, λ₂=0.6) →</text>
              <g transform="translate(475,105)">
                <g transform="rotate(-45)">
                  <ellipse cx="0" cy="0" rx="108" ry="34" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" stroke-width="2.2"/>
                </g>
                <line x1="-100" y1="0" x2="100" y2="0" stroke="currentColor" opacity="0.2"/>
                <line x1="0" y1="-78" x2="0" y2="78" stroke="currentColor" opacity="0.2"/>
                <line x1="0" y1="0" x2="76" y2="-76" stroke="#2dd4bf" stroke-width="3"/>
                <line x1="0" y1="0" x2="-24" y2="-24" stroke="#fbbf24" stroke-width="3"/>
                <text x="80" y="-72" fill="#2dd4bf" font-size="12" font-weight="700">λ₁s₁ = 2s₁</text>
                <text x="-58" y="-32" fill="#fbbf24" font-size="12" font-weight="700">λ₂s₂</text>
                <text x="0" y="76" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">Eigenvectors stay on their rays</text>
              </g>
            </svg>`,
            caption: {
              hu: "Az egységkör képe ellipszis, és a sajátvektorok pontosan a saját sugaruk mentén nyúlnak (λ₁ = 2) vagy zsugorodnak (λ₂ = 0.6).",
              en: "The unit circle maps to an ellipse while eigenvectors remain locked on their original rays, scaled purely by λ₁ and λ₂.",
              zh: "单位圆经变换成为椭圆，特征向量牢牢锁在原射线上，仅分别按 λ₁、λ₂ 伸缩。",
              de: "Der Einheitskreis wird zur Ellipse, während Eigenvektoren exakt auf ihren Ursprungsstrahlen skaliert werden."
            }
          },
          { type: "simulator", simId: "eigenTransformLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 10: Symmetric, Positive Definite, Markov, Similarity & Algorithms
  // =========================================================================
  {
    id: "ch10", num: "10", part: "p4", tagColor: "gold",
    sourceBadge: { hu: "IV. Rész • Speciális Mátrixok & Algoritmusok", en: "Part IV • Special Matrices & Algorithms", zh: "第四部分 • 特殊矩阵与数值算法", de: "Teil IV • Spezielle Matrizen & Algorithmen" },
    shortTitle: { hu: "Szimmetrikus, PD, Markov & QR-alg.", en: "Symmetric, PD, Markov & Eigen Algos", zh: "对称、正定、马尔可夫与算法", de: "Symmetrisch, PD, Markov & Algorithmen" },
    title: { hu: "10. Szimmetrikus, pozitív definit, Markov-mátrixok és sajátérték-algoritmusok", en: "10. Symmetric, Positive Definite, Markov Matrices & Numerical Eigensolvers", zh: "10. 对称矩阵、正定矩阵、马尔可夫链与特征值算法", de: "10. Symmetrische, Positiv Definite, Markov-Matrizen & Algorithmen" },
    lead: {
      hu: "A valós Spektráltétel (A = QΛQᵀ), a pozitív definit mátrixok 5 ekvivalens tesztje (Cholesky LLᵀ, Sylvester), Markov-láncok / PageRank, Jordan-alak és a Power / QR iterációk.",
      en: "The Real Spectral Theorem (A = QΛQᵀ), five equivalent tests for positive definiteness (Cholesky LLᵀ, Sylvester), Markov chains / PageRank, and Power / QR iterations.",
      zh: "实谱定理 (A = QΛQᵀ)、正定矩阵的五大等价判据（Cholesky LLᵀ 与西尔维斯特）、马尔可夫链与 PageRank、若尔当块以及幂迭代与 QR 迭代。",
      de: "Reeller Spektralsatz (A = QΛQᵀ), fünf Tests für positive Definitheit (Cholesky LLᵀ, Sylvester), Markov-Ketten / PageRank und Potenz-/QR-Iteration."
    },
    sections: [
      {
        id: "ch10-s1", num: "10.1",
        title: { hu: "Spektráltétel, Pozitív Definit Tesztek és Cholesky LLᵀ", en: "Spectral Theorem, Positive Definite Tests & Cholesky LLᵀ", zh: "谱定理、正定判据与 Cholesky 分解", de: "Spektralsatz, PD-Tests & Cholesky LLᵀ" },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Mátrixosztály", "Képlet / Feltétel", "Sajátérték-szerkezet", "Fő CS / ML alkalmazás"],
              en: ["Matrix Class", "Condition", "Eigenstructure", "Primary CS / ML Application"],
              zh: ["矩阵类别", "条件", "特征结构", "主要 CS / ML 应用"],
              de: ["Matrixklasse", "Bedingung", "Eigenstruktur", "Hauptanwendung in CS / ML"]
            },
            rows: {
              hu: [
                ["Szimmetrikus / Hermite", "A = Aᵀ  (A = Aᴴ)", "Valós λᵢ; ortonormált Q (A = QΛQᵀ)", "Kovariancia, PCA, spektrális klaszterezés"],
                ["Pozitív Definit (PD)", "xᵀAx &gt; 0 ∀x≠0", "Minden λᵢ &gt; 0, pivot &gt; 0, A = LLᵀ", "Konvex optimalizálás (Hesse), Gauss-folyamatok"],
                ["Markov / Sztochasztikus", "Mᵢⱼ ≥ 0, oszlopösszeg = 1", "λ₁ = 1 (egyensúly), |λₖ| ≤ 1", "Google PageRank, MCMC, MDP / RL"],
                ["Hasonló &amp; Jordan", "B = M⁻¹AM, A = MJM⁻¹", "Azonos λ, rang, nyom, det", "Bázisváltás, Schur-felbontás, dinamika"]
              ],
              en: [
                ["Symmetric / Hermitian", "A = Aᵀ  (A = Aᴴ)", "Real λᵢ; orthonormal Q (A = QΛQᵀ)", "Covariance, PCA, spectral clustering"],
                ["Positive Definite (PD)", "xᵀAx &gt; 0 ∀x≠0", "All λᵢ &gt; 0, all pivots &gt; 0, A = LLᵀ", "Convex optimization (Hessian), Gaussian processes"],
                ["Markov / Stochastic", "Mᵢⱼ ≥ 0, col sums = 1", "λ₁ = 1 (steady state), |λₖ| ≤ 1", "Google PageRank, MCMC, RL transitions"],
                ["Similar &amp; Jordan", "B = M⁻¹AM, A = MJM⁻¹", "Identical λ, rank, trace, det", "Basis transforms, Schur form, ODE systems"]
              ],
              zh: [
                ["对称 / 厄米特矩阵", "A = Aᵀ (A = Aᴴ)", "全实特征值；标准正交 Q (A = QΛQᵀ)", "协方差矩阵、PCA、谱聚类"],
                ["正定矩阵 (PD)", "xᵀAx &gt; 0 ∀x≠0", "全正特征值/主元/主子式，A = LLᵀ", "凸优化海森矩阵、高斯过程、Cholesky"],
                ["马尔可夫 / 随机矩阵", "Mᵢⱼ ≥ 0，列和 = 1", "λ₁ = 1（稳态分布），|λₖ| ≤ 1", "PageRank、MCMC 采样、强化学习"],
                ["相似与若尔当型", "B = M⁻¹AM，A = MJM⁻¹", "共享特征值、秩、迹、行列式", "基变换、Schur 分解、动力学分析"]
              ],
              de: [
                ["Symmetrisch / Hermitesch", "A = Aᵀ (A = Aᴴ)", "Reelle λᵢ; orthonormales Q (QΛQᵀ)", "Kovarianz, PCA, Spectral Clustering"],
                ["Positiv Definit (PD)", "xᵀAx &gt; 0 ∀x≠0", "Alle λᵢ &gt; 0, Pivots &gt; 0, A = LLᵀ", "Konvexe Optimierung (Hesse), Gauß-Prozesse"],
                ["Markov / Stochastisch", "Mᵢⱼ ≥ 0, Spaltensumme=1", "λ₁ = 1 (Gleichgewicht), |λₖ| ≤ 1", "Google PageRank, MCMC, Reinforcement Learning"],
                ["Ähnlich &amp; Jordan", "B = M⁻¹AM, A = MJM⁻¹", "Gleiche λ, Rang, Spur, det", "Basiswechsel, Schur-Zerlegung, DGL-Systeme"]
              ]
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 185" width="100%" style="max-width:640px;">
              <g transform="translate(115,98)">
                <ellipse cx="0" cy="0" rx="76" ry="44" transform="rotate(-22)" fill="rgba(45,212,191,0.10)" stroke="#2dd4bf" stroke-width="1.8"/>
                <ellipse cx="0" cy="0" rx="50" ry="29" transform="rotate(-22)" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.8"/>
                <ellipse cx="0" cy="0" rx="24" ry="14" transform="rotate(-22)" fill="rgba(45,212,191,0.24)" stroke="#2dd4bf" stroke-width="1.8"/>
                <circle cx="0" cy="0" r="4" fill="#2dd4bf"/>
                <text x="0" y="-66" text-anchor="middle" fill="#2dd4bf" font-size="12.5" font-weight="700">Positive Definite (λ₁,λ₂ &gt; 0)</text>
                <text x="0" y="72" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">Bowl • Ellipses • Unique Min</text>
              </g>
              <g transform="translate(320,98)">
                <path d="M-65,-42 Q0,-6 65,-42 M-65,42 Q0,6 65,42" fill="none" stroke="#fb7185" stroke-width="2"/>
                <path d="M-42,-58 Q-6,0 -42,58 M42,-58 Q6,0 42,58" fill="none" stroke="#818cf8" stroke-width="2"/>
                <circle cx="0" cy="0" r="4" fill="#fbbf24"/>
                <text x="0" y="-66" text-anchor="middle" fill="#fb7185" font-size="12.5" font-weight="700">Indefinite (λ₁ &gt; 0 &gt; λ₂)</text>
                <text x="0" y="72" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">Saddle • Hyperbolas • No Min</text>
              </g>
              <g transform="translate(525,98)">
                <rect x="-78" y="-44" width="156" height="92" rx="12" fill="rgba(129,140,248,0.09)" stroke="#818cf8" stroke-width="1.5"/>
                <text x="0" y="-16" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Iterative Eigensolvers</text>
                <text x="0" y="6" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="11.5">Power: v ← Av / ‖Av‖</text>
                <text x="0" y="28" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="11.5">QR: Aₖ = QₖRₖ → RₖQₖ</text>
                <text x="0" y="-66" text-anchor="middle" fill="#818cf8" font-size="12.5" font-weight="700">Numerical Algorithms</text>
                <text x="0" y="72" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">No root-finding! Stable O(n³)</text>
              </g>
            </svg>`,
            caption: {
              hu: "Kvadratikus alak xᵀAx szintvonalai: pozitív definit = ellipszisek (konvex tál), indefinit = hiperbolák (nyeregpont), és a numerikus Power / QR algoritmusok.",
              en: "Level sets of quadratic form xᵀAx: PD yields convex ellipses (unique minimum), indefinite yields a saddle; plus iterative Power & QR eigensolvers.",
              zh: "二次型 xᵀAx 的等高线：正定呈碗状椭圆（唯一极小值），不定呈双曲鞍点；右侧展示幂迭代与 QR 迭代算法。",
              de: "Höhenlinien von xᵀAx: positiv definit ergibt Ellipsen (Minimum), indefinit einen Sattel; dazu Potenz- & QR-Algorithmus."
            }
          },
          { type: "simulator", simId: "markovPowerLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 11: Singular Value Decomposition (SVD), PCA & Pseudoinverse
  // =========================================================================
  {
    id: "ch11", num: "11", part: "p4", tagColor: "violet",
    sourceBadge: { hu: "IV. Rész • SVD, PCA & Pszeudoinverz", en: "Part IV • SVD, PCA & Pseudoinverse", zh: "第四部分 • SVD、PCA 与伪逆", de: "Teil IV • SVD, PCA & Pseudoinverse" },
    shortTitle: { hu: "SVD, PCA & Pszeudoinverz (A⁺)", en: "SVD, PCA & Pseudoinverse (A⁺)", zh: "奇异值分解、PCA 与伪逆", de: "SVD, PCA & Pseudoinverse (A⁺)" },
    title: { hu: "11. Szinguláris értékfelbontás (SVD), PCA és Moore–Penrose pszeudoinverz", en: "11. Singular Value Decomposition (SVD), PCA & Moore–Penrose Pseudoinverse", zh: "11. 奇异值分解 (SVD)、主成分分析 (PCA) 与伪逆", de: "11. Singulärwertzerlegung (SVD), PCA & Pseudoinverse" },
    lead: {
      hu: "A lineáris algebra csúcspontja: minden m × n-es mátrix felbontható A = UΣVᵀ-re — egyetlen egységes keretben egyesítve a 4 alteret, az optimális tömörítést (Eckart–Young), a PCA-t és a pszeudoinverzet.",
      en: "The summit of linear algebra: A = UΣVᵀ exists for every m × n matrix, unifying the 4 subspaces, optimal low-rank compression (Eckart–Young), PCA, and the pseudoinverse A⁺.",
      zh: "线性代数的巅峰：任意 m × n 矩阵皆可分解为 A = UΣVᵀ，一举统一四个基本子空间、最优低秩压缩（Eckart-Young）、主成分分析（PCA）与伪逆 A⁺。",
      de: "Der Gipfel der linearen Algebra: A = UΣVᵀ existiert für jede m × n-Matrix und vereint die 4 Unterräume, Niedrigrang-Kompression, PCA und A⁺."
    },
    sections: [
      {
        id: "ch11-s1", num: "11.1",
        title: { hu: "A = UΣVᵀ: Forgatás → Nyújtás → Forgatás és Eckart–Young tömörítés", en: "A = UΣVᵀ: Rotate → Stretch → Rotate & Eckart–Young Compression", zh: "A = UΣVᵀ：旋转 → 伸缩 → 旋转与 Eckart-Young 低秩压缩", de: "A = UΣVᵀ: Drehung → Streckung → Drehung & Eckart-Young" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A sajátérték-felbontás csak négyzetes, nem defektív mátrixokra működik. Az <strong>SVD</strong> (<code>A = UΣVᵀ</code>) ezzel szemben <strong>MINDEN valós vagy komplex m × n mátrixra létezik</strong>! Az <code>V</code> oszlopai (<code>AᵀA</code> sajátvektorai) a bemeneti ortonormált bázist, az <code>U</code> oszlopai (<code>AAᵀ</code> sajátvektorai) a kimeneti ortonormált bázist, míg <code>σ₁ ≥ σ₂ ≥ ⋯ ≥ σᵣ &gt; 0</code> a tengelymenti nyújtásokat adják.</p><p>Ráadásul <code>V</code> első <code>r</code> oszlopa a sortér <code>C(Aᵀ)</code>, maradék <code>n−r</code> oszlopa a nulltér <code>N(A)</code>; <code>U</code> első <code>r</code> oszlopa az oszloptér <code>C(A)</code>, maradék <code>m−r</code> oszlopa a bal nulltér <code>N(Aᵀ)</code> ortonormált bázisa!</p>",
              en: "<p>Eigendecomposition only works on square, non-defective matrices. The <strong>SVD</strong> (<code>A = UΣVᵀ</code>) works on <strong>EVERY m × n matrix</strong>! Columns of <code>V</code> (eigenvectors of <code>AᵀA</code>) form an orthonormal input basis, columns of <code>U</code> (eigenvectors of <code>AAᵀ</code>) form an orthonormal output basis, and <code>σ₁ ≥ ⋯ ≥ σᵣ &gt; 0</code> are the stretch factors.</p><p>Even better: the SVD simultaneously hands you orthonormal bases for <em>all four fundamental subspaces</em>: first <code>r</code> cols of <code>V</code> → <code>C(Aᵀ)</code>, remaining → <code>N(A)</code>; first <code>r</code> cols of <code>U</code> → <code>C(A)</code>, remaining → <code>N(Aᵀ)</code>!</p>",
              zh: "<p>特征值分解仅适用于可对角化方阵，而 <strong>SVD</strong>（<code>A = UΣVᵀ</code>）适用于<strong>任意 m × n 矩阵</strong>！<code>V</code> 的列（<code>AᵀA</code> 的特征向量）给出输入空间正交基，<code>U</code> 的列（<code>AAᵀ</code> 的特征向量）给出输出空间正交基，奇异值 <code>σ₁ ≥ ⋯ ≥ σᵣ &gt; 0</code> 给出各主轴缩放倍率。</p><p>更惊人的是，SVD 一次性给出<strong>四个基本子空间</strong>的标准正交基！</p>",
              de: "<p>Die Eigenwertzerlegung gilt nur für diagonalisierbare quadratische Matrizen — die <strong>SVD</strong> (<code>A = UΣVᵀ</code>) existiert für <strong>JEDE m × n-Matrix</strong>! Die Spalten von <code>V</code> und <code>U</code> liefern zugleich Orthonormalbasen für alle vier fundamentalen Unterräume!</p>"
            }
          },
          {
            type: "formula",
            formula: "A = U Σ Vᵀ = ∑ᵢ₌₁ʳ σᵢ uᵢ vᵢᵀ   |   A_k = ∑ᵢ₌₁ᵏ σᵢ uᵢ vᵢᵀ   |   A⁺ = V Σ⁺ Uᵀ",
            caption: {
              hu: "Külső-szorzat alakú SVD, optimális k-rangú közelítés (Eckart–Young) és a Moore–Penrose pszeudoinverz (A⁺).",
              en: "Outer-product SVD sum, optimal rank-k truncation (Eckart–Young), and the Moore–Penrose pseudoinverse A⁺.",
              zh: "外积和形式的 SVD、最优秩-k 截断逼近（Eckart-Young）以及摩尔-彭罗斯伪逆 A⁺。",
              de: "Außenprodukt-Summe der SVD, optimale Rang-k-Approximation (Eckart-Young) und Pseudoinverse A⁺."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 190" width="100%" style="max-width:640px;">
              <g transform="translate(82,95)">
                <circle cx="0" cy="0" r="44" fill="rgba(129,140,248,0.12)" stroke="#818cf8" stroke-width="2"/>
                <line x1="0" y1="0" x2="36" y2="-25" stroke="#2dd4bf" stroke-width="2.5"/>
                <line x1="0" y1="0" x2="-25" y2="-36" stroke="#fbbf24" stroke-width="2.5"/>
                <text x="0" y="68" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Input (v₁, v₂)</text>
              </g>
              <text x="160" y="96" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="800">Vᵀ →</text>
              <g transform="translate(238,95)">
                <circle cx="0" cy="0" r="44" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" stroke-width="2"/>
                <line x1="0" y1="0" x2="44" y2="0" stroke="#2dd4bf" stroke-width="2.5"/>
                <line x1="0" y1="0" x2="0" y2="-44" stroke="#fbbf24" stroke-width="2.5"/>
                <text x="0" y="68" text-anchor="middle" fill="#60a5fa" font-size="11.5" font-weight="700">1. Align Axes</text>
              </g>
              <text x="316" y="96" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">Σ →</text>
              <g transform="translate(396,95)">
                <ellipse cx="0" cy="0" rx="58" ry="24" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="2"/>
                <line x1="0" y1="0" x2="58" y2="0" stroke="#2dd4bf" stroke-width="2.5"/>
                <line x1="0" y1="0" x2="0" y2="-24" stroke="#fbbf24" stroke-width="2.5"/>
                <text x="0" y="68" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">2. Stretch σ₁, σ₂</text>
              </g>
              <text x="478" y="96" text-anchor="middle" fill="#2dd4bf" font-size="13" font-weight="800">U →</text>
              <g transform="translate(558,95)">
                <g transform="rotate(-32)">
                  <ellipse cx="0" cy="0" rx="58" ry="24" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="2.2"/>
                  <line x1="0" y1="0" x2="58" y2="0" stroke="#2dd4bf" stroke-width="2.5"/>
                  <line x1="0" y1="0" x2="0" y2="-24" stroke="#fbbf24" stroke-width="2.5"/>
                </g>
                <text x="0" y="68" text-anchor="middle" fill="#2dd4bf" font-size="11.5" font-weight="700">3. Output (σᵢuᵢ)</text>
              </g>
            </svg>`,
            caption: {
              hu: "Az SVD három geometriai lépése: Vᵀ tengelyre forgatja a fő irányokat, Σ nyújtja/lapítja őket σ₁, σ₂-vel, U pedig a végső orientációba forgatja.",
              en: "Three geometric stages of SVD: Vᵀ aligns right singular vectors to axes, Σ scales by σ₁, σ₂, and U rotates into output orientation.",
              zh: "SVD 的三步几何分解：Vᵀ 将主方向旋转对齐坐标轴，Σ 沿轴按 σ₁、σ₂ 伸缩，U 旋转至最终输出方向。",
              de: "Die drei geometrischen Phasen der SVD: Vᵀ richtet aus, Σ streckt um σ₁, σ₂, U dreht in die Endlage."
            }
          },
          {
            type: "callout", variant: "case",
            content: {
              hu: "<strong>PCA = SVD a központosított adaton!</strong> Ha <code>X ∈ ℝᵐˣⁿ</code> adatmátrixból kivonjuk az oszlopátlagokat (<code>X₀ = X − μ</code>), akkor a kovarianciamátrix <code>C = (1/(m−1)) X₀ᵀX₀ = V (Σ²/(m−1)) Vᵀ</code>. Így a főkomponensek egyszerűen az <code>X₀</code> jobb szinguláris vektorai <code>v₁, v₂, …</code>, a magyarázott variancia aránya pedig <code>σᵢ² / ∑ σⱼ²</code>!",
              en: "<strong>PCA = SVD on mean-centered data!</strong> Subtract column means (<code>X₀ = X − μ</code>); then covariance <code>C = (1/(m−1)) X₀ᵀX₀ = V (Σ²/(m−1)) Vᵀ</code>. The principal components are literally the right singular vectors <code>v₁, v₂, …</code> of <code>X₀</code>, and explained variance ratio is <code>σᵢ² / ∑ σⱼ²</code>!",
              zh: "<strong>PCA 就是中心化数据的 SVD！</strong> 对数据矩阵 <code>X</code> 按列去均值得到 <code>X₀</code>，协方差矩阵 <code>C ∝ X₀ᵀX₀ = VΣ²Vᵀ</code>。因此主成分就是 <code>X₀</code> 的右奇异向量 <code>vᵢ</code>，方差贡献率精确等于 <code>σᵢ² / ∑ σⱼ²</code>！",
              de: "<strong>PCA = SVD auf zentrierten Daten!</strong> Nach Mittelwertzentrierung <code>X₀ = X − μ</code> gilt <code>C ∝ X₀ᵀX₀ = VΣ²Vᵀ</code>: Die Hauptkomponenten sind exakt die rechten Singulärvektoren <code>vᵢ</code>, und die erklärte Varianz beträgt <code>σᵢ² / ∑ σⱼ²</code>!"
            }
          },
          { type: "simulator", simId: "svdPcaLab" }
        ]
      }
    ]
  }
);
