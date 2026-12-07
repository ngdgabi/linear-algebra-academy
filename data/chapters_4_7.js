window.LA = window.LA || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.LA.chapters.push(
  // =========================================================================
  // CH 04: Rank, RREF Canonical Forms & Matrix Inverses
  // =========================================================================
  {
    id: "ch4", num: "04", part: "p2", tagColor: "sky",
    sourceBadge: { hu: "II. Rész • Rang, RREF & Inverzek", en: "Part II • Rank, RREF & Inverses", zh: "第二部分 • 秩、RREF 与逆矩阵", de: "Teil II • Rang, RREF & Inverse" },
    shortTitle: { hu: "Rang, RREF & Mátrixinverzek", en: "Rank, RREF & Matrix Inverses", zh: "秩、RREF 与逆矩阵", de: "Rang, RREF & Matrixinverse" },
    title: { hu: "04. Rang, RREF kanonikus alakok és mátrixinverzek", en: "04. Rank, RREF Canonical Forms & Matrix Inverses", zh: "04. 矩阵的秩、RREF 规范形与逆矩阵", de: "04. Rang, RREF-Normalformen & Matrixinverse" },
    lead: {
      hu: "A mátrix alakja (m × n) és rangja (r) együttesen mindent elárul az Ax = b megoldhatóságáról. Teljes oszloprang, teljes sorrang, bal/jobb inverz és Gauss–Jordan invertálás.",
      en: "How shape (m × n) and rank (r) completely classify every linear system: RREF canonical structure, Gauss–Jordan inversion, and left/right inverses.",
      zh: "矩阵形状 (m × n) 与秩 (r) 如何完整分类一切线性方程组？掌握 RREF 规范形、高斯-若尔当求逆以及左逆/右逆。",
      de: "Wie Format (m × n) und Rang (r) jedes lineare System klassifizieren: RREF-Struktur, Gauß-Jordan-Inversion und Links-/Rechtsinverse."
    },
    sections: [
      {
        id: "ch4-s1", num: "4.1",
        title: { hu: "RREF és a rang 4 kanonikus esete", en: "RREF & the 4 Canonical Rank Cases", zh: "RREF 与秩的四种规范情形", de: "RREF & die 4 kanonischen Rang-Fälle" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>redukált sor-lépcsős alak (RREF)</strong> minden mátrixhoz <em>egyértelmű</em>: minden nemnulla sor <code>1</code>-essel (pivottal) kezdődik, és minden pivot oszlopában minden más elem <code>0</code>. A pivotok száma maga a <strong>rang (r)</strong>.</p>",
              en: "<p>Every matrix has a <em>unique</em> <strong>Reduced Row Echelon Form (RREF)</strong>: each nonzero row starts with a leading <code>1</code> (pivot), and every other entry in a pivot column is <code>0</code>. The count of pivots is the <strong>rank (r)</strong>.</p>",
              zh: "<p>任意矩阵都有<strong>唯一的简化行阶梯形 (RREF)</strong>：每个非零行首元为 <code>1</code>（主元），且主元列其余元素全为 <code>0</code>。主元个数即为<strong>秩 (r)</strong>。</p>",
              de: "<p>Jede Matrix hat eine <em>eindeutige</em> <strong>reduzierte Zeilenstufenform (RREF)</strong>: Jede Nichtnullzeile beginnt mit einer führenden <code>1</code> (Pivot), alle übrigen Einträge dieser Spalte sind <code>0</code>. Die Anzahl der Pivots ist der <strong>Rang (r)</strong>.</p>"
            }
          },
          {
            type: "table",
            headers: {
              hu: ["Eset", "Alak & Rang", "RREF szerkezet", "Ax = b megoldásai", "Inverz"],
              en: ["Case", "Shape & Rank", "RREF Structure", "Solutions to Ax = b", "Inverse"],
              zh: ["类别", "形状与秩", "RREF 结构", "Ax = b 解的情况", "逆矩阵"],
              de: ["Fall", "Format & Rang", "RREF-Struktur", "Lösungen von Ax = b", "Inverse"]
            },
            rows: {
              hu: [
                ["Négyzetes teljes rang", "r = m = n", "[ I ]", "Mindig pontosan 1 megoldás", "Kétoldali A⁻¹"],
                ["Teljes oszloprang (magas)", "r = n &lt; m", "[ I ; 0 ]", "0 vagy 1 megoldás (túlhatározott)", "Bal inverz (AᵀA)⁻¹Aᵀ"],
                ["Teljes sorrang (széles)", "r = m &lt; n", "[ I | F ]", "Mindig ∞ sok megoldás (n−m szabad)", "Jobb inverz Aᵀ(AAᵀ)⁻¹"],
                ["Ranghiányos (általános)", "r &lt; m, r &lt; n", "[ I F ; 0 0 ]", "0 vagy ∞ sok megoldás", "Csak pszeudoinverz A⁺"]
              ],
              en: [
                ["Square Full Rank", "r = m = n", "[ I ]", "Always exactly 1 unique solution", "Two-sided A⁻¹"],
                ["Full Column Rank (Tall)", "r = n &lt; m", "[ I ; 0 ]", "0 or 1 solution (overdetermined)", "Left inverse (AᵀA)⁻¹Aᵀ"],
                ["Full Row Rank (Wide)", "r = m &lt; n", "[ I | F ]", "Always ∞ solutions (n−m free vars)", "Right inverse Aᵀ(AAᵀ)⁻¹"],
                ["Rank-Deficient", "r &lt; m, r &lt; n", "[ I F ; 0 0 ]", "0 or ∞ solutions", "Pseudoinverse A⁺ only"]
              ],
              zh: [
                ["满秩方阵", "r = m = n", "[ I ]", "恒有唯一解", "双边逆 A⁻¹"],
                ["列满秩（高瘦）", "r = n &lt; m", "[ I ; 0 ]", "0 个或 1 个解（超定）", "左逆 (AᵀA)⁻¹Aᵀ"],
                ["行满秩（矮胖）", "r = m &lt; n", "[ I | F ]", "恒有无穷多解（n−m 自由元）", "右逆 Aᵀ(AAᵀ)⁻¹"],
                ["亏秩（一般）", "r &lt; m, r &lt; n", "[ I F ; 0 0 ]", "无解或无穷多解", "仅伪逆 A⁺"]
              ],
              de: [
                ["Quadratisch Vollrang", "r = m = n", "[ I ]", "Stets genau 1 Lösung", "Beidseitige A⁻¹"],
                ["Spaltenvollrang (hoch)", "r = n &lt; m", "[ I ; 0 ]", "0 oder 1 Lösung (überbestimmt)", "Linksinverse (AᵀA)⁻¹Aᵀ"],
                ["Zeilenvollrang (breit)", "r = m &lt; n", "[ I | F ]", "Stets ∞ Lösungen (n−m frei)", "Rechtsinverse Aᵀ(AAᵀ)⁻¹"],
                ["Rangdefizient", "r &lt; m, r &lt; n", "[ I F ; 0 0 ]", "0 oder ∞ Lösungen", "Nur Pseudoinverse A⁺"]
              ]
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 165" width="100%" style="max-width:640px;">
              <rect x="20" y="22" width="130" height="120" rx="10" fill="rgba(45,212,191,0.12)" stroke="#2dd4bf" stroke-width="1.6"/>
              <text x="85" y="45" text-anchor="middle" fill="#2dd4bf" font-size="12" font-weight="700">r = m = n</text>
              <text x="85" y="88" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="22" font-weight="800">[ I ]</text>
              <text x="85" y="128" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">1 sol • A⁻¹</text>

              <rect x="174" y="22" width="130" height="120" rx="10" fill="rgba(129,140,248,0.12)" stroke="#818cf8" stroke-width="1.6"/>
              <text x="239" y="45" text-anchor="middle" fill="#818cf8" font-size="12" font-weight="700">r = n &lt; m</text>
              <text x="239" y="80" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="16" font-weight="800">[ I ]</text>
              <text x="239" y="102" text-anchor="middle" fill="currentColor" opacity="0.55" font-family="monospace" font-size="16">[ 0 ]</text>
              <text x="239" y="128" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">0 or 1 • Left inv</text>

              <rect x="328" y="22" width="136" height="120" rx="10" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" stroke-width="1.6"/>
              <text x="396" y="45" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">r = m &lt; n</text>
              <text x="396" y="88" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="18" font-weight="800">[ I | F ]</text>
              <text x="396" y="128" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">∞ sol • Right inv</text>

              <rect x="488" y="22" width="132" height="120" rx="10" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="1.6"/>
              <text x="554" y="45" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">r &lt; m, r &lt; n</text>
              <text x="554" y="80" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="16" font-weight="800">[ I | F ]</text>
              <text x="554" y="102" text-anchor="middle" fill="currentColor" opacity="0.55" font-family="monospace" font-size="16">[ 0 | 0 ]</text>
              <text x="554" y="128" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11">0 or ∞ • A⁺ only</text>
            </svg>`,
            caption: {
              hu: "A négy kanonikus RREF blokk-struktúra (oszlopcserék erejéig) minden mátrixra.",
              en: "The four canonical RREF block structures (up to column permutation) covering every matrix in linear algebra.",
              zh: "覆盖一切矩阵的四种 RREF 规范分块结构（允许列重排）。",
              de: "Die vier kanonischen RREF-Blockstrukturen (bis auf Spaltentausch) für jede beliebige Matrix."
            }
          }
        ]
      },
      {
        id: "ch4-s2", num: "4.2",
        title: { hu: "Gauss–Jordan invertálás, félinverzek és kondíciószám", en: "Gauss–Jordan Inversion, One-Sided Inverses & Conditioning", zh: "高斯-若尔当求逆、单边逆与条件数", de: "Gauß-Jordan-Inversion, Einseitige Inverse & Kondition" },
        blocks: [
          {
            type: "formula",
            formula: "[ A | I ]  —(row ops)→  [ I | A⁻¹ ]      |      κ₂(A) = ‖A‖₂ ‖A⁻¹‖₂ = σ_max / σ_min",
            caption: {
              hu: "A bal oldal I-vé alakítása ugyanazzal az E = A⁻¹ sor-műveletsorozattal automatikusan megtermeli A⁻¹-et a jobb oldalon.",
              en: "Reducing the left block to I applies E = A⁻¹ to both blocks, producing A⁻¹ on the right.",
              zh: "对增广矩阵 [A | I] 施以相同行变换，当左侧化为 I 时右侧自动变为 A⁻¹。",
              de: "Umformung des linken Blocks zu I wendet E = A⁻¹ auf beide Blöcke an und liefert rechts A⁻¹."
            }
          },
          { type: "simulator", simId: "rrefInverseLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 05: Vector Spaces, Subspaces, Span, Basis & Change of Basis
  // =========================================================================
  {
    id: "ch5", num: "05", part: "p3", tagColor: "emerald",
    sourceBadge: { hu: "III. Rész • Vektorterek & Bázis", en: "Part III • Vector Spaces & Basis", zh: "第三部分 • 向量空间与基", de: "Teil III • Vektorräume & Basis" },
    shortTitle: { hu: "Alterek, Span, Bázis & Bázisváltás", en: "Subspaces, Span, Basis & Coordinates", zh: "子空间、张成、基与基变换", de: "Unterräume, Spann, Basis & Wechsel" },
    title: { hu: "05. Vektorterek, alterek, függetlenség, bázis és bázisváltás", en: "05. Vector Spaces, Subspaces, Independence, Basis & Change of Basis", zh: "05. 向量空间、子空间、线性无关、基与基变换", de: "05. Vektorräume, Unterräume, Basis & Basiswechsel" },
    lead: {
      hu: "A lineáris algebra geometriai nyelve: miért szabad csak egyetlen koordinátarendszer helyett a feladathoz legjobban illő bázist választani?",
      en: "The geometric language of linear algebra: subspaces, span, linear independence, dimension, and translating coordinates and matrices between bases.",
      zh: "线性代数的几何语言：子空间、张成、线性无关、维数，以及如何在不同坐标系（基）间转换向量与算子。",
      de: "Die geometrische Sprache der linearen Algebra: Unterräume, Spann, Unabhängigkeit, Dimension und Koordinatenwechsel."
    },
    sections: [
      {
        id: "ch5-s1", num: "5.1",
        title: { hu: "Altér, generált tér (Span), függetlenség és bázis", en: "Subspaces, Span, Independence & Basis", zh: "子空间、张成、线性无关与基", de: "Unterraum, Spann, Unabhängigkeit & Basis" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Egy <strong>bázis</strong> pontosan a „minimális, redundanciamentes építőkészlet” egy altérhez: két feltételt teljesít egyszerre — <strong>(1) generálja</strong> az egész teret (elég vektor van benne), és <strong>(2) lineárisan független</strong> (nincs benne felesleges vektor). Ha egy <code>V</code> tér dimenziója <code>k</code>, akkor <em>bármely</em> <code>k</code> független vektor benne automatikusan bázis!</p>",
              en: "<p>A <strong>basis</strong> is the exact redundancy-free building kit for a subspace: it simultaneously <strong>(1) spans</strong> the whole space (enough vectors) and is <strong>(2) linearly independent</strong> (no wasted vectors). In a <code>k</code>-dimensional space, <em>any</em> <code>k</code> independent vectors automatically form a basis!</p>",
              zh: "<p><strong>基（Basis）</strong>是子空间的“无冗余最小构件集”，同时满足两个条件：<strong>(1) 能张成整个空间</strong>（向量足够多）且 <strong>(2) 线性无关</strong>（没有多余向量）。在 <code>k</code> 维空间中，任意 <code>k</code> 个线性无关向量必构成一组基。</p>",
              de: "<p>Eine <strong>Basis</strong> ist der redundanzfreie Baukasten eines Unterraums: Sie <strong>(1) erzeugt</strong> den gesamten Raum und ist <strong>(2) linear unabhängig</strong>. In einem <code>k</code>-dimensionalen Raum bilden beliebige <code>k</code> unabhängige Vektoren automatisch eine Basis!</p>"
            }
          },
          {
            type: "formula",
            formula: "x = B [x]_B   ⟺   [x]_B = B⁻¹ x      |      [T]_B = B⁻¹ A B",
            caption: {
              hu: "Bázistranszformáció: B oszlopai az új bázisvektorok. Az A leképezés az új bázisban B⁻¹AB alakú (hasonlósági transzformáció).",
              en: "Change of basis: columns of B are the new basis vectors. Operator A becomes B⁻¹AB in the new basis (similarity transform).",
              zh: "基变换公式：B 的各列为新基向量；线性算子 A 在新基下的矩阵表示为 B⁻¹AB（相似变换）。",
              de: "Basiswechsel: Die Spalten von B sind die neuen Basisvektoren; der Operator A wird in Basis B zu B⁻¹AB."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 190" width="100%" style="max-width:640px;">
              <rect x="26" y="28" width="175" height="62" rx="12" fill="rgba(129,140,248,0.14)" stroke="#818cf8" stroke-width="1.6"/>
              <text x="113" y="54" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="700">Standard Basis (E)</text>
              <text x="113" y="74" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">x  —— A ——▶  Ax</text>

              <rect x="438" y="28" width="175" height="62" rx="12" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" stroke-width="1.6"/>
              <text x="525" y="54" text-anchor="middle" fill="#2dd4bf" font-size="13" font-weight="700">Standard Output</text>
              <text x="525" y="74" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">y = Ax</text>

              <rect x="26" y="118" width="175" height="58" rx="12" fill="rgba(251,191,36,0.13)" stroke="#fbbf24" stroke-width="1.6"/>
              <text x="113" y="143" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">Custom Basis (B)</text>
              <text x="113" y="162" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">[x]_B = B⁻¹x</text>

              <rect x="438" y="118" width="175" height="58" rx="12" fill="rgba(192,132,252,0.13)" stroke="#c084fc" stroke-width="1.6"/>
              <text x="525" y="143" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="700">Output in Basis B</text>
              <text x="525" y="162" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">[y]_B = (B⁻¹AB)[x]_B</text>

              <line x1="204" y1="59" x2="432" y2="59" stroke="#818cf8" stroke-width="2.2"/>
              <text x="320" y="51" text-anchor="middle" fill="#818cf8" font-size="12" font-weight="700">A</text>

              <line x1="204" y1="147" x2="432" y2="147" stroke="#fbbf24" stroke-width="2.2"/>
              <text x="320" y="139" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">B⁻¹ A B</text>

              <line x1="113" y1="116" x2="113" y2="93" stroke="currentColor" opacity="0.6" stroke-width="1.8"/>
              <text x="90" y="109" fill="currentColor" font-size="11.5" font-family="monospace">B ↑</text>
              <line x1="525" y1="93" x2="525" y2="116" stroke="currentColor" opacity="0.6" stroke-width="1.8"/>
              <text x="536" y="109" fill="currentColor" font-size="11.5" font-family="monospace">↓ B⁻¹</text>
            </svg>`,
            caption: {
              hu: "Kommutatív bázisváltási diagram: egy saját- vagy Fourier-bázisba való átlépés (B⁻¹) bonyolult műveleteket egyszerű diagonális szorzássá tesz.",
              en: "Commutative change-of-basis diagram: translating into an eigenbasis or Fourier basis turns complex operators into trivial diagonal scaling.",
              zh: "基变换交换图：切换至特征基或傅里叶基可将复杂算子化简为纯粹的对角缩放。",
              de: "Kommutatives Basiswechsel-Diagramm: Der Wechsel in eine Eigen- oder Fourier-Basis macht Operatoren diagonal."
            }
          },
          { type: "simulator", simId: "basisChangeLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 06: Orthogonality, Rotations, Gram-Schmidt & QR
  // =========================================================================
  {
    id: "ch6", num: "06", part: "p3", tagColor: "gold",
    sourceBadge: { hu: "III. Rész • Ortogonalitás & QR", en: "Part III • Orthogonality & QR", zh: "第三部分 • 正交性与 QR 分解", de: "Teil III • Orthogonalität & QR" },
    shortTitle: { hu: "Ortogonalitás, Gram–Schmidt & QR", en: "Orthogonality, Gram–Schmidt & QR", zh: "正交性、格拉姆-施密特与 QR", de: "Orthogonalität, Gram-Schmidt & QR" },
    title: { hu: "06. Ortogonalitás, forgatások, Gram–Schmidt és QR-felbontás", en: "06. Orthogonality, Rotations, Gram–Schmidt & QR Decomposition", zh: "06. 正交性、旋转变换、格拉姆-施密特与 QR 分解", de: "06. Orthogonalität, Rotationen, Gram-Schmidt & QR-Zerlegung" },
    lead: {
      hu: "Miért a numerikus lineáris algebra álma az ortonormált Q mátrix? Hossz- és szögmegőrzés, Modified Gram–Schmidt, Householder-tükrözés és A = QR.",
      en: "Why orthonormal matrices Q are the dream of numerical linear algebra: length preservation, Q⁻¹ = Qᵀ, Modified Gram–Schmidt, and A = QR.",
      zh: "为何标准正交矩阵 Q 是数值线性代数的理想工具？保长保角、Q⁻¹ = Qᵀ、改进格拉姆-施密特与 A = QR 分解。",
      de: "Warum orthonormale Matrizen Q das Ideal der Numerik sind: Längenerhalt, Q⁻¹ = Qᵀ, MGS und A = QR."
    },
    sections: [
      {
        id: "ch6-s1", num: "6.1",
        title: { hu: "Ortonormált bázisok és az A = QR faktorizáció", en: "Orthonormal Bases & the A = QR Factorization", zh: "标准正交基与 A = QR 分解", de: "Orthonormalbasen & A = QR-Faktorisierung" },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Ha egy bázis vektorai páronként merőlegesek és egységnyi hosszúak (<code>qᵢᵀqⱼ = δᵢⱼ</code>), akkor a <code>Q = [q₁, …, qₙ]</code> mátrixra <code>QᵀQ = I</code>. Ilyenkor a koordináták kiszámításához <strong>nem kell inverzet számolni</strong>: <code>c = Qᵀx</code> egyszerű skaláris szorzat!</p><p>A <strong>Gram–Schmidt eljárás</strong> bármely lineárisan független <code>a₁, …, aₙ</code> oszlopsorozatból fokozatosan levonja az eddigi irányokra eső vetületeket, így megkapjuk <code>A = Q R</code>-t, ahol <code>R = QᵀA</code> felső háromszög.</p>",
              en: "<p>When basis vectors are pairwise perpendicular and unit-length (<code>qᵢᵀqⱼ = δᵢⱼ</code>), stacking them into <code>Q</code> satisfies <code>QᵀQ = I</code>. Finding coordinates needs <strong>zero matrix inversion</strong>: simply compute <code>c = Qᵀx</code>!</p><p>The <strong>Gram–Schmidt process</strong> takes independent columns <code>a₁, …, aₙ</code>, successively strips off projections onto prior directions, and produces <code>A = QR</code> with upper-triangular <code>R = QᵀA</code>.</p>",
              zh: "<p>当基向量两两垂直且长度为 1（<code>qᵢᵀqⱼ = δᵢⱼ</code>）时，矩阵 <code>Q</code> 满足 <code>QᵀQ = I</code>，求坐标<strong>完全无需矩阵求逆</strong>：只需一次内积 <code>c = Qᵀx</code>！</p><p><strong>格拉姆-施密特过程</strong>逐步扣除每个列向量在已有正交方向上的投影，得到 <code>A = QR</code>（其中 <code>R = QᵀA</code> 为上三角矩阵）。</p>",
              de: "<p>Sind Basisvektoren paarweise senkrecht und normiert (<code>QᵀQ = I</code>), benötigen Koordinaten <strong>keine Matrixinversion</strong>: einfach <code>c = Qᵀx</code>!</p><p>Das <strong>Gram-Schmidt-Verfahren</strong> zieht schrittweise Projektionen auf frühere Richtungen ab und liefert <code>A = QR</code> mit oberem Dreieck <code>R = QᵀA</code>.</p>"
            }
          },
          {
            type: "formula",
            formula: "wₖ = aₖ − ∑ⱼ₌₁ᵏ⁻¹ (qⱼᵀ aₖ) qⱼ ,   qₖ = wₖ / ‖wₖ‖₂   ⇒   A = Q R   (R = Qᵀ A)",
            caption: {
              hu: "Gram–Schmidt algoritmus és az A = QR felbontás. Numerikusan a módosított verzió (MGS) vagy a Householder-tükrözés őrzi meg gépi pontossággal az ortogonalitást.",
              en: "Gram–Schmidt orthogonalization yielding A = QR. In numerical software, Modified Gram–Schmidt or Householder reflections preserve machine-precision orthogonality.",
              zh: "格拉姆-施密特正交化与 A = QR 分解；工程数值库采用改进版 MGS 或 Householder 反射保持机器精度正交性。",
              de: "Gram-Schmidt-Orthogonalisierung für A = QR; numerisch sichern MGS oder Householder-Reflexionen volle Maschinengenauigkeit."
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 200" width="100%" style="max-width:640px;">
              <g transform="translate(80,165)">
                <line x1="-20" y1="0" x2="210" y2="0" stroke="currentColor" opacity="0.25"/>
                <line x1="0" y1="20" x2="0" y2="-140" stroke="currentColor" opacity="0.25"/>
                <line x1="0" y1="0" x2="170" y2="-30" stroke="#818cf8" stroke-width="2.6"/>
                <line x1="0" y1="0" x2="105" y2="-115" stroke="#fbbf24" stroke-width="2.6"/>
                <line x1="0" y1="0" x2="122" y2="-21.5" stroke="#2dd4bf" stroke-width="3" opacity="0.65"/>
                <line x1="122" y1="-21.5" x2="105" y2="-115" stroke="#2dd4bf" stroke-width="2.5" stroke-dasharray="5 3"/>
                <text x="176" y="-26" fill="#818cf8" font-size="12" font-weight="700">a₁ (∥ q₁)</text>
                <text x="112" y="-118" fill="#fbbf24" font-size="12" font-weight="700">a₂</text>
                <text x="64" y="-3" fill="#2dd4bf" font-size="11">proj(a₂ on q₁)</text>
                <text x="122" y="-68" fill="#2dd4bf" font-size="12" font-weight="700">w₂ ⊥ q₁</text>
              </g>
              <text x="330" y="102" text-anchor="middle" fill="#fbbf24" font-size="16" font-weight="800">Normalize →</text>
              <g transform="translate(455,155)">
                <circle cx="0" cy="0" r="78" fill="none" stroke="currentColor" opacity="0.18" stroke-dasharray="4 4"/>
                <line x1="0" y1="0" x2="77" y2="-13.5" stroke="#818cf8" stroke-width="3"/>
                <line x1="0" y1="0" x2="-13.5" y2="-77" stroke="#2dd4bf" stroke-width="3"/>
                <path d="M 16,-3 L 13,-19 L -3,-16" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
                <text x="86" y="-10" fill="#818cf8" font-size="12.5" font-weight="700">q₁ (‖q₁‖=1)</text>
                <text x="-8" y="-86" fill="#2dd4bf" font-size="12.5" font-weight="700">q₂ (‖q₂‖=1)</text>
                <text x="0" y="34" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11.5">QᵀQ = I • 90° Unit Frame</text>
              </g>
            </svg>`,
            caption: {
              hu: "Gram–Schmidt geometriája: a₂-ből levonjuk a q₁-re eső árnyékát, megkapva a szigorúan merőleges w₂ komponenst, majd egységnyire normáljuk.",
              en: "Geometry of Gram–Schmidt: strip away a₂'s shadow along q₁ to isolate perpendicular w₂, then scale both to unit length.",
              zh: "格拉姆-施密特几何过程：从 a₂ 中减去沿 q₁ 的投影分量得到严格垂直的 w₂，再单位化得到正交标架。",
              de: "Geometrie von Gram-Schmidt: Schatten von a₂ auf q₁ abziehen liefert senkrechtes w₂, anschließend auf Länge 1 normieren."
            }
          },
          { type: "simulator", simId: "gramSchmidtLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CH 07: The Four Fundamental Subspaces & Rank-Nullity
  // =========================================================================
  {
    id: "ch7", num: "07", part: "p3", tagColor: "violet",
    sourceBadge: { hu: "III. Rész • A 4 Alapvető Altér", en: "Part III • Four Fundamental Subspaces", zh: "第三部分 • 四个基本子空间", de: "Teil III • Vier Fundamentale Unterräume" },
    shortTitle: { hu: "A 4 Alapvető Altér & Rang–Nullitás", en: "4 Fundamental Subspaces & Rank–Nullity", zh: "四个基本子空间与秩-零化度", de: "4 Unterräume & Rang-Nullität" },
    title: { hu: "07. A négy alapvető altér, ortogonális komplementerek és Rang–Nullitás", en: "07. The Four Fundamental Subspaces, Orthogonal Complements & Rank–Nullity", zh: "07. 四个基本子空间、正交补与秩-零化度定理", de: "07. Die Vier Fundamentalen Unterräume & der Rangsatz" },
    lead: {
      hu: "A lineáris algebra „világtérképe”: hogyan bont fel minden m × n-es mátrix két-két merőleges altérre a bemeneti ℝⁿ és kimeneti ℝᵐ teret?",
      en: "The grand roadmap of linear algebra: how every m × n matrix splits input ℝⁿ and output ℝᵐ into two pairs of orthogonal complements.",
      zh: "线性代数的全局地图：任意 m × n 矩阵如何将输入空间 ℝⁿ 与输出空间 ℝᵐ 各自正交拆分为两个互补子空间？",
      de: "Die große Landkarte der linearen Algebra: wie jede m × n-Matrix ℝⁿ und ℝᵐ in je zwei orthogonale Komplemente zerlegt."
    },
    sections: [
      {
        id: "ch7-s1", num: "7.1",
        title: { hu: "A nagy kép: C(Aᵀ) ⊥ N(A) és C(A) ⊥ N(Aᵀ)", en: "The Grand Picture: C(Aᵀ) ⊥ N(A) and C(A) ⊥ N(Aᵀ)", zh: "全局图景：行空间⊥零空间 与 列空间⊥左零空间", de: "Das große Bild: C(Aᵀ) ⊥ N(A) und C(A) ⊥ N(Aᵀ)" },
        blocks: [
          {
            type: "svg",
            svg: `<svg viewBox="0 0 640 235" width="100%" style="max-width:640px;">
              <text x="150" y="22" text-anchor="middle" fill="#818cf8" font-size="13.5" font-weight="800">INPUT SPACE  ℝⁿ</text>
              <text x="490" y="22" text-anchor="middle" fill="#2dd4bf" font-size="13.5" font-weight="800">OUTPUT SPACE  ℝᵐ</text>

              <polygon points="48,48 252,48 252,115 48,115" fill="rgba(129,140,248,0.16)" stroke="#818cf8" stroke-width="2"/>
              <text x="150" y="76" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="700">Row Space  C(Aᵀ)</text>
              <text x="150" y="96" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">dim = r</text>

              <polygon points="48,115 252,115 252,186 48,186" fill="rgba(251,191,36,0.13)" stroke="#fbbf24" stroke-width="2"/>
              <text x="150" y="146" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">Null Space  N(A)</text>
              <text x="150" y="166" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">dim = n − r</text>

              <text x="27" y="120" text-anchor="middle" fill="currentColor" font-size="14" font-weight="800">⊥</text>

              <polygon points="388,48 592,48 592,115 388,115" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="2"/>
              <text x="490" y="76" text-anchor="middle" fill="#2dd4bf" font-size="13" font-weight="700">Column Space  C(A)</text>
              <text x="490" y="96" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">dim = r</text>

              <polygon points="388,115 592,115 592,186 388,186" fill="rgba(251,113,133,0.13)" stroke="#fb7185" stroke-width="2"/>
              <text x="490" y="146" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="700">Left Null Space  N(Aᵀ)</text>
              <text x="490" y="166" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="12">dim = m − r</text>

              <text x="613" y="120" text-anchor="middle" fill="currentColor" font-size="14" font-weight="800">⊥</text>

              <line x1="256" y1="81" x2="382" y2="81" stroke="#2dd4bf" stroke-width="2.6"/>
              <text x="320" y="71" text-anchor="middle" fill="#2dd4bf" font-size="11.5" font-weight="700">A: 1-to-1 &amp; onto</text>
              <text x="320" y="96" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5">x_row ↦ b = Ax_row</text>

              <line x1="256" y1="150" x2="384" y2="118" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3"/>
              <text x="320" y="152" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">A x_null = 0</text>
              <circle cx="388" cy="115" r="5" fill="#fbbf24"/>
              <text x="320" y="218" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="11.5">Rank–Nullity: r + (n − r) = n   |   r + (m − r) = m   |   Complete solution: x = x_p + x_n</text>
            </svg>`,
            caption: {
              hu: "A Lineáris Algebra Alaptétele: minden mátrix bijekció a sortér C(Aᵀ) és az oszloptér C(A) között, miközben a nullteret N(A) a 0 pontba küldi.",
              en: "The Fundamental Theorem of Linear Algebra: every matrix acts as an invertible map from row space C(Aᵀ) onto column space C(A), collapsing N(A) to 0.",
              zh: "线性代数基本定理全景图：矩阵是行空间到列空间的满射双射，同时将零空间压缩至原点 0。",
              de: "Fundamentalsatz der Linearen Algebra: A bildet den Zeilenraum bijektiv auf den Spaltenraum ab und vernichtet N(A)."
            }
          },
          {
            type: "formula",
            formula: "x = x_p + x_n   (x_n ∈ N(A))     |     dim C(Aᵀ) + dim N(A) = n     |     dim C(A) + dim N(Aᵀ) = m",
            caption: {
              hu: "Az Ax = b általános megoldása egy partikuláris megoldás (x_p) és a teljes nulltér (x_n ∈ N(A)) összege.",
              en: "The complete solution to Ax = b is one particular solution x_p plus every vector x_n in the null space N(A).",
              zh: "Ax = b 的通解等于一个特解 x_p 加上齐次零空间 N(A) 中的任意向量 x_n。",
              de: "Die allgemeine Lösung von Ax = b ist eine partikuläre Lösung x_p plus der gesamte Nullraum N(A)."
            }
          },
          { type: "simulator", simId: "fourSpacesLab" }
        ]
      }
    ]
  }
);
