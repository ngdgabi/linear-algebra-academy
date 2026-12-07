# Linear Algebra Academy

An interactive, zero-dependency, offline-ready **4-language (`HU / EN / 中文 / DE`)** web study platform for Linear Algebra in Computer Science, Machine Learning, and Data Science.

**Live Site (GitHub Pages):** https://ngdgabi.github.io/linear-algebra-academy/

## Highlights
- **12 Chapters across 4 Parts:**
  1. **Part I — Numerical Foundations (`00–02`):** Vectors, Dot Products & `L₁/L₂/L∞` Norms • Matrices & 4 Views of Multiplication • Transposes, Gram Matrix & Determinants
  2. **Part II — Algebraic View (`03–04`):** Linear Systems, Row vs. Column Picture & `PA = LU` • Rank, RREF Canonical Forms & Matrix Inverses
  3. **Part III — Geometric View (`05–08`):** Subspaces, Span, Basis & Change of Basis • Orthogonality, Gram–Schmidt & QR • Four Fundamental Subspaces & Rank–Nullity • Projections & Least Squares Regression
  4. **Part IV — Advanced Topics (`09–11`):** Eigenvalues, Diagonalization & Matrix Powers • Symmetric, Positive Definite (`LLᵀ`), Markov / PageRank & Numerical Eigensolvers • Singular Value Decomposition (SVD), PCA & Pseudoinverse (`A⁺`)
- **12 Original Inline SVG Diagrams** (one per chapter)
- **12 Live HTML5 Canvas Interactive Labs** (dark/light theme reactive, HiDPI crisp)
- **40 Quadrilingual Glossary Terms** with formulas & common traps
- **12 Core Theorems**, **6 Debunked Misconceptions**, and **20 Pioneers**
- **24 Mastery Quiz Questions** (2 per chapter) with instant feedback & saved progress (`localStorage`)
- **Zero external dependencies** — pure vanilla HTML, CSS, and JavaScript.

## Run Locally
Double-click `Start_Linear_Algebra_Academy.command` (macOS, port `4224`), or run:
```bash
python3 -m http.server 4224
```
Then open http://localhost:4224/

## Originality & License
All prose, numerical examples, SVG diagrams, and HTML5 Canvas simulators in this repository are **100% independently authored** and released under the **MIT License**. This project is **not** a translation or reproduction of any copyrighted textbook. Recommended companion reading includes Gilbert Strang (*Introduction to Linear Algebra*, MIT 18.06), Stephen Boyd & Lieven Vandenberghe (*VMLS*), Manoj Thulasidas (*Linear Algebra for Computer Science*), and 3Blue1Brown (*Essence of Linear Algebra*).
