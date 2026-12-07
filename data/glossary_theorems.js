window.LA = window.LA || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.LA.glossary = [
  // === 1. vectors_ops (10) ===
  {
    id: "g_lincomb", cat: "vectors_ops", ch: "ch0", ref: "CH00",
    term: { hu: "Lineáris kombináció", en: "Linear Combination", zh: "线性组合", de: "Linearkombination" },
    math: "c₁v₁ + c₂v₂ + ⋯ + cₖvₖ",
    def: {
      hu: "Vektorok skalárokkal való szorzása és összeadása — a lineáris algebra két alapműveletének egyesítése.",
      en: "Scaling vectors by scalars and adding the results — uniting the two fundamental operations of linear algebra.",
      zh: "将向量分别乘以标量再相加，融合了线性代数的两种最基本运算。",
      de: "Skalieren von Vektoren mit Skalaren und anschließendes Addieren — die beiden Grundoperationen vereint."
    },
    trap: {
      hu: "A skalárok lehetnek 0-k vagy negatívak is; a 0·v₁ + ⋯ + 0·vₖ = 0 kombináció minden altérben benne van.",
      en: "Scalars may be zero or negative; the trivial combination 0·v₁ + ⋯ + 0·vₖ = 0 belongs to every span.",
      zh: "系数可以为零或负数；全零组合总会产生零向量。",
      de: "Skalare dürfen null oder negativ sein; die Nullkombination liegt in jedem Spann."
    }
  },
  {
    id: "g_dot", cat: "vectors_ops", ch: "ch0", ref: "CH00",
    term: { hu: "Skaláris szorzat (Belső szorzat)", en: "Dot Product (Inner Product)", zh: "点积（内积）", de: "Skalarprodukt (Innenprodukt)" },
    math: "uᵀv = ∑ᵢ uᵢvᵢ = ‖u‖₂ ‖v‖₂ cos θ",
    def: {
      hu: "Két azonos dimenziójú vektor komponensenkénti szorzatainak összege; egyszerre méri az irányegyezést és a hosszat.",
      en: "Sum of componentwise products of two same-length vectors; measures alignment and length simultaneously.",
      zh: "两个同维向量对应分量乘积之和，同时刻画方向一致程度与长度。",
      de: "Summe der komponentenweisen Produkte zweier gleichlanger Vektoren; misst Ausrichtung und Länge."
    },
    trap: {
      hu: "Két nemnulla vektor skaláris szorzata akkor 0, ha merőlegesek (θ = 90°), nem akkor, ha valamelyikük nulla!",
      en: "uᵀv = 0 for nonzero vectors means perpendicularity (θ = 90°), not that either vector is zero!",
      zh: "两个非零向量的点积为 0 说明它们正交（夹角 90°），而非其中之一为零向量。",
      de: "uᵀv = 0 bei Nichtnullvektoren bedeutet Orthogonalität (90°), nicht dass ein Vektor null ist!"
    }
  },
  {
    id: "g_norm", cat: "vectors_ops", ch: "ch0", ref: "CH00",
    term: { hu: "Lₚ-norma (L₁, L₂, L∞)", en: "Lₚ Norm (L₁, L₂, L∞)", zh: "Lₚ 范数（L₁、L₂、L∞）", de: "Lₚ-Norm (L₁, L₂, L∞)" },
    math: "‖x‖ₚ = (∑ᵢ |xᵢ|ᵖ)^(1/p),  ‖x‖∞ = maxᵢ |xᵢ|",
    def: {
      hu: "Vektorok hosszának általánosított mértéke: L₁ (Manhattan/ritkaság), L₂ (Euklideszi), L∞ (maximális koordináta).",
      en: "Generalized vector length: L₁ (Manhattan/sparsity), L₂ (Euclidean), L∞ (Chebyshev max component).",
      zh: "向量长度的推广度量：L₁（曼哈顿/稀疏正则）、L₂（欧氏距离）、L∞（最大绝对分量）。",
      de: "Verallgemeinerte Vektorlänge: L₁ (Manhattan/Sparsity), L₂ (Euklidisch), L∞ (Maximumsnorm)."
    },
    trap: {
      hu: "0 < p < 1 esetén a háromszög-egyenlőtlenség sérül, így az már nem valódi norma (bár kvázinormaként használják).",
      en: "For 0 < p < 1 the triangle inequality fails, so it is not a true norm.",
      zh: "当 0 < p < 1 时不满足三角不等式，因此不是严格意义上的范数。",
      de: "Für 0 < p < 1 gilt die Dreiecksungleichung nicht mehr — keine echte Norm."
    }
  },
  {
    id: "g_cosine", cat: "vectors_ops", ch: "ch0", ref: "CH00",
    term: { hu: "Koszinusz-hasonlóság", en: "Cosine Similarity", zh: "余弦相似度", de: "Kosinus-Ähnlichkeit" },
    math: "cos θ = (uᵀv) / (‖u‖₂ ‖v‖₂) ∈ [-1, 1]",
    def: {
      hu: "Hossztól független irányhasonlóság két vektor között; szövegbeágyazások és ajánlórendszerek alapmetrikája.",
      en: "Scale-invariant directional similarity between vectors; standard metric for embeddings and retrieval.",
      zh: "与长度无关的方向相似度，是文本嵌入与向量检索的核心度量。",
      de: "Skaleninvariante Richtungsähnlichkeit; Standardmetrik für Embeddings und Vektorsuche."
    },
    trap: {
      hu: "A nulla vektorral való koszinusz-hasonlóság nem értelmezhető (0/0), és a koszinusz-távolság (1 − cos θ) nem teljesíti a háromszög-egyenlőtlenséget.",
      en: "Undefined for the zero vector (0/0), and cosine distance (1 − cos θ) violates the triangle inequality.",
      zh: "零向量的余弦相似度无定义（0/0），且余弦距离 1 − cos θ 不满足三角不等式。",
      de: "Für den Nullvektor undefiniert (0/0), und 1 − cos θ verletzt die Dreiecksungleichung."
    }
  },
  {
    id: "g_linmap", cat: "vectors_ops", ch: "ch1", ref: "CH01",
    term: { hu: "Lineáris leképezés", en: "Linear Transformation", zh: "线性变换（线性映射）", de: "Lineare Abbildung" },
    math: "T(αu + βv) = αT(u) + βT(v)  ⟺  T(x) = Ax",
    def: {
      hu: "Olyan függvény, amely megőrzi az összeadást és a skalárral való szorzást; véges dimenzióban minden lineáris leképezés egy mátrixszorzás.",
      en: "A map preserving addition and scalar multiplication; in finite dimensions, every linear map is a matrix multiplication.",
      zh: "保持加法与数乘不变的映射；在有限维空间中，每个线性映射都对应唯一矩阵乘法。",
      de: "Eine Abbildung, die Addition und Skalarmultiplikation erhält; endlichdimensional stets eine Matrixmultiplikation."
    },
    trap: {
      hu: "f(x) = Ax + b (b ≠ 0) affin, nem lineáris leképezés, mert f(0) = b ≠ 0! Homogén koordinátákkal tehető lineárissá.",
      en: "f(x) = Ax + b (b ≠ 0) is affine, not linear, because f(0) = b ≠ 0! Use homogeneous coordinates to make it linear.",
      zh: "f(x) = Ax + b（b ≠ 0）是仿射而非线性映射，因为 f(0) ≠ 0；需借助齐次坐标转为矩阵乘法。",
      de: "f(x) = Ax + b (b ≠ 0) ist affin, nicht linear, da f(0) ≠ 0! Homogene Koordinaten machen sie linear."
    }
  },
  {
    id: "g_matmul", cat: "vectors_ops", ch: "ch1", ref: "CH01",
    term: { hu: "Mátrixszorzás (4 nézet)", en: "Matrix Multiplication (4 Views)", zh: "矩阵乘法（四种视角）", de: "Matrixmultiplikation (4 Sichten)" },
    math: "(AB)ᵢⱼ = ∑ₖ AᵢₖBₖⱼ = ∑ₖ aₖ bₖᵀ",
    def: {
      hu: "Mátrixok kompozíciója: értelmezhető elemi belső szorzatként, oszlop-kombinációként, sor-kombinációként vagy rang-1 külső szorzatok összegeként.",
      en: "Composition of linear maps: viewed via entry dot products, column combinations, row combinations, or sum of rank-1 outer products.",
      zh: "线性映射的复合：可从内积、列线性组合、行线性组合以及秩-1 外积之和四种视角理解。",
      de: "Komposition linearer Abbildungen: über Skalarprodukte, Spaltenkombinationen, Zeilenkombinationen oder Rang-1-Außenprodukte."
    },
    trap: {
      hu: "Nem kommutatív: általában AB ≠ BA, sőt a dimenziók miatt BA sokszor nem is létezik! Viszont asszociatív: (AB)C = A(BC).",
      en: "Not commutative: generally AB ≠ BA, and BA may not even have compatible shapes! It IS associative: (AB)C = A(BC).",
      zh: "一般不满足交换律（AB ≠ BA），甚至 BA 维度可能不匹配；但满足结合律 (AB)C = A(BC)。",
      de: "Nicht kommutativ: AB ≠ BA (oft ist BA nicht einmal definiert), aber assoziativ: (AB)C = A(BC)."
    }
  },
  {
    id: "g_outer", cat: "vectors_ops", ch: "ch1", ref: "CH01",
    term: { hu: "Külső szorzat (Rang-1 mátrix)", en: "Outer Product (Rank-1 Matrix)", zh: "外积（秩-1 矩阵）", de: "Äußeres Produkt (Rang-1-Matrix)" },
    math: "uvᵀ ∈ ℝᵐˣⁿ,  (uvᵀ)ᵢⱼ = uᵢvⱼ",
    def: {
      hu: "Oszlopvektor és sorvektor szorzata, amely egyetlen független iránnyal (1-es ranggal) rendelkező mátrixot ad. Az SVD ilyen rang-1 rétegek összege.",
      en: "Column times row vector producing a rank-1 matrix; SVD and LoRA decompose matrices as sums of outer products.",
      zh: "列向量乘行向量得到的秩-1 矩阵；SVD 与大模型微调（LoRA）皆以低秩外积和为核心。",
      de: "Spaltenvektor mal Zeilenvektor ergibt eine Rang-1-Matrix; SVD und LoRA zerlegen Matrizen in solche Schichten."
    },
    trap: {
      hu: "Ne keverd össze a belső szorzattal (uᵀv ∈ ℝ skalár) a külső szorzatot (uvᵀ ∈ ℝᵐˣⁿ mátrix)!",
      en: "Do not confuse inner product (uᵀv ∈ ℝ scalar) with outer product (uvᵀ ∈ ℝᵐˣⁿ matrix)!",
      zh: "切勿混淆内积 uᵀv（标量）与外积 uvᵀ（矩阵）。",
      de: "Verwechsle nicht das Innenprodukt uᵀv (Skalar) mit dem Außenprodukt uvᵀ (Matrix)!"
    }
  },
  {
    id: "g_transpose", cat: "vectors_ops", ch: "ch2", ref: "CH02",
    term: { hu: "Transzponált & Hermite-adjungált", en: "Transpose & Conjugate Transpose", zh: "转置与共轭转置", de: "Transponierte & Adjungierte" },
    math: "(Aᵀ)ᵢⱼ = Aⱼᵢ,  (AB)ᵀ = BᵀAᵀ,  Aᴴ = Āᵀ",
    def: {
      hu: "Sorok és oszlopok felcserélése; komplex mátrixoknál komplex konjugálással együtt (Aᴴ vagy A*).",
      en: "Swapping rows and columns; for complex matrices paired with complex conjugation (Aᴴ or A*).",
      zh: "交换矩阵的行与列；对复矩阵同时取复共轭即得共轭转置 Aᴴ。",
      de: "Vertauschen von Zeilen und Spalten; bei komplexen Matrizen zusätzlich komplex konjugiert (Aᴴ)."
    },
    trap: {
      hu: "Szorzat transzponálásakor megfordul a sorrend: (ABC)ᵀ = CᵀBᵀAᵀ — akárcsak zokni és cipő levételekor!",
      en: "Transposing a product reverses order: (ABC)ᵀ = CᵀBᵀAᵀ — like taking off shoes before socks!",
      zh: "乘积转置必须反转顺序：(ABC)ᵀ = CᵀBᵀAᵀ。",
      de: "Beim Transponieren eines Produkts kehrt sich die Reihenfolge um: (ABC)ᵀ = CᵀBᵀAᵀ!"
    }
  },
  {
    id: "g_det", cat: "vectors_ops", ch: "ch2", ref: "CH02",
    term: { hu: "Determináns", en: "Determinant", zh: "行列式", de: "Determinante" },
    math: "det(A) ∈ ℝ,  det(AB) = det(A)det(B)",
    def: {
      hu: "Négyzetes mátrixhoz rendelt előjeles térfogat-skálázási tényező: |det(A)| a térfogat-nagyítás, előjele az orientáció megtartását vagy tükrözését jelzi.",
      en: "Signed volume-scaling factor of a square matrix: |det(A)| scales volume; its sign indicates orientation preservation or reversal.",
      zh: "方阵对应的有向体积缩放因子：绝对值是体积缩放倍率，符号决定是否翻转定向。",
      de: "Vorzeichenbehafteter Volumenskalierungsfaktor einer quadratischen Matrix; das Vorzeichen zeigt Orientierungserhalt/-umkehr."
    },
    trap: {
      hu: "det(A + B) ≠ det(A) + det(B), és det(cA) = cⁿ det(A) (nem c·det(A)!). Numerikusan soha ne számolj determinánst Laplace-kifejtéssel (O(n!)), hanem LU-val (O(n³))!",
      en: "det(A + B) ≠ det(A) + det(B) and det(cA) = cⁿ det(A)! Never compute large determinants by O(n!) cofactor expansion — use O(n³) LU.",
      zh: "det(A + B) ≠ det(A) + det(B)，且 det(cA) = cⁿ det(A)！数值计算大矩阵行列式绝不用 O(n!) 展开，而用 O(n³) LU 分解。",
      de: "det(A + B) ≠ det(A) + det(B) und det(cA) = cⁿ det(A)! Niemals per O(n!)-Laplace berechnen, sondern via O(n³)-LU."
    }
  },
  {
    id: "g_gram", cat: "vectors_ops", ch: "ch2", ref: "CH02",
    term: { hu: "Gram-mátrix (AᵀA)", en: "Gram Matrix (AᵀA)", zh: "格拉姆矩阵 (AᵀA)", de: "Gram-Matrix (AᵀA)" },
    math: "G = AᵀA,  Gᵢⱼ = aᵢᵀaⱼ,  G = Gᵀ ≽ 0",
    def: {
      hu: "Egy tetszőleges téglalap mátrix oszlopainak páronkénti belső szorzataiból álló szimmetrikus, pozitív szemidefinit négyzetes mátrix.",
      en: "Symmetric positive semi-definite square matrix of all pairwise dot products among columns of A.",
      zh: "由任意矩阵 A 各列两两内积构成的对称半正定方阵。",
      de: "Symmetrische positiv semidefinite Matrix aller paarweisen Skalarprodukte der Spalten von A."
    },
    trap: {
      hu: "AᵀA kondíciószáma κ(A)² — vagyis a normálegyenlet képzése négyzetre emeli a numerikus érzékenységet! Rosszul kondicionált adatoknál QR vagy SVD jobb.",
      en: "Condition number of AᵀA is κ(A)² — squaring numerical sensitivity! Use QR or SVD for ill-conditioned data.",
      zh: "AᵀA 的条件数是 κ(A)²，会平方放大数值误差！病态问题应优先使用 QR 或 SVD。",
      de: "Die Konditionszahl von AᵀA ist κ(A)² — bei schlecht konditionierten Daten lieber QR oder SVD nutzen!"
    }
  },

  // === 2. systems_rank (10) ===
  {
    id: "g_gauss", cat: "systems_rank", ch: "ch3", ref: "CH03",
    term: { hu: "Gauss-elimináció", en: "Gaussian Elimination", zh: "高斯消元法", de: "Gauß-Elimination" },
    math: "A → U  (O(⅔n³) flops)",
    def: {
      hu: "Elemi sorműveletekkel (sorcsere, sorszorzás, sorhozzáadás) a rendszert felső háromszög alakra (REF) hozó algoritmus.",
      en: "Algorithm using elementary row operations to reduce a system to upper-triangular Row Echelon Form (REF).",
      zh: "通过初等行变换（换行、倍乘、消去）将矩阵化为上三角行阶梯形的经典算法。",
      de: "Algorithmus, der mittels elementarer Zeilenumformungen ein System auf obere Dreiecksform (REF) bringt."
    },
    trap: {
      hu: "Kicsi vagy nulla vezérelem (pivot) osztási hibát és katasztrofális kerekítési hibát okoz — mindig használj részleges főelem-kiválasztást (partial pivoting)!",
      en: "Tiny or zero pivots cause blow-up and catastrophic rounding error — always use partial pivoting!",
      zh: "极小或零主元会导致数值爆炸与严重舍入误差，实际计算必须采用部分主元选取。",
      de: "Kleine oder verschwindende Pivots verursachen Rundungsfehler — stets Spaltenpivotisierung nutzen!"
    }
  },
  {
    id: "g_lu", cat: "systems_rank", ch: "ch3", ref: "CH03",
    term: { hu: "PA = LU felbontás", en: "PA = LU Factorization", zh: "PA = LU 分解", de: "PA = LU-Zerlegung" },
    math: "PA = LU  ⇒  Ly = Pb,  Ux = y",
    def: {
      hu: "Az eliminációs szorzók eltárolása egy alsó (L) és felső (U) háromszögmátrixban, sorcserékkel (P). Több jobb oldal (b) esetén csak O(n²) visszahelyettesítés kell.",
      en: "Storing elimination multipliers in lower (L) and upper (U) triangular factors with row permutation P. Re-solving for new b takes only O(n²).",
      zh: "将消元乘子保存为下三角 L、上三角 U 与置换矩阵 P；更换右端项 b 时仅需 O(n²) 回代。",
      de: "Speichert Eliminationsfaktoren in L, U und Permutationsmatrix P; neue rechte Seiten b kosten nur O(n²)."
    },
    trap: {
      hu: "A gyakorlatban sose számolj x = A⁻¹b-vel: a PA = LU megoldó ~3× gyorsabb és numerikusan sokkal stabilabb!",
      en: "Never solve Ax = b by computing A⁻¹b explicitly: PA = LU is ~3× faster and far more accurate!",
      zh: "工程中绝不要显式求逆再算 A⁻¹b：PA = LU 求解快约 3 倍且精度高得多。",
      de: "Löse Ax = b niemals über explizites A⁻¹b: PA = LU ist ~3× schneller und deutlich stabiler!"
    }
  },
  {
    id: "g_pivot", cat: "systems_rank", ch: "ch3", ref: "CH03",
    term: { hu: "Pivot & Szabad változó", en: "Pivot & Free Variable", zh: "主元与自由变量", de: "Pivot & Freie Variable" },
    math: "#pivots = r,   #free = n − r",
    def: {
      hu: "A lépcsős alak sorainak első nemnulla elemei a pivotok; a pivot nélküli oszlopok szabad változók, amelyek a nulltér paramétereit adják.",
      en: "First nonzero entries in each REF row are pivots; columns without pivots are free variables parameterizing the null space.",
      zh: "行阶梯形每行首个非零元为主元；不含主元的列对应自由变量，参数化零空间。",
      de: "Erste Nichtnull-Einträge pro REF-Zeile sind Pivots; Spalten ohne Pivot liefern freie Parameter des Nullraums."
    },
    trap: {
      hu: "A pivot oszlopok az EREDETI A mátrixból adják az oszloptér bázisát — ne a sorredukált R oszlopait vedd át bázisnak!",
      en: "The pivot columns of the ORIGINAL matrix A form a basis for C(A) — do not take the columns of RREF R!",
      zh: "原矩阵 A 的主元列构成列空间基，切勿误拿化简后 R 的列当作原列空间的基！",
      de: "Die Pivotspalten der ORIGINALMATRIX A bilden die Basis von C(A) — nicht die Spalten von RREF R!"
    }
  },
  {
    id: "g_rref", cat: "systems_rank", ch: "ch4", ref: "CH04",
    term: { hu: "Redukált sor-lépcsős alak (RREF)", en: "Reduced Row Echelon Form (RREF)", zh: "简化行阶梯形 (RREF)", de: "Reduzierte Zeilenstufenform (RREF)" },
    math: "R = rref(A)  (egyértelmű / unique)",
    def: {
      hu: "Gauss–Jordan-elimináció eredménye: minden pivot 1, és minden pivot oszlopban alatta-felette minden más elem 0.",
      en: "Output of Gauss–Jordan elimination: every pivot is 1 and is the sole nonzero entry in its column.",
      zh: "高斯-若尔当消元的唯一规范结果：每个主元为 1，且主元列其余元素全为 0。",
      de: "Eindeutiges Ergebnis der Gauß-Jordan-Elimination: Jeder Pivot ist 1 und einziger Nichtnull-Eintrag seiner Spalte."
    },
    trap: {
      hu: "Bár a lépcsős alak (REF) nem egyértelmű, a redukált lépcsős alak (RREF) minden mátrixra szigorúan egyértelmű!",
      en: "While REF is not unique, RREF is strictly unique for every matrix A regardless of elimination order.",
      zh: "普通行阶梯形 REF 不唯一，但简化行阶梯形 RREF 对任意矩阵都绝对唯一。",
      de: "Während REF nicht eindeutig ist, ist die RREF jeder Matrix unabhängig vom Rechenweg eindeutig!"
    }
  },
  {
    id: "g_rank", cat: "systems_rank", ch: "ch4", ref: "CH04",
    term: { hu: "Mátrix rangja", en: "Matrix Rank", zh: "矩阵的秩", de: "Rang einer Matrix" },
    math: "r = rank(A) = dim C(A) = dim C(Aᵀ) ≤ min(m, n)",
    def: {
      hu: "A lineárisan független oszlopok (és egyúttal független sorok, illetve nemnulla szinguláris értékek és pivotok) száma.",
      en: "Number of linearly independent columns — always equal to the number of independent rows, pivots, and nonzero singular values.",
      zh: "线性无关列的数量，恒等于线性无关行数、主元数与非零奇异值个数。",
      de: "Anzahl linear unabhängiger Spalten — stets gleich der Zahl unabhängiger Zeilen, Pivots und Singulärwerte."
    },
    trap: {
      hu: "Lebegőpontos számításban az elméleti 0 pivotból 10⁻¹⁶ lehet: numerikus rangot mindig SVD küszöbbel (σᵢ > ε) határozunk meg!",
      en: "In floating point, exact zeros become ~10⁻¹⁶: compute numerical rank via SVD thresholding (σᵢ > ε), not raw RREF!",
      zh: "浮点计算中零主元可能变成 10⁻¹⁶，数值秩应通过 SVD 奇异值阈值判定，而非朴素 RREF。",
      de: "In Gleitkomma werden Nullen zu ~10⁻¹⁶: den numerischen Rang stets per SVD-Schwelle bestimmen!"
    }
  },
  {
    id: "g_inverse", cat: "systems_rank", ch: "ch4", ref: "CH04",
    term: { hu: "Mátrix inverze", en: "Matrix Inverse", zh: "逆矩阵", de: "Inverse Matrix" },
    math: "AA⁻¹ = A⁻¹A = I,   (AB)⁻¹ = B⁻¹A⁻¹",
    def: {
      hu: "Négyzetes, teljes rangú (det A ≠ 0) mátrix pontos visszafordító leképezése; Gauss–Jordan módszerrel [A|I] → [I|A⁻¹].",
      en: "Exact undoing map of a square full-rank (det A ≠ 0) matrix; found via [A|I] → [I|A⁻¹].",
      zh: "满秩方阵（det A ≠ 0）的精确逆映射，可通过 [A|I] → [I|A⁻¹] 求得。",
      de: "Exakte Umkehrabbildung einer regulären quadratischen Matrix (det A ≠ 0) via [A|I] → [I|A⁻¹]."
    },
    trap: {
      hu: "(A + B)⁻¹ ≠ A⁻¹ + B⁻¹, és négyzetes mátrixoknál a bal inverz automatikusan jobb inverz is — téglalap mátrixnál viszont NEM!",
      en: "(A + B)⁻¹ ≠ A⁻¹ + B⁻¹. For square matrices BA = I implies AB = I, but for rectangular matrices left ≠ right inverse!",
      zh: "(A + B)⁻¹ ≠ A⁻¹ + B⁻¹；方阵左逆即右逆，但长方形矩阵绝不能同时拥有左逆与右逆！",
      de: "(A + B)⁻¹ ≠ A⁻¹ + B⁻¹. Bei quadratischen Matrizen ist Links- gleich Rechtsinverse — bei rechteckigen nicht!"
    }
  },
  {
    id: "g_leftrightinv", cat: "systems_rank", ch: "ch4", ref: "CH04",
    term: { hu: "Bal- és Jobb-inverz", en: "Left & Right Inverse", zh: "左逆与右逆", de: "Links- & Rechtsinverse" },
    math: "A_L⁻¹ = (AᵀA)⁻¹Aᵀ (r=n),  A_R⁻¹ = Aᵀ(AAᵀ)⁻¹ (r=m)",
    def: {
      hu: "Teljes oszloprangú (magas) mátrixnak bal inverze (A_L⁻¹A = Iₙ), teljes sorrangú (széles) mátrixnak jobb inverze (AA_R⁻¹ = Iₘ) létezik.",
      en: "Full column-rank (tall) matrices have a left inverse (A_L⁻¹A = Iₙ); full row-rank (wide) matrices have a right inverse (AA_R⁻¹ = Iₘ).",
      zh: "列满秩（高瘦）矩阵存在左逆，行满秩（矮胖）矩阵存在右逆。",
      de: "Spaltenvollrang-Matrizen besitzen eine Linksinverse, Zeilenvollrang-Matrizen eine Rechtsinverse."
    },
    trap: {
      hu: "A_L⁻¹A = Iₙ, de fordított sorrendben AA_L⁻¹ = A(AᵀA)⁻¹Aᵀ nem Iₘ, hanem az oszloptérre vetítő projekciós mátrix!",
      en: "A_L⁻¹A = Iₙ, but in reverse order AA_L⁻¹ = A(AᵀA)⁻¹Aᵀ is NOT Iₘ — it is the projection matrix onto C(A)!",
      zh: "A_L⁻¹A = Iₙ，但反过来 AA_L⁻¹ 不是单位阵，而是投影到列空间的投影矩阵 P！",
      de: "A_L⁻¹A = Iₙ, aber umgekehrt ist AA_L⁻¹ nicht Iₘ, sondern die Projektionsmatrix auf C(A)!"
    }
  },
  {
    id: "g_singular", cat: "systems_rank", ch: "ch4", ref: "CH04",
    term: { hu: "Szinguláris (elfajult) mátrix", en: "Singular Matrix", zh: "奇异矩阵", de: "Singuläre Matrix" },
    math: "det(A) = 0 ⟺ rank(A) < n ⟺ ∃x ≠ 0: Ax = 0",
    def: {
      hu: "Nem invertálható négyzetes mátrix, amely legalább egy irányt összeroppant a nullvektorra, így elveszti a dimenzió egy részét.",
      en: "Non-invertible square matrix that collapses at least one nonzero direction to zero, losing dimension.",
      zh: "不可逆的方阵，至少将一个非零方向压缩为零向量，造成维度坍塌。",
      de: "Nicht invertierbare quadratische Matrix, die mindestens eine Richtung auf Null kollabiert."
    },
    trap: {
      hu: "Az, hogy det(A) = 10⁻⁹, nem jelenti automatikusan, hogy A majdnem szinguláris (pl. 0.1·I₁₀ determinánsa 10⁻¹⁰, mégis tökéletesen kondicionált κ = 1!).",
      en: "A tiny det(A) does NOT guarantee near-singularity: 0.1·I₁₀ has det = 10⁻¹⁰ yet perfect condition number κ = 1!",
      zh: "行列式很小并不等价于接近奇异：例如 0.1·I₁₀ 的行列式为 10⁻¹⁰，但条件数完美等于 1！",
      de: "Kleine Determinante heißt nicht fast singulär: 0.1·I₁₀ hat det = 10⁻¹⁰, aber perfekte Kondition κ = 1!"
    }
  },
  {
    id: "g_cond", cat: "systems_rank", ch: "ch4", ref: "CH04",
    term: { hu: "Kondíciószám (κ)", en: "Condition Number (κ)", zh: "条件数 (κ)", de: "Konditionszahl (κ)" },
    math: "κ₂(A) = ‖A‖₂ ‖A⁻¹‖₂ = σ_max / σ_min ≥ 1",
    def: {
      hu: "Megmutatja, hogy a bemeneti adatok kis relatív hibája legfeljebb hányszorosára erősödhet fel az Ax = b megoldásban.",
      en: "Maximum amplification factor of relative input perturbations in solving Ax = b.",
      zh: "衡量求解 Ax = b 时输入相对误差在输出端的最大放大倍数。",
      de: "Maximaler Verstärkungsfaktor relativer Eingabestörungen beim Lösen von Ax = b."
    },
    trap: {
      hu: "Ha κ(A) ≈ 10ᵏ, körülbelül k tizedesjegy pontosságot veszítesz dupla pontosságú (16 jegyes) számításban is!",
      en: "If κ(A) ≈ 10ᵏ, expect to lose roughly k decimal digits of accuracy even in 64-bit IEEE floating point!",
      zh: "若 κ(A) ≈ 10ᵏ，即使在双精度浮点运算中也会损失约 k 位有效数字。",
      de: "Bei κ(A) ≈ 10ᵏ verliert man selbst in 64-Bit-Gleitkomma rund k Dezimalstellen Genauigkeit!"
    }
  },
  {
    id: "g_cramer", cat: "systems_rank", ch: "ch4", ref: "CH04",
    term: { hu: "Cramer-szabály & Adjungált", en: "Cramer's Rule & Adjugate", zh: "克拉默法则与伴随矩阵", de: "Cramersche Regel & Adjunkte" },
    math: "xⱼ = det(Bⱼ) / det(A),   A⁻¹ = adj(A) / det(A)",
    def: {
      hu: "Zárt elméleti képlet Ax = b komponenseire és az inverzre kofaktor-determinánsok segítségével.",
      en: "Closed-form theoretical formula for xⱼ and A⁻¹ via determinants and cofactors.",
      zh: "用行列式与代数余子式给出线性方程组解与逆矩阵的闭式理论公式。",
      de: "Geschlossene theoretische Formel für xⱼ und A⁻¹ mittels Determinanten und Kofaktoren."
    },
    trap: {
      hu: "Elméleti érzékenységvizsgálatra és 2×2-re csodás, de n > 4 esetén numerikusan teljesen alkalmatlan (O(n!))!",
      en: "Great for 2×2 and symbolic sensitivity analysis, completely impractical numerically for n > 4!",
      zh: "适合 2×2 与符号理论推导，但对 n > 4 的数值计算极其低效且不稳定。",
      de: "Großartig für 2×2 und symbolische Analysis, numerisch ab n > 4 völlig unbrauchbar!"
    }
  },

  // === 3. spaces_proj (10) ===
  {
    id: "g_subspace", cat: "spaces_proj", ch: "ch5", ref: "CH05",
    term: { hu: "Altér (Subspace)", en: "Subspace", zh: "子空间", de: "Unterraum" },
    math: "0 ∈ S,  u,v ∈ S ⇒ αu + βv ∈ S",
    def: {
      hu: "Egy vektortér nemüres részhalmaza, amely zárt az összeadásra és skalárral szorzásra (tehát mindig áthalad az origón).",
      en: "A nonempty subset of a vector space closed under linear combinations (must pass through the origin).",
      zh: "对加法与数乘封闭的非空子集（必然包含原点 0）。",
      de: "Nichtleere Teilmenge, die unter Linearkombinationen abgeschlossen ist (enthält stets den Ursprung)."
    },
    trap: {
      hu: "Egy origót elkerülő egyenes (y = x + 1) vagy az első síknegyed (x ≥ 0, y ≥ 0) NEM altér!",
      en: "A line missing the origin (y = x + 1) or the first quadrant (x ≥ 0, y ≥ 0) is NOT a subspace!",
      zh: "不过原点的直线或第一象限都不是子空间！",
      de: "Eine Gerade abseits des Ursprungs oder der erste Quadrant sind KEINE Unterräume!"
    }
  },
  {
    id: "g_span", cat: "spaces_proj", ch: "ch5", ref: "CH05",
    term: { hu: "Generált altér (Span)", en: "Span", zh: "张成空间 (Span)", de: "Spann (Lineare Hülle)" },
    math: "span(v₁,…,vₖ) = { ∑ cᵢvᵢ : cᵢ ∈ ℝ }",
    def: {
      hu: "Az adott vektorok összes lehetséges lineáris kombinációjának halmaza — a legkisebb altér, amely tartalmazza őket.",
      en: "Set of all possible linear combinations of the given vectors — the smallest subspace containing them.",
      zh: "给定向量所有线性组合构成的集合，即包含它们的最小子空间。",
      de: "Menge aller möglichen Linearkombinationen — der kleinste Unterraum, der alle Vektoren enthält."
    },
    trap: {
      hu: "A generátorrendszer tartalmazhat redundáns (függő) vektorokat; bázissá akkor válik, ha a redundanciát eltávolítjuk.",
      en: "A spanning set may contain redundant vectors; removing redundancy yields a basis.",
      zh: "张成集可能含冗余向量；去除线性相关向量后才成为一组基。",
      de: "Ein Erzeugendensystem darf redundant sein; erst ohne Redundanz wird es eine Basis."
    }
  },
  {
    id: "g_linindep", cat: "spaces_proj", ch: "ch5", ref: "CH05",
    term: { hu: "Lineáris függetlenség", en: "Linear Independence", zh: "线性无关", de: "Lineare Unabhängigkeit" },
    math: "∑ cᵢvᵢ = 0  ⇒  c₁ = c₂ = ⋯ = cₖ = 0",
    def: {
      hu: "Egyetlen vektor sem fejezhető ki a többiek lineáris kombinációjaként; az Av = 0 egyenletnek csak a triviális v = 0 megoldása van.",
      en: "No vector can be written as a linear combination of the others; Ac = 0 has only the trivial solution c = 0.",
      zh: "没有任何向量能表示为其余向量的线性组合；Ac = 0 仅有零解。",
      de: "Kein Vektor ist Linearkombination der übrigen; Ac = 0 besitzt nur die triviale Lösung c = 0."
    },
    trap: {
      hu: "Az ℝⁿ térben n-nél több vektor SOHA nem lehet lineárisan független (pl. 4 vektor ℝ³-ban garantáltan függő).",
      en: "More than n vectors in ℝⁿ can NEVER be linearly independent (e.g., 4 vectors in ℝ³ are always dependent).",
      zh: "在 ℝⁿ 中超过 n 个向量必然线性相关！",
      de: "Mehr als n Vektoren in ℝⁿ können NIEMALS linear unabhängig sein!"
    }
  },
  {
    id: "g_basis", cat: "spaces_proj", ch: "ch5", ref: "CH05",
    term: { hu: "Bázis & Bázistranszformáció", en: "Basis & Change of Basis", zh: "基与基变换", de: "Basis & Basiswechsel" },
    math: "x = B[x]_B  ⟺  [x]_B = B⁻¹x",
    def: {
      hu: "Lineárisan független generátorrendszer; minden vektor egyértelmű koordinátákkal rendelkezik benne. Bázisváltáskor egy leképezés B⁻¹AB alakra transzformálódik.",
      en: "A linearly independent spanning set giving every vector unique coordinates; operators transform as B⁻¹AB.",
      zh: "线性无关的张成集，为每个向量赋予唯一坐标；线性算子在新基下表示为 B⁻¹AB。",
      de: "Linear unabhängiges Erzeugendensystem mit eindeutigen Koordinaten; Operatoren transformieren als B⁻¹AB."
    },
    trap: {
      hu: "A bázis maga nem egyedi (végtelen sok bázis létezik), de az elemek száma (a dimenzió) mindig ugyanaz!",
      en: "A basis is not unique (infinitely many exist), but its size (the dimension) is strictly invariant!",
      zh: "空间的基有无穷多组，但任何一组基含有的向量个数（维数）完全相同。",
      de: "Eine Basis ist nicht eindeutig, wohl aber ihre Elementanzahl (die Dimension)!"
    }
  },
  {
    id: "g_orthmat", cat: "spaces_proj", ch: "ch6", ref: "CH06",
    term: { hu: "Ortogonális / Unitér mátrix (Q)", en: "Orthogonal / Unitary Matrix (Q)", zh: "正交矩阵 / 酉矩阵 (Q)", de: "Orthogonale / Unitäre Matrix (Q)" },
    math: "QᵀQ = QQᵀ = I  ⇒  Q⁻¹ = Qᵀ,  ‖Qx‖₂ = ‖x‖₂",
    def: {
      hu: "Ortonormált oszlopú négyzetes mátrix: megőrzi a hosszakat és szögeket (forgatás/tükrözés), inverze egyszerűen a transzponáltja, és κ₂(Q) = 1.",
      en: "Square matrix with orthonormal columns: preserves lengths & angles (rotations/reflections), Q⁻¹ = Qᵀ, ideal κ₂(Q) = 1.",
      zh: "列向量标准正交的方阵：保持长度与夹角，逆就是转置，条件数为最理想的 1。",
      de: "Quadratische Matrix mit Orthonormalspalten: erhält Längen & Winkel, Q⁻¹ = Qᵀ, optimale Kondition κ₂(Q) = 1."
    },
    trap: {
      hu: "Ha Q téglalap (m > n) orthonormált oszlopokkal, akkor QᵀQ = Iₙ igaz, de QQᵀ ≠ Iₘ (hanem projekciós mátrix)!",
      en: "For tall orthonormal Q (m > n), QᵀQ = Iₙ holds, but QQᵀ ≠ Iₘ (it is a projection matrix)!",
      zh: "若高瘦矩阵 Q（m > n）列标准正交，则 QᵀQ = Iₙ，但 QQᵀ ≠ Iₘ，而是列空间投影阵！",
      de: "Für hohe orthonormale Q (m > n) gilt QᵀQ = Iₙ, aber QQᵀ ≠ Iₘ (sondern eine Projektion)!"
    }
  },
  {
    id: "g_qr", cat: "spaces_proj", ch: "ch6", ref: "CH06",
    term: { hu: "Gram–Schmidt & QR felbontás", en: "Gram–Schmidt & QR Factorization", zh: "格拉姆-施密特与 QR 分解", de: "Gram-Schmidt & QR-Zerlegung" },
    math: "A = QR   (QᵀQ = I,  R felső háromszög)",
    def: {
      hu: "Független oszlopokból ortonormált Q bázist és felső háromszög R-et építő felbontás; a numerikusan stabil legkisebb négyzetek és sajátérték-keresés alapja.",
      en: "Factorizing independent columns into orthonormal Q and upper-triangular R; backbone of stable least squares and eigensolvers.",
      zh: "将线性无关列分解为标准正交矩阵 Q 与上三角矩阵 R；是数值稳定的最小二乘与特征值算法核心。",
      de: "Zerlegung unabhängiger Spalten in orthonormales Q und obere Dreiecksmatrix R; Basis stabiler QR-Löser."
    },
    trap: {
      hu: "A klasszikus Gram–Schmidt (CGS) lebegőpontos kerekítésnél elveszíti az ortogonalitást — használj módosított Gram–Schmidtet (MGS) vagy Householder-tükrözést!",
      en: "Classical Gram–Schmidt loses orthogonality under rounding — use Modified Gram–Schmidt (MGS) or Householder reflections!",
      zh: "经典 Gram-Schmidt 在浮点下易丧失正交性，实际库采用改进版 MGS 或 Householder 反射。",
      de: "Klassisches Gram-Schmidt verliert Orthogonalität — stets MGS oder Householder-Reflexionen nutzen!"
    }
  },
  {
    id: "g_foursub", cat: "spaces_proj", ch: "ch7", ref: "CH07",
    term: { hu: "A négy alapvető altér", en: "Four Fundamental Subspaces", zh: "四个基本子空间", de: "Vier Fundamentale Unterräume" },
    math: "C(Aᵀ) ⊥ N(A) in ℝⁿ,   C(A) ⊥ N(Aᵀ) in ℝᵐ",
    def: {
      hu: "Minden m×n-es A mátrix két-két ortogonális kiegészítő altérre bontja a bemeneti ℝⁿ (sortér, nulltér) és kimeneti ℝᵐ (oszloptér, bal nulltér) teret.",
      en: "Every m×n matrix partitions input ℝⁿ into row space ⊥ null space and output ℝᵐ into column space ⊥ left null space.",
      zh: "任意 m×n 矩阵将输入空间 ℝⁿ 拆为正交的行空间与零空间，将输出空间 ℝᵐ 拆为正交的列空间与左零空间。",
      de: "Jede m×n-Matrix zerlegt ℝⁿ in Zeilenraum ⊥ Nullraum und ℝᵐ in Spaltenraum ⊥ Linksnullraum."
    },
    trap: {
      hu: "Az oszloptér C(A) az ℝᵐ-ben, míg a nulltér N(A) az ℝⁿ-ben él — téglalap mátrixnál még a dimenziójuk (m vs n) sem egyezik!",
      en: "C(A) lives in ℝᵐ whereas N(A) lives in ℝⁿ — for rectangular matrices they aren't even in the same ambient space!",
      zh: "列空间 C(A) 位于 ℝᵐ，而零空间 N(A) 位于 ℝⁿ，两者甚至不在同一个维度空间中！",
      de: "C(A) liegt in ℝᵐ, N(A) in ℝⁿ — bei rechteckigen Matrizen liegen sie in verschiedenen Räumen!"
    }
  },
  {
    id: "g_orthcomp", cat: "spaces_proj", ch: "ch7", ref: "CH07",
    term: { hu: "Ortogonális komplementer (V⊥)", en: "Orthogonal Complement (V⊥)", zh: "正交补空间 (V⊥)", de: "Orthogonales Komplement (V⊥)" },
    math: "V⊥ = { w : wᵀv = 0 ∀v ∈ V },   dim V + dim V⊥ = n",
    def: {
      hu: "Azon vektorok altere, amelyek a V altér minden egyes vektorára merőlegesek; a teljes tér egyértelműen felbontható x = v + w (v ∈ V, w ∈ V⊥) összegre.",
      en: "Subspace of all vectors perpendicular to every vector in V; uniquely decomposes every vector as x = v + w.",
      zh: "与 V 中所有向量都垂直的向量组成的子空间；任意向量均可唯一分解为 V 与 V⊥ 中的分量之和。",
      de: "Unterraum aller zu V senkrechten Vektoren; zerlegt jeden Vektor eindeutig in x = v + w."
    },
    trap: {
      hu: "Két altér attól még, hogy merőleges (pl. két egyenes ℝ³-ban), nem feltétlenül ortogonális KOMPLEMENTER — dimenzióik összegének ki kell adnia n-et!",
      en: "Two orthogonal subspaces (e.g., two perpendicular lines in ℝ³) are not complements unless their dimensions sum to n!",
      zh: "两个子空间互相垂直并不自动成为正交补——它们的维数之和必须等于全空间维数 n！",
      de: "Zwei orthogonale Unterräume sind nur dann Komplemente, wenn ihre Dimensionen sich zu n addieren!"
    }
  },
  {
    id: "g_proj", cat: "spaces_proj", ch: "ch8", ref: "CH08",
    term: { hu: "Ortogonális projekciós mátrix (P)", en: "Orthogonal Projection Matrix (P)", zh: "正交投影矩阵 (P)", de: "Orthogonale Projektionsmatrix (P)" },
    math: "P = A(AᵀA)⁻¹Aᵀ = QQᵀ,   P² = P,  Pᵀ = P",
    def: {
      hu: "A b vektort az oszloptérben lévő legközelebbi p = Pb pontra vetíti úgy, hogy a hiba e = b − p merőleges legyen az egész altérre.",
      en: "Maps b to the closest point p = Pb in C(A) so the residual e = b − p is perpendicular to C(A).",
      zh: "将向量 b 映射至列空间中距离最近的点 p = Pb，使残差 e = b − p 与整个列空间正交。",
      de: "Bildet b auf den nächsten Punkt p = Pb in C(A) ab, sodass der Fehler e = b − p senkrecht auf C(A) steht."
    },
    trap: {
      hu: "Ne keverd: P = A(AᵀA)⁻¹Aᵀ-t SOHA nem szabad szétbontani A·A⁻¹·(Aᵀ)⁻¹·Aᵀ = I-re, mert téglalap A-nak nincs inverze!",
      en: "NEVER expand A(AᵀA)⁻¹Aᵀ into A·A⁻¹(Aᵀ)⁻¹Aᵀ = I — rectangular A has no inverse!",
      zh: "切勿把 A(AᵀA)⁻¹Aᵀ 错误展开为 A·A⁻¹(Aᵀ)⁻¹Aᵀ = I——长方形矩阵 A 没有逆！",
      de: "Niemals A(AᵀA)⁻¹Aᵀ zu I kürzen — rechteckiges A ist nicht invertierbar!"
    }
  },
  {
    id: "g_lsq", cat: "spaces_proj", ch: "ch8", ref: "CH08",
    term: { hu: "Legkisebb négyzetek (Normálegyenlet)", en: "Least Squares (Normal Equations)", zh: "最小二乘法（正规方程）", de: "Kleinste Quadrate (Normalengleichungen)" },
    math: "minₓ ‖Ax − b‖₂²  ⟺  AᵀAx̂ = Aᵀb",
    def: {
      hu: "Túlhatározott (m > n), ellentmondásos rendszerek optimális közelítése, amely minimalizálja a négyzetes hibát — a lineáris regresszió magja.",
      en: "Optimal approximation to inconsistent overdetermined systems (m > n) minimizing squared error — the engine of linear regression.",
      zh: "针对超定矛盾方程组（m > n）使误差平方和最小的近似解，是线性回归的核心。",
      de: "Optimale Näherung überbestimmter Systeme (m > n) durch Minimierung der Fehlerquadrate — Kern der linearen Regression."
    },
    trap: {
      hu: "Ha az A oszlopai közel kollineárisak (multikollinearitás), AᵀA majdnem szinguláris: használj QR-t, SVD-t vagy Ridge (L₂) regularizációt (AᵀA + λI)!",
      en: "Near-collinear features make AᵀA nearly singular: use QR, SVD, or Ridge regularization (AᵀA + λI)!",
      zh: "特征高度共线时 AᵀA 接近奇异，应采用 QR、SVD 或岭回归正则化 (AᵀA + λI)。",
      de: "Bei Kollinearität wird AᵀA fast singulär: nutze QR, SVD oder Ridge-Regularisierung (AᵀA + λI)!"
    }
  },

  // === 4. eigen_svd (10) ===
  {
    id: "g_eigen", cat: "eigen_svd", ch: "ch9", ref: "CH09",
    term: { hu: "Sajátérték & Sajátvektor", en: "Eigenvalue & Eigenvector", zh: "特征值与特征向量", de: "Eigenwert & Eigenvektor" },
    math: "As = λs  (s ≠ 0),   det(A − λI) = 0",
    def: {
      hu: "Olyan nemnulla s irány, amelyet az A transzformáció nem forgat el, csak λ tényezővel nyújt, zsugorít vagy tükröz.",
      en: "A nonzero direction s left unrotated by A — only scaled (or flipped) by factor λ.",
      zh: "矩阵 A 作用后方向保持不变、仅按比例 λ 伸缩或反向的非零向量。",
      de: "Eine Nichtnull-Richtung s, die durch A nicht gedreht, sondern nur mit Faktor λ skaliert wird."
    },
    trap: {
      hu: "A s = 0 vektor SOHA nem sajátvektor (különben minden λ sajátérték lenne!), de a λ = 0 teljesen érvényes sajátérték (szinguláris mátrixnál).",
      en: "s = 0 is NEVER an eigenvector, whereas λ = 0 IS a valid eigenvalue whenever A is singular!",
      zh: "零向量永远不是特征向量，但 λ = 0 可以是奇异矩阵的合法特征值！",
      de: "s = 0 ist NIE ein Eigenvektor, λ = 0 hingegen ein völlig gültiger Eigenwert singulärer Matrizen!"
    }
  },
  {
    id: "g_diag", cat: "eigen_svd", ch: "ch9", ref: "CH09",
    term: { hu: "Diagonalizálhatóság", en: "Diagonalizability", zh: "可对角化", de: "Diagonalisierbarkeit" },
    math: "A = SΛS⁻¹  ⇒  Aᵏ = SΛᵏS⁻¹",
    def: {
      hu: "Ha egy n×n-es mátrixnak n darab lineárisan független sajátvektora van, akkor a sajátbázisban egyszerű diagonális skálázássá válik.",
      en: "When an n×n matrix has n linearly independent eigenvectors, it decouples into pure diagonal scaling in its eigenbasis.",
      zh: "当 n×n 矩阵拥有 n 个线性无关特征向量时，可在特征基下化为纯粹的对角缩放。",
      de: "Besitzt eine n×n-Matrix n linear unabhängige Eigenvektoren, entkoppelt sie in der Eigenbasis zu reiner Skalierung."
    },
    trap: {
      hu: "A nyírás (pl. [[1,1],[0,1]]) invertálható (det=1), mégsem diagonalizálható! Az invertálhatóság (λ≠0) és a diagonalizálhatóság (n független s) két független tulajdonság.",
      en: "A shear [[1,1],[0,1]] is invertible (det=1) yet NOT diagonalizable! Invertibility (λ≠0) and diagonalizability (n independent eigenvectors) are independent properties.",
      zh: "剪切矩阵 [[1,1],[0,1]] 可逆却不可对角化！可逆性与可对角化彼此独立。",
      de: "Eine Scherung [[1,1],[0,1]] ist invertierbar, aber NICHT diagonalisierbar — zwei unabhängige Eigenschaften!"
    }
  },
  {
    id: "g_trace", cat: "eigen_svd", ch: "ch9", ref: "CH09",
    term: { hu: "Nyom (Trace) & Karakterisztikus polinom", en: "Trace & Characteristic Polynomial", zh: "迹与特征多项式", de: "Spur (Trace) & Charakteristisches Polynom" },
    math: "tr(A) = ∑ Aᵢᵢ = ∑ λᵢ,   det(A) = ∏ λᵢ",
    def: {
      hu: "A főátló elemeinek összege megegyezik a sajátértékek összegével, a determináns pedig a szorzatukkal; mindkettő bázisinvariáns.",
      en: "Sum of diagonal entries equals sum of eigenvalues, and determinant equals their product; both are similarity invariants.",
      zh: "主对角线元素之和等于特征值之和，行列式等于特征值之积，两者皆为相似不变量。",
      de: "Diagonalsumme gleich Summe der Eigenwerte, Determinante gleich deren Produkt; beide sind ähnlichkeitsinvariant."
    },
    trap: {
      hu: "Numerikus sajátérték-keresésre 5×5 felett SOHA ne keresd a det(A − λI) = 0 gyökeit (Abel–Ruffini + instabil gyökök); használj QR-algoritmust!",
      en: "For n ≥ 5 never find eigenvalues from roots of det(A − λI) (Abel–Ruffini + extreme root instability); use the QR algorithm!",
      zh: "n ≥ 5 时切勿通过求特征多项式根来计算特征值（数值极不稳定），应使用 QR 迭代算法。",
      de: "Ab n ≥ 5 Eigenwerte nie über Polynomnullstellen berechnen (extrem instabil) — QR-Algorithmus verwenden!"
    }
  },
  {
    id: "g_symm", cat: "eigen_svd", ch: "ch10", ref: "CH10",
    term: { hu: "Szimmetrikus / Hermite-mátrix", en: "Symmetric / Hermitian Matrix", zh: "对称矩阵 / 厄米特矩阵", de: "Symmetrische / Hermitesche Matrix" },
    math: "A = Aᵀ  (vagy A = Aᴴ)  ⇒  A = QΛQᵀ",
    def: {
      hu: "A lineáris algebra „királyi” osztálya: mindig valós sajátértékei és páronként ortogonális sajátvektorai vannak (Spektráltétel).",
      en: "The gold-standard class of matrices: guaranteed real eigenvalues and an orthonormal eigenbasis (Spectral Theorem).",
      zh: "线性代数中最优美的一类矩阵：必有全实特征值与完整标准正交特征基（谱定理）。",
      de: "Die Königsklasse der Matrizen: garantiert reelle Eigenwerte und eine Orthonormalbasis aus Eigenvektoren."
    },
    trap: {
      hu: "Két szimmetrikus mátrix szorzata AB csak akkor szimmetrikus, ha felcserélhetők (AB = BA)!",
      en: "The product AB of two symmetric matrices is symmetric if and only if they commute (AB = BA)!",
      zh: "两个对称矩阵的乘积 AB 仅当它们可交换（AB = BA）时才保持对称。",
      de: "Das Produkt AB zweier symmetrischer Matrizen ist genau dann symmetrisch, wenn AB = BA!"
    }
  },
  {
    id: "g_pd", cat: "eigen_svd", ch: "ch10", ref: "CH10",
    term: { hu: "Pozitív definit mátrix (PD)", en: "Positive Definite Matrix (PD)", zh: "正定矩阵 (PD)", de: "Positiv definite Matrix (PD)" },
    math: "A = Aᵀ,  xᵀAx > 0 ∀x ≠ 0 ⟺ λᵢ > 0 ⟺ A = LLᵀ",
    def: {
      hu: "Felfelé nyíló paraboloid energiájú szimmetrikus mátrix: minden sajátértéke, pivotja és vezető főminora pozitív; létezik Cholesky-felbontása (LLᵀ).",
      en: "Symmetric matrix with strictly bowl-shaped quadratic form xᵀAx > 0: all eigenvalues, pivots, and leading minors are positive; admits Cholesky LLᵀ.",
      zh: "二次型严格呈碗状凸形的对称矩阵：所有特征值、主元与顺序主子式均为正，且存在 Cholesky 分解 LLᵀ。",
      de: "Symmetrische Matrix mit konvexer Paraboloid-Energie xᵀAx > 0: alle Eigenwerte, Pivots & Hauptminoren > 0; Cholesky LLᵀ existiert."
    },
    trap: {
      hu: "A pozitív mátrixelemek (Aᵢⱼ > 0) NEM garantálják a pozitív definitet (pl. [[1,3],[3,1]] sajátértékei 4 és −2)!",
      en: "All positive entries (Aᵢⱼ > 0) do NOT imply positive definiteness — e.g. [[1,3],[3,1]] has eigenvalues 4 and −2!",
      zh: "矩阵元素全为正并不代表正定！例如 [[1,3],[3,1]] 的特征值是 4 和 −2。",
      de: "Positive Einträge garantieren keine positive Definitheit — [[1,3],[3,1]] hat Eigenwerte 4 und −2!"
    }
  },
  {
    id: "g_markov", cat: "eigen_svd", ch: "ch10", ref: "CH10",
    term: { hu: "Markov-mátrix (Sztochasztikus)", en: "Markov (Stochastic) Matrix", zh: "马尔可夫矩阵（随机矩阵）", de: "Markov-Matrix (Stochastische Matrix)" },
    math: "Mᵢⱼ ≥ 0,  ∑ᵢ Mᵢⱼ = 1  ⇒  λ₁ = 1,  |λₖ| ≤ 1",
    def: {
      hu: "Valószínűség-megőrző átmeneti mátrix: legnagyobb sajátértéke 1, a hozzá tartozó sajátvektor pedig az egyensúlyi eloszlás (PageRank alapja).",
      en: "Probability-conserving transition matrix: dominant eigenvalue is 1, whose eigenvector is the steady state (basis of PageRank).",
      zh: "保持概率总和为 1 的状态转移矩阵：最大特征值为 1，对应特征向量即稳态分布（PageRank 核心）。",
      de: "Wahrscheinlichkeitserhaltende Übergangsmatrix: größter Eigenwert ist 1, zugehöriger Eigenvektor ist der Gleichgewichtszustand."
    },
    trap: {
      hu: "Ha a gráf nem összefüggő vagy periodikus (pl. [[0,1],[1,0]]), a lánc nem konvergál egyetlen egyedi egyensúlyhoz — ezért kell a PageRank csillapítási tényezője!",
      en: "Disconnected or periodic chains (e.g., [[0,1],[1,0]]) fail to converge to a unique steady state — why PageRank adds damping!",
      zh: "若马尔可夫链不连通或呈周期性，则无法收敛到唯一稳态——这正是 PageRank 引入阻尼因子的原因。",
      de: "Unzusammenhängende oder periodische Ketten konvergieren nicht eindeutig — daher PageRanks Dämpfungsfaktor!"
    }
  },
  {
    id: "g_similar", cat: "eigen_svd", ch: "ch10", ref: "CH10",
    term: { hu: "Hasonló mátrixok & Jordan-alak", en: "Similar Matrices & Jordan Form", zh: "相似矩阵与若尔当标准型", de: "Ähnliche Matrizen & Jordan-Normalform" },
    math: "B = M⁻¹AM  ⇒  λ(B) = λ(A);   A = MJM⁻¹",
    def: {
      hu: "Ugyanannak a lineáris leképezésnek két különböző bázisban felírt mátrixai; azonosak a sajátértékeik, rangjuk, nyomuk és determinánsuk. Ha A nem diagonalizálható, a legközelebbi alak a Jordan-blokkos J.",
      en: "Same linear operator expressed in two bases: identical eigenvalues, rank, trace, and determinant. Defective matrices reduce to near-diagonal Jordan blocks.",
      zh: "同一线性算子在不同基下的矩阵表示，共享特征值、秩、迹与行列式；不可对角化矩阵最接近的形式是若尔当块。",
      de: "Derselbe Operator in zwei Basen: gleiche Eigenwerte, Rang, Spur und Determinante; defektive Matrizen führen zur Jordan-Form."
    },
    trap: {
      hu: "A Jordan-alak elméletileg szép, de numerikusan diszkontinuus (egy 10⁻¹⁵ zavar szétrobbantja a blokkot) — numerikusan Schur-felbontást (A = UTUᴴ) vagy SVD-t használunk!",
      en: "Jordan form is numerically unstable (a 10⁻¹⁵ perturbation destroys a Jordan block) — use Schur decomposition or SVD in practice!",
      zh: "若尔当标准型对微小扰动极度敏感，工程计算一律采用 Schur 分解或 SVD 替代。",
      de: "Die Jordan-Form ist numerisch instabil — in der Praxis verwendet man Schur-Zerlegung oder SVD!"
    }
  },
  {
    id: "g_svd", cat: "eigen_svd", ch: "ch11", ref: "CH11",
    term: { hu: "Szinguláris értékfelbontás (SVD)", en: "Singular Value Decomposition (SVD)", zh: "奇异值分解 (SVD)", de: "Singulärwertzerlegung (SVD)" },
    math: "A = UΣVᵀ = ∑ᵢ₌₁ʳ σᵢ uᵢvᵢᵀ  (σ₁ ≥ ⋯ ≥ σᵣ > 0)",
    def: {
      hu: "MINDEN m×n-es mátrixra létező univerzális felbontás: ortogonális bemeneti elforgatás (Vᵀ), tengelymenti nyújtás (Σ), majd ortogonális kimeneti elforgatás (U).",
      en: "Universal factorization existing for EVERY m×n matrix: orthogonal input rotation (Vᵀ), axis scaling (Σ), and orthogonal output rotation (U).",
      zh: "适用于任意 m×n 矩阵的万能分解：输入正交旋转 Vᵀ、主轴缩放 Σ 与输出正交旋转 U。",
      de: "Universelle Zerlegung für JEDE m×n-Matrix: Rotation Vᵀ, Achsenskalierung Σ, Rotation U."
    },
    trap: {
      hu: "A szinguláris értékek σᵢ ≥ 0 mindig nemnegatívak (és az AᵀA sajátértékeinek négyzetgyökei); csak szimmetrikus pozitív szemidefinit mátrixra egyeznek meg a sajátértékekkel!",
      en: "Singular values σᵢ = √λᵢ(AᵀA) are always ≥ 0; they equal eigenvalues only for symmetric positive semi-definite matrices!",
      zh: "奇异值 σᵢ = √λᵢ(AᵀA) 恒非负，仅当矩阵对称半正定时才与特征值完全一致。",
      de: "Singulärwerte σᵢ ≥ 0 entsprechen nur bei symmetrischen PSD-Matrizen direkt den Eigenwerten!"
    }
  },
  {
    id: "g_pca", cat: "eigen_svd", ch: "ch11", ref: "CH11",
    term: { hu: "Főkomponens-analízis (PCA)", en: "Principal Component Analysis (PCA)", zh: "主成分分析 (PCA)", de: "Hauptkomponentenanalyse (PCA)" },
    math: "X₀ = X − μ,  X₀ = UΣVᵀ  ⇒  Z_k = X₀ V_k",
    def: {
      hu: "A központosított adatfelhő maximális varianciájú ortogonális tengelyeinek (főkomponenseinek) megtalálása dimenziócsökkentéshez és zajszűréshez.",
      en: "Finding orthogonal axes of maximum variance in centered data for dimensionality reduction and denoising.",
      zh: "对中心化数据寻找方差最大的正交主轴，用于降维、可视化与去噪。",
      de: "Findet orthogonale Achsen maximaler Varianz in zentrierten Daten zur Dimensionsreduktion."
    },
    trap: {
      hu: "Két klasszikus hiba: (1) elfelejteni az átlag kivonását (központosítás), és (2) nem skálázni az eltérő mértékegységű (pl. mm vs km) oszlopokat!",
      en: "Two classic pitfalls: (1) forgetting to mean-center the columns, and (2) forgetting to standardize features with vastly different units!",
      zh: "两大经典坑：(1) 忘记对特征列去均值中心化；(2) 未对量纲悬殊的特征做标准化！",
      de: "Zwei Klassiker: (1) Mittelwertzentrierung vergessen, (2) Merkmale mit stark unterschiedlichen Einheiten nicht skalieren!"
    }
  },
  {
    id: "g_pinv", cat: "eigen_svd", ch: "ch11", ref: "CH11",
    term: { hu: "Moore–Penrose pszeudoinverz (A⁺)", en: "Moore–Penrose Pseudoinverse (A⁺)", zh: "摩尔-彭罗斯伪逆 (A⁺)", de: "Moore-Penrose-Pseudoinverse (A⁺)" },
    math: "A⁺ = VΣ⁺Uᵀ  (σᵢ > 0 → 1/σᵢ,  0 → 0)",
    def: {
      hu: "Az inverz általánosítása tetszőleges téglalap vagy ranghiányos mátrixra: mindig a minimális normájú (‖x‖₂ legkisebb) legkisebb-négyzetes megoldást adja.",
      en: "Generalization of matrix inverse to any rectangular or rank-deficient matrix; gives the minimum-norm least-squares solution.",
      zh: "面向任意形状或亏秩矩阵的广义逆，总能给出最小范数的最小二乘解。",
      de: "Verallgemeinerung der Inversen auf beliebige Matrizen; liefert die Minimum-Norm-Kleinste-Quadrate-Lösung."
    },
    trap: {
      hu: "Ha nagyon kicsi zajszinguláris értékeket (pl. σ = 10⁻¹⁴) invertálunk (1/σ = 10¹⁴), a megoldás felrobban — mindig csonkolj (truncated SVD)!",
      en: "Inverting tiny noise singular values (σ = 10⁻¹⁴ → 10¹⁴) explodes the solution — always threshold small σᵢ!",
      zh: "若直接对极小噪声奇异值取倒数会导致解爆炸，必须设定截断阈值（截断 SVD）！",
      de: "Invertieren winziger Rausch-Singulärwerte lässt die Lösung explodieren — stets abschneiden (Truncated SVD)!"
    }
  }
];

