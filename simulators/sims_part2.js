window.LA = window.LA || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

// =========================================================================
// LAB 5: Live RREF, Rank, Pivot, Solvability & Inverse / Left-Right Inverse
// =========================================================================
window.LA.simulators.rrefInverseLab = {
  category: "systems_rank", chapter: "ch4",
  title: { hu: "RREF, Rang, Pivot & Inverz / Félinverz Labor", en: "RREF, Rank, Pivots & Inverse / One-Sided Inverse Lab", zh: "RREF、秩、主元与逆/单边逆矩阵实验室", de: "RREF, Rang, Pivots & Inverse-Labor" },
  desc: {
    hu: "Válassz a 4 kanonikus mátrix-osztály közül (négyzetes teljes rang, magas, széles, ranghiányos), vagy szerkeszd a mátrixot — élő Gauss–Jordan RREF és inverz számítás!",
    en: "Inspect all 4 canonical shape×rank classes (Square Full Rank, Tall, Wide, Rank-Deficient) with live Gauss–Jordan RREF, pivot columns, and exact/left/right inverses.",
    zh: "探索四大规范形状×秩类别（满秩方阵、高瘦、矮胖、亏秩），实时计算 RREF、主元列以及逆/左逆/右逆！",
    de: "Untersuche alle 4 kanonischen Rang-Klassen mit Live-RREF, Pivotspalten sowie exakter/Links-/Rechtsinverser."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    const presets = {
      sq: { name: "3×3 Full Rank (r=3)", A: [[2, 1, 0], [1, 3, 1], [0, 1, 2]] },
      tall: { name: "3×2 Tall Full Col Rank (r=2)", A: [[1, 0], [1, 1], [0, 1]] },
      wide: { name: "2×3 Wide Full Row Rank (r=2)", A: [[1, 2, 1], [0, 1, 2]] },
      def: { name: "3×3 Rank-Deficient (r=2)", A: [[1, 2, 3], [2, 4, 6], [1, 1, 2]] }
    };
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Mátrix preset", en: "Matrix Preset", zh: "矩阵预设", de: "Matrix-Preset" })}</label>
          <select id="rr_pre">
            <option value="sq">${presets.sq.name}</option>
            <option value="tall">${presets.tall.name}</option>
            <option value="wide">${presets.wide.name}</option>
            <option value="def">${presets.def.name}</option>
          </select>
        </div>
        <div class="ctrl"><label>${L({ hu: "Perturbáció ε (a₃₃ += ε)", en: "Perturbation ε (bottom-right)", zh: "微扰 ε (右下角元素)", de: "Störung ε (unten rechts)" })}: <span id="rr_ev">0</span></label>
          <input id="rr_e" type="range" min="-2" max="2" step="0.5" value="0">
        </div>
      </div>
      <canvas class="sim-canvas" id="rr_cv" height="270"></canvas>
      <div class="metric-grid" id="rr_m"></div>
    `;
    const cv = el.querySelector("#rr_cv"), mEl = el.querySelector("#rr_m");
    const preEl = el.querySelector("#rr_pre"), eEl = el.querySelector("#rr_e");

    function computeRREF(mat) {
      const m = mat.length, n = mat[0].length;
      const R = mat.map((r) => r.slice());
      const pivots = [];
      let row = 0;
      for (let col = 0; col < n && row < m; col++) {
        let piv = row;
        for (let r = row + 1; r < m; r++) if (Math.abs(R[r][col]) > Math.abs(R[piv][col])) piv = r;
        if (Math.abs(R[piv][col]) < 1e-8) continue;
        [R[row], R[piv]] = [R[piv], R[row]];
        const pv = R[row][col];
        for (let c = 0; c < n; c++) R[row][c] /= pv;
        for (let r = 0; r < m; r++) {
          if (r === row) continue;
          const f = R[r][col];
          for (let c = 0; c < n; c++) R[r][c] -= f * R[row][c];
        }
        pivots.push(col);
        row++;
      }
      return { R, pivots };
    }

    function invSquare(M) {
      const n = M.length;
      const aug = M.map((r, i) => r.concat(Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))));
      const { R, pivots } = computeRREF(aug);
      if (pivots.length < n || pivots[n - 1] >= n) return null;
      return R.map((r) => r.slice(n));
    }

    function mul(A, B) {
      return A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
    }
    function tr(A) { return A[0].map((_, j) => A.map((r) => r[j])); }

    function drawMat(ctx, M, x, y, title, pivCols, c) {
      const m = M.length, n = M[0].length, cw = 52, ch = 36;
      ctx.fillStyle = c.indigo; ctx.font = "700 12.5px sans-serif";
      ctx.fillText(title, x, y - 10);
      const bw = n * cw + 12, bh = m * ch + 10;
      ctx.strokeStyle = c.axis; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 8, y); ctx.lineTo(x, y); ctx.lineTo(x, y + bh); ctx.lineTo(x + 8, y + bh);
      ctx.moveTo(x + bw - 8, y); ctx.lineTo(x + bw, y); ctx.lineTo(x + bw, y + bh); ctx.lineTo(x + bw - 8, y + bh);
      ctx.stroke();

      for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
          const cx = x + 6 + j * cw, cy = y + 5 + i * ch;
          const isPiv = pivCols && pivCols.includes(j) && Math.abs(M[i][j] - 1) < 1e-6;
          if (isPiv) {
            ctx.fillStyle = "rgba(45,212,191,0.22)";
            ctx.fillRect(cx + 2, cy + 2, cw - 4, ch - 4);
          }
          ctx.fillStyle = isPiv ? c.teal : c.text;
          ctx.font = `${isPiv ? "800" : "500"} 13px ui-monospace, SFMono-Regular, monospace`;
          ctx.textAlign = "center";
          ctx.fillText(U.fmt(M[i][j], 2), cx + cw / 2, cy + 23);
        }
      }
      ctx.textAlign = "left";
    }

    function draw() {
      const base = presets[preEl.value].A.map((r) => r.slice());
      const eps = +eEl.value;
      el.querySelector("#rr_ev").textContent = U.fmt(eps, 1);
      base[base.length - 1][base[0].length - 1] += eps;

      const m = base.length, n = base[0].length;
      const { R, pivots } = computeRREF(base);
      const rank = pivots.length;

      let invMat = null, invTitle = "No Inverse (A⁺ only)";
      if (rank === m && rank === n) { invMat = invSquare(base); invTitle = "A⁻¹ (Two-sided)"; }
      else if (rank === n && n < m) {
        const At = tr(base), invAtA = invSquare(mul(At, base));
        if (invAtA) { invMat = mul(invAtA, At); invTitle = "A_L⁻¹ = (AᵀA)⁻¹Aᵀ"; }
      } else if (rank === m && m < n) {
        const At = tr(base), invAAt = invSquare(mul(base, At));
        if (invAAt) { invMat = mul(At, invAAt); invTitle = "A_R⁻¹ = Aᵀ(AAᵀ)⁻¹"; }
      }

      const W = 680, H = 270;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);

      drawMat(ctx, base, 20, 48, `Original A (${m}×${n})`, null, c);
      drawMat(ctx, R, 232, 48, `RREF(A)  [rank = ${rank}]`, pivots, c);
      if (invMat) {
        drawMat(ctx, invMat, 444, 48, invTitle, null, c);
      } else {
        ctx.fillStyle = c.panel; ctx.fillRect(444, 48, 212, 118);
        ctx.strokeStyle = c.rose; ctx.lineWidth = 1.6; ctx.strokeRect(444, 48, 212, 118);
        ctx.fillStyle = c.rose; ctx.font = "700 13px sans-serif";
        ctx.fillText(invTitle, 460, 82);
        ctx.fillStyle = c.muted; ctx.font = "12px sans-serif";
        ctx.fillText("r < m and r < n", 460, 108);
        ctx.fillText("Use SVD Pseudoinverse A⁺", 460, 130);
      }

      const solType = (rank === m && rank === n) ? "Always 1 unique" :
        (rank === n ? "0 or 1 (Overdet.)" : (rank === m ? `Always ∞ (${n - rank} free)` : `0 or ∞ (${n - rank} free)`));

      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">Shape (m × n)</div><div class="metric-value">${m} × ${n}</div></div>
        <div class="metric-card"><div class="metric-label">rank(A) = #pivots</div><div class="metric-value">${rank}</div></div>
        <div class="metric-card"><div class="metric-label">Pivot cols</div><div class="metric-value">[${pivots.map((x) => x + 1).join(", ")}]</div></div>
        <div class="metric-card"><div class="metric-label">Ax = b</div><div class="metric-value" style="font-size:13.5px;">${solType}</div></div>
      `;
    }

    preEl.addEventListener("change", () => { eEl.value = 0; draw(); });
    eEl.addEventListener("input", draw);
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 6: Custom Basis Grid & Change of Basis [x]_B = B^-1 x
// =========================================================================
window.LA.simulators.basisChangeLab = {
  category: "spaces_proj", chapter: "ch5",
  title: { hu: "Bázisváltás & Koordinátatér ([x]_B = B⁻¹x) Labor", en: "Custom Basis & Change-of-Basis Coordinates Lab", zh: "自定义基与基变换坐标 ([x]_B = B⁻¹x) 实验室", de: "Basiswechsel & Koordinaten ([x]_B = B⁻¹x) Labor" },
  desc: {
    hu: "Változtasd a b₁ és b₂ bázisvektorokat: nézd meg a ferde B-rácsot és ugyanannak az x vektornak a sztenderd vs. B-bázisbeli koordinátáit!",
    en: "Adjust basis vectors b₁ and b₂ to render the custom B-grid and inspect [x]_B = B⁻¹x — plus see linear dependence collapse when det(B) = 0.",
    zh: "调节基向量 b₁ 与 b₂，实时绘制自定义坐标系网格并查看同一向量 x 在新基下的坐标 [x]_B = B⁻¹x！",
    de: "Verändere b₁ und b₂, sieh das neue B-Gitter und vergleiche Standardkoordinaten mit [x]_B = B⁻¹x."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>b₁ = [<span id="bc_11v">2</span>, <span id="bc_21v">0.5</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="bc_11" type="range" min="-3" max="3" step="0.5" value="2"><input id="bc_21" type="range" min="-3" max="3" step="0.5" value="0.5"></div>
        </div>
        <div class="ctrl"><label>b₂ = [<span id="bc_12v">0.5</span>, <span id="bc_22v">1.5</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="bc_12" type="range" min="-3" max="3" step="0.5" value="0.5"><input id="bc_22" type="range" min="-3" max="3" step="0.5" value="1.5"></div>
        </div>
        <div class="ctrl"><label>x = [<span id="bc_x1v">3</span>, <span id="bc_x2v">2.5</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="bc_x1" type="range" min="-4" max="4" step="0.5" value="3"><input id="bc_x2" type="range" min="-4" max="4" step="0.5" value="2.5"></div>
        </div>
      </div>
      <canvas class="sim-canvas" id="bc_cv" height="310"></canvas>
      <div class="metric-grid" id="bc_m"></div>
    `;
    const cv = el.querySelector("#bc_cv"), mEl = el.querySelector("#bc_m");
    const ids = ["bc_11", "bc_21", "bc_12", "bc_22", "bc_x1", "bc_x2"];

    function draw() {
      const b11 = +el.querySelector("#bc_11").value, b21 = +el.querySelector("#bc_21").value;
      const b12 = +el.querySelector("#bc_12").value, b22 = +el.querySelector("#bc_22").value;
      const x1 = +el.querySelector("#bc_x1").value, x2 = +el.querySelector("#bc_x2").value;
      el.querySelector("#bc_11v").textContent = U.fmt(b11, 1);
      el.querySelector("#bc_21v").textContent = U.fmt(b21, 1);
      el.querySelector("#bc_12v").textContent = U.fmt(b12, 1);
      el.querySelector("#bc_22v").textContent = U.fmt(b22, 1);
      el.querySelector("#bc_x1v").textContent = U.fmt(x1, 1);
      el.querySelector("#bc_x2v").textContent = U.fmt(x2, 1);

      const W = 680, H = 310, ox = W / 2, oy = H / 2, sc = 36;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawGrid(ctx, W, H, ox, oy, sc, c);

      const det = b11 * b22 - b12 * b21;
      // Custom basis grid
      ctx.save(); ctx.strokeStyle = Math.abs(det) > 1e-4 ? "rgba(45,212,191,0.28)" : "rgba(251,113,133,0.35)"; ctx.lineWidth = 1.2;
      for (let k = -5; k <= 5; k++) {
        ctx.beginPath();
        ctx.moveTo(ox + (k * b11 - 5 * b12) * sc, oy - (k * b21 - 5 * b22) * sc);
        ctx.lineTo(ox + (k * b11 + 5 * b12) * sc, oy - (k * b21 + 5 * b22) * sc);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ox + (-5 * b11 + k * b12) * sc, oy - (-5 * b21 + k * b22) * sc);
        ctx.lineTo(ox + (5 * b11 + k * b12) * sc, oy - (5 * b21 + k * b22) * sc);
        ctx.stroke();
      }
      ctx.restore();

      let c1 = null, c2 = null;
      if (Math.abs(det) > 1e-4) {
        c1 = (x1 * b22 - b12 * x2) / det;
        c2 = (b11 * x2 - x1 * b21) / det;
        const p1x = ox + c1 * b11 * sc, p1y = oy - c1 * b21 * sc;
        ctx.save(); ctx.setLineDash([4, 3]);
        U.drawArrow(ctx, ox, oy, p1x, p1y, c.indigo, 2, `${U.fmt(c1,2)}b₁`);
        U.drawArrow(ctx, p1x, p1y, ox + x1 * sc, oy - x2 * sc, c.teal, 2, `${U.fmt(c2,2)}b₂`);
        ctx.restore();
      }

      U.drawArrow(ctx, ox, oy, ox + b11 * sc, oy - b21 * sc, c.indigo, 3, "b₁");
      U.drawArrow(ctx, ox, oy, ox + b12 * sc, oy - b22 * sc, c.teal, 3, "b₂");
      U.drawArrow(ctx, ox, oy, ox + x1 * sc, oy - x2 * sc, c.gold, 3.2, `x=(${U.fmt(x1,1)},${U.fmt(x2,1)})`);

      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${L({ hu: "Érvényes bázis?", en: "Valid Basis?", zh: "有效基？", de: "Gültige Basis?" })}</div><div class="metric-value" style="color:${Math.abs(det)>1e-4?c.teal:c.rose};">${Math.abs(det) > 1e-4 ? "✓ Independent" : "✕ Dependent (1D)"}</div></div>
        <div class="metric-card"><div class="metric-label">[x]_B = B⁻¹x</div><div class="metric-value">${c1 !== null ? `[${U.fmt(c1,2)}, ${U.fmt(c2,2)}]ᵀ` : "Undefined"}</div></div>
        <div class="metric-card"><div class="metric-label">det(B)</div><div class="metric-value">${U.fmt(det, 2)}</div></div>
        <div class="metric-card"><div class="metric-label">dim span(b₁,b₂)</div><div class="metric-value">${Math.abs(det) > 1e-4 ? 2 : (Math.hypot(b11,b21,b12,b22)>1e-4 ? 1 : 0)}</div></div>
      `;
    }

    ids.forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 7: Step-by-Step Gram-Schmidt & QR Decomposition Visualizer
// =========================================================================
window.LA.simulators.gramSchmidtLab = {
  category: "spaces_proj", chapter: "ch6",
  title: { hu: "Gram–Schmidt Ortogonalizáció & A = QR Labor", en: "Gram–Schmidt Orthogonalization & A = QR Lab", zh: "格拉姆-施密特正交化与 A = QR 实验室", de: "Gram-Schmidt-Orthogonalisierung & A = QR-Labor" },
  desc: {
    hu: "Állítsd a₁ és a₂ oszlopokat és lépdelj végig a Gram–Schmidt 3 fázisán — figyeld, hogyan épül fel az ortonormált Q és a felső háromszög R = QᵀA!",
    en: "Adjust columns a₁, a₂ and step through all 3 stages of Gram–Schmidt to watch orthonormal Q and upper-triangular R = QᵀA emerge.",
    zh: "调节列向量 a₁ 与 a₂，分步演示格拉姆-施密特正交化，实时查看正交阵 Q 与上三角阵 R = QᵀA。",
    de: "Verändere a₁, a₂ und gehe schrittweise durch Gram-Schmidt, um Q und oberes Dreieck R = QᵀA live entstehen zu sehen."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>a₁ = [<span id="gs_a1v">3</span>, <span id="gs_a2v">1</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="gs_a1" type="range" min="-3.5" max="3.5" step="0.5" value="3"><input id="gs_a2" type="range" min="-3.5" max="3.5" step="0.5" value="1"></div>
        </div>
        <div class="ctrl"><label>a₂ = [<span id="gs_b1v">2</span>, <span id="gs_b2v">2.5</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="gs_b1" type="range" min="-3.5" max="3.5" step="0.5" value="2"><input id="gs_b2" type="range" min="-3.5" max="3.5" step="0.5" value="2.5"></div>
        </div>
        <div class="ctrl"><label>${L({ hu: "Lépés", en: "Stage", zh: "步骤", de: "Schritt" })}</label>
          <select id="gs_st">
            <option value="3">${L({ hu: "3. Teljes Q & R (q₁, q₂)", en: "3. Complete Q & R (q₁, q₂)", zh: "3. 完整 Q 与 R (q₁, q₂)", de: "3. Komplett Q & R (q₁, q₂)" })}</option>
            <option value="1">${L({ hu: "1. q₁ = a₁ / ‖a₁‖", en: "1. Normalize q₁ = a₁ / ‖a₁‖", zh: "1. 单位化 q₁ = a₁ / ‖a₁‖", de: "1. Normieren q₁ = a₁ / ‖a₁‖" })}</option>
            <option value="2">${L({ hu: "2. Vetület levonása: w₂ ⊥ q₁", en: "2. Subtract proj: w₂ = a₂ − (q₁ᵀa₂)q₁", zh: "2. 扣除投影得 w₂ ⊥ q₁", de: "2. Projektion abziehen: w₂ ⊥ q₁" })}</option>
          </select>
        </div>
      </div>
      <canvas class="sim-canvas" id="gs_cv" height="310"></canvas>
      <div class="metric-grid" id="gs_m"></div>
    `;
    const cv = el.querySelector("#gs_cv"), mEl = el.querySelector("#gs_m");
    const ids = ["gs_a1", "gs_a2", "gs_b1", "gs_b2", "gs_st"];

    function draw() {
      const a1 = +el.querySelector("#gs_a1").value, a2 = +el.querySelector("#gs_a2").value;
      const b1 = +el.querySelector("#gs_b1").value, b2 = +el.querySelector("#gs_b2").value;
      const st = +el.querySelector("#gs_st").value;
      el.querySelector("#gs_a1v").textContent = U.fmt(a1, 1);
      el.querySelector("#gs_a2v").textContent = U.fmt(a2, 1);
      el.querySelector("#gs_b1v").textContent = U.fmt(b1, 1);
      el.querySelector("#gs_b2v").textContent = U.fmt(b2, 1);

      const W = 680, H = 310, ox = W / 2, oy = H / 2, sc = 42;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawGrid(ctx, W, H, ox, oy, sc, c);

      // Unit circle
      ctx.save(); ctx.strokeStyle = c.muted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(ox, oy, sc, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

      U.drawArrow(ctx, ox, oy, ox + a1 * sc, oy - a2 * sc, "rgba(129,140,248,0.5)", 2.2, "a₁");
      U.drawArrow(ctx, ox, oy, ox + b1 * sc, oy - b2 * sc, "rgba(251,191,36,0.55)", 2.2, "a₂");

      const r11 = Math.hypot(a1, a2);
      if (r11 < 1e-6) return;
      const q1x = a1 / r11, q1y = a2 / r11;
      U.drawArrow(ctx, ox, oy, ox + q1x * sc, oy - q1y * sc, c.indigo, 3.2, "q₁");

      const r12 = q1x * b1 + q1y * b2;
      const px = r12 * q1x, py = r12 * q1y;
      const w2x = b1 - px, w2y = b2 - py;
      const r22 = Math.hypot(w2x, w2y);

      if (st >= 2) {
        ctx.save(); ctx.setLineDash([4, 3]);
        ctx.strokeStyle = c.rose; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(ox + b1 * sc, oy - b2 * sc); ctx.lineTo(ox + px * sc, oy - py * sc); ctx.stroke();
        ctx.restore();
        U.drawArrow(ctx, ox, oy, ox + px * sc, oy - py * sc, c.rose, 2, "r₁₂q₁");
        U.drawArrow(ctx, ox, oy, ox + w2x * sc, oy - w2y * sc, c.sky, 2.5, "w₂");
      }

      let q2x = 0, q2y = 0, orthErr = 0;
      if (st >= 3 && r22 > 1e-6) {
        q2x = w2x / r22; q2y = w2y / r22;
        U.drawArrow(ctx, ox, oy, ox + q2x * sc, oy - q2y * sc, c.teal, 3.2, "q₂");
        orthErr = Math.abs(q1x * q2x + q1y * q2y);
      }

      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">q₁</div><div class="metric-value">[${U.fmt(q1x,2)}, ${U.fmt(q1y,2)}]ᵀ</div></div>
        <div class="metric-card"><div class="metric-label">q₂</div><div class="metric-value">${r22 > 1e-6 ? `[${U.fmt(q2x,2)}, ${U.fmt(q2y,2)}]ᵀ` : "Collinear!"}</div></div>
        <div class="metric-card"><div class="metric-label">R = [[r₁₁,r₁₂],[0,r₂₂]]</div><div class="metric-value">[[${U.fmt(r11,2)},${U.fmt(r12,2)}],[0,${U.fmt(r22,2)}]]</div></div>
        <div class="metric-card"><div class="metric-label">|q₁ᵀq₂| (Orthogonality)</div><div class="metric-value">${U.fmt(orthErr, 4)}</div></div>
      `;
    }

    ids.forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 8: Four Fundamental Subspaces & Rank-Nullity Interactive Mapper
// =========================================================================
window.LA.simulators.fourSpacesLab = {
  category: "spaces_proj", chapter: "ch7",
  title: { hu: "A Négy Alapvető Altér & Rang–Nullitás Térkép Labor", en: "Four Fundamental Subspaces & Rank–Nullity Mapper", zh: "四个基本子空间与秩-零化度映射实验室", de: "Vier Fundamentale Unterräume & Rangsatz-Labor" },
  desc: {
    hu: "Állítsd m (sorok), n (oszlopok) és a rang r értékét: nézd meg élőben, hogyan oszlik ketté ℝⁿ (C(Aᵀ) ⊥ N(A)) és ℝᵐ (C(A) ⊥ N(Aᵀ)), és milyen az Ax = b megoldhatósága!",
    en: "Vary rows m, columns n, and rank r to watch the exact orthogonal split of input ℝⁿ and output ℝᵐ, dimensions, and solvability guarantees.",
    zh: "调节行数 m、列数 n 与秩 r，动态查看输入空间 ℝⁿ 与输出空间 ℝᵐ 的正交分解维数及方程组可解性！",
    de: "Variiere m, n und Rang r, um die exakte orthogonale Aufteilung von ℝⁿ und ℝᵐ samt Lösbarkeit zu visualisieren."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>m (${L({ hu: "sorok", en: "rows", zh: "行数", de: "Zeilen" })}) = <span id="fs_mv">4</span></label><input id="fs_m" type="range" min="1" max="8" step="1" value="4"></div>
        <div class="ctrl"><label>n (${L({ hu: "oszlopok", en: "cols", zh: "列数", de: "Spalten" })}) = <span id="fs_nv">6</span></label><input id="fs_n" type="range" min="1" max="8" step="1" value="6"></div>
        <div class="ctrl"><label>r (rank) = <span id="fs_rv">3</span></label><input id="fs_r" type="range" min="0" max="4" step="1" value="3"></div>
      </div>
      <canvas class="sim-canvas" id="fs_cv" height="285"></canvas>
      <div class="metric-grid" id="fs_met"></div>
    `;
    const cv = el.querySelector("#fs_cv"), mEl = el.querySelector("#fs_met");
    const fm = el.querySelector("#fs_m"), fn = el.querySelector("#fs_n"), fr = el.querySelector("#fs_r");

    function draw() {
      const m = +fm.value, n = +fn.value;
      const maxR = Math.min(m, n);
      fr.max = maxR;
      if (+fr.value > maxR) fr.value = maxR;
      const r = +fr.value;
      el.querySelector("#fs_mv").textContent = m;
      el.querySelector("#fs_nv").textContent = n;
      el.querySelector("#fs_rv").textContent = r;

      const W = 680, H = 285;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);

      const boxH = 190, topY = 48;
      const rowH = Math.max(24, (r / n) * boxH), nullH = boxH - rowH;
      const colH = Math.max(24, (r / m) * boxH), lnullH = boxH - colH;

      // Input space R^n
      ctx.fillStyle = c.indigo; ctx.font = "800 13px sans-serif";
      ctx.fillText(`INPUT SPACE ℝ^${n}`, 65, 28);
      // Row space
      ctx.fillStyle = "rgba(129,140,248,0.22)"; ctx.fillRect(55, topY, 200, rowH);
      ctx.strokeStyle = c.indigo; ctx.lineWidth = 2; ctx.strokeRect(55, topY, 200, rowH);
      ctx.fillStyle = c.text; ctx.font = "700 12.5px sans-serif";
      ctx.fillText(`Row Space C(Aᵀ)`, 72, topY + 20);
      ctx.fillStyle = c.indigo; ctx.font = "700 12px monospace";
      ctx.fillText(`dim = r = ${r}`, 72, topY + 38);
      // Null space
      if (n - r > 0) {
        ctx.fillStyle = "rgba(251,191,36,0.18)"; ctx.fillRect(55, topY + rowH, 200, nullH);
        ctx.strokeStyle = c.gold; ctx.lineWidth = 2; ctx.strokeRect(55, topY + rowH, 200, nullH);
        ctx.fillStyle = c.text; ctx.font = "700 12.5px sans-serif";
        ctx.fillText(`Null Space N(A)`, 72, topY + rowH + 20);
        ctx.fillStyle = c.gold; ctx.font = "700 12px monospace";
        ctx.fillText(`dim = n−r = ${n - r}`, 72, topY + rowH + 38);
      } else {
        ctx.fillStyle = c.muted; ctx.font = "12px monospace";
        ctx.fillText(`N(A) = {0} (dim = 0)`, 72, topY + boxH + 18);
      }

      // Output space R^m
      ctx.fillStyle = c.teal; ctx.font = "800 13px sans-serif";
      ctx.fillText(`OUTPUT SPACE ℝ^${m}`, 435, 28);
      // Column space
      ctx.fillStyle = "rgba(45,212,191,0.22)"; ctx.fillRect(425, topY, 200, colH);
      ctx.strokeStyle = c.teal; ctx.lineWidth = 2; ctx.strokeRect(425, topY, 200, colH);
      ctx.fillStyle = c.text; ctx.font = "700 12.5px sans-serif";
      ctx.fillText(`Column Space C(A)`, 442, topY + 20);
      ctx.fillStyle = c.teal; ctx.font = "700 12px monospace";
      ctx.fillText(`dim = r = ${r}`, 442, topY + 38);
      // Left Null space
      if (m - r > 0) {
        ctx.fillStyle = "rgba(251,113,133,0.18)"; ctx.fillRect(425, topY + colH, 200, lnullH);
        ctx.strokeStyle = c.rose; ctx.lineWidth = 2; ctx.strokeRect(425, topY + colH, 200, lnullH);
        ctx.fillStyle = c.text; ctx.font = "700 12.5px sans-serif";
        ctx.fillText(`Left Null N(Aᵀ)`, 442, topY + colH + 20);
        ctx.fillStyle = c.rose; ctx.font = "700 12px monospace";
        ctx.fillText(`dim = m−r = ${m - r}`, 442, topY + colH + 38);
      } else {
        ctx.fillStyle = c.muted; ctx.font = "12px monospace";
        ctx.fillText(`N(Aᵀ) = {0} (dim = 0)`, 442, topY + boxH + 18);
      }

      // Arrows connecting subspaces
      U.drawArrow(ctx, 260, topY + rowH / 2, 420, topY + colH / 2, c.teal, 2.6, "");
      ctx.fillStyle = c.teal; ctx.font = "700 11.5px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`A: Invertible (${r}D ↔ ${r}D)`, 340, topY + (rowH + colH) / 4 - 8);
      if (n - r > 0) {
        ctx.save(); ctx.setLineDash([4, 3]);
        U.drawArrow(ctx, 260, topY + rowH + nullH / 2, 422, topY + colH, c.gold, 2, "");
        ctx.restore();
        ctx.fillStyle = c.gold;
        ctx.fillText(`Ax_n = 0`, 340, topY + rowH + nullH / 2 + 16);
      }
      ctx.textAlign = "left";

      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">Rank–Nullity (ℝⁿ)</div><div class="metric-value">${r} + ${n - r} = ${n}</div></div>
        <div class="metric-card"><div class="metric-label">Co-Rank (ℝᵐ)</div><div class="metric-value">${r} + ${m - r} = ${m}</div></div>
        <div class="metric-card"><div class="metric-label">${L({ hu: "Minden b elérhető?", en: "Every b reachable?", zh: "任意 b 有解？", de: "Jedes b erreichbar?" })}</div><div class="metric-value">${r === m ? "✓ YES (Onto)" : "✕ NO (Use LSQ)"}</div></div>
        <div class="metric-card"><div class="metric-label">${L({ hu: "Megoldás egyedi?", en: "Unique x?", zh: "解唯一？", de: "Eindeutiges x?" })}</div><div class="metric-value">${r === n ? "✓ YES (1-to-1)" : `✕ NO (${n - r} free)`}</div></div>
      `;
    }

    [fm, fn, fr].forEach((s) => s.addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};
