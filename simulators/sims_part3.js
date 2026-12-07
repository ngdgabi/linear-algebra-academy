window.LA = window.LA || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

// =========================================================================
// LAB 9: Interactive Least Squares & Linear Regression (Click-to-Add Points)
// =========================================================================
window.LA.simulators.leastSquaresLab = {
  category: "spaces_proj", chapter: "ch8",
  title: { hu: "Legkisebb Négyzetek & Lineáris Regresszió (Kattints a rajzvászonra!)", en: "Interactive Least Squares & Linear Regression (Click Canvas!)", zh: "最小二乘与线性回归实验室（点击画布加点！）", de: "Kleinste Quadrate & Lineare Regression (Klicke aufs Canvas!)" },
  desc: {
    hu: "Kattints a rajzvászonra új adatpontok hozzáadásához! A normálegyenlet (AᵀAx̂ = Aᵀb) élőben kiszámítja az optimális egyenest, a reziduálisokat (e), SSE-t, R²-et és ellenőrzi Aᵀe = 0-t.",
    en: "Click anywhere on the canvas to add noisy data points. Watch the normal equations AᵀAx̂ = Aᵀb solve the optimal fit with live residuals e, SSE, R², and orthogonality check Aᵀe = 0.",
    zh: "点击画布任意位置添加样本点！实时利用正规方程求解最优拟合直线，可视化残差 e、SSE、R² 并验证 Aᵀe = 0！",
    de: "Klicke auf die Zeichenfläche, um Datenpunkte hinzuzufügen! Sieh live die optimale Gerade via AᵀAx̂ = Aᵀb, Residuen e, SSE, R² und Aᵀe = 0."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    let pts = [[1, 1.3], [2, 2.2], [3, 2.6], [4, 3.9], [5, 4.3], [6, 5.2], [7, 5.5], [8, 6.4]];
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Modell", en: "Model", zh: "模型", de: "Modell" })}</label>
          <select id="ls_deg">
            <option value="1">${L({ hu: "Lineáris: y = w₀ + w₁x", en: "Linear: y = w₀ + w₁x", zh: "线性: y = w₀ + w₁x", de: "Linear: y = w₀ + w₁x" })}</option>
            <option value="2">${L({ hu: "Kvadratikus: y = w₀ + w₁x + w₂x²", en: "Quadratic: y = w₀ + w₁x + w₂x²", zh: "二次: y = w₀ + w₁x + w₂x²", de: "Quadratisch: y = w₀ + w₁x + w₂x²" })}</option>
          </select>
        </div>
        <div class="ctrl"><label>${L({ hu: "Műveletek", en: "Actions", zh: "操作", de: "Aktionen" })}</label>
          <div class="btn-row">
            <button class="ghost-btn small" id="ls_outlier">${L({ hu: "+ Kiugró pont", en: "+ Add Outlier", zh: "+ 添加离群点", de: "+ Ausreißer" })}</button>
            <button class="ghost-btn small" id="ls_reset">${L({ hu: "Alaphelyzet", en: "Reset Points", zh: "重置数据", de: "Zurücksetzen" })}</button>
          </div>
        </div>
      </div>
      <canvas class="sim-canvas" id="ls_cv" height="310" style="cursor:crosshair;"></canvas>
      <div class="metric-grid" id="ls_m"></div>
    `;
    const cv = el.querySelector("#ls_cv"), mEl = el.querySelector("#ls_m"), degEl = el.querySelector("#ls_deg");
    const W = 680, H = 310, padL = 44, padB = 34, padT = 18, padR = 18;
    const xMax = 10, yMax = 8;
    const toPx = (x) => padL + (x / xMax) * (W - padL - padR);
    const toPy = (y) => H - padB - (y / yMax) * (H - padT - padB);

    function solveSmall(A, b) {
      const n = A.length;
      const M = A.map((r, i) => r.slice().concat([b[i]]));
      for (let col = 0; col < n; col++) {
        let piv = col;
        for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
        [M[col], M[piv]] = [M[piv], M[col]];
        const pv = M[col][col];
        if (Math.abs(pv) < 1e-10) return Array(n).fill(0);
        for (let c = col; c <= n; c++) M[col][c] /= pv;
        for (let r = 0; r < n; r++) {
          if (r === col) continue;
          const f = M[r][col];
          for (let c = col; c <= n; c++) M[r][c] -= f * M[col][c];
        }
      }
      return M.map((r) => r[n]);
    }

    function draw() {
      const deg = +degEl.value;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let gx = 0; gx <= xMax; gx++) {
        const px = toPx(gx); ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, H - padB); ctx.stroke();
      }
      for (let gy = 0; gy <= yMax; gy++) {
        const py = toPy(gy); ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(W - padR, py); ctx.stroke();
      }
      ctx.strokeStyle = c.axis; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();

      // Build design matrix X and solve X^T X w = X^T y
      const cols = deg + 1;
      const XtX = Array.from({ length: cols }, () => Array(cols).fill(0));
      const Xty = Array(cols).fill(0);
      pts.forEach(([x, y]) => {
        const row = deg === 1 ? [1, x] : [1, x, x * x];
        for (let i = 0; i < cols; i++) {
          Xty[i] += row[i] * y;
          for (let j = 0; j < cols; j++) XtX[i][j] += row[i] * row[j];
        }
      });
      const w = solveSmall(XtX, Xty);
      const pred = (x) => (deg === 1 ? w[0] + w[1] * x : w[0] + w[1] * x + w[2] * x * x);

      // Residuals & SSE
      const meanY = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      let sse = 0, sst = 0, orthCheck = 0;
      pts.forEach(([x, y]) => {
        const yh = pred(x), e = y - yh;
        sse += e * e; sst += (y - meanY) * (y - meanY);
        orthCheck += x * e;
        ctx.strokeStyle = c.rose; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(toPx(x), toPy(y)); ctx.lineTo(toPx(x), toPy(yh)); ctx.stroke();
        ctx.setLineDash([]);
      });

      // Fitted curve
      ctx.strokeStyle = c.teal; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const x = (i / 100) * xMax, py = toPy(pred(x));
        if (i === 0) ctx.moveTo(toPx(x), py); else ctx.lineTo(toPx(x), py);
      }
      ctx.stroke();

      // Points
      pts.forEach(([x, y]) => {
        ctx.fillStyle = c.gold;
        ctx.beginPath(); ctx.arc(toPx(x), toPy(y), 5.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = c.bg; ctx.lineWidth = 1.5; ctx.stroke();
      });

      const r2 = sst > 1e-9 ? Math.max(0, 1 - sse / sst) : 1;
      const eq = deg === 1
        ? `ŷ = ${U.fmt(w[0],2)} + ${U.fmt(w[1],2)}x`
        : `ŷ = ${U.fmt(w[0],2)} + ${U.fmt(w[1],2)}x + ${U.fmt(w[2],2)}x²`;
      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${L({ hu: "Optimális modell", en: "Fitted Model", zh: "拟合模型", de: "Optimales Modell" })}</div><div class="metric-value" style="font-size:13.5px;">${eq}</div></div>
        <div class="metric-card"><div class="metric-label">SSE = ‖e‖₂²</div><div class="metric-value">${U.fmt(sse, 3)}</div></div>
        <div class="metric-card"><div class="metric-label">R² (Explained)</div><div class="metric-value">${U.fmt(r2 * 100, 1)}%</div></div>
        <div class="metric-card"><div class="metric-label">|xᵀe| (Aᵀe = 0)</div><div class="metric-value">${Math.abs(orthCheck) < 1e-6 ? "0.0000 ✓" : U.fmt(orthCheck, 4)}</div></div>
      `;
    }

    cv.addEventListener("click", (ev) => {
      const rect = cv.getBoundingClientRect();
      const sx = (ev.clientX - rect.left) * (W / rect.width);
      const sy = (ev.clientY - rect.top) * (H / rect.height);
      const x = ((sx - padL) / (W - padL - padR)) * xMax;
      const y = ((H - padB - sy) / (H - padT - padB)) * yMax;
      if (x >= 0 && x <= xMax && y >= 0 && y <= yMax) { pts.push([x, y]); draw(); }
    });
    el.querySelector("#ls_outlier").addEventListener("click", () => { pts.push([8.8, 1.1]); draw(); });
    el.querySelector("#ls_reset").addEventListener("click", () => {
      pts = [[1, 1.3], [2, 2.2], [3, 2.6], [4, 3.9], [5, 4.3], [6, 5.2], [7, 5.5], [8, 6.4]];
      draw();
    });
    degEl.addEventListener("change", draw);
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 10: Eigenvalue & Eigenvector Ray Lab (2x2)
// =========================================================================
window.LA.simulators.eigenTransformLab = {
  category: "eigen_svd", chapter: "ch9",
  title: { hu: "Sajátérték & Sajátvektor-sugár (As = λs) Labor", en: "Eigenvalues, Unit Circle & Eigenvector Rays Lab", zh: "特征值、单位圆映射与特征向量射线实验室", de: "Eigenwerte, Einheitskreis & Eigenvektor-Strahlen-Labor" },
  desc: {
    hu: "Forgasd a tesztvektor x szögét: amikor x pontosan egybeesik Ax irányával, rátaláltál egy valódi sajátvektorra! Próbáld ki a Szimmetrikus, Nyírás (defektív), Forgatás (komplex) és Fibonacci mátrixokat!",
    en: "Rotate probe vector x around the unit circle: whenever Ax aligns perfectly with x, you've hit an eigenvector! Compare Symmetric, Shear (defective), Rotation (complex λ), and Fibonacci presets.",
    zh: "绕单位圆旋转探测向量 x：当 Ax 与 x 精确共线时，就找到了特征向量！对比对称阵、剪切阵（不可对角化）、旋转阵（复特征值）与斐波那契矩阵。",
    de: "Drehe Testvektor x am Einheitskreis: Sobald Ax genau auf x liegt, hast du einen Eigenvektor gefunden! Vergleiche Symmetrisch, Scherung, Rotation und Fibonacci."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    const presets = {
      sym: { name: "Symmetric [[2, 1], [1, 2]]", m: [2, 1, 1, 2] },
      fib: { name: "Fibonacci [[1, 1], [1, 0]]", m: [1, 1, 1, 0] },
      shear: { name: "Shear (Defective) [[1, 1.5], [0, 1]]", m: [1, 1.5, 0, 1] },
      rot: { name: "Rotation 90° (Complex ±i) [[0, -1], [1, 0]]", m: [0, -1, 1, 0] },
      proj: { name: "Projection [[0.8, 0.4], [0.4, 0.2]]", m: [0.8, 0.4, 0.4, 0.2] }
    };
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Mátrix preset", en: "Matrix Preset", zh: "矩阵预设", de: "Matrix-Preset" })}</label>
          <select id="eg_pre">${Object.entries(presets).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("")}</select>
        </div>
        <div class="ctrl"><label>${L({ hu: "Tesztvektor szög θ", en: "Probe Angle θ", zh: "探测角 θ", de: "Testwinkel θ" })}: <span id="eg_thv">45°</span></label>
          <input id="eg_th" type="range" min="0" max="360" step="1" value="45">
        </div>
      </div>
      <canvas class="sim-canvas" id="eg_cv" height="315"></canvas>
      <div class="metric-grid" id="eg_m"></div>
    `;
    const cv = el.querySelector("#eg_cv"), mEl = el.querySelector("#eg_m");
    const preEl = el.querySelector("#eg_pre"), thEl = el.querySelector("#eg_th");

    function eigen2x2(a, b, c, d) {
      const tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
      if (disc < -1e-6) return { complex: true, re: tr / 2, im: Math.sqrt(-disc) / 2, vecs: [] };
      const sq = Math.sqrt(Math.max(0, disc));
      const l1 = (tr + sq) / 2, l2 = (tr - sq) / 2;
      const getVec = (lam) => {
        if (Math.abs(b) > 1e-6) { const n = Math.hypot(b, lam - a); return [b / n, (lam - a) / n]; }
        if (Math.abs(c) > 1e-6) { const n = Math.hypot(lam - d, c); return [(lam - d) / n, c / n]; }
        return Math.abs(a - lam) < 1e-6 ? [1, 0] : [0, 1];
      };
      const v1 = getVec(l1), v2 = getVec(l2);
      const defective = Math.abs(l1 - l2) < 1e-5 && (Math.abs(b) > 1e-5 || Math.abs(c) > 1e-5);
      return { complex: false, l1, l2, vecs: defective ? [v1] : [v1, v2], defective };
    }

    function draw() {
      const [a, b, c2, d] = presets[preEl.value].m;
      const deg = +thEl.value, rad = deg * Math.PI / 180;
      el.querySelector("#eg_thv").textContent = `${deg}°`;

      const W = 680, H = 315, ox = W / 2, oy = H / 2, sc = 48;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawGrid(ctx, W, H, ox, oy, sc, c);

      // Unit circle
      ctx.save(); ctx.strokeStyle = c.muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(ox, oy, sc, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

      // Transformed ellipse
      ctx.save(); ctx.strokeStyle = c.indigo; ctx.fillStyle = "rgba(129,140,248,0.12)"; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const t = (i / 120) * Math.PI * 2;
        const ux = Math.cos(t), uy = Math.sin(t);
        const px = ox + (a * ux + b * uy) * sc, py = oy - (c2 * ux + d * uy) * sc;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();

      const eig = eigen2x2(a, b, c2, d);
      // Eigenvector invariant lines
      eig.vecs.forEach((v, idx) => {
        ctx.save();
        ctx.strokeStyle = idx === 0 ? c.teal : c.gold;
        ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(ox - v[0] * 260, oy + v[1] * 260);
        ctx.lineTo(ox + v[0] * 260, oy - v[1] * 260);
        ctx.stroke(); ctx.restore();
      });

      // Probe vector x and Ax
      const x1 = Math.cos(rad), x2 = Math.sin(rad);
      const y1 = a * x1 + b * x2, y2 = c2 * x1 + d * x2;
      const cross = Math.abs(x1 * y2 - x2 * y1);
      const isEigen = cross < 0.06 && Math.hypot(y1, y2) > 1e-4;
      U.drawArrow(ctx, ox, oy, ox + x1 * sc, oy - x2 * sc, c.sky, 3, "x");
      U.drawArrow(ctx, ox, oy, ox + y1 * sc, oy - y2 * sc, isEigen ? c.teal : c.rose, 3.2, isEigen ? "Ax = λx ✓" : "Ax");

      const lamStr = eig.complex
        ? `${U.fmt(eig.re, 2)} ± ${U.fmt(eig.im, 2)}i`
        : `λ₁=${U.fmt(eig.l1, 3)}, λ₂=${U.fmt(eig.l2, 3)}`;
      const diagStr = eig.complex ? "ℂ only (Rotation)" : (eig.defective ? "✕ Defective (1 vec)" : "✓ Diagonalizable");
      const rayleigh = x1 * y1 + x2 * y2;

      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">Eigenvalues λ</div><div class="metric-value" style="font-size:13.5px;">${lamStr}</div></div>
        <div class="metric-card"><div class="metric-label">tr(A) / det(A)</div><div class="metric-value">${U.fmt(a + d, 2)} / ${U.fmt(a * d - b * c2, 2)}</div></div>
        <div class="metric-card"><div class="metric-label">Diagonalizable?</div><div class="metric-value" style="font-size:13.5px;">${diagStr}</div></div>
        <div class="metric-card"><div class="metric-label">Rayleigh xᵀAx</div><div class="metric-value">${U.fmt(rayleigh, 2)} ${isEigen ? "★" : ""}</div></div>
      `;
    }

    preEl.addEventListener("change", draw);
    thEl.addEventListener("input", draw);
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 11: Markov Steady State / Power Iteration + Positive Definite Contours
// =========================================================================
window.LA.simulators.markovPowerLab = {
  category: "eigen_svd", chapter: "ch10",
  title: { hu: "Markov-lánc & Hatvány-iteráció + Pozitív Definit (xᵀAx) Labor", en: "Markov / Power Iteration & Positive Definite Quadratic Form Lab", zh: "马尔可夫链幂迭代与正定二次型实验室", de: "Markov / Potenziteration & Positiv Definite Konturen-Labor" },
  desc: {
    hu: "Két mód egyben: (1) léptesd egy 3 állapotú Markov-lánc / PageRank valószínűségi eloszlását a λ₁ = 1 egyensúly felé; (2) vizsgáld 2×2 szimmetrikus mátrixok xᵀAx szintvonalait és Cholesky LLᵀ felbontását!",
    en: "Dual mode: (1) step a 3-state Markov / PageRank chain toward its λ₁ = 1 steady state via Power Iteration; (2) visualize 2×2 symmetric quadratic form xᵀAx contours, Sylvester test & Cholesky LLᵀ.",
    zh: "双模式体验：(1) 逐步迭代 3 状态马尔可夫/PageRank 链收敛至 λ₁ = 1 稳态分布；(2) 可视化 2×2 对称二次型 xᵀAx 等高线、西尔维斯特正定判据与 Cholesky LLᵀ！",
    de: "Zwei Modi: (1) 3-Zustands-Markov-Kette / PageRank per Potenziteration Richtung λ₁ = 1; (2) Höhenlinien von xᵀAx, Sylvester-Test & Cholesky LLᵀ."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    let mode = "markov", step = 0;
    const M = [[0.7, 0.2, 0.1], [0.2, 0.5, 0.3], [0.1, 0.3, 0.6]];
    let vec = [1, 0, 0];

    el.innerHTML = `
      <div class="sim-tabs" id="mp_tabs">
        <button class="sim-tab active" data-m="markov">${L({ hu: "1. Markov / Hatvány-iteráció", en: "1. Markov / Power Iteration", zh: "1. 马尔可夫 / 幂迭代", de: "1. Markov / Potenziteration" })}</button>
        <button class="sim-tab" data-m="pd">${L({ hu: "2. Pozitív Definit xᵀAx & Cholesky", en: "2. Positive Definite xᵀAx & Cholesky", zh: "2. 正定二次型与 Cholesky", de: "2. Positiv Definit xᵀAx & Cholesky" })}</button>
      </div>
      <div class="sim-controls" id="mp_ctrls"></div>
      <canvas class="sim-canvas" id="mp_cv" height="295"></canvas>
      <div class="metric-grid" id="mp_m"></div>
    `;
    const ctrls = el.querySelector("#mp_ctrls"), cv = el.querySelector("#mp_cv"), mEl = el.querySelector("#mp_m");
    let symA = 3.0, symB = 1.2, symC = 2.5;

    function buildCtrls() {
      if (mode === "markov") {
        ctrls.innerHTML = `
          <div class="btn-row">
            <button class="primary-btn small" id="mp_step">+1 ${L({ hu: "Lépés (v ← Mv)", en: "Step (v ← Mv)", zh: "迭代一步 (v ← Mv)", de: "Schritt (v ← Mv)" })}</button>
            <button class="secondary-btn small" id="mp_step5">+5 ${L({ hu: "Lépés", en: "Steps", zh: "步", de: "Schritte" })}</button>
            <button class="ghost-btn small" id="mp_rst">${L({ hu: "Nullázás [1,0,0]", en: "Reset [1,0,0]", zh: "重置 [1,0,0]", de: "Reset [1,0,0]" })}</button>
          </div>
        `;
        ctrls.querySelector("#mp_step").addEventListener("click", () => { advance(1); draw(); });
        ctrls.querySelector("#mp_step5").addEventListener("click", () => { advance(5); draw(); });
        ctrls.querySelector("#mp_rst").addEventListener("click", () => { step = 0; vec = [1, 0, 0]; draw(); });
      } else {
        ctrls.innerHTML = `
          <div class="ctrl"><label>a₁₁ = <span id="mp_av">${U.fmt(symA,1)}</span></label><input id="mp_a" type="range" min="-3" max="5" step="0.5" value="${symA}"></div>
          <div class="ctrl"><label>a₁₂ = a₂₁ = <span id="mp_bv">${U.fmt(symB,1)}</span></label><input id="mp_b" type="range" min="-3" max="3" step="0.2" value="${symB}"></div>
          <div class="ctrl"><label>a₂₂ = <span id="mp_cv2">${U.fmt(symC,1)}</span></label><input id="mp_c" type="range" min="-3" max="5" step="0.5" value="${symC}"></div>
        `;
        ["mp_a", "mp_b", "mp_c"].forEach((id) => ctrls.querySelector("#" + id).addEventListener("input", () => {
          symA = +ctrls.querySelector("#mp_a").value;
          symB = +ctrls.querySelector("#mp_b").value;
          symC = +ctrls.querySelector("#mp_c").value;
          ctrls.querySelector("#mp_av").textContent = U.fmt(symA, 1);
          ctrls.querySelector("#mp_bv").textContent = U.fmt(symB, 1);
          ctrls.querySelector("#mp_cv2").textContent = U.fmt(symC, 1);
          draw();
        }));
      }
    }

    function advance(k) {
      for (let t = 0; t < k; t++) {
        const nv = [0, 0, 0];
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) nv[i] += M[i][j] * vec[j];
        vec = nv; step++;
      }
    }

    function draw() {
      const W = 680, H = 295;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);

      if (mode === "markov") {
        // Bar chart of state probabilities + steady-state dashed line
        const labels = ["State A (Page 1)", "State B (Page 2)", "State C (Page 3)"];
        const cols = [c.indigo, c.teal, c.gold];
        const steady = [11 / 31, 10 / 31, 10 / 31];
        const baseY = H - 44, maxH = 190;
        ctx.strokeStyle = c.axis; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(50, baseY); ctx.lineTo(W - 40, baseY); ctx.stroke();

        vec.forEach((p, i) => {
          const x = 100 + i * 190, bw = 96, bh = p * maxH;
          ctx.fillStyle = cols[i];
          ctx.fillRect(x, baseY - bh, bw, bh);
          // Steady target line
          const sy = baseY - steady[i] * maxH;
          ctx.strokeStyle = c.rose; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
          ctx.beginPath(); ctx.moveTo(x - 10, sy); ctx.lineTo(x + bw + 10, sy); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = c.text; ctx.font = "700 13px monospace"; ctx.textAlign = "center";
          ctx.fillText((p * 100).toFixed(1) + "%", x + bw / 2, baseY - bh - 10);
          ctx.font = "600 12px sans-serif";
          ctx.fillText(labels[i], x + bw / 2, baseY + 22);
        });
        ctx.textAlign = "left";
        ctx.fillStyle = c.muted; ctx.font = "12px monospace";
        ctx.fillText(`Step k = ${step}   •   Dashed red = steady eigenvector (λ₁ = 1): [35.5%, 32.3%, 32.3%]`, 50, 26);

        const err = Math.hypot(vec[0] - steady[0], vec[1] - steady[1], vec[2] - steady[2]);
        mEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">Iteration k</div><div class="metric-value">${step}</div></div>
          <div class="metric-card"><div class="metric-label">State vₖ = Mᵏv₀</div><div class="metric-value">[${vec.map((x) => U.fmt(x,3)).join(", ")}]</div></div>
          <div class="metric-card"><div class="metric-label">∑ vₖ (Conserved)</div><div class="metric-value">${U.fmt(vec[0]+vec[1]+vec[2], 3)}</div></div>
          <div class="metric-card"><div class="metric-label">‖vₖ − v_∞‖₂</div><div class="metric-value">${U.fmt(err, 4)}</div></div>
        `;
      } else {
        // 2x2 Quadratic form contour heatmap
        const ox = W / 2, oy = H / 2, sc = 50;
        const stepPx = 6;
        for (let px = 0; px < W; px += stepPx) {
          for (let py = 0; py < H; py += stepPx) {
            const x = (px - ox) / sc, y = (oy - py) / sc;
            const val = symA * x * x + 2 * symB * x * y + symC * y * y;
            const ring = Math.abs(Math.sin(val * 1.4)) < 0.14;
            if (ring) {
              ctx.fillStyle = val >= 0 ? "rgba(45,212,191,0.55)" : "rgba(251,113,133,0.55)";
              ctx.fillRect(px, py, stepPx, stepPx);
            } else {
              ctx.fillStyle = val >= 0 ? "rgba(129,140,248,0.06)" : "rgba(251,113,133,0.06)";
              ctx.fillRect(px, py, stepPx, stepPx);
            }
          }
        }
        ctx.strokeStyle = c.axis; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, H); ctx.stroke();

        const tr = symA + symC, det = symA * symC - symB * symB;
        const sq = Math.sqrt(Math.max(0, tr * tr - 4 * det));
        const l1 = (tr + sq) / 2, l2 = (tr - sq) / 2;
        let cls = "Indefinite (Saddle)", col = c.rose;
        if (l1 > 1e-6 && l2 > 1e-6) { cls = "✓ Positive Definite (Bowl)"; col = c.teal; }
        else if (l1 >= -1e-6 && l2 >= -1e-6) { cls = "Positive Semi-Definite"; col = c.gold; }
        else if (l1 < -1e-6 && l2 < -1e-6) { cls = "Negative Definite"; col = c.violet; }

        let chol = "N/A (Not PD)";
        if (symA > 1e-6 && det > 1e-6) {
          const l11 = Math.sqrt(symA), l21 = symB / l11, l22 = Math.sqrt(symC - l21 * l21);
          chol = `L = [[${U.fmt(l11,2)}, 0], [${U.fmt(l21,2)}, ${U.fmt(l22,2)}]]`;
        }
        mEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">Definiteness</div><div class="metric-value" style="font-size:13px;color:${col};">${cls}</div></div>
          <div class="metric-card"><div class="metric-label">Eigenvalues λ₁, λ₂</div><div class="metric-value">${U.fmt(l1,2)}, ${U.fmt(l2,2)}</div></div>
          <div class="metric-card"><div class="metric-label">Sylvester Minors (Δ₁, Δ₂)</div><div class="metric-value">${U.fmt(symA,2)}, ${U.fmt(det,2)}</div></div>
          <div class="metric-card"><div class="metric-label">Cholesky A = LLᵀ</div><div class="metric-value" style="font-size:12.5px;">${chol}</div></div>
        `;
      }
    }

    el.querySelectorAll("#mp_tabs .sim-tab").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.m;
      el.querySelectorAll("#mp_tabs .sim-tab").forEach((x) => x.classList.toggle("active", x === b));
      buildCtrls(); draw();
    }));
    buildCtrls(); draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 12: SVD Geometric Stepper (V^T -> Sigma -> U) & Interactive 2D PCA