window.LA.theorems = [
  {
    id: "t1", code: "THM 01", pillar: "Vectors & Norms", ch: "ch0", chRef: "CH00",
    statement: {
      hu: "Cauchy–Schwarz- és Háromszög-egyenlőtlenség: |uᵀv| ≤ ‖u‖₂ ‖v‖₂ és ‖u + v‖₂ ≤ ‖u‖₂ + ‖v‖₂.",
      en: "Cauchy–Schwarz & Triangle Inequalities: |uᵀv| ≤ ‖u‖₂ ‖v‖₂ and ‖u + v‖₂ ≤ ‖u‖₂ + ‖v‖₂.",
      zh: "柯西-施瓦茨与三角不等式：|uᵀv| ≤ ‖u‖₂ ‖v‖₂ 且 ‖u + v‖₂ ≤ ‖u‖₂ + ‖v‖₂。",
      de: "Cauchy-Schwarz- & Dreiecksungleichung: |uᵀv| ≤ ‖u‖₂ ‖v‖₂ und ‖u + v‖₂ ≤ ‖u‖₂ + ‖v‖₂."
    },
    intuition: {
      hu: "Ez garantálja, hogy a cos θ = uᵀv/(‖u‖‖v‖) mindig [-1, 1]-ben marad, és hogy a legrövidebb út két pont között az egyenes — innen születik a teljes Euklideszi geometria és a koszinusz-hasonlóság.",
      en: "Guarantees cos θ ∈ [-1, 1] in any dimension ℝⁿ (even n = 4096 in LLM embeddings) and ensures shortest paths are straight lines.",
      zh: "保证了任意高维空间（哪怕是 4096 维词向量）中余弦值恒落在 [-1, 1]，并确立了欧氏距离的几何公理。",
      de: "Garantiert cos θ ∈ [-1, 1] in jeder Dimension (auch 4096D-Embeddings) und begründet die euklidische Geometrie."
    }
  },
  {
    id: "t2", code: "THM 02", pillar: "Determinants", ch: "ch2", chRef: "CH02",
    statement: {
      hu: "Determináns-szorzástétel: det(AB) = det(A)det(B), det(Aᵀ) = det(A), és A invertálható ⟺ det(A) ≠ 0.",
      en: "Multiplicative Property of Determinants: det(AB) = det(A)det(B), det(Aᵀ) = det(A), and A invertible ⟺ det(A) ≠ 0.",
      zh: "行列式乘积定理：det(AB) = det(A)det(B)，det(Aᵀ) = det(A)，且 A 可逆当且仅当 det(A) ≠ 0。",
      de: "Determinanten-Multiplikationssatz: det(AB) = det(A)det(B), det(Aᵀ) = det(A), A invertierbar ⟺ det(A) ≠ 0."
    },
    intuition: {
      hu: "Ha B 3-szorosára, A pedig 2-szeresére nagyítja a térfogatot, akkor a kompozíció AB 6-szorosára nagyít. Ha bármelyikük 0 térfogatúra lapítja a teret, az információ végleg elvész (nincs inverz).",
      en: "Scaling volume by det(B) then by det(A) scales total volume by det(A)det(B). Flattening volume to 0 destroys information irreversibly.",
      zh: "先按 det(B) 缩放体积再按 det(A) 缩放，总倍率为两者之积；一旦压扁为零体积就无法复原。",
      de: "Volumenskalierung nacheinander multipliziert die Faktoren; Kollaps auf Volumen 0 ist irreversibel."
    }
  },
  {
    id: "t3", code: "THM 03", pillar: "Elimination", ch: "ch3", chRef: "CH03",
    statement: {
      hu: "PA = LU felbontási tétel: Minden négyzetes mátrix sorcserék (P) után felbontható egység-alsó (L) és felső (U) háromszögmátrix szorzatára.",
      en: "PA = LU Factorization Theorem: Every square matrix admits PA = LU with permutation P, unit lower-triangular L, and upper-triangular U.",
      zh: "PA = LU 分解定理：任意方阵经行置换 P 后均可分解为单位下三角矩阵 L 与上三角矩阵 U 之积。",
      de: "PA = LU-Zerlegungssatz: Jede quadratische Matrix lässt sich nach Zeilenpermutation P als LU faktorisieren."
    },
    intuition: {
      hu: "A Gauss-elimináció valójában mátrixfaktorizáció! Ha a rendszer bal oldala A fix, de 1000 különböző jobb oldalra (b) kell megoldás, az O(n³) munkát elég egyszer elvégezni.",
      en: "Gaussian elimination IS matrix factorization! Once PA = LU is computed in O(⅔n³), solving for any new right-hand side b takes only O(n²).",
      zh: "高斯消元本质上就是矩阵分解：一次 O(⅔n³) 分解即可支持成千上万个不同右端项的 O(n²) 快速求解。",
      de: "Gauß-Elimination ist Matrixfaktorisierung: Einmal O(⅔n³) rechnen, dann jede neue rechte Seite in O(n²) lösen."
    }
  },
  {
    id: "t4", code: "THM 04", pillar: "Invertibility", ch: "ch4", chRef: "CH04",
    statement: {
      hu: "Az Invertálható Mátrix Tétele (Ekvivalenciák): n×n-es A-ra ekvivalens: A⁻¹ létezik ⟺ rank(A)=n ⟺ RREF(A)=I ⟺ N(A)={0} ⟺ det(A)≠0 ⟺ 0 nem sajátérték ⟺ σₙ > 0.",
      en: "Invertible Matrix Theorem: For n×n A, equivalent: A⁻¹ exists ⟺ rank(A)=n ⟺ RREF(A)=I ⟺ N(A)={0} ⟺ det(A)≠0 ⟺ 0∉spec(A) ⟺ σₙ > 0.",
      zh: "可逆矩阵等价定理：对 n×n 矩阵 A，可逆 ⟺ 满秩 ⟺ RREF=I ⟺ 零空间仅含零 ⟺ det≠0 ⟺ 0非特征值 ⟺ 最小奇异值 σₙ > 0。",
      de: "Satz über invertierbare Matrizen: Für n×n-Matrizen sind A⁻¹ existiert, rank=n, RREF=I, N(A)={0}, det≠0, 0∉spec(A), σₙ>0 äquivalent."
    },
    intuition: {
      hu: "Ez a tétel köti össze a teljes kurzus 4 részét egyetlen nagy láncba: elimináció, rang, alterek, determináns, sajátértékek és SVD mind ugyanazt a kérdést vizsgálják más szemüvegen át.",
      en: "Connects all four parts of linear algebra into one equivalence chain: elimination, rank, subspaces, determinant, eigenvalues, and SVD.",
      zh: "将消元、秩、子空间、行列式、特征值与 SVD 六大视角串联为同一条等价链。",
      de: "Verbindet alle vier Kursteile zu einer einzigen Äquivalenzkette aus Elimination, Rang, Unterräumen, Eigenwerten und SVD."
    }
  },
  {
    id: "t5", code: "THM 05", pillar: "Subspaces", ch: "ch5", chRef: "CH05",
    statement: {
      hu: "Bázis- és Dimenziótétel: Egy véges dimenziós vektortér minden bázisa azonos számú vektorból áll (dim V), és minden vektor egyértelműen felírható báziskombinációként.",
      en: "Basis & Dimension Theorem: Every basis of a finite-dimensional vector space has the same size (dim V), giving unique coordinates to every vector.",
      zh: "基与维数定理：有限维向量空间的任意两组基含相同数量的向量（维数），且每个向量具有唯一坐标表示。",
      de: "Basis- und Dimensionssatz: Alle Basen eines endlichdimensionalen Raumes haben dieselbe Größe (dim V) mit eindeutigen Koordinaten."
    },
    intuition: {
      hu: "A koordináták csak a választott „szemüvegtől” (bázistól) függenek, a mögöttes tér és leképezés azonban objektív — ezért választhatunk okos (ortogonális vagy saját-) bázist, ahol a feladat triviálissá válik.",
      en: "Coordinates depend on your chosen lens (basis), while the underlying geometry is invariant — pick an orthogonal or eigenbasis to make hard problems trivial.",
      zh: "坐标随基而变，但几何本质不变——选对正交基或特征基能让复杂问题瞬间化简。",
      de: "Koordinaten hängen von der Basis ab, die Geometrie bleibt invariant — eine kluge Basis macht Probleme trivial."
    }
  },
  {
    id: "t6", code: "THM 06", pillar: "Orthogonality", ch: "ch6", chRef: "CH06",
    statement: {
      hu: "QR-felbontási tétel: Minden teljes oszloprangú A ∈ ℝᵐˣⁿ felbontható A = QR alakra, ahol Q oszlopai ortonormáltak (QᵀQ = Iₙ) és R invertálható felső háromszög.",
      en: "QR Factorization Theorem: Every full column-rank A ∈ ℝᵐˣⁿ factors uniquely (with Rᵢᵢ > 0) as A = QR with orthonormal Q and upper-triangular R.",
      zh: "QR 分解定理：任意列满秩矩阵 A 均可唯一分解（要求 R 对角元为正）为列标准正交矩阵 Q 与上三角矩阵 R 之积。",
      de: "QR-Zerlegungssatz: Jede Spaltenvollrang-Matrix A lässt sich eindeutig (Rᵢᵢ > 0) als A = QR faktorisieren."
    },
    intuition: {
      hu: "A Gram–Schmidt eljárás „kiegyenesíti” a ferde oszlopvektorokat derékszögű egységvektorokká (Q), míg R rögzíti az eredeti vektorok visszaállításához szükséges receptet.",
      en: "Gram–Schmidt straightens skewed columns into perpendicular unit axes (Q), while R records the upper-triangular recipe to rebuild A.",
      zh: "格拉姆-施密特把歪斜的列向量掰直为标准正交轴 Q，同时用上三角矩阵 R 记录还原配方。",
      de: "Gram-Schmidt richtet schiefe Spalten zu rechtwinkligen Einheitsachsen (Q) auf; R speichert das Rückrezept."
    }
  },
  {
    id: "t7", code: "THM 07", pillar: "4 Subspaces", ch: "ch7", chRef: "CH07",
    statement: {
      hu: "A Lineáris Algebra Alaptétele (Rang–Nullitás & Ortogonalitás): dim C(A) = dim C(Aᵀ) = r, dim N(A) = n − r, dim N(Aᵀ) = m − r, továbbá C(Aᵀ) = N(A)⊥ és C(A) = N(Aᵀ)⊥.",
      en: "Fundamental Theorem of Linear Algebra: dim C(A) = dim C(Aᵀ) = r, dim N(A) = n − r, dim N(Aᵀ) = m − r, with C(Aᵀ) = N(A)⊥ and C(A) = N(Aᵀ)⊥.",
      zh: "线性代数基本定理（秩-零化度与正交性）：列秩=行秩=r，dim N(A)=n−r，dim N(Aᵀ)=m−r，且行空间⊥零空间、列空间⊥左零空间。",
      de: "Fundamentalsatz der Linearen Algebra: dim C(A) = dim C(Aᵀ) = r, dim N(A) = n − r, dim N(Aᵀ) = m − r sowie C(Aᵀ) = N(A)⊥, C(A) = N(Aᵀ)⊥."
    },
    intuition: {
      hu: "A mátrix minden bemenetet két merőleges részre bont: a nulltérbeli részt megsemmisíti, a sortérbeli részt pedig invertálhatóan leképezi az oszloptérbe! Ez a teljes lineáris algebra „térképe”.",
      en: "Every matrix splits input x into x_row + x_null: it annihilates x_null and maps x_row invertibly onto C(A). The grand map of linear algebra.",
      zh: "矩阵把任意输入拆成行空间与零空间两个正交分量：零空间分量被清零，行空间分量则双射到列空间！",
      de: "Jede Matrix teilt x in x_Zeile + x_Null: x_Null wird vernichtet, x_Zeile bijektiv auf C(A) abgebildet."
    }
  },
  {
    id: "t8", code: "THM 08", pillar: "Least Squares", ch: "ch8", chRef: "CH08",
    statement: {
      hu: "Normálegyenlet & Ortogonális Projekció Tétele: x̂ akkor és csak akkor minimalizálja ‖Ax − b‖₂²-et, ha e = b − Ax̂ ⊥ C(A), azaz AᵀAx̂ = Aᵀb.",
      en: "Normal Equations & Projection Theorem: x̂ minimizes ‖Ax − b‖₂² iff the residual e = b − Ax̂ is orthogonal to C(A), i.e., AᵀAx̂ = Aᵀb.",
      zh: "正规方程与正交投影定理：x̂ 使 ‖Ax − b‖₂² 最小当且仅当残差 e = b − Ax̂ 与列空间正交，即 AᵀAx̂ = Aᵀb。",
      de: "Satz über Normalengleichungen: x̂ minimiert ‖Ax − b‖₂² genau dann, wenn e = b − Ax̂ ⊥ C(A), also AᵀAx̂ = Aᵀb."
    },
    intuition: {
      hu: "A legrövidebb távolság egy b pont és egy sík (C(A)) között a merőleges vetület! Ha QR-rel (A = QR) dolgozunk, a normálegyenlet stabilan leegyszerűsödik Rx̂ = Qᵀb alakra.",
      en: "Shortest distance from point b to plane C(A) is the perpendicular drop! Using A = QR avoids squaring condition numbers and simplifies to Rx̂ = Qᵀb.",
      zh: "点到超平面的最短距离必为垂线段！借助 A = QR 可避开 AᵀA 平方病态化，直接求解 Rx̂ = Qᵀb。",
      de: "Der kürzeste Abstand von b zu C(A) ist das Lot! Mit A = QR vereinfacht sich das stabil zu Rx̂ = Qᵀb."
    }
  },
  {
    id: "t9", code: "THM 09", pillar: "Eigenvalues", ch: "ch9", chRef: "CH09",
    statement: {
      hu: "Sajátérték- és Diagonalizációs Tétel: Különböző sajátértékekhez tartozó sajátvektorok lineárisan függetlenek; ha A = SΛS⁻¹, akkor Aᵏ = SΛᵏS⁻¹ és eᴬᵗ = Se^ΛᵗS⁻¹.",
      en: "Eigenvalue & Diagonalization Theorem: Eigenvectors of distinct eigenvalues are linearly independent; A = SΛS⁻¹ yields Aᵏ = SΛᵏS⁻¹ and eᴬᵗ = Se^ΛᵗS⁻¹.",
      zh: "特征值与对角化定理：互异特征值对应的特征向量线性无关；若 A = SΛS⁻¹，则 Aᵏ = SΛᵏS⁻¹ 且 eᴬᵗ = Se^ΛᵗS⁻¹。",
      de: "Diagonalisierungssatz: Eigenvektoren verschiedener Eigenwerte sind linear unabhängig; A = SΛS⁻¹ liefert Aᵏ = SΛᵏS⁻¹."
    },
    intuition: {
      hu: "A csatolt rekurziók és differenciálegyenletek (Fibonacci, populációk, rezonanciák) a sajátbázisban n darab független 1D-s skalárszorzássá esnek szét.",
      en: "Coupled recurrences and ODEs (Fibonacci, Markov chains, oscillations) decouple into n independent 1D scalar multiplications in the eigenbasis.",
      zh: "耦合递推关系与微分方程在特征基下完全解耦为 n 个独立的一维标量演化。",
      de: "Gekoppelte Rekursionen und DGLs entkoppeln in der Eigenbasis in n unabhängige 1D-Skalierungen."
    }
  },
  {
    id: "t10", code: "THM 10", pillar: "Spectral Theory", ch: "ch10", chRef: "CH10",
    statement: {
      hu: "Valós Spektráltétel: Minden valós szimmetrikus A = Aᵀ mátrix ortogonálisan diagonalizálható valós sajátértékekkel: A = QΛQᵀ = ∑ λᵢ qᵢqᵢᵀ.",
      en: "Real Spectral Theorem: Every real symmetric matrix A = Aᵀ is orthogonally diagonalizable with real eigenvalues: A = QΛQᵀ = ∑ λᵢ qᵢqᵢᵀ.",
      zh: "实谱定理：任意实对称矩阵 A = Aᵀ 必可正交对角化且所有特征值为实数：A = QΛQᵀ = ∑ λᵢ qᵢqᵢᵀ。",
      de: "Reeller Spektralsatz: Jede reelle symmetrische Matrix A = Aᵀ ist orthogonal diagonalisierbar mit reellen Eigenwerten: A = QΛQᵀ."
    },
    intuition: {
      hu: "A kovariancia-, Gram-, gráf-Laplace- és Hesse-mátrixok mind szimmetrikusak — a Spektráltétel biztosítja, hogy valódi merőleges főtengelyek mentén nyújtsanak, torzítás és komplex számok nélkül.",
      en: "Covariance, Gram, graph Laplacian, and Hessian matrices are all symmetric — the Spectral Theorem guarantees pure perpendicular principal axes with no complex numbers.",
      zh: "协方差矩阵、格拉姆矩阵、图拉普拉斯与海森矩阵皆对称——谱定理保证它们沿互相垂直的主轴纯伸缩。",
      de: "Kovarianz-, Gram-, Graph-Laplace- und Hesse-Matrizen sind symmetrisch — der Spektralsatz garantiert reine Hauptachsen."
    }
  },
  {
    id: "t11", code: "THM 11", pillar: "Definiteness", ch: "ch10", chRef: "CH10",
    statement: {
      hu: "Sylvester-kritérium & Tehetetlenségi tétel: A = Aᵀ pozitív definit ⟺ minden vezető főminora > 0 ⟺ minden sajátértéke > 0 ⟺ A = LLᵀ (Cholesky). Kongruencia (CᵀAC) megőrzi a pozitív/negatív/nulla sajátértékek számát.",
      en: "Sylvester's Criterion & Law of Inertia: A = Aᵀ is PD ⟺ all leading principal minors > 0 ⟺ all λᵢ > 0 ⟺ Cholesky A = LLᵀ. Congruence CᵀAC preserves inertia (n₊, n₋, n₀).",
      zh: "西尔维斯特判据与惯性定理：对称矩阵正定 ⟺ 顺序主子式全正 ⟺ 特征值全正 ⟺ 存在 Cholesky 分解；合同变换保持正负零特征值个数不变。",
      de: "Sylvester-Kriterium & Trägheitssatz: A = Aᵀ ist PD ⟺ alle führenden Hauptminoren > 0 ⟺ alle λᵢ > 0 ⟺ Cholesky LLᵀ; Kongruenz erhält die Trägheit."
    },
    intuition: {
      hu: "Az optimalizálásban (gépi tanulás konvex veszteségfüggvényei) a Hesse-mátrix pozitív definit volta garantálja a lokális minimumot, a Cholesky-felbontás pedig fele annyi művelet (⅓n³), mint az LU!",
      en: "In ML optimization, a PD Hessian guarantees a strict local minimum, and Cholesky factorization runs twice as fast (⅓n³) as general LU!",
      zh: "在机器学习优化中，海森矩阵正定保证严格局部极小值，且 Cholesky 分解仅需 ⅓n³ 运算量（比 LU 快一倍）。",
      de: "In der ML-Optimierung garantiert eine PD-Hesse ein striktes Minimum, und Cholesky ist doppelt so schnell (⅓n³) wie LU!"
    }
  },
  {
    id: "t12", code: "THM 12", pillar: "SVD & Low-Rank", ch: "ch11", chRef: "CH11",
    statement: {
      hu: "SVD létezési & Eckart–Young–Mirsky tétel: Minden A ∈ ℝᵐˣⁿ felbontható A = UΣVᵀ-re, és a legjobb k-rangú közelítés (Frobenius- és 2-es normában is) az első k szinguláris tag összege: A_k = ∑ᵢ₌₁ᵏ σᵢ uᵢvᵢᵀ.",
      en: "SVD & Eckart–Young–Mirsky Theorem: Every A ∈ ℝᵐˣⁿ has an SVD UΣVᵀ, and its best rank-k approximation in both spectral and Frobenius norms is A_k = ∑ᵢ₌₁ᵏ σᵢ uᵢvᵢᵀ.",
      zh: "SVD 存在性与 Eckart-Young-Mirsky 定理：任意矩阵都有奇异值分解 UΣVᵀ，其在谱范数与 Frobenius 范数下的最优秩-k 逼近恰好是前 k 项之和 A_k。",
      de: "SVD- & Eckart-Young-Mirsky-Satz: Jede Matrix besitzt eine SVD UΣVᵀ; die beste Rang-k-Approximation (Spektral- & Frobenius-Norm) ist A_k = ∑ᵢ₌₁ᵏ σᵢ uᵢvᵢᵀ."
    },
    intuition: {
      hu: "Ez a modern adattudomány csúcstétele: képtömörítés, ajánlórendszerek, PCA, zajtalanítás és neurális hálók alacsony rangú adaptációja (LoRA) mind az Eckart–Young tételre épül.",
      en: "The crown jewel of data science: image compression, recommender systems, PCA, denoising, and LLM LoRA compression all rest on Eckart–Young.",
      zh: "数据科学的皇冠定理：图像压缩、推荐系统、PCA、降噪与大模型低秩微调（LoRA）皆奠基于此。",
      de: "Das Kronjuwel der Data Science: Bildkompression, Empfehlungssysteme, PCA, Entstörung und LoRA beruhen auf Eckart-Young."
    }
  }
];

