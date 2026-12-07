window.LA = window.LA || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.LA._u = {
  tL(lang, obj) { return (obj && (obj[lang] || obj.hu || obj.en)) || ""; },
  colors() {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    return {
      bg: light ? "#f8faff" : "#0b1121",
      panel: light ? "#eef2ff" : "#111930",
      grid: light ? "rgba(15,23,42,0.09)" : "rgba(226,232,240,0.09)",
      axis: light ? "rgba(15,23,42,0.42)" : "rgba(226,232,240,0.40)",
      text: light ? "#0f172a" : "#e2e8f0",
      muted: light ? "#475569" : "#94a3b8",
      indigo: light ? "#4f46e5" : "#818cf8",
      teal: light ? "#0d9488" : "#2dd4bf",
      gold: light ? "#d97706" : "#fbbf24",
      rose: light ? "#e11d48" : "#fb7185",
      sky: light ? "#2563eb" : "#60a5fa",
      violet: light ? "#7c3aed" : "#c084fc"
    };
  },
  setupCanvas(canvas, w, h) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = "100%";
    canvas.style.maxWidth = w + "px";
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  },
  drawGrid(ctx, w, h, ox, oy, scale, c) {
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1;
    for (let x = ox % scale; x < w; x += scale) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = oy % scale; y < h; y += scale) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
  },
  drawArrow(ctx, x1, y1, x2, y2, color, lw, label) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw || 2.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    if (len > 4) {
      const ang = Math.atan2(dy, dx), hs = 9;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - hs * Math.cos(ang - 0.42), y2 - hs * Math.sin(ang - 0.42));
      ctx.lineTo(x2 - hs * Math.cos(ang + 0.42), y2 - hs * Math.sin(ang + 0.42));
      ctx.closePath(); ctx.fill();
    }
    if (label) {
      ctx.font = "700 12px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(label, x2 + 6, y2 - 5);
    }
    ctx.restore();
  },
  observeTheme(redraw) {
    const obs = new MutationObserver(redraw);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  },
  fmt(v, d = 2) {
    if (!Number.isFinite(v)) return "∞";
    const r = Math.abs(v) < 1e-9 ? 0 : v;
    return Number(r.toFixed(d)).toString();
  }
};