// =========================================================================
window.LA.simulators.svdPcaLab = {
  category: "eigen_svd", chapter: "ch11",
  title: { hu: "SVD (Vᵀ → Σ → U) & Főkomponens-analízis (PCA) Labor", en: "SVD Geometric Stepper (Vᵀ → Σ → U) & Interactive 2D PCA Lab", zh: "SVD 几何分步演示 (Vᵀ → Σ → U) 与二维 PCA 实验室", de: "SVD-Geometrie (Vᵀ → Σ → U) & Interaktives 2D-PCA-Labor" },
  desc: {
    hu: "Két fül: (1) húzd végig az SVD csúszkát 0→3 között, hogy lásd a Forgatás (Vᵀ) → Nyújtás (Σ) → Forgatás (U) fázisait; (2) állítsd az adatok korrelációját és vetíts PC1-re a PCA variancia-megőrzéséhez!",
    en: "Dual tab: (1) scrub t ∈ [0, 3] to animate Vᵀ (rotate) → Σ (stretch) → U (rotate) on the unit circle; (2) tune 2D data correlation & toggle rank-1 PC1 projection to inspect explained variance!",
    zh: "双标签页：(1) 拖动进度条 t ∈ [0, 3] 动画观察 Vᵀ 旋转 → Σ 伸缩 → U 旋转三阶段；(2) 调节二维点云相关性并切换 PC1 降维投影，查看方差保留比例！",
    de: "Zwei Tabs: (1) Animiere Vᵀ → Σ → U über t ∈ [0, 3]; (2) verändere die Korrelation einer 2D-Punktwolke und projiziere auf PC1 zur Varianzanalyse!"
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    let mode = "svd", tVal = 3.0, s1 = 2.4, s2 = 0.7;
    let corr = 0.85, tilt = 32, showProj = true;

    // Deterministic pseudo-random normal pairs for smooth reproducible PCA cloud
    const basePts = [];
    for (let i = 0; i < 64; i++) {
      const a = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
      const b = Math.sin(i * 78.233 + 4.56) * 23421.631;
      const u1 = Math.max(0.01, a - Math.floor(a)), u2 = b - Math.floor(b);
      const r = Math.sqrt(-2 * Math.log(u1));
      basePts.push([r * Math.cos(2 * Math.PI * u2), r * Math.sin(2 * Math.PI * u2)]);
    }

    el.innerHTML = `
      <div class="sim-tabs" id="sp_tabs">
        <button class="sim-tab active" data-m="svd">${L({ hu: "1. SVD: Vᵀ → Σ → U", en: "1. SVD: Vᵀ → Σ → U", zh: "1. SVD 分步: Vᵀ → Σ → U", de: "1. SVD: Vᵀ → Σ → U" })}</button>
        <button class="sim-tab" data-m="pca">${L({ hu: "2. 2D PCA & Variancia", en: "2. 2D PCA & Variance", zh: "2. 二维 PCA 与方差保留", de: "2. 2D-PCA & Varianz" })}</button>
      </div>
      <div class="sim-controls" id="sp_ctrls"></div>
      <canvas class="sim-canvas" id="sp_cv" height="310"></canvas>
      <div class="metric-grid" id="sp_m"></div>
    `;
    const ctrls = el.querySelector("#sp_ctrls"), cv = el.querySelector("#sp_cv"), mEl = el.querySelector("#sp_m");

    function buildCtrls() {
      if (mode === "svd") {
        ctrls.innerHTML = `
          <div class="ctrl"><label>${L({ hu: "Fázis t (0=I, 1=Vᵀ, 2=ΣVᵀ, 3=UΣVᵀ)", en: "Stage t (0=I, 1=Vᵀ, 2=ΣVᵀ, 3=UΣVᵀ)", zh: "阶段 t (0=I, 1=Vᵀ, 2=ΣVᵀ, 3=UΣVᵀ)", de: "Phase t (0=I, 1=Vᵀ, 2=ΣVᵀ, 3=UΣVᵀ)" })}: <span id="sp_tv">${U.fmt(tVal,2)}</span></label>
            <input id="sp_t" type="range" min="0" max="3" step="0.05" value="${tVal}">
          </div>
          <div class="ctrl"><label>σ₁ = <span id="sp_s1v">${U.fmt(s1,1)}</span></label><input id="sp_s1" type="range" min="0.5" max="3" step="0.1" value="${s1}"></div>
          <div class="ctrl"><label>σ₂ = <span id="sp_s2v">${U.fmt(s2,1)}</span></label><input id="sp_s2" type="range" min="0" max="2.5" step="0.1" value="${s2}"></div>
        `;
        ["sp_t", "sp_s1", "sp_s2"].forEach((id) => ctrls.querySelector("#" + id).addEventListener("input", () => {
          tVal = +ctrls.querySelector("#sp_t").value;
          s1 = +ctrls.querySelector("#sp_s1").value;
          s2 = +ctrls.querySelector("#sp_s2").value;
          ctrls.querySelector("#sp_tv").textContent = U.fmt(tVal, 2);
          ctrls.querySelector("#sp_s1v").textContent = U.fmt(s1, 1);
          ctrls.querySelector("#sp_s2v").textContent = U.fmt(s2, 1);
          draw();
        }));
      } else {
        ctrls.innerHTML = `
          <div class="ctrl"><label>${L({ hu: "Szórás-arány (Anizotrópia)", en: "Spread Ratio", zh: "主轴拉伸比", de: "Streuungsverhältnis" })}: <span id="sp_cvv">${U.fmt(corr,2)}</span></label>
            <input id="sp_cor" type="range" min="0" max="0.96" step="0.04" value="${corr}">
          </div>
          <div class="ctrl"><label>${L({ hu: "Adatfelhő szöge", en: "Cloud Angle", zh: "点云倾角", de: "Wolkenwinkel" })}: <span id="sp_tlv">${tilt}°</span></label>
            <input id="sp_tl" type="range" min="-80" max="80" step="2" value="${tilt}">
          </div>
          <div class="ctrl"><label>${L({ hu: "Rang-1 PC1 projekció", en: "Rank-1 PC1 Projection", zh: "秩-1 PC1 降维投影", de: "Rang-1 PC1-Projektion" })}</label>
            <button class="secondary-btn small" id="sp_pr">${showProj ? "ON ✓" : "OFF"}</button>
          </div>
        `;
        ctrls.querySelector("#sp_cor").addEventListener("input", (e) => { corr = +e.target.value; ctrls.querySelector("#sp_cvv").textContent = U.fmt(corr, 2); draw(); });
        ctrls.querySelector("#sp_tl").addEventListener("input", (e) => { tilt = +e.target.value; ctrls.querySelector("#sp_tlv").textContent = `${tilt}°`; draw(); });
        ctrls.querySelector("#sp_pr").addEventListener("click", () => { showProj = !showProj; ctrls.querySelector("#sp_pr").textContent = showProj ? "ON ✓" : "OFF"; draw(); });
      }
    }

    function draw() {
      const W = 680, H = 310, ox = W / 2, oy = H / 2, sc = 48;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawGrid(ctx, W, H, ox, oy, sc, c);

      if (mode === "svd") {
        // Angle of V^T = -35 deg, Angle of U = +50 deg
        const phiV = -35 * Math.PI / 180, phiU = 50 * Math.PI / 180;
        const a1 = Math.min(1, tVal), a2 = Math.max(0, Math.min(1, tVal - 1)), a3 = Math.max(0, Math.min(1, tVal - 2));
        const ang1 = a1 * phiV;
        const sx = 1 + a2 * (s1 - 1), sy = 1 + a2 * (s2 - 1);
        const ang3 = a3 * phiU;

        const mapPt = (x, y) => {
          const rx = x * Math.cos(ang1) - y * Math.sin(ang1);
          const ry = x * Math.sin(ang1) + y * Math.cos(ang1);
          const tx = rx * sx, ty = ry * sy;
          return [tx * Math.cos(ang3) - ty * Math.sin(ang3), tx * Math.sin(ang3) + ty * Math.cos(ang3)];
        };

        // Unit circle reference
        ctx.save(); ctx.strokeStyle = c.muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(ox, oy, sc, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

        // Transformed curve
        ctx.save(); ctx.strokeStyle = c.teal; ctx.fillStyle = "rgba(45,212,191,0.14)"; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const th = (i / 120) * Math.PI * 2;
          const [px, py] = mapPt(Math.cos(th), Math.sin(th));
          if (i === 0) ctx.moveTo(ox + px * sc, oy - py * sc); else ctx.lineTo(ox + px * sc, oy - py * sc);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();

        // Track right singular vectors v1, v2 through the 3 steps
        const v1 = [Math.cos(-phiV), Math.sin(-phiV)], v2 = [-Math.sin(-phiV), Math.cos(-phiV)];
        const m1 = mapPt(v1[0], v1[1]), m2 = mapPt(v2[0], v2[1]);
        U.drawArrow(ctx, ox, oy, ox + m1[0] * sc, oy - m1[1] * sc, c.indigo, 3.2, tVal > 2 ? "σ₁u₁" : "v₁");
        U.drawArrow(ctx, ox, oy, ox + m2[0] * sc, oy - m2[1] * sc, c.gold, 3.2, tVal > 2 ? "σ₂u₂" : "v₂");

        const energy1 = (s1 * s1) / (s1 * s1 + s2 * s2) * 100;
        const cond = s2 > 1e-4 ? s1 / s2 : Infinity;
        const stageLbl = tVal <= 1 ? "1. Vᵀ (Rotate)" : (tVal <= 2 ? "2. Σ (Stretch)" : "3. U (Rotate)");
        mEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">Current Stage</div><div class="metric-value" style="font-size:13.5px;">${stageLbl}</div></div>
          <div class="metric-card"><div class="metric-label">σ₁ / σ₂</div><div class="metric-value">${U.fmt(s1,2)} / ${U.fmt(s2,2)}</div></div>
          <div class="metric-card"><div class="metric-label">Rank-1 Energy σ₁²/∑σᵢ²</div><div class="metric-value">${U.fmt(energy1, 1)}%</div></div>
          <div class="metric-card"><div class="metric-label">κ₂(A) = σ₁/σ₂</div><div class="metric-value">${U.fmt(cond, 2)}</div></div>
        `;
      } else {
        // 2D PCA cloud
        const rad = tilt * Math.PI / 180;
        const major = 1.65, minor = 1.65 * (1 - corr);
        const pts = basePts.map(([z1, z2]) => {
          const x = z1 * major, y = z2 * minor;
          return [x * Math.cos(rad) - y * Math.sin(rad), x * Math.sin(rad) + y * Math.cos(rad)];
        });
        // Mean-center & exact covariance
        const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
        const my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
        let cxx = 0, cxy = 0, cyy = 0;
        const cpts = pts.map(([x, y]) => {
          const dx = x - mx, dy = y - my;
          cxx += dx * dx; cxy += dx * dy; cyy += dy * dy;
          return [dx, dy];
        });
        cxx /= cpts.length - 1; cxy /= cpts.length - 1; cyy /= cpts.length - 1;
        const tr = cxx + cyy, det = cxx * cyy - cxy * cxy;
        const sq = Math.sqrt(Math.max(0, tr * tr - 4 * det));
        const l1 = (tr + sq) / 2, l2 = Math.max(0, (tr - sq) / 2);
        const angPC = 0.5 * Math.atan2(2 * cxy, cxx - cyy);
        const pc1 = [Math.cos(angPC), Math.sin(angPC)], pc2 = [-Math.sin(angPC), Math.cos(angPC)];

        // PC1 line
        ctx.save(); ctx.strokeStyle = c.teal; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(ox - pc1[0] * 260, oy + pc1[1] * 260);
        ctx.lineTo(ox + pc1[0] * 260, oy - pc1[1] * 260);
        ctx.stroke(); ctx.restore();

        // Points and optional projection onto PC1
        cpts.forEach(([x, y]) => {
          const px = ox + x * sc, py = oy - y * sc;
          if (showProj) {
            const proj = x * pc1[0] + y * pc1[1];
            const qx = ox + proj * pc1[0] * sc, qy = oy - proj * pc1[1] * sc;
            ctx.strokeStyle = "rgba(251,113,133,0.45)"; ctx.lineWidth = 1.1;
            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke();
            ctx.fillStyle = c.teal;
            ctx.beginPath(); ctx.arc(qx, qy, 3, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = c.indigo;
          ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();
        });

        U.drawArrow(ctx, ox, oy, ox + pc1[0] * Math.sqrt(l1) * sc * 1.4, oy - pc1[1] * Math.sqrt(l1) * sc * 1.4, c.teal, 3.2, "PC1");
        U.drawArrow(ctx, ox, oy, ox + pc2[0] * Math.sqrt(l2) * sc * 1.4, oy - pc2[1] * Math.sqrt(l2) * sc * 1.4, c.gold, 3.0, "PC2");

        const var1 = (l1 / (l1 + l2 + 1e-9)) * 100;
        mEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">PC1 Variance Explained</div><div class="metric-value" style="color:${c.teal};">${U.fmt(var1, 1)}%</div></div>
          <div class="metric-card"><div class="metric-label">PC2 Variance (Dropped)</div><div class="metric-value">${U.fmt(100 - var1, 1)}%</div></div>
          <div class="metric-card"><div class="metric-label">Cov Eigenvalues λ₁, λ₂</div><div class="metric-value">${U.fmt(l1, 2)}, ${U.fmt(l2, 2)}</div></div>
          <div class="metric-card"><div class="metric-label">PC1 Direction v₁</div><div class="metric-value">[${U.fmt(pc1[0],2)}, ${U.fmt(pc1[1],2)}]ᵀ</div></div>
        `;
      }
    }

    el.querySelectorAll("#sp_tabs .sim-tab").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.m;
      el.querySelectorAll("#sp_tabs .sim-tab").forEach((x) => x.classList.toggle("active", x === b));
      buildCtrls(); draw();
    }));
    buildCtrls(); draw();
    return U.observeTheme(draw);
  }
};