window.LA.myths = [
  {
    tag: "MYTH 01 • MATRICES",
    q: {
      hu: "„Ha AB = 0, akkor vagy A = 0, vagy B = 0 — és ha AB = AC (A ≠ 0), akkor B = C.”",
      en: "\"If AB = 0 then A = 0 or B = 0 — and if AB = AC (A ≠ 0), we can cancel A to get B = C.\"",
      zh: "“若 AB = 0 则必有 A = 0 或 B = 0；若 AB = AC 且 A ≠ 0，则可消去 A 得 B = C。”",
      de: "„Wenn AB = 0 ist, muss A = 0 oder B = 0 sein — und aus AB = AC (A ≠ 0) folgt B = C.“"
    },
    a: {
      hu: "<strong>HAMIS!</strong> Nemnulla szinguláris mátrixok szorzata lehet nulla: pl. A = [[1,0],[0,0]] és B = [[0,0],[0,1]] esetén AB = 0. Egyszerűsíteni csak akkor szabad, ha A <em>invertálható</em> (vagy teljes oszloprangú, így van bal inverze).",
      en: "<strong>FALSE!</strong> Two nonzero singular matrices can multiply to zero, e.g., A = [[1,0],[0,0]] and B = [[0,0],[0,1]] give AB = 0. Cancellation requires A to be <em>invertible</em> (or left-invertible).",
      zh: "<strong>错误！</strong> 两个非零奇异矩阵之积可以为零，如 [[1,0],[0,0]]·[[0,0],[0,1]] = 0。只有当 A 可逆（或列满秩存在左逆）时才能左消去。",
      de: "<strong>FALSCH!</strong> Zwei singuläre Nichtnull-Matrizen können Null ergeben, z. B. [[1,0],[0,0]]·[[0,0],[0,1]] = 0. Kürzen verlangt eine (Links-)Inverse."
    }
  },
  {
    tag: "MYTH 02 • SOLVING Ax = b",
    q: {
      hu: "„A leggyorsabb és legjobb módja az Ax = b megoldásának, ha kiszámoljuk A⁻¹-et, majd beszorozzuk b-vel.”",
      en: "\"The fastest and cleanest way to solve Ax = b in code is computing inv(A) @ b.\"",
      zh: "“写代码解 Ax = b 最好最快的方法是先求 inv(A) 再乘 b。”",
      de: "„Der schnellste Weg für Ax = b im Code ist inv(A) @ b.“"
    },
    a: {
      hu: "<strong>HAMIS!</strong> A mátrixinverz kiszámítása ~3× lassabb, rosszabb numerikus pontosságú, és ritka (sparse) mátrixoknál megsemmisíti a ritkaságot (sűrű lesz A⁻¹). Mindig <code>solve(A, b)</code> (PA = LU, Cholesky vagy QR) függvényt használj!",
      en: "<strong>FALSE!</strong> Explicit inversion is ~3× slower, less accurate numerically, and destroys sparsity (the inverse of a sparse matrix is usually dense). Always call a linear solver (PA = LU, Cholesky, or QR)!",
      zh: "<strong>错误！</strong> 显式求逆慢约 3 倍、误差更大，且会把稀疏矩阵变成稠密矩阵！永远调用 <code>solve(A, b)</code>（LU / Cholesky / QR）。",
      de: "<strong>FALSCH!</strong> Explizites Invertieren ist ~3× langsamer, ungenauer und zerstört Dünnbesetztheit. Immer <code>solve(A, b)</code> (LU/Cholesky/QR) nutzen!"
    }
  },
  {
    tag: "MYTH 03 • DETERMINANT",
    q: {
      hu: "„Ha det(A) nagyon kicsi (pl. 10⁻¹²), akkor a mátrix szinte szinguláris és rosszul kondicionált.”",
      en: "\"If det(A) is tiny (say 10⁻¹²), the matrix must be nearly singular and ill-conditioned.\"",
      zh: "“只要 det(A) 非常小（如 10⁻¹²），矩阵就一定接近奇异且病态。”",
      de: "„Wenn det(A) winzig ist (z. B. 10⁻¹²), ist die Matrix fast singulär und schlecht konditioniert.“"
    },
    a: {
      hu: "<strong>HAMIS!</strong> A 12×12-es 0.1·I₁₂ mátrix determinánsa 10⁻¹², mégis tökéletesen kondicionált (κ = 1) és triviálisan invertálható (10·I₁₂). A szingularitás közelségét a <strong>kondíciószám κ = σ_max/σ_min</strong> és a legkisebb szinguláris érték σ_min méri, nem a determináns!",
      en: "<strong>FALSE!</strong> The matrix 0.1·I₁₂ has det = 10⁻¹² yet perfect condition number κ = 1 and trivial inverse 10·I₁₂. Proximity to singularity is measured by <strong>κ = σ_max/σ_min</strong> and σ_min, never by det(A)!",
      zh: "<strong>错误！</strong> 0.1·I₁₂ 的行列式为 10⁻¹²，但条件数完美等于 1，逆为 10·I₁₂。衡量病态程度应看条件数 κ = σ_max/σ_min，而非行列式！",
      de: "<strong>FALSCH!</strong> 0.1·I₁₂ hat det = 10⁻¹², aber perfekte Kondition κ = 1. Maß für Fast-Singularität ist stets κ = σ_max/σ_min!"
    }
  },
  {
    tag: "MYTH 04 • EIGENVALUES",
    q: {
      hu: "„Ha egy mátrixnak minden eleme valós, akkor a sajátértékei is valósak, és minden invertálható mátrix diagonalizálható.”",
      en: "\"Every real matrix has real eigenvalues, and every invertible matrix is diagonalizable.\"",
      zh: "“实矩阵的特征值必为实数，且所有可逆矩阵都可对角化。”",
      de: "„Jede reelle Matrix hat reelle Eigenwerte, und jede invertierbare Matrix ist diagonalisierbar.“"
    },
    a: {
      hu: "<strong>KÉTSZERESEN HAMIS!</strong> A 90°-os forgatás [[0,−1],[1,0]] valós, mégis tisztán képzetes sajátértékei (±i) vannak (a síkban nincs változatlan irány). A [[1,1],[0,1]] nyírás invertálható, de csak 1 független sajátvektora van, így nem diagonalizálható. Valós sajátértékeket és ortogonális diagonalizálhatóságot a <em>szimmetria (A = Aᵀ)</em> garantál!",
      en: "<strong>DOUBLY FALSE!</strong> A 90° rotation [[0,−1],[1,0]] is real yet has eigenvalues ±i (no real direction stays fixed). The shear [[1,1],[0,1]] is invertible yet defective (only 1 independent eigenvector). <em>Symmetry (A = Aᵀ)</em> is what guarantees real eigenvalues and diagonalizability!",
      zh: "<strong>双重错误！</strong> 90° 旋转矩阵 [[0,−1],[1,0]] 是实矩阵但特征值为 ±i；剪切矩阵 [[1,1],[0,1]] 可逆却仅有一个独立特征向量。真正保证实特征值与正交对角化的是<strong>对称性 (A = Aᵀ)</strong>！",
      de: "<strong>DOPPELT FALSCH!</strong> Die 90°-Drehung [[0,−1],[1,0]] hat komplexe Eigenwerte ±i; die Scherung [[1,1],[0,1]] ist invertierbar, aber nicht diagonalisierbar. Erst <em>Symmetrie (A = Aᵀ)</em> garantiert beides!"
    }
  },
  {
    tag: "MYTH 05 • GRAM-SCHMIDT & RREF",
    q: {
      hu: "„Az RREF-ből kiolvasott pivot oszlopok maguk adják az A oszlopterének bázisát.”",
      en: "\"The pivot columns inside RREF(A) form a basis for the column space C(A).\"",
      zh: "“简化行阶梯形 RREF(A) 中的主元列本身就是原矩阵 A 列空间的基。”",
      de: "„Die Pivotspalten in RREF(A) bilden eine Basis des Spaltenraums C(A).“"
    },
    a: {
      hu: "<strong>HAMIS!</strong> A sorműveletek megőrzik a sortért és a nulltért (és az oszlopok közötti lineáris kapcsolatokat), de <em>megváltoztatják az oszlopteret</em>! Az RREF csak megmutatja a pivot oszlopok <strong>indexeit</strong>; a bázisvektorokat az <strong>eredeti A</strong> mátrixból kell kiolvasni.",
      en: "<strong>FALSE!</strong> Row operations preserve the row space, null space, and linear dependencies among columns, but they <em>change the column space</em>! Use RREF only to find the <strong>indices</strong> of pivot columns, then grab those columns from the <strong>original A</strong>.",
      zh: "<strong>错误！</strong> 初等行变换保持行空间、零空间与列间线性关系不变，但会<strong>改变列空间</strong>！RREF 只告诉你主元列的索引位置，必须回到<strong>原矩阵 A</strong> 中取出对应列。",
      de: "<strong>FALSCH!</strong> Zeilenumformungen verändern den Spaltenraum! RREF liefert nur die <strong>Indizes</strong> — die Basisvektoren stammen aus dem <strong>Original A</strong>."
    }
  },
  {
    tag: "MYTH 06 • SVD vs EIGEN",
    q: {
      hu: "„A szinguláris értékek egyszerűen a sajátértékek abszolút értékei: σᵢ = |λᵢ|.”",
      en: "\"Singular values are simply the absolute values of eigenvalues: σᵢ = |λᵢ|.\"",
      zh: "“奇异值不就是特征值的绝对值 σᵢ = |λᵢ| 吗？”",
      de: "„Singulärwerte sind einfach die Beträge der Eigenwerte: σᵢ = |λᵢ|.“"
    },
    a: {
      hu: "<strong>CSAK NORMÁLIS (pl. szimmetrikus) MÁTRIXOKRA IGAZ!</strong> Általános (nem szimmetrikus) mátrixnál σᵢ drasztikusan eltérhet |λᵢ|-től: pl. A = [[1, 10],[0, 1]] mindkét sajátértéke λ = 1, de legnagyobb szinguláris értéke σ₁ ≈ 10.1! Ráadásul téglalap mátrixnak sajátértéke sincs, SVD-je viszont mindig létezik.",
      en: "<strong>ONLY TRUE FOR NORMAL (e.g. symmetric) MATRICES!</strong> For non-symmetric A = [[1, 10],[0, 1]], both eigenvalues equal 1, yet σ₁ ≈ 10.1! Moreover, rectangular matrices have no eigenvalues at all, while SVD always exists.",
      zh: "<strong>仅对正规矩阵（如对称阵）成立！</strong> 例如非对称阵 [[1, 10],[0, 1]] 的两个特征值都是 1，最大奇异值却约为 10.1！而且长方形矩阵根本没有特征值，却总有 SVD。",
      de: "<strong>NUR FÜR NORMALE (z. B. symmetrische) MATRIZEN!</strong> Für [[1, 10],[0, 1]] sind beide Eigenwerte 1, doch σ₁ ≈ 10.1! Rechteckige Matrizen haben gar keine Eigenwerte, aber stets eine SVD."
    }
  }
];