// =========================================================================
// LAB 1: Vector Linear Combination, Dot Product & L1/L2/Linf Unit Balls
// =========================================================================
window.LA.simulators.vectorNormLab = {
  category: "vectors_ops", chapter: "ch0",
  title: { hu: "Vektorok, Skaláris szorzat & L₁/L₂/L∞ Normák Labor", en: "Vectors, Dot Product & L₁/L₂/L∞ Norm Ball Lab", zh: "向量线性组合、点积与 L₁/L₂/L∞ 范数实验室", de: "Vektoren, Skalarprodukt & L₁/L₂/L∞-Norm-Labor" },
  desc: {
    hu: "Állítsd u és v koordinátáit, nézd meg élőben a koszinusz-hasonlóságot, a szöget, a lineáris kombinációt és az L₁/L₂/L∞ egységgömböket!",
    en: "Adjust u and v to inspect live dot product, cosine similarity, angle θ, linear combination u + v, and L₁/L₂/L∞ unit balls.",
    zh: "调节向量 u 与 v，实时观察点积、余弦相似度、夹角 θ、向量和以及 L₁/L₂/L∞ 单位球。",
    de: "Verändere u und v für Live-Skalarprodukt, Kosinus-Ähnlichkeit, Winkel θ, u + v und L₁/L₂/L∞-Einheitskugeln."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>u₁ = <span id="vn_u1v">2.5</span></label><input id="vn_u1" type="range" min="-4" max="4" step="0.5" value="2.5"></div>
        <div class="ctrl"><label>u₂ = <span id="vn_u2v">1.5</span></label><input id="vn_u2" type="range" min="-4" max="4" step="0.5" value="1.5"></div>
        <div class="ctrl"><label>v₁ = <span id="vn_v1v">-1.0</span></label><input id="vn_v1" type="range" min="-4" max="4" step="0.5" value="-1.0"></div>
        <div class="ctrl"><label>v₂ = <span id="vn_v2v">2.5</span></label><input id="vn_v2" type="range" min="-4" max="4" step="0.5" value="2.5"></div>
        <div class="ctrl"><label>${L({ hu: "Egységgömb", en: "Unit Ball", zh: "单位球", de: "Einheitskugel" })}</label>
          <select id="vn_ball"><option value="all">L₁ + L₂ + L∞</option><option value="1">L₁</option><option value="2">L₂</option><option value="inf">L∞</option></select>
        </div>
      </div>
      <canvas class="sim-canvas" id="vn_cv" height="320"></canvas>
      <div class="metric-grid" id="vn_m"></div>
    `;
    const cv = el.querySelector("#vn_cv"), mEl = el.querySelector("#vn_m");
    const ids = ["vn_u1", "vn_u2", "vn_v1", "vn_v2", "vn_ball"];

    function draw() {
      const u1 = +el.querySelector("#vn_u1").value, u2 = +el.querySelector("#vn_u2").value;
      const v1 = +el.querySelector("#vn_v1").value, v2 = +el.querySelector("#vn_v2").value;
      const ball = el.querySelector("#vn_ball").value;
      el.querySelector("#vn_u1v").textContent = U.fmt(u1, 1);
      el.querySelector("#vn_u2v").textContent = U.fmt(u2, 1);
      el.querySelector("#vn_v1v").textContent = U.fmt(v1, 1);
      el.querySelector("#vn_v2v").textContent = U.fmt(v2, 1);

      const W = 680, H = 320, ox = W / 2, oy = H / 2, sc = 34;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawGrid(ctx, W, H, ox, oy, sc, c);

      // Draw unit balls (scaled by 2 for crisp visibility, labeled r=2 or r=1)
      const rBall = sc;
      if (ball === "all" || ball === "inf") {
        ctx.strokeStyle = c.teal; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
        ctx.strokeRect(ox - rBall, oy - rBall, 2 * rBall, 2 * rBall);
        ctx.setLineDash([]);
      }
      if (ball === "all" || ball === "2") {
        ctx.strokeStyle = c.indigo; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(ox, oy, rBall, 0, Math.PI * 2); ctx.stroke();
      }
      if (ball === "all" || ball === "1") {
        ctx.strokeStyle = c.gold; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(ox, oy - rBall); ctx.lineTo(ox + rBall, oy);
        ctx.lineTo(ox, oy + rBall); ctx.lineTo(ox - rBall, oy);
        ctx.closePath(); ctx.stroke();
      }

      const ux = ox + u1 * sc, uy = oy - u2 * sc;
      const vx = ox + v1 * sc, vy = oy - v2 * sc;
      const sx = ox + (u1 + v1) * sc, sy = oy - (u2 + v2) * sc;

      // Parallelogram dashed
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.muted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(ux, uy); ctx.lineTo(sx, sy); ctx.lineTo(vx, vy); ctx.stroke();
      ctx.restore();

      // Projection of u onto v
      const nv2 = v1 * v1 + v2 * v2;
      const dot = u1 * v1 + u2 * v2;
      if (nv2 > 1e-6) {
        const k = dot / nv2;
        const px = ox + k * v1 * sc, py = oy - k * v2 * sc;
        ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = c.rose; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(ux, uy); ctx.lineTo(px, py); ctx.stroke();
        ctx.restore();
        U.drawArrow(ctx, ox, oy, px, py, c.rose, 2, "projᵥ(u)");
      }

      U.drawArrow(ctx, ox, oy, ux, uy, c.indigo, 3, `u=(${U.fmt(u1,1)},${U.fmt(u2,1)})`);
      U.drawArrow(ctx, ox, oy, vx, vy, c.teal, 3, `v=(${U.fmt(v1,1)},${U.fmt(v2,1)})`);
      U.drawArrow(ctx, ox, oy, sx, sy, c.gold, 2.2, "u+v");

      const nu2 = Math.hypot(u1, u2), nv = Math.hypot(v1, v2);
      const cosT = (nu2 > 1e-6 && nv > 1e-6) ? Math.max(-1, Math.min(1, dot / (nu2 * nv))) : 0;
      const deg = (nu2 > 1e-6 && nv > 1e-6) ? (Math.acos(cosT) * 180 / Math.PI) : 0;
      const l1 = Math.abs(u1) + Math.abs(u2), linf = Math.max(Math.abs(u1), Math.abs(u2));

      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">uᵀv (Dot)</div><div class="metric-value">${U.fmt(dot, 2)}</div></div>
        <div class="metric-card"><div class="metric-label">cos θ / θ</div><div class="metric-value">${U.fmt(cosT, 3)} (${U.fmt(deg, 1)}°)</div></div>
        <div class="metric-card"><div class="metric-label">‖u‖₁ / ‖u‖₂ / ‖u‖∞</div><div class="metric-value">${U.fmt(l1,1)} / ${U.fmt(nu2,2)} / ${U.fmt(linf,1)}</div></div>
        <div class="metric-card"><div class="metric-label">u + v</div><div class="metric-value">[${U.fmt(u1+v1,1)}, ${U.fmt(u2+v2,1)}]ᵀ</div></div>
      `;
    }

    ids.forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 2: 2x2 Matrix Grid Transformation & Column Picture Ax = x1*a1 + x2*a2
// =========================================================================
window.LA.simulators.matrixMultLab = {
  category: "vectors_ops", chapter: "ch1",
  title: { hu: "Mátrix-transzformáció & Oszlop-kép (Ax) Labor", en: "Matrix Grid Transformation & Column Picture Lab", zh: "矩阵空间变换与列视角 (Ax) 实验室", de: "Matrix-Gittertransformation & Spaltensicht-Labor" },
  desc: {
    hu: "Figyeld meg, hogyan torzítja egy 2×2-es mátrix a teljes koordinátahálót, és hogyan áll elő Ax = x₁a₁ + x₂a₂ az oszlopok kombinációjaként!",
    en: "Watch a 2×2 matrix warp the coordinate grid and build Ax = x₁a₁ + x₂a₂ directly from transformed basis columns.",
    zh: "观察 2×2 矩阵如何扭曲整个坐标网格，并由两列线性组合直接构造 Ax = x₁a₁ + x₂a₂。",
    de: "Beobachte, wie eine 2×2-Matrix das Koordinatengitter verformt und Ax = x₁a₁ + x₂a₂ aus den Spalten aufbaut."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>a₁₁ = <span id="mm_a11v">1.5</span></label><input id="mm_a11" type="range" min="-2.5" max="2.5" step="0.25" value="1.5"></div>
        <div class="ctrl"><label>a₁₂ = <span id="mm_a12v">0.75</span></label><input id="mm_a12" type="range" min="-2.5" max="2.5" step="0.25" value="0.75"></div>
        <div class="ctrl"><label>a₂₁ = <span id="mm_a21v">0.5</span></label><input id="mm_a21" type="range" min="-2.5" max="2.5" step="0.25" value="0.5"></div>
        <div class="ctrl"><label>a₂₂ = <span id="mm_a22v">1.25</span></label><input id="mm_a22" type="range" min="-2.5" max="2.5" step="0.25" value="1.25"></div>
        <div class="ctrl"><label>x = [<span id="mm_x1v">1</span>, <span id="mm_x2v">1</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="mm_x1" type="range" min="-2" max="2" step="0.5" value="1" style="width:72px;"><input id="mm_x2" type="range" min="-2" max="2" step="0.5" value="1" style="width:72px;"></div>
        </div>
      </div>
      <div class="btn-row" style="margin-bottom:10px;">
        <button class="ghost-btn small" data-p="rot">${L({ hu: "Forgatás 45°", en: "Rotate 45°", zh: "旋转 45°", de: "Drehung 45°" })}</button>
        <button class="ghost-btn small" data-p="shear">${L({ hu: "Nyírás", en: "Shear", zh: "剪切", de: "Scherung" })}</button>
        <button class="ghost-btn small" data-p="refl">${L({ hu: "Tükrözés", en: "Reflection", zh: "镜像反射", de: "Spiegelung" })}</button>
        <button class="ghost-btn small" data-p="proj">${L({ hu: "Projekció (Rang 1)", en: "Projection (Rank 1)", zh: "投影 (秩 1)", de: "Projektion (Rang 1)" })}</button>
      </div>
      <canvas class="sim-canvas" id="mm_cv" height="320"></canvas>
      <div class="metric-grid" id="mm_m"></div>
    `;
    const cv = el.querySelector("#mm_cv"), mEl = el.querySelector("#mm_m");
    const ids = ["mm_a11", "mm_a12", "mm_a21", "mm_a22", "mm_x1", "mm_x2"];

    function draw() {
      const a11 = +el.querySelector("#mm_a11").value, a12 = +el.querySelector("#mm_a12").value;
      const a21 = +el.querySelector("#mm_a21").value, a22 = +el.querySelector("#mm_a22").value;
      const x1 = +el.querySelector("#mm_x1").value, x2 = +el.querySelector("#mm_x2").value;
      el.querySelector("#mm_a11v").textContent = U.fmt(a11, 2);
      el.querySelector("#mm_a12v").textContent = U.fmt(a12, 2);
      el.querySelector("#mm_a21v").textContent = U.fmt(a21, 2);
      el.querySelector("#mm_a22v").textContent = U.fmt(a22, 2);
      el.querySelector("#mm_x1v").textContent = U.fmt(x1, 1);
      el.querySelector("#mm_x2v").textContent = U.fmt(x2, 1);

      const W = 680, H = 320, ox = W / 2, oy = H / 2, sc = 42;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawGrid(ctx, W, H, ox, oy, sc, c);

      // Draw transformed grid
      ctx.save(); ctx.strokeStyle = "rgba(129,140,248,0.28)"; ctx.lineWidth = 1.2;
      for (let i = -5; i <= 5; i++) {
        // vertical line x = i
        const p1x = ox + (a11 * i + a12 * (-5)) * sc, p1y = oy - (a21 * i + a22 * (-5)) * sc;
        const p2x = ox + (a11 * i + a12 * 5) * sc, p2y = oy - (a21 * i + a22 * 5) * sc;
        ctx.beginPath(); ctx.moveTo(p1x, p1y); ctx.lineTo(p2x, p2y); ctx.stroke();
        // horizontal line y = i
        const q1x = ox + (a11 * (-5) + a12 * i) * sc, q1y = oy - (a21 * (-5) + a22 * i) * sc;
        const q2x = ox + (a11 * 5 + a12 * i) * sc, q2y = oy - (a21 * 5 + a22 * i) * sc;
        ctx.beginPath(); ctx.moveTo(q1x, q1y); ctx.lineTo(q2x, q2y); ctx.stroke();
      }
      ctx.restore();

      const y1 = a11 * x1 + a12 * x2, y2 = a21 * x1 + a22 * x2;
      // Input x (dashed)
      ctx.save(); ctx.setLineDash([4, 3]);
      U.drawArrow(ctx, ox, oy, ox + x1 * sc, oy - x2 * sc, c.muted, 2, "x");
      ctx.restore();

      // Columns a1, a2
      U.drawArrow(ctx, ox, oy, ox + a11 * sc, oy - a21 * sc, c.indigo, 3, "a₁=Ae₁");
      U.drawArrow(ctx, ox, oy, ox + a12 * sc, oy - a22 * sc, c.teal, 3, "a₂=Ae₂");
      // Output Ax
      U.drawArrow(ctx, ox, oy, ox + y1 * sc, oy - y2 * sc, c.gold, 3.2, `Ax=(${U.fmt(y1,2)},${U.fmt(y2,2)})`);

      const det = a11 * a22 - a12 * a21;
      const rank = Math.abs(det) > 1e-4 ? 2 : (Math.hypot(a11, a12, a21, a22) > 1e-4 ? 1 : 0);
      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">Ax = x₁a₁ + x₂a₂</div><div class="metric-value">[${U.fmt(y1,2)}, ${U.fmt(y2,2)}]ᵀ</div></div>
        <div class="metric-card"><div class="metric-label">det(A)</div><div class="metric-value">${U.fmt(det, 2)}</div></div>
        <div class="metric-card"><div class="metric-label">rank(A)</div><div class="metric-value">${rank} / 2</div></div>
        <div class="metric-card"><div class="metric-label">tr(A)</div><div class="metric-value">${U.fmt(a11 + a22, 2)}</div></div>
      `;
    }

    const presets = { rot: [0.75, -0.75, 0.75, 0.75], shear: [1, 1.25, 0, 1], refl: [0, 1, 1, 0], proj: [1, 1, 0.5, 0.5] };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => {
      const p = presets[b.dataset.p];
      ["mm_a11", "mm_a12", "mm_a21", "mm_a22"].forEach((id, i) => { el.querySelector("#" + id).value = p[i]; });
      draw();
    }));
    ids.forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 3: Determinant as Signed Parallelogram Area & Orientation Flip
// =========================================================================
window.LA.simulators.detAreaLab = {
  category: "vectors_ops", chapter: "ch2",
  title: { hu: "Determináns & Előjeles Terület / Orientáció Labor", en: "Determinant, Signed Area & Orientation Lab", zh: "行列式有向面积与定向翻转实验室", de: "Determinante, Orientierte Fläche & Vorzeichen-Labor" },
  desc: {
    hu: "Húzd el a₁ és a₂ oszlopvektorokat: figyeld, hogyan változik a paralelogramma színe (kék = pozitív/CCW, piros = tükrözött/CW) és hogyan lapul 0-ra szingularitásnál!",
    en: "Adjust columns a₁ and a₂ to see how the parallelogram area equals |det(A)|, flips color when orientation reverses (det < 0), and flattens at det = 0.",
    zh: "调节两列向量 a₁ 与 a₂，观察平行四边形面积 |det(A)|、定向翻转（负行列式变红）以及共线奇异坍缩！",
    de: "Verändere a₁ und a₂: erlebe |det(A)| als Parallelogrammfläche, Farbwechsel bei Orientierungsumkehr (det < 0) und Kollaps bei det = 0."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>a₁ = [<span id="da_a1v">2.5</span>, <span id="da_a2v">0.5</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="da_a1" type="range" min="-3.5" max="3.5" step="0.25" value="2.5"><input id="da_a2" type="range" min="-3.5" max="3.5" step="0.25" value="0.5"></div>
        </div>
        <div class="ctrl"><label>a₂ = [<span id="da_b1v">0.75</span>, <span id="da_b2v">2.0</span>]ᵀ</label>
          <div style="display:flex;gap:6px;"><input id="da_b1" type="range" min="-3.5" max="3.5" step="0.25" value="0.75"><input id="da_b2" type="range" min="-3.5" max="3.5" step="0.25" value="2.0"></div>
        </div>
        <div class="ctrl"><label>${L({ hu: "Gyors esetek", en: "Quick Cases", zh: "快捷预设", de: "Schnellwahl" })}</label>
          <div class="btn-row">
            <button class="ghost-btn small" data-dp="pos">det &gt; 0</button>
            <button class="ghost-btn small" data-dp="neg">det &lt; 0</button>
            <button class="ghost-btn small" data-dp="zero">det = 0</button>
          </div>
        </div>
      </div>
      <canvas class="sim-canvas" id="da_cv" height="310"></canvas>
      <div class="metric-grid" id="da_m"></div>
    `;
    const cv = el.querySelector("#da_cv"), mEl = el.querySelector("#da_m");
    const ids = ["da_a1", "da_a2", "da_b1", "da_b2"];

    function draw() {
      const a1 = +el.querySelector("#da_a1").value, a2 = +el.querySelector("#da_a2").value;
      const b1 = +el.querySelector("#da_b1").value, b2 = +el.querySelector("#da_b2").value;
      el.querySelector("#da_a1v").textContent = U.fmt(a1, 2);
      el.querySelector("#da_a2v").textContent = U.fmt(a2, 2);
      el.querySelector("#da_b1v").textContent = U.fmt(b1, 2);
      el.querySelector("#da_b2v").textContent = U.fmt(b2, 2);

      const W = 680, H = 310, ox = W / 2, oy = H / 2, sc = 36;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      U.drawGrid(ctx, W, H, ox, oy, sc, c);

      // Reference unit square
      ctx.save(); ctx.strokeStyle = c.muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
      ctx.strokeRect(ox, oy - sc, sc, sc);
      ctx.restore();

      const det = a1 * b2 - b1 * a2;
      const fillCol = Math.abs(det) < 1e-4 ? "rgba(251,191,36,0.22)" : (det > 0 ? "rgba(45,212,191,0.22)" : "rgba(251,113,133,0.24)");
      const strokeCol = Math.abs(det) < 1e-4 ? c.gold : (det > 0 ? c.teal : c.rose);

      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + a1 * sc, oy - a2 * sc);
      ctx.lineTo(ox + (a1 + b1) * sc, oy - (a2 + b2) * sc);
      ctx.lineTo(ox + b1 * sc, oy - b2 * sc);
      ctx.closePath();
      ctx.fillStyle = fillCol; ctx.fill();
      ctx.strokeStyle = strokeCol; ctx.lineWidth = 2.2; ctx.stroke();

      U.drawArrow(ctx, ox, oy, ox + a1 * sc, oy - a2 * sc, c.indigo, 3, "a₁");
      U.drawArrow(ctx, ox, oy, ox + b1 * sc, oy - b2 * sc, c.gold, 3, "a₂");

      const orient = Math.abs(det) < 1e-4
        ? L({ hu: "SZINGULÁRIS (lapos)", en: "SINGULAR (collapsed)", zh: "奇异（坍塌）", de: "SINGULÄR (kollabiert)" })
        : det > 0
          ? L({ hu: "Pozitív (CCW megtartva)", en: "Positive (CCW preserved)", zh: "正定向（保持逆时针）", de: "Positiv (erhalten)" })
          : L({ hu: "Negatív (tükrözött CW)", en: "Negative (flipped CW)", zh: "负定向（镜像翻转）", de: "Negativ (gespiegelt)" });

      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">det(A) = a₁₁a₂₂ − a₁₂a₂₁</div><div class="metric-value">${U.fmt(det, 3)}</div></div>
        <div class="metric-card"><div class="metric-label">${L({ hu: "Terület |det(A)|", en: "Area |det(A)|", zh: "面积 |det(A)|", de: "Fläche |det(A)|" })}</div><div class="metric-value">${U.fmt(Math.abs(det), 3)}</div></div>
        <div class="metric-card"><div class="metric-label">${L({ hu: "Orientáció", en: "Orientation", zh: "定向", de: "Orientierung" })}</div><div class="metric-value" style="font-size:13.5px;color:${strokeCol};">${orient}</div></div>
        <div class="metric-card"><div class="metric-label">${L({ hu: "Invertálható?", en: "Invertible?", zh: "是否可逆？", de: "Invertierbar?" })}</div><div class="metric-value">${Math.abs(det) > 1e-4 ? "✓ YES" : "✕ NO"}</div></div>
      `;
    }

    const dp = { pos: [2.5, 0.5, 0.75, 2.0], neg: [0.5, 2.25, 2.5, 0.5], zero: [2.0, 1.0, -3.0, -1.5] };
    el.querySelectorAll("[data-dp]").forEach((b) => b.addEventListener("click", () => {
      const p = dp[b.dataset.dp];
      ids.forEach((id, i) => { el.querySelector("#" + id).value = p[i]; });
      draw();
    }));
    ids.forEach((id) => el.querySelector("#" + id).addEventListener("input", draw));
    draw();
    return U.observeTheme(draw);
  }
};

// =========================================================================
// LAB 4: 2x2 Linear System Row Picture + Column Picture + Elimination
// =========================================================================
window.LA.simulators.gaussElimLab = {
  category: "systems_rank", chapter: "ch3",
  title: { hu: "Egyenletrendszerek: Sor-kép, Oszlop-kép & Elimináció Labor", en: "Linear Systems: Row Picture, Column Picture & Elimination Lab", zh: "线性方程组：行图像、列图像与消元实验室", de: "Lineare Systeme: Zeilen-, Spaltensicht & Elimination" },
  desc: {
    hu: "Válts egyedi, végtelen és ellentmondásos rendszerek között, vagy módosítsd b₁, b₂ értékét — lásd egyszerre a metsző egyeneseket (balra) és az oszlopkombinációt (jobbra)!",
    en: "Explore unique, infinite, and inconsistent 2×2 systems side-by-side in the Row Picture (left) and Column Picture (right) with live PA = LU elimination.",
    zh: "并排对比 2×2 方程组的行图像（左）与列图像（右），实时切换唯一解、无穷多解与无解情形并查看消元主元！",
    de: "Erkunde eindeutige, unendliche und inkonsistente 2×2-Systeme parallel in Zeilensicht (links) und Spaltensicht (rechts)."
  },
  mount(el, lang) {
    const U = window.LA._u, L = (o) => U.tL(lang, o);
    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${L({ hu: "Rendszer típusa", en: "System Preset", zh: "方程组预设", de: "System-Preset" })}</label>
          <select id="ge_pre">
            <option value="uniq">${L({ hu: "1) Egyedi: 2x−y=1, x+y=5", en: "1) Unique: 2x−y=1, x+y=5", zh: "1) 唯一解: 2x−y=1, x+y=5", de: "1) Eindeutig: 2x−y=1, x+y=5" })}</option>
            <option value="inf">${L({ hu: "2) Végtelen: x−2y=2, 2x−4y=4", en: "2) Infinite: x−2y=2, 2x−4y=4", zh: "2) 无穷多解: x−2y=2, 2x−4y=4", de: "2) Unendlich: x−2y=2, 2x−4y=4" })}</option>
            <option value="none">${L({ hu: "3) Ellentmondás: x−2y=2, 2x−4y=1", en: "3) No solution: x−2y=2, 2x−4y=1", zh: "3) 无解: x−2y=2, 2x−4y=1", de: "3) Keine Lösung: x−2y=2, 2x−4y=1" })}</option>
            <option value="swap">${L({ hu: "4) Sorcsere kell (P): 0x+2y=4, 3x+y=5", en: "4) Row swap needed (P): 0x+2y=4, 3x+y=5", zh: "4) 需要换行 (P): 0x+2y=4, 3x+y=5", de: "4) Zeilentausch nötig: 0x+2y=4, 3x+y=5" })}</option>
          </select>
        </div>
        <div class="ctrl"><label>b₁ = <span id="ge_b1v">1</span></label><input id="ge_b1" type="range" min="-6" max="6" step="0.5" value="1"></div>
        <div class="ctrl"><label>b₂ = <span id="ge_b2v">5</span></label><input id="ge_b2" type="range" min="-6" max="6" step="0.5" value="5"></div>
      </div>
      <canvas class="sim-canvas" id="ge_cv" height="310"></canvas>
      <div class="metric-grid" id="ge_m"></div>
    `;
    const cv = el.querySelector("#ge_cv"), mEl = el.querySelector("#ge_m");
    const preEl = el.querySelector("#ge_pre"), b1El = el.querySelector("#ge_b1"), b2El = el.querySelector("#ge_b2");
    const mats = {
      uniq: { A: [[2, -1], [1, 1]], b: [1, 5] },
      inf: { A: [[1, -2], [2, -4]], b: [2, 4] },
      none: { A: [[1, -2], [2, -4]], b: [2, 1] },
      swap: { A: [[0, 2], [3, 1]], b: [4, 5] }
    };

    function drawLine(ctx, a, b, rhs, ox, oy, sc, color, halfW, halfH) {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.4;
      ctx.beginPath();
      if (Math.abs(b) > 1e-6) {
        const xMin = -halfW / sc, xMax = halfW / sc;
        ctx.moveTo(ox + xMin * sc, oy - ((rhs - a * xMin) / b) * sc);
        ctx.lineTo(ox + xMax * sc, oy - ((rhs - a * xMax) / b) * sc);
      } else if (Math.abs(a) > 1e-6) {
        const xv = rhs / a;
        ctx.moveTo(ox + xv * sc, oy - halfH);
        ctx.lineTo(ox + xv * sc, oy + halfH);
      }
      ctx.stroke(); ctx.restore();
    }

    function draw() {
      const cfg = mats[preEl.value];
      const [[a11, a12], [a21, a22]] = cfg.A;
      const b1 = +b1El.value, b2 = +b2El.value;
      el.querySelector("#ge_b1v").textContent = U.fmt(b1, 1);
      el.querySelector("#ge_b2v").textContent = U.fmt(b2, 1);

      const W = 680, H = 310, halfW = 340, sc = 26;
      const ctx = U.setupCanvas(cv, W, H), c = U.colors();
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);

      // Left panel: Row picture
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, halfW - 1, H); ctx.clip();
      U.drawGrid(ctx, halfW, H, halfW / 2, H / 2, sc, c);
      drawLine(ctx, a11, a12, b1, halfW / 2, H / 2, sc, c.indigo, halfW / 2, H / 2);
      drawLine(ctx, a21, a22, b2, halfW / 2, H / 2, sc, c.gold, halfW / 2, H / 2);

      const det = a11 * a22 - a12 * a21;
      let status = "", xSol = null;
      if (Math.abs(det) > 1e-6) {
        const x1 = (b1 * a22 - a12 * b2) / det;
        const x2 = (a11 * b2 - b1 * a21) / det;
        xSol = [x1, x2];
        ctx.fillStyle = c.teal;
        ctx.beginPath(); ctx.arc(halfW / 2 + x1 * sc, H / 2 - x2 * sc, 5.5, 0, Math.PI * 2); ctx.fill();
        status = `Unique: x = [${U.fmt(x1,2)}, ${U.fmt(x2,2)}]ᵀ`;
      } else {
        const ratio = Math.abs(a11) > 1e-6 ? a21 / a11 : (Math.abs(a12) > 1e-6 ? a22 / a12 : 0);
        if (Math.abs(b2 - ratio * b1) < 1e-4) status = L({ hu: "∞ sok megoldás (0 = 0)", en: "∞ solutions (0 = 0)", zh: "无穷多解 (0 = 0)", de: "∞ Lösungen (0 = 0)" });
        else status = L({ hu: "Nincs megoldás (0 = c ≠ 0)", en: "Inconsistent (0 = c ≠ 0)", zh: "无解 (0 = c ≠ 0)", de: "Inkonsistent (0 = c ≠ 0)" });
      }
      ctx.fillStyle = c.text; ctx.font = "700 12px sans-serif";
      ctx.fillText(L({ hu: "Sor-kép (Egyenesek metszése)", en: "Row Picture (Intersecting Lines)", zh: "行图像（直线交点）", de: "Zeilensicht (Geradenschnitt)" }), 12, 20);
      ctx.restore();

      // Divider
      ctx.strokeStyle = c.axis; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, H); ctx.stroke();

      // Right panel: Column picture
      ctx.save(); ctx.beginPath(); ctx.rect(halfW + 1, 0, halfW - 1, H); ctx.clip();
      const ox2 = halfW + halfW / 2, oy2 = H / 2;
      ctx.translate(halfW, 0);
      U.drawGrid(ctx, halfW, H, halfW / 2, H / 2, sc, c);
      ctx.translate(-halfW, 0);
      U.drawArrow(ctx, ox2, oy2, ox2 + a11 * sc, oy2 - a21 * sc, c.indigo, 2.8, "a₁");
      U.drawArrow(ctx, ox2, oy2, ox2 + a12 * sc, oy2 - a22 * sc, c.gold, 2.8, "a₂");
      U.drawArrow(ctx, ox2, oy2, ox2 + b1 * sc, oy2 - b2 * sc, c.rose, 2.8, "b");
      if (xSol) {
        const s1x = ox2 + xSol[0] * a11 * sc, s1y = oy2 - xSol[0] * a21 * sc;
        ctx.save(); ctx.setLineDash([4, 3]);
        U.drawArrow(ctx, ox2, oy2, s1x, s1y, c.teal, 2, "x₁a₁");
        U.drawArrow(ctx, s1x, s1y, ox2 + b1 * sc, oy2 - b2 * sc, c.teal, 2, "x₂a₂");
        ctx.restore();
      }
      ctx.fillStyle = c.text; ctx.font = "700 12px sans-serif";
      ctx.fillText(L({ hu: "Oszlop-kép (x₁a₁ + x₂a₂ = b)", en: "Column Picture (x₁a₁ + x₂a₂ = b)", zh: "列图像 (x₁a₁ + x₂a₂ = b)", de: "Spaltensicht (x₁a₁ + x₂a₂ = b)" }), halfW + 12, 20);
      ctx.restore();

      const swapped = Math.abs(a11) < Math.abs(a21);
      const u11 = swapped ? a21 : a11, u12 = swapped ? a22 : a12;
      const r21 = swapped ? a11 : a21, r22 = swapped ? a12 : a22;
      const mult = Math.abs(u11) > 1e-6 ? r21 / u11 : 0;
      const u22 = r22 - mult * u12;
      mEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${L({ hu: "Státusz", en: "Outcome", zh: "解状态", de: "Ergebnis" })}</div><div class="metric-value" style="font-size:13.5px;">${status}</div></div>
        <div class="metric-card"><div class="metric-label">PA = LU ${L({ hu: "Pivotok", en: "Pivots", zh: "主元", de: "Pivots" })}</div><div class="metric-value">u₁₁=${U.fmt(u11,2)}, u₂₂=${U.fmt(u22,2)}</div></div>
        <div class="metric-card"><div class="metric-label">P (${L({ hu: "Sorcsere", en: "Swap", zh: "换行", de: "Tausch" })})</div><div class="metric-value">${swapped ? "P = [[0,1],[1,0]]" : "P = I"}</div></div>
        <div class="metric-card"><div class="metric-label">l₂₁ (${L({ hu: "Szorzó", en: "Mult", zh: "乘子", de: "Faktor" })})</div><div class="metric-value">${U.fmt(mult, 2)}</div></div>
      `;
    }

    preEl.addEventListener("change", () => {
      const cfg = mats[preEl.value];
      b1El.value = cfg.b[0]; b2El.value = cfg.b[1];
      draw();
    });
    b1El.addEventListener("input", draw);
    b2El.addEventListener("input", draw);
    draw();
    return U.observeTheme(draw);
  }
};