window.LA.pioneers = [
  { name: "Carl Friedrich Gauss", area: "Elimination & LSQ", milestone: "Gaussian Elimination & Method of Least Squares (1809)", ch: "ch3", impact: { hu: "A lineáris egyenletrendszerek eliminációjának és a legkisebb négyzetek módszerének (Ceres pályaszámítás) megalapozója.", en: "Pioneered systematic elimination and least squares while predicting the orbit of dwarf planet Ceres.", zh: "在计算谷神星轨道时系统化高斯消元与最小二乘法。", de: "Systematisierte Elimination und Methode der kleinsten Quadrate bei der Bahnberechnung von Ceres." } },
  { name: "Wilhelm Jordan", area: "Elimination & LSQ", milestone: "Gauss–Jordan RREF & Matrix Inversion (1888)", ch: "ch4", impact: { hu: "Geodéziai mérésekhez fejlesztette tovább az eliminációt redukált sor-lépcsős alakra (RREF).", en: "Extended elimination to reduced row echelon form (RREF) for geodetic surveying computations.", zh: "在大地测量计算中将高斯消元推进到简化行阶梯形 RREF。", de: "Erweiterte die Elimination für geodätische Berechnungen zur reduzierten Zeilenstufenform (RREF)." } },
  { name: "Gabriel Cramer", area: "Determinants", milestone: "Cramer's Rule for Linear Systems (1750)", ch: "ch4", impact: { hu: "Determinánsok hányadosaként adta meg a lineáris rendszerek zárt elméleti megoldását.", en: "Published the closed-form determinant ratio formula for solving square linear systems.", zh: "以行列式比值给出线性方程组的闭式解析解。", de: "Formulierte die geschlossene Determinantenformel für quadratische lineare Systeme." } },
  { name: "Pierre-Simon Laplace", area: "Determinants", milestone: "Cofactor Expansion of Determinants (1772)", ch: "ch2", impact: { hu: "Rekurzív kofaktor-kifejtése összekapcsolta a determinánsokat a szubmátrixokkal és inverzekkel.", en: "Formulated recursive cofactor expansion linking determinants, minors, and adjugates.", zh: "提出行列式按行/列展开的拉普拉斯公式。", de: "Formulierte den rekursiven Laplace'schen Entwicklungssatz für Determinanten." } },
  { name: "Arthur Cayley", area: "Matrix Algebra", milestone: "A Memoir on the Theory of Matrices (1858)", ch: "ch1", impact: { hu: "Önálló algebrai objektumként vezette be a mátrixot, a mátrixszorzást és a Cayley–Hamilton tételt.", en: "Founded matrix algebra as an independent discipline, defining matrix products and the Cayley–Hamilton theorem.", zh: "将矩阵确立为独立代数对象，定义矩阵乘法并提出凯莱-哈密顿定理。", de: "Begründete die Matrizenalgebra als eigenständige Disziplin und den Satz von Cayley-Hamilton." } },
  { name: "James Joseph Sylvester", area: "Spectral & Inertia", milestone: "Coined 'Matrix' (1850), Law of Inertia (1852)", ch: "ch10", impact: { hu: "Megalkotta a „mátrix” szót, a pozitív definit kritériumot és a kvadratikus alakok tehetetlenségi tételét.", en: "Coined the term 'matrix' and proved the positive-definiteness criterion and Law of Inertia.", zh: "首创“矩阵”一词，证明正定性判据与二次型惯性定理。", de: "Prägte den Begriff „Matrix“ und bewies Positivitätskriterium sowie Trägheitssatz." } },
  { name: "Augustin-Louis Cauchy", area: "Vectors & Eigen", milestone: "Cauchy–Schwarz Inequality & Spectral Roots (1821–1829)", ch: "ch0", impact: { hu: "Bizonyította a valós szimmetrikus mátrixok valós sajátértékeit és a belső szorzat alapegyenlőtlenségét.", en: "Proved the inner-product inequality and showed real symmetric matrices have real eigenvalues.", zh: "证明柯西-施瓦茨不等式与实对称矩阵特征值为实数。", de: "Bewies die Cauchy-Schwarz-Ungleichung und die Realität der Eigenwerte symmetrischer Matrizen." } },
  { name: "Hermann Grassmann", area: "Vector Spaces", milestone: "Ausdehnungslehre — Abstract Vector Spaces (1844)", ch: "ch5", impact: { hu: "Megalkotta a tetszőleges n-dimenziós vektortér, lineáris függetlenség és bázis modern fogalmát.", en: "Invented modern n-dimensional vector spaces, linear independence, dimension, and exterior products.", zh: "创立抽象 n 维向量空间、线性无关与外代数的现代概念。", de: "Begründete abstrakte n-dimensionale Vektorräume, lineare Unabhängigkeit und Dimension." } },
  { name: "Jørgen Pedersen Gram", area: "Orthogonality", milestone: "Gram Matrix & Orthogonalization (1883)", ch: "ch6", impact: { hu: "A belső szorzatokból épített Gram-mátrix és ortogonalizáció névadója.", en: "Introduced the Gram matrix and systematic orthogonalization for least-squares fitting.", zh: "在最小二乘拟合中提出格拉姆矩阵与正交化思想。", de: "Führte die Gram-Matrix und systematische Orthogonalisierung ein." } },
  { name: "Erhard Schmidt", area: "Orthogonality", milestone: "Gram–Schmidt Process & Low-Rank SVD (1907)", ch: "ch6", impact: { hu: "Formalizálta a Gram–Schmidt eljárást és az integráloperátorok szinguláris felbontását.", en: "Formalized Gram–Schmidt orthogonalization and proved infinite-dimensional best low-rank approximation.", zh: "形式化格拉姆-施密特过程并奠定最佳低秩逼近理论。", de: "Formalisierte Gram-Schmidt und bewies optimale Niedrigrang-Approximation." } },
  { name: "Camille Jordan", area: "Canonical Forms", milestone: "Jordan Canonical Form (1870)", ch: "ch10", impact: { hu: "Megadta a nem diagonalizálható (defektív) mátrixok legközelebbi kanonikus blokk-alakját.", en: "Classified all square matrices over ℂ up to similarity via Jordan blocks.", zh: "给出复数域上任意方阵在相似意义下的若尔当标准型。", de: "Klassifizierte alle quadratischen Matrizen über ℂ mittels Jordan-Blöcken." } },
  { name: "Andrey Markov", area: "Markov Chains", milestone: "Markov Chains & Stochastic Matrices (1906)", ch: "ch10", impact: { hu: "Valószínűségi állapotátmeneti láncai ma a PageRank, MCMC és megerősítéses tanulás alapjai.", en: "Created stochastic transition chains powering PageRank, MCMC sampling, and reinforcement learning.", zh: "创立马尔可夫链，成为 PageRank、MCMC 采样与强化学习的基石。", de: "Schuf stochastische Übergangsketten für PageRank, MCMC und Reinforcement Learning." } },
  { name: "Oskar Perron & Georg Frobenius", area: "Spectral & Markov", milestone: "Perron–Frobenius Theorem (1907–1912)", ch: "ch10", impact: { hu: "Igazolták, hogy a pozitív/nemnegatív mátrixoknak egyedi pozitív domináns sajátértékük és sajátvektoruk van.", en: "Proved positive matrices have a unique dominant positive eigenvalue and positive eigenvector.", zh: "证明正矩阵存在唯一主正特征值与正特征向量，支撑网络中心度与经济模型。", de: "Bewiesen die Existenz eines eindeutigen positiven dominanten Eigenwerts positiver Matrizen." } },
  { name: "André-Louis Cholesky", area: "Numerical LA", milestone: "Cholesky Factorization A = LLᵀ (~1910)", ch: "ch10", impact: { hu: "Pozitív definit normálegyenletekhez tervezett kétszer gyorsabb, négyzetgyökös háromszög-felbontása ma minden ML-könyvtár alapja.", en: "Designed the 2× faster A = LLᵀ factorization for symmetric positive definite normal equations.", zh: "为对称正定正规方程设计出提速一倍的 A = LLᵀ 分解，现为所有数值库核心。", de: "Entwarf die doppelt so schnelle A = LLᵀ-Faktorisierung für SPD-Systeme." } },
  { name: "Alston Householder", area: "Numerical LA", milestone: "Householder Reflections for QR (1958)", ch: "ch6", impact: { hu: "Ortogonális tükrözései a világ legstabilabb QR- és sajátérték-algoritmusainak (LAPACK) motorjai.", en: "Orthogonal reflection matrices form the numerically rock-solid core of LAPACK QR and eigensolvers.", zh: "提出 Householder 反射变换，是 LAPACK 中 QR 分解与特征值求解的稳定核心。", de: "Householder-Reflexionen bilden den numerisch stabilen Kern moderner QR- und Eigenwertlöser." } },
  { name: "John G. F. Francis", area: "Numerical LA", milestone: "The QR Eigenvalue Algorithm (1961)", ch: "ch10", impact: { hu: "Felfedezte a ma is szabványos iteratív QR-algoritmust általános mátrixok összes sajátértékének megtalálására.", en: "Co-discovered (with Kublanovskaya) the iterative QR algorithm — the gold standard for computing eigenvalues.", zh: "与 Kublanovskaya 共同发现 QR 迭代算法，至今仍是求全部特征值的黄金标准。", de: "Entdeckte (mit Kublanovskaya) den iterativen QR-Algorithmus für Eigenwerte." } },
  { name: "Gene Golub", area: "SVD & Numerical LA", milestone: "Golub–Kahan SVD Algorithm (1965)", ch: "ch11", impact: { hu: "Gyakorlatban számíthatóvá és numerikusan golyóállóvá tette az SVD-t a modern adattudomány számára.", en: "Made the SVD practically computable and numerically rock-solid, launching modern scientific computing.", zh: "使 SVD 成为实用且高度稳定的数值算法，推动了现代数据科学爆发。", de: "Machte die SVD praktisch berechenbar und numerisch stabil — Meilenstein für Data Science." } },
  { name: "Karl Pearson & Harold Hotelling", area: "SVD & PCA", milestone: "Principal Component Analysis (1901, 1933)", ch: "ch11", impact: { hu: "Pearson geometriai legközelebbi altérként, Hotelling maximális varianciaként alkotta meg a PCA-t.", en: "Founded PCA from closest-subspace fitting (Pearson) and maximum-variance projection (Hotelling).", zh: "分别从最近子空间拟合与最大方差投影两角度奠基主成分分析 PCA。", de: "Begründeten die PCA über optimale Unterräume (Pearson) und maximale Varianz (Hotelling)." } },
  { name: "E. H. Moore & Roger Penrose", area: "Pseudoinverse", milestone: "Generalized Matrix Inverse A⁺ (1920, 1955)", ch: "ch11", impact: { hu: "Négy egyszerű axiómával definiálták minden téglalap és szinguláris mátrix egyértelmű pszeudoinverzét.", en: "Defined the unique pseudoinverse A⁺ for arbitrary rectangular and rank-deficient matrices via four axioms.", zh: "用四条简洁公理为任意长方形和亏秩矩阵定义了唯一伪逆 A⁺。", de: "Definierten die eindeutige Pseudoinverse A⁺ beliebiger Matrizen über vier Axiome." } },
  { name: "Gilbert Strang", area: "Modern Pedagogy", milestone: "Four Fundamental Subspaces Framework (1976–)", ch: "ch7", impact: { hu: "Az MIT 18.06 kurzusával és a Négy Alapvető Altér szemléletével informatikusok és mérnökök generációit tanította meg gondolkodni.", en: "Unified modern CS/engineering linear algebra around the column picture, Four Fundamental Subspaces, and SVD.", zh: "凭借 MIT 18.06 课程与“四个基本子空间”框架深刻影响了全球计算机与工程教育。", de: "Prägte mit MIT 18.06 und den Vier Fundamentalen Unterräumen Generationen von Informatikern." } }
];

window.LA.quizzes = [
  // CH00
  {
    id: "q1", chapter: "ch0",
    q: { hu: "Mi a cos θ koszinusz-hasonlóság az u = [3, 4]ᵀ és v = [−4, 3]ᵀ vektorok között?", en: "What is the cosine similarity between u = [3, 4]ᵀ and v = [−4, 3]ᵀ?", zh: "向量 u = [3, 4]ᵀ 与 v = [−4, 3]ᵀ 的余弦相似度是多少？", de: "Wie groß ist die Kosinus-Ähnlichkeit zwischen u = [3, 4]ᵀ und v = [−4, 3]ᵀ?" },
    options: { hu: ["1", "0", "−1", "0.5"], en: ["1", "0", "−1", "0.5"], zh: ["1", "0", "−1", "0.5"], de: ["1", "0", "−1", "0.5"] },
    correct: 1,
    exp: {
      hu: "uᵀv = 3·(−4) + 4·3 = 0, így cos θ = 0 — a két vektor pontosan merőleges (90°).",
      en: "uᵀv = 3·(−4) + 4·3 = 0, so cos θ = 0 — the two vectors are orthogonal (90°).",
      zh: "uᵀv = 3×(−4) + 4×3 = 0，因此余弦相似度为 0，两向量正交。",
      de: "uᵀv = 3·(−4) + 4·3 = 0, also cos θ = 0 — die Vektoren stehen senkrecht aufeinander."
    }
  },
  {
    id: "q2", chapter: "ch0",
    q: { hu: "Mennyi az x = [3, −4, 0]ᵀ vektor L₁, L₂ és L∞ normája ebben a sorrendben?", en: "What are the L₁, L₂, and L∞ norms of x = [3, −4, 0]ᵀ in order?", zh: "向量 x = [3, −4, 0]ᵀ 的 L₁、L₂、L∞ 范数依次是多少？", de: "Wie lauten L₁-, L₂- und L∞-Norm von x = [3, −4, 0]ᵀ der Reihe nach?" },
    options: { hu: ["7, 5, 4", "5, 7, 4", "7, 25, 3", "−1, 5, 4"], en: ["7, 5, 4", "5, 7, 4", "7, 25, 3", "−1, 5, 4"], zh: ["7, 5, 4", "5, 7, 4", "7, 25, 3", "−1, 5, 4"], de: ["7, 5, 4", "5, 7, 4", "7, 25, 3", "−1, 5, 4"] },
    correct: 0,
    exp: {
      hu: "‖x‖₁ = |3| + |−4| + 0 = 7; ‖x‖₂ = √(9 + 16) = 5; ‖x‖∞ = max(3, 4, 0) = 4. Mindig igaz: ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁.",
      en: "‖x‖₁ = 3 + 4 = 7; ‖x‖₂ = √(9 + 16) = 5; ‖x‖∞ = max(3, 4, 0) = 4. Always ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁.",
      zh: "‖x‖₁ = 3 + 4 = 7，‖x‖₂ = √(9+16) = 5，‖x‖∞ = max(3,4,0) = 4。",
      de: "‖x‖₁ = 3 + 4 = 7; ‖x‖₂ = √25 = 5; ‖x‖∞ = max(3, 4, 0) = 4."
    }
  },
  // CH01
  {
    id: "q3", chapter: "ch1",
    q: { hu: "Ha A mérete 4×3, B mérete 3×5, akkor mi az AB mátrix mérete, és hány rang-1 külső szorzat összegeként írható fel?", en: "If A is 4×3 and B is 3×5, what is the shape of AB and how many rank-1 outer products sum to AB?", zh: "若 A 为 4×3 矩阵、B 为 3×5 矩阵，则 AB 的尺寸是多少？它等于多少个秩-1 外积之和？", de: "Ist A (4×3) und B (3×5), welche Größe hat AB und aus wie vielen Rang-1-Außenprodukten besteht es?" },
    options: { hu: ["4×5, 3 külső szorzat", "3×3, 4 külső szorzat", "5×4, 3 külső szorzat", "Nem szorozhatók össze"], en: ["4×5, sum of 3 outer products", "3×3, sum of 4 outer products", "5×4, sum of 3 outer products", "Not compatible"], zh: ["4×5，3 个外积之和", "3×3，4 个外积之和", "5×4，3 个外积之和", "无法相乘"], de: ["4×5, Summe aus 3 Außenprodukten", "3×3, Summe aus 4 Außenprodukten", "5×4, Summe aus 3 Außenprodukten", "Nicht multiplizierbar"] },
    correct: 0,
    exp: {
      hu: "(4×3)(3×5) → 4×5. A belső k = 3 dimenzió mentén AB = a₁b₁ᵀ + a₂b₂ᵀ + a₃b₃ᵀ, azaz 3 darab 4×5-ös rang-1 mátrix összege!",
      en: "(4×3)(3×5) → 4×5. Summing over the shared index k = 3 gives AB = a₁b₁ᵀ + a₂b₂ᵀ + a₃b₃ᵀ (3 outer products).",
      zh: "(4×3)(3×5) → 4×5，按公共维度 k = 3 展开为 3 个 4×5 秩-1 外积之和。",
      de: "(4×3)(3×5) → 4×5; über den inneren Index k = 3 ergibt sich die Summe von 3 Rang-1-Außenprodukten."
    }
  },
  {
    id: "q4", chapter: "ch1",
    q: { hu: "Melyik állítás igaz az Ax mátrix-vektor szorzatra az oszlop-szemléletben?", en: "In the column picture, what is the matrix-vector product Ax?", zh: "在列视角下，矩阵向量乘积 Ax 表示什么？", de: "Was bedeutet das Matrix-Vektor-Produkt Ax in der Spaltensicht?" },
    options: {
      hu: ["Az A oszlopainak x komponenseivel súlyozott lineáris kombinációja", "Az x oszlopainak A-val súlyozott kombinációja", "Mindig skalár eredményt ad", "Az A sorainak elemi szorzata"],
      en: ["A linear combination of A's columns weighted by the entries of x", "A linear combination of x's columns", "Always a scalar", "Elementwise product of A's rows"],
      zh: "A 的各列以 x 的各分量为权重的线性组合,x 的各列以 A 为权重的组合,结果恒为标量,A 各行的逐元素乘积".split(","),
      de: ["Eine Linearkombination der Spalten von A mit den Einträgen von x als Gewichten", "Eine Kombination der Spalten von x", "Immer ein Skalar", "Komponentenweises Produkt der Zeilen von A"]
    },
    correct: 0,
    exp: {
      hu: "Ax = x₁a₁ + x₂a₂ + ⋯ + xₙaₙ — ezért Ax mindig az A oszlopterében (C(A)) landol!",
      en: "Ax = x₁a₁ + x₂a₂ + ⋯ + xₙaₙ — which is why Ax always lies in the column space C(A)!",
      zh: "Ax = x₁a₁ + ⋯ + xₙaₙ，因此 Ax 永远落在 A 的列空间 C(A) 内。",
      de: "Ax = x₁a₁ + ⋯ + xₙaₙ — daher liegt Ax stets im Spaltenraum C(A)!"
    }
  },
  // CH02
  {
    id: "q5", chapter: "ch2",
    q: { hu: "Ha A egy 3×3-as mátrix és det(A) = 5, mennyi det(2A)?", en: "If A is a 3×3 matrix with det(A) = 5, what is det(2A)?", zh: "若 3×3 矩阵 A 满足 det(A) = 5，则 det(2A) 等于多少？", de: "Ist A eine 3×3-Matrix mit det(A) = 5, wie groß ist det(2A)?" },
    options: { hu: ["10", "40", "25", "15"], en: ["10", "40", "25", "15"], zh: ["10", "40", "25", "15"], de: ["10", "40", "25", "15"] },
    correct: 1,
    exp: {
      hu: "Mivel a 2A mindhárom dimenziót (mind a 3 sort) 2-szeresére nyújtja, a 3D térfogat 2³ = 8-szorosára nő: det(2A) = 2³·5 = 40.",
      en: "Scaling all 3 rows by 2 multiplies 3D volume by 2³ = 8, so det(2A) = 2³·5 = 40.",
      zh: "3×3 矩阵整体乘 2 会把三个维度各放大 2 倍，体积放大 2³ = 8 倍，故 det(2A) = 8×5 = 40。",
      de: "Alle 3 Dimensionen werden mit 2 skaliert, das Volumen also mit 2³ = 8: det(2A) = 8·5 = 40."
    }
  },
  {
    id: "q6", chapter: "ch2",
    q: { hu: "Melyik azonosság érvényes tetszőleges kompatibilis A és B mátrixokra?", en: "Which identity holds for any compatible matrices A and B?", zh: "对任意维度兼容的矩阵 A 和 B，以下哪条恒等式成立？", de: "Welche Identität gilt für beliebige kompatible Matrizen A und B?" },
    options: { hu: ["(AB)ᵀ = AᵀBᵀ", "(AB)ᵀ = BᵀAᵀ", "det(A+B) = det(A)+det(B)", "(AᵀA)ᵀ = −AᵀA"], en: ["(AB)ᵀ = AᵀBᵀ", "(AB)ᵀ = BᵀAᵀ", "det(A+B) = det(A)+det(B)", "(AᵀA)ᵀ = −AᵀA"], zh: ["(AB)ᵀ = AᵀBᵀ", "(AB)ᵀ = BᵀAᵀ", "det(A+B) = det(A)+det(B)", "(AᵀA)ᵀ = −AᵀA"], de: ["(AB)ᵀ = AᵀBᵀ", "(AB)ᵀ = BᵀAᵀ", "det(A+B) = det(A)+det(B)", "(AᵀA)ᵀ = −AᵀA"] },
    correct: 1,
    exp: {
      hu: "Szorzat transzponálásakor megfordul a sorrend: (AB)ᵀ = BᵀAᵀ. Ebből azonnal következik, hogy (AᵀA)ᵀ = Aᵀ(Aᵀ)ᵀ = AᵀA, tehát AᵀA mindig szimmetrikus!",
      en: "Transposing reverses order: (AB)ᵀ = BᵀAᵀ. This immediately proves (AᵀA)ᵀ = AᵀA (Gram matrix is always symmetric).",
      zh: "乘积转置反转顺序 (AB)ᵀ = BᵀAᵀ，由此立得 (AᵀA)ᵀ = AᵀA 恒对称。",
      de: "Beim Transponieren kehrt sich die Reihenfolge um: (AB)ᵀ = BᵀAᵀ (woraus sofort Symmetrie von AᵀA folgt)."
    }
  },
  // CH03
  {
    id: "q7", chapter: "ch3",
    q: { hu: "Miért használunk részleges főelem-kiválasztást (partial pivoting, PA = LU) Gauss-elimináció során?", en: "Why do we use partial pivoting (PA = LU) during Gaussian elimination?", zh: "为什么在高斯消元中要使用部分主元选取（PA = LU）？", de: "Warum nutzt man bei der Gauß-Elimination Spaltenpivotisierung (PA = LU)?" },
    options: {
      hu: ["Hogy elkerüljük a 0-val vagy nagyon kicsi pivot-tal való osztást és a kerekítési hiba felrobbanását", "Mert így O(n²) lesz a komplexitás", "Hogy a mátrix szimmetrikus legyen", "Mert egyébként megváltozna a megoldáshalmaz"],
      en: ["To avoid dividing by zero or tiny pivots that amplify rounding errors", "To reduce complexity to O(n²)", "To make A symmetric", "Because elimination otherwise changes the solution set"],
      zh: ["避免除以零或极小主元导致舍入误差剧烈放大", "把复杂度降到 O(n²)", "让矩阵变成对称矩阵", "否则会改变方程组的精确解"],
      de: ["Um Division durch Null oder winzige Pivots und Rundungsfehler-Explosion zu vermeiden", "Um die Laufzeit auf O(n²) zu senken", "Um A symmetrisch zu machen", "Weil sich sonst die exakte Lösungsmenge ändert"]
    },
    correct: 0,
    exp: {
      hu: "A legnagyobb abszolút értékű oszlopelem sorának felcserélése garantálja, hogy az L szorzók |lᵢⱼ| ≤ 1 maradjanak, így az algoritmus numerikusan stabil.",
      en: "Swapping the largest-magnitude entry into the pivot position keeps all multipliers |lᵢⱼ| ≤ 1, preventing catastrophic numerical blow-up.",
      zh: "将当前列绝对值最大元素换到主元位可保证所有消元乘子 |lᵢⱼ| ≤ 1，保障数值稳定性。",
      de: "Durch Wahl des betragsgrößten Pivots bleiben alle Multiplikatoren |lᵢⱼ| ≤ 1 — numerisch stabil."
    }
  },
  {
    id: "q8", chapter: "ch3",
    q: { hu: "Egy 2×2-es rendszer sor-képe két párhuzamos, nem egybeeső egyenes. Mit jelent ez az Ax = b megoldásaira?", en: "The row picture of a 2×2 linear system consists of two distinct parallel lines. What does this imply for Ax = b?", zh: "一个 2×2 线性方程组的行图像是两条平行且不重合的直线，说明什么？", de: "Die Zeilensicht eines 2×2-Systems besteht aus zwei parallelen, getrennten Geraden. Was folgt für Ax = b?" },
    options: {
      hu: ["Nincs megoldás (ellentmondásos rendszer, b ∉ C(A))", "Végtelen sok megoldás", "Egyetlen egyedi megoldás", "A mátrix ortogonális"],
      en: ["No solution (inconsistent system, b ∉ C(A))", "Infinitely many solutions", "One unique solution", "The matrix is orthogonal"],
      zh: ["无解（矛盾方程组，b ∉ C(A)）", "无穷多解", "唯一解", "矩阵正交"],
      de: ["Keine Lösung (inkonsistentes System, b ∉ C(A))", "Unendlich viele Lösungen", "Genau eine Lösung", "Die Matrix ist orthogonal"]
    },
    correct: 0,
    exp: {
      hu: "A két egyenesnek nincs közös metszéspontja: az elimináció egy 0 = c (c ≠ 0) ellentmondáshoz vezet, b kívül esik az 1D oszloptéren.",
      en: "Parallel distinct lines never intersect: elimination produces a contradictory 0 = c (c ≠ 0) row, and b lies outside the 1D column space.",
      zh: "平行不重合的直线永不相交，消元会出现 0 = c (c ≠ 0) 矛盾行。",
      de: "Parallele getrennte Geraden schneiden sich nie: Elimination liefert 0 = c (c ≠ 0)."
    }
  },
  // CH04
  {
    id: "q9", chapter: "ch4",
    q: { hu: "Egy 3×5-ös mátrix maximális lehetséges rangja r = 3 (teljes sorrang). Milyen megoldásai lehetnek Ax = b-nek tetszőleges b ∈ ℝ³-re?", en: "A 3×5 matrix has full row rank r = 3. What can we say about solutions to Ax = b for any b ∈ ℝ³?", zh: "一个 3×5 矩阵行满秩 r = 3，对任意 b ∈ ℝ³，方程组 Ax = b 的解情况如何？", de: "Eine 3×5-Matrix hat vollen Zeilenrang r = 3. Was gilt für Ax = b für beliebiges b ∈ ℝ³?" },
    options: {
      hu: ["Mindig végtelen sok megoldás (2 szabad változó)", "Mindig pontosan 1 megoldás", "Soha nincs megoldás", "Csak b = 0-ra van megoldás"],
      en: ["Always infinitely many solutions (2 free variables)", "Always a unique solution", "Never any solution", "Only solvable for b = 0"],
      zh: ["恒有无穷多解（含 2 个自由变量）", "恒有唯一解", "永远无解", "仅当 b = 0 时有解"],
      de: ["Stets unendlich viele Lösungen (2 freie Variablen)", "Stets genau eine Lösung", "Nie eine Lösung", "Nur für b = 0 lösbar"]
    },
    correct: 0,
    exp: {
      hu: "Mivel r = m = 3, az oszloptér a teljes ℝ³ (minden b elérhető), ugyanakkor n − r = 5 − 3 = 2 szabad változó van, így mindig 2D megoldáshalmaz létezik.",
      en: "Since r = m = 3, C(A) = ℝ³ (always solvable), while n − r = 5 − 3 = 2 free variables produce a 2D infinite solution family.",
      zh: "r = m = 3 保证必有解，同时 n − r = 2 个自由变量带来无穷多解。",
      de: "Wegen r = m = 3 ist jedes b erreichbar, und n − r = 2 freie Variablen ergeben unendlich viele Lösungen."
    }
  },
  {
    id: "q10", chapter: "ch4",
    q: { hu: "Egy magas (m > n), teljes oszloprangú (r = n) mátrixnak melyik félinverze létezik?", en: "Which one-sided inverse exists for a tall (m > n) full column-rank (r = n) matrix A?", zh: "高瘦（m > n）且列满秩（r = n）的矩阵 A 存在哪种单边逆？", de: "Welche einseitige Inverse besitzt eine hohe (m > n) Spaltenvollrang-Matrix (r = n)?" },
    options: {
      hu: ["Bal inverz: A_L⁻¹ = (AᵀA)⁻¹Aᵀ", "Jobb inverz: A_R⁻¹ = Aᵀ(AAᵀ)⁻¹", "Kétoldali inverz A⁻¹", "Egyik sem"],
      en: ["Left inverse: A_L⁻¹ = (AᵀA)⁻¹Aᵀ", "Right inverse: A_R⁻¹ = Aᵀ(AAᵀ)⁻¹", "Two-sided inverse A⁻¹", "Neither"],
      zh: ["左逆：A_L⁻¹ = (AᵀA)⁻¹Aᵀ", "右逆：A_R⁻¹ = Aᵀ(AAᵀ)⁻¹", "双边逆 A⁻¹", "均不存在"],
      de: ["Linksinverse: A_L⁻¹ = (AᵀA)⁻¹Aᵀ", "Rechtsinverse: A_R⁻¹ = Aᵀ(AAᵀ)⁻¹", "Beidseitige Inverse A⁻¹", "Keine von beiden"]
    },
    correct: 0,
    exp: {
      hu: "Teljes oszloprang esetén AᵀA invertálható (n×n), így A_L⁻¹A = (AᵀA)⁻¹AᵀA = Iₙ.",
      en: "Full column rank makes n×n matrix AᵀA invertible, yielding A_L⁻¹A = (AᵀA)⁻¹AᵀA = Iₙ.",
      zh: "列满秩保证 n×n 矩阵 AᵀA 可逆，从而 (AᵀA)⁻¹AᵀA = Iₙ。",
      de: "Voller Spaltenrang macht AᵀA invertierbar, also gilt (AᵀA)⁻¹AᵀA = Iₙ."
    }
  },
  // CH05
  {
    id: "q11", chapter: "ch5",
    q: { hu: "Az alábbiak közül melyik R³-beli halmaz VALÓDI altér?", en: "Which subset of ℝ³ below is a valid vector subspace?", zh: "下列 ℝ³ 的子集中，哪一个是合法的向量子空间？", de: "Welche Teilmenge von ℝ³ ist ein echter Unterraum?" },
    options: {
      hu: ["{ [x, y, z]ᵀ : x + 2y − z = 0 }", "{ [x, y, z]ᵀ : x + 2y − z = 1 }", "{ [x, y, z]ᵀ : x ≥ 0, y ≥ 0, z ≥ 0 }", "{ [x, y, z]ᵀ : x² + y² + z² ≤ 1 }"],
      en: ["{ [x, y, z]ᵀ : x + 2y − z = 0 }", "{ [x, y, z]ᵀ : x + 2y − z = 1 }", "{ [x, y, z]ᵀ : x ≥ 0, y ≥ 0, z ≥ 0 }", "{ [x, y, z]ᵀ : x² + y² + z² ≤ 1 }"],
      zh: ["{ [x, y, z]ᵀ : x + 2y − z = 0 }", "{ [x, y, z]ᵀ : x + 2y − z = 1 }", "{ [x, y, z]ᵀ : x ≥ 0, y ≥ 0, z ≥ 0 }", "{ [x, y, z]ᵀ : x² + y² + z² ≤ 1 }"],
      de: ["{ [x, y, z]ᵀ : x + 2y − z = 0 }", "{ [x, y, z]ᵀ : x + 2y − z = 1 }", "{ [x, y, z]ᵀ : x ≥ 0, y ≥ 0, z ≥ 0 }", "{ [x, y, z]ᵀ : x² + y² + z² ≤ 1 }"]
    },
    correct: 0,
    exp: {
      hu: "Az origón átmenő homogén sík zárt minden lineáris kombinációra. A többi vagy nem tartalmazza a 0-t, vagy nem zárt negatív/nagy skalárral szorzásra.",
      en: "A homogeneous plane through the origin is closed under all linear combinations; the others fail origin inclusion or scalar closure.",
      zh: "过原点的齐次平面满足对加法和数乘封闭；其余集合要么不含原点，要么不满足数乘封闭。",
      de: "Eine homogene Ebene durch den Ursprung ist unter allen Linearkombinationen abgeschlossen."
    }
  },
  {
    id: "q12", chapter: "ch5",
    q: { hu: "Ha a B bázismátrix oszlopai b₁ = [2, 0]ᵀ és b₂ = [1, 1]ᵀ, mik az x = [5, 1]ᵀ vektor koordinátái a B bázisban ([x]_B)?", en: "For basis B with columns b₁ = [2, 0]ᵀ and b₂ = [1, 1]ᵀ, what are the coordinates [x]_B of x = [5, 1]ᵀ?", zh: "若基矩阵 B 的列为 b₁ = [2, 0]ᵀ 与 b₂ = [1, 1]ᵀ，则向量 x = [5, 1]ᵀ 在基 B 下的坐标 [x]_B 是？", de: "Für Basis B mit b₁ = [2, 0]ᵀ, b₂ = [1, 1]ᵀ: Welche Koordinaten [x]_B hat x = [5, 1]ᵀ?" },
    options: { hu: ["[2, 1]ᵀ", "[1, 2]ᵀ", "[3, 1]ᵀ", "[5, 1]ᵀ"], en: ["[2, 1]ᵀ", "[1, 2]ᵀ", "[3, 1]ᵀ", "[5, 1]ᵀ"], zh: ["[2, 1]ᵀ", "[1, 2]ᵀ", "[3, 1]ᵀ", "[5, 1]ᵀ"], de: ["[2, 1]ᵀ", "[1, 2]ᵀ", "[3, 1]ᵀ", "[5, 1]ᵀ"] },
    correct: 0,
    exp: {
      hu: "2·[2, 0]ᵀ + 1·[1, 1]ᵀ = [4+1, 0+1]ᵀ = [5, 1]ᵀ, tehát [x]_B = B⁻¹x = [2, 1]ᵀ.",
      en: "2·[2, 0]ᵀ + 1·[1, 1]ᵀ = [5, 1]ᵀ, hence [x]_B = B⁻¹x = [2, 1]ᵀ.",
      zh: "2·[2, 0]ᵀ + 1·[1, 1]ᵀ = [5, 1]ᵀ，故 [x]_B = [2, 1]ᵀ。",
      de: "2·[2, 0]ᵀ + 1·[1, 1]ᵀ = [5, 1]ᵀ, also [x]_B = [2, 1]ᵀ."
    }
  },
  // CH06
  {
    id: "q13", chapter: "ch6",
    q: { hu: "Ha Q egy négyzetes ortogonális mátrix (QᵀQ = I), mennyi ‖Qx‖₂ és mi Q⁻¹?", en: "For a square orthogonal matrix Q (QᵀQ = I), what are ‖Qx‖₂ and Q⁻¹?", zh: "若 Q 为正交方阵（QᵀQ = I），则 ‖Qx‖₂ 与 Q⁻¹ 分别是？", de: "Was gilt für ‖Qx‖₂ und Q⁻¹ bei einer quadratischen orthogonalen Matrix Q?" },
    options: { hu: ["‖x‖₂ és Qᵀ", "2‖x‖₂ és Q", "1 és −Qᵀ", "‖x‖₂ és I"], en: ["‖x‖₂ and Qᵀ", "2‖x‖₂ and Q", "1 and −Qᵀ", "‖x‖₂ and I"], zh: ["‖x‖₂ 与 Qᵀ", "2‖x‖₂ 与 Q", "1 与 −Qᵀ", "‖x‖₂ 与 I"], de: ["‖x‖₂ und Qᵀ", "2‖x‖₂ und Q", "1 und −Qᵀ", "‖x‖₂ und I"] },
    correct: 0,
    exp: {
      hu: "‖Qx‖₂² = xᵀQᵀQx = xᵀIx = ‖x‖₂², tehát Q megőrzi a hosszat, inverze pedig költségmentesen Q⁻¹ = Qᵀ.",
      en: "‖Qx‖₂² = xᵀQᵀQx = ‖x‖₂², so Q preserves Euclidean length and Q⁻¹ = Qᵀ at zero compute cost.",
      zh: "‖Qx‖₂² = xᵀQᵀQx = ‖x‖₂²，正交变换保长且 Q⁻¹ = Qᵀ。",
      de: "‖Qx‖₂² = xᵀQᵀQx = ‖x‖₂² — Q erhält Längen und Q⁻¹ = Qᵀ."
    }
  },
  {
    id: "q14", chapter: "ch6",
    q: { hu: "Mit csinál a Gram–Schmidt eljárás 2. lépése, amikor b-ből előállítja az a-ra merőleges w vektort?", en: "In Gram–Schmidt step 2, how do we obtain w orthogonal to unit vector q₁ from column a₂?", zh: "格拉姆-施密特第 2 步如何从 a₂ 减去沿单位向量 q₁ 的分量以得到正交向量 w？", de: "Wie erzeugt Schritt 2 von Gram-Schmidt den zu Einheitsvektor q₁ orthogonalen Vektor w?" },
    options: { hu: ["w = a₂ − (q₁ᵀa₂) q₁", "w = a₂ + (q₁ᵀa₂) q₁", "w = a₂ − (q₁ᵀa₂) a₂", "w = (q₁ᵀa₂) q₁"], en: ["w = a₂ − (q₁ᵀa₂) q₁", "w = a₂ + (q₁ᵀa₂) q₁", "w = a₂ − (q₁ᵀa₂) a₂", "w = (q₁ᵀa₂) q₁"], zh: ["w = a₂ − (q₁ᵀa₂) q₁", "w = a₂ + (q₁ᵀa₂) q₁", "w = a₂ − (q₁ᵀa₂) a₂", "w = (q₁ᵀa₂) q₁"], de: ["w = a₂ − (q₁ᵀa₂) q₁", "w = a₂ + (q₁ᵀa₂) q₁", "w = a₂ − (q₁ᵀa₂) a₂", "w = (q₁ᵀa₂) q₁"] },
    correct: 0,
    exp: {
      hu: "Kivonjuk a₂-ből a q₁ irányú vetületét: q₁ᵀw = q₁ᵀa₂ − (q₁ᵀa₂)(q₁ᵀq₁) = 0, majd q₂ = w/‖w‖₂-vel normálunk.",
      en: "Subtracting the projection along q₁ gives q₁ᵀw = q₁ᵀa₂ − (q₁ᵀa₂)·1 = 0, then normalize q₂ = w/‖w‖₂.",
      zh: "减去沿 q₁ 的投影即可使 q₁ᵀw = 0，随后单位化得 q₂ = w/‖w‖₂。",
      de: "Subtraktion der Projektion auf q₁ liefert q₁ᵀw = 0, danach Normierung q₂ = w/‖w‖₂."
    }
  },
  // CH07
  {
    id: "q15", chapter: "ch7",
    q: { hu: "Egy 5×8-as A mátrix rangja r = 3. Mennyi a négy alapvető altér (C(A), C(Aᵀ), N(A), N(Aᵀ)) dimenziója?", en: "A 5×8 matrix A has rank r = 3. What are the dimensions of C(A), C(Aᵀ), N(A), and N(Aᵀ)?", zh: "5×8 矩阵 A 的秩为 r = 3，其列空间、行空间、零空间与左零空间的维数依次为？", de: "Eine 5×8-Matrix hat Rang r = 3. Welche Dimensionen haben C(A), C(Aᵀ), N(A) und N(Aᵀ)?" },
    options: { hu: ["3, 3, 5, 2", "3, 5, 3, 2", "3, 3, 2, 5", "5, 8, 3, 0"], en: ["3, 3, 5, 2", "3, 5, 3, 2", "3, 3, 2, 5", "5, 8, 3, 0"], zh: ["3, 3, 5, 2", "3, 5, 3, 2", "3, 3, 2, 5", "5, 8, 3, 0"], de: ["3, 3, 5, 2", "3, 5, 3, 2", "3, 3, 2, 5", "5, 8, 3, 0"] },
    correct: 0,
    exp: {
      hu: "dim C(A) = r = 3; dim C(Aᵀ) = r = 3; dim N(A) = n − r = 8 − 3 = 5 (ℝ⁸-ben); dim N(Aᵀ) = m − r = 5 − 3 = 2 (ℝ⁵-ben).",
      en: "dim C(A) = dim C(Aᵀ) = 3; dim N(A) = 8 − 3 = 5 (in ℝ⁸); dim N(Aᵀ) = 5 − 3 = 2 (in ℝ⁵).",
      zh: "列空间和行空间维数均为 r = 3；零空间维数 n−r = 5；左零空间维数 m−r = 2。",
      de: "dim C(A) = dim C(Aᵀ) = 3; dim N(A) = 8 − 3 = 5; dim N(Aᵀ) = 5 − 3 = 2."
    }
  },
  {
    id: "q16", chapter: "ch7",
    q: { hu: "Melyik altér az oszloptér C(A) ortogonális komplementere az ℝᵐ-ben?", en: "Which subspace is the orthogonal complement of the column space C(A) in ℝᵐ?", zh: "列空间 C(A) 在 ℝᵐ 中的正交补空间是哪一个？", de: "Welcher Unterraum ist das orthogonale Komplement des Spaltenraums C(A) in ℝᵐ?" },
    options: { hu: ["A bal nulltér N(Aᵀ)", "A nulltér N(A)", "A sortér C(Aᵀ)", "Magának C(A)-nak a tükörképe"], en: ["The left null space N(Aᵀ)", "The null space N(A)", "The row space C(Aᵀ)", "C(A) itself"], zh: ["左零空间 N(Aᵀ)", "零空间 N(A)", "行空间 C(Aᵀ)", "C(A) 本身"], de: ["Der Linksnullraum N(Aᵀ)", "Der Nullraum N(A)", "Der Zeilenraum C(Aᵀ)", "C(A) selbst"] },
    correct: 0,
    exp: {
      hu: "y ∈ N(Aᵀ) ⟺ Aᵀy = 0 ⟺ y merőleges A minden oszlopára ⟺ y ⊥ C(A). Így a legkisebb-négyzetes hiba e = b − Ax̂ mindig N(Aᵀ)-ben van!",
      en: "y ∈ N(Aᵀ) ⟺ Aᵀy = 0 ⟺ y is perpendicular to every column of A ⟺ y ⊥ C(A). That's why least-squares residuals live in N(Aᵀ)!",
      zh: "Aᵀy = 0 意味着 y 与 A 的每一列都垂直，即 N(Aᵀ) = C(A)⊥；最小二乘残差正位于左零空间中！",
      de: "Aᵀy = 0 bedeutet y senkrecht auf jeder Spalte von A, also N(Aᵀ) = C(A)⊥!"
    }
  },
  // CH08
  {
    id: "q17", chapter: "ch8",
    q: { hu: "Mely két tulajdonság jellemez egy P ortogonális projekciós mátrixot?", en: "Which two algebraic properties characterize an orthogonal projection matrix P?", zh: "正交投影矩阵 P 由哪两条代数性质唯一刻画？", de: "Welche zwei Eigenschaften charakterisieren eine orthogonale Projektionsmatrix P?" },
    options: { hu: ["P² = P és Pᵀ = P", "P² = I és Pᵀ = −P", "det(P) = 1 és P⁻¹ = Pᵀ", "P² = 0 és tr(P) = 0"], en: ["P² = P and Pᵀ = P", "P² = I and Pᵀ = −P", "det(P) = 1 and P⁻¹ = Pᵀ", "P² = 0 and tr(P) = 0"], zh: ["P² = P 且 Pᵀ = P", "P² = I 且 Pᵀ = −P", "det(P) = 1 且 P⁻¹ = Pᵀ", "P² = 0 且 tr(P) = 0"], de: ["P² = P und Pᵀ = P", "P² = I und Pᵀ = −P", "det(P) = 1 und P⁻¹ = Pᵀ", "P² = 0 und tr(P) = 0"] },
    correct: 0,
    exp: {
      hu: "Kétszer vetíteni ugyanaz, mint egyszer (idempotens: P² = P), az ortogonalitást pedig a szimmetria (Pᵀ = P) garantálja.",
      en: "Projecting twice changes nothing (idempotent: P² = P), and symmetry (Pᵀ = P) ensures the projection is orthogonal.",
      zh: "投影两次等于投影一次（幂等 P² = P），对称性（Pᵀ = P）保证投影方向与子空间正交。",
      de: "Zweimal projizieren ändert nichts (P² = P), und Symmetrie (Pᵀ = P) sichert Orthogonalität."
    }
  },
  {
    id: "q18", chapter: "ch8",
    q: { hu: "A = QR felbontással hogyan egyszerűsödik le az AᵀAx̂ = Aᵀb normálegyenlet?", en: "When A = QR (full column rank), how do the normal equations AᵀAx̂ = Aᵀb simplify?", zh: "利用 A = QR 分解，正规方程 AᵀAx̂ = Aᵀb 可化简为？", de: "Wie vereinfachen sich die Normalengleichungen AᵀAx̂ = Aᵀb mithilfe von A = QR?" },
    options: { hu: ["Rx̂ = Qᵀb", "Qx̂ = Rᵀb", "RᵀRx̂ = b", "x̂ = QRb"], en: ["Rx̂ = Qᵀb", "Qx̂ = Rᵀb", "RᵀRx̂ = b", "x̂ = QRb"], zh: ["Rx̂ = Qᵀb", "Qx̂ = Rᵀb", "RᵀRx̂ = b", "x̂ = QRb"], de: ["Rx̂ = Qᵀb", "Qx̂ = Rᵀb", "RᵀRx̂ = b", "x̂ = QRb"] },
    correct: 0,
    exp: {
      hu: "Rᵀ(QᵀQ)Rx̂ = RᵀQᵀb ⇒ RᵀRx̂ = RᵀQᵀb ⇒ Rᵀ invertálható, így Rx̂ = Qᵀb — egy gyors, stabil visszahelyettesítés AᵀA képzése nélkül!",
      en: "Rᵀ(QᵀQ)Rx̂ = RᵀQᵀb ⇒ cancel invertible Rᵀ ⇒ Rx̂ = Qᵀb — solved by fast, stable back substitution without forming AᵀA!",
      zh: "因 QᵀQ = I 且 Rᵀ 可逆，两边消去 Rᵀ 即得上三角方程 Rx̂ = Qᵀb，数值远比 AᵀA 稳定！",
      de: "Da QᵀQ = I und Rᵀ invertierbar ist, folgt sofort Rx̂ = Qᵀb — stabil per Rückwärtseinsetzen lösbar!"
    }
  },
  // CH09
  {
    id: "q19", chapter: "ch9",
    q: { hu: "Egy 2×2-es mátrix nyoma tr(A) = 7 és determinánsa det(A) = 10. Mik a sajátértékei?", en: "A 2×2 matrix has trace tr(A) = 7 and determinant det(A) = 10. What are its eigenvalues?", zh: "某 2×2 矩阵的迹 tr(A) = 7，行列式 det(A) = 10，它的两个特征值是？", de: "Eine 2×2-Matrix hat Spur 7 und Determinante 10. Wie lauten ihre Eigenwerte?" },
    options: { hu: ["5 és 2", "7 és 10", "3 és 4", "−5 és −2"], en: ["5 and 2", "7 and 10", "3 and 4", "−5 and −2"], zh: ["5 与 2", "7 与 10", "3 与 4", "−5 与 −2"], de: ["5 und 2", "7 und 10", "3 und 4", "−5 und −2"] },
    correct: 0,
    exp: {
      hu: "λ₁ + λ₂ = tr(A) = 7 és λ₁λ₂ = det(A) = 10 ⇒ (λ − 5)(λ − 2) = 0 ⇒ λ₁ = 5, λ₂ = 2.",
      en: "λ₁ + λ₂ = tr(A) = 7 and λ₁λ₂ = det(A) = 10 ⇒ eigenvalues are 5 and 2.",
      zh: "λ₁ + λ₂ = 7 且 λ₁λ₂ = 10，解得特征值为 5 与 2。",
      de: "λ₁ + λ₂ = 7 und λ₁λ₂ = 10 liefern unmittelbar die Eigenwerte 5 und 2."
    }
  },
  {
    id: "q20", chapter: "ch9",
    q: { hu: "Ha As = λs, mi az A³ + 2I mátrix sajátértéke ugyanehhez az s sajátvektorhoz?", en: "If As = λs, what is the eigenvalue of A³ + 2I for the same eigenvector s?", zh: "若 As = λs，则矩阵 A³ + 2I 对应同一特征向量 s 的特征值是？", de: "Gilt As = λs, welchen Eigenwert besitzt A³ + 2I für denselben Eigenvektor s?" },
    options: { hu: ["λ³ + 2", "3λ + 2", "(λ + 2)³", "λ³"], en: ["λ³ + 2", "3λ + 2", "(λ + 2)³", "λ³"], zh: ["λ³ + 2", "3λ + 2", "(λ + 2)³", "λ³"], de: ["λ³ + 2", "3λ + 2", "(λ + 2)³", "λ³"] },
    correct: 0,
    exp: {
      hu: "(A³ + 2I)s = A³s + 2Is = λ³s + 2s = (λ³ + 2)s. Minden mátrixpolinom p(A) sajátértéke p(λ)!",
      en: "(A³ + 2I)s = λ³s + 2s = (λ³ + 2)s. In general, polynomial p(A) has eigenvalue p(λ) with the same eigenvector!",
      zh: "(A³ + 2I)s = λ³s + 2s = (λ³ + 2)s，任意矩阵多项式 p(A) 的特征值均为 p(λ)。",
      de: "(A³ + 2I)s = λ³s + 2s = (λ³ + 2)s — für jedes Polynom p(A) gilt Eigenwert p(λ)!"
    }
  },
  // CH10
  {
    id: "q21", chapter: "ch10",
    q: { hu: "Melyik 2×2-es szimmetrikus mátrix POZITÍV DEFINIT?", en: "Which 2×2 symmetric matrix is POSITIVE DEFINITE?", zh: "下列哪个 2×2 对称矩阵是正定矩阵？", de: "Welche 2×2-symmetrische Matrix ist POSITIV DEFINIT?" },
    options: {
      hu: ["[[4, 2], [2, 3]]", "[[1, 3], [3, 1]]", "[[2, 2], [2, 2]]", "[[−2, 0], [0, 5]]"],
      en: ["[[4, 2], [2, 3]]", "[[1, 3], [3, 1]]", "[[2, 2], [2, 2]]", "[[−2, 0], [0, 5]]"],
      zh: ["[[4, 2], [2, 3]]", "[[1, 3], [3, 1]]", "[[2, 2], [2, 2]]", "[[−2, 0], [0, 5]]"],
      de: ["[[4, 2], [2, 3]]", "[[1, 3], [3, 1]]", "[[2, 2], [2, 2]]", "[[−2, 0], [0, 5]]"]
    },
    correct: 0,
    exp: {
      hu: "Sylvester-teszt: [[4,2],[2,3]] első vezető főminora 4 > 0, determinánsa 4·3 − 2² = 8 > 0! A többi determinánsa −8, 0, illetve −10.",
      en: "Sylvester's criterion: [[4,2],[2,3]] has leading minors 4 > 0 and 4·3 − 4 = 8 > 0! The others have determinants −8, 0, and −10.",
      zh: "西尔维斯特判据：[[4,2],[2,3]] 的顺序主子式为 4 > 0 和 12−4 = 8 > 0，故严格正定。",
      de: "Sylvester-Test: führende Hauptminoren von [[4,2],[2,3]] sind 4 > 0 und 12 − 4 = 8 > 0!"
    }
  },
  {
    id: "q22", chapter: "ch10",
    q: { hu: "Melyik sajátértékhez konvergál a Hatvány-iteráció (Power Iteration: vₖ₊₁ = Avₖ / ‖Avₖ‖)?", en: "Which eigenvalue does Power Iteration (vₖ₊₁ = Avₖ / ‖Avₖ‖) converge to?", zh: "幂迭代法（vₖ₊₁ = Avₖ / ‖Avₖ‖）收敛到哪一个特征值？", de: "Gegen welchen Eigenwert konvergiert die Potenziteration (vₖ₊₁ = Avₖ / ‖Avₖ‖)?" },
    options: {
      hu: ["A legnagyobb abszolút értékű (domináns) sajátértékhez |λ₁|", "A legkisebb sajátértékhez", "A sajátértékek átlagához", "Mindig 0-hoz"],
      en: ["The dominant eigenvalue with largest magnitude |λ₁|", "The smallest eigenvalue", "The average of all eigenvalues", "Always to 0"],
      zh: ["绝对值最大的主特征值 |λ₁|", "最小特征值", "所有特征值的均值", "恒收敛至 0"],
      de: ["Gegen den betragsgrößten (dominanten) Eigenwert |λ₁|", "Gegen den kleinsten Eigenwert", "Gegen den Mittelwert", "Immer gegen 0"]
    },
    correct: 0,
    exp: {
      hu: "Aᵏv₀ = ∑ cᵢ λᵢᵏ sᵢ-ben a legnagyobb |λ₁|ᵏ komponens exponenciálisan elnyomja a többit (|λ₂/λ₁|ᵏ → 0) — pont így számolja ki a Google a PageRank-et!",
      en: "In Aᵏv₀ = ∑ cᵢ λᵢᵏ sᵢ, the largest |λ₁|ᵏ term dominates exponentially at rate |λ₂/λ₁|ᵏ — the exact engine of PageRank!",
      zh: "在 Aᵏv₀ 展开中，最大 |λ₁|ᵏ 项以指数速率压倒其余项——这正是 PageRank 的计算引擎。",
      de: "In Aᵏv₀ dominiert |λ₁|ᵏ exponentiell mit Rate |λ₂/λ₁|ᵏ — das Grundprinzip von PageRank!"
    }
  },
  // CH11
  {
    id: "q23", chapter: "ch11",
    q: { hu: "Az A = UΣVᵀ SVD-ben mely három egymást követő geometriai lépésből áll az Ax transzformáció?", en: "In the SVD A = UΣVᵀ, what are the three sequential geometric actions applied to x?", zh: "在 SVD 分解 A = UΣVᵀ 中，Ax 对向量 x 依次施加了哪三种几何操作？", de: "Aus welchen drei geometrischen Schritten besteht Ax laut SVD A = UΣVᵀ?" },
    options: {
      hu: ["1) Forgatás/tükrözés (Vᵀ) → 2) Tengelymenti nyújtás (Σ) → 3) Forgatás/tükrözés (U)", "1) Nyírás → 2) Eltolás → 3) Skálázás", "1) Skálázás → 2) Invertálás → 3) Transzponálás", "1) Projekció → 2) Differenciálás → 3) Forgatás"],
      en: ["1) Rotate/reflect (Vᵀ) → 2) Stretch along axes (Σ) → 3) Rotate/reflect (U)", "1) Shear → 2) Translate → 3) Scale", "1) Scale → 2) Invert → 3) Transpose", "1) Project → 2) Differentiate → 3) Rotate"],
      zh: ["1) 正交旋转/反射 Vᵀ → 2) 沿坐标轴伸缩 Σ → 3) 正交旋转/反射 U", "1) 剪切 → 2) 平移 → 3) 缩放", "1) 缩放 → 2) 求逆 → 3) 转置", "1) 投影 → 2) 微分 → 3) 旋转"],
      de: ["1) Drehen/Spiegeln (Vᵀ) → 2) Achsenskalierung (Σ) → 3) Drehen/Spiegeln (U)", "1) Scherung → 2) Translation → 3) Skalierung", "1) Skalieren → 2) Invertieren → 3) Transponieren", "1) Projektion → 2) Ableiten → 3) Drehen"]
    },
    correct: 0,
    exp: {
      hu: "Mivel Vᵀ és U ortogonálisak, Σ pedig diagonális, BÁRMELY mátrix szétbontható tiszta forgatás–nyújtás–forgatás hármasra!",
      en: "Because Vᵀ and U are orthogonal and Σ is diagonal, EVERY linear transformation is pure rotate → stretch → rotate!",
      zh: "因为 Vᵀ 与 U 正交、Σ 为对角阵，任何矩阵变换都等价于旋转 → 轴向伸缩 → 旋转！",
      de: "Da Vᵀ und U orthogonal sind und Σ diagonal ist, ist JEDE lineare Abbildung Drehung → Streckung → Drehung!"
    }
  },
  {
    id: "q24", chapter: "ch11",
    q: { hu: "Egy központosított adatmátrix X₀ szinguláris értékei σ₁ = 6, σ₂ = 2, σ₃ = 0. A teljes variancia hány százalékát magyarázza az 1. főkomponens (PC1)?", en: "A centered data matrix X₀ has singular values σ₁ = 6, σ₂ = 2, σ₃ = 0. What percentage of total variance is explained by PC1?", zh: "中心化数据矩阵 X₀ 的奇异值为 σ₁ = 6, σ₂ = 2, σ₃ = 0，第一主成分 PC1 解释了多少比例的总方差？", de: "Eine zentrierte Datenmatrix X₀ hat Singulärwerte σ₁ = 6, σ₂ = 2, σ₃ = 0. Wie viel Prozent der Varianz erklärt PC1?" },
    options: { hu: ["90% (36 / 40)", "75% (6 / 8)", "60% (6 / 10)", "50%"], en: ["90% (36 / 40)", "75% (6 / 8)", "60% (6 / 10)", "50%"], zh: ["90% (36 / 40)", "75% (6 / 8)", "60% (6 / 10)", "50%"], de: ["90% (36 / 40)", "75% (6 / 8)", "60% (6 / 10)", "50%"] },
    correct: 0,
    exp: {
      hu: "A variancia a szinguláris értékek NÉGYZETÉVEL arányos (λᵢ ∝ σᵢ²)! Így σ₁² / (σ₁² + σ₂² + σ₃²) = 36 / (36 + 4 + 0) = 36/40 = 90%.",
      en: "Variance is proportional to SQUARED singular values (λᵢ ∝ σᵢ²)! Thus 36 / (36 + 4 + 0) = 36/40 = 90%.",
      zh: "方差与奇异值的平方 σᵢ² 成正比！因此 PC1 方差占比为 36 / (36 + 4 + 0) = 90%。",
      de: "Die Varianz ist proportional zu den QUADRATEN σᵢ²! Also 36 / (36 + 4 + 0) = 90%."
    }
  }
];
