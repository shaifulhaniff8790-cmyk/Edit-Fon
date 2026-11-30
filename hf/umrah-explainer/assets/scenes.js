// Illustrated backgrounds (clearly graphics, not footage), drawn from timeline time only.
(function () {
  const W = 1080, H = 1920;
  // deterministic PRNG (no Math.random)
  function lcg(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

  // ---------------- TAWAF ----------------
  const KX = 540, KY = 266;           // Kaabah base centre on the mataf
  const RY = 0.40;                     // ellipse squash (elevated view)
  const pilgrims = [];
  (function build() {
    const r = lcg(7);
    for (let rad = 130; rad < 820; rad += 30) {
      const n = Math.round((2 * Math.PI * rad) / (rad < 320 ? 12 : 16));
      const omega = 0.20 * Math.sqrt(140 / rad);              // inner rings walk faster
      for (let i = 0; i < n; i++) {
        if (r() < (rad > 560 ? 0.55 : 0.2)) continue;          // gaps, thinner outer rings
        const c = r();
        pilgrims.push({
          rad: rad + (r() - 0.5) * 14, th: (i / n) * Math.PI * 2 + r() * 0.2, omega: omega * (0.9 + r() * 0.2),
          ph: r() * 6.28,
          col: c < 0.78 ? "#fbf8f1" : c < 0.86 ? "#e9e2d2" : c < 0.93 ? "#2a2a2a" : "#7d93ad",
        });
      }
    }
  })();

  function drawArcade(g, y0, h, lit) {
    const sky = g.createLinearGradient(0, 0, 0, y0);
    sky.addColorStop(0, "#0d1730"); sky.addColorStop(1, "#22355f");
    g.fillStyle = sky; g.fillRect(0, 0, W, y0);
    g.fillStyle = "#d8ccb2"; g.fillRect(0, y0, W, h);
    for (let x = -20; x < W + 40; x += 64) {               // arches
      g.fillStyle = lit;
      g.beginPath(); g.moveTo(x + 10, y0 + h); g.lineTo(x + 10, y0 + 32); g.arc(x + 32, y0 + 32, 22, Math.PI, 0); g.lineTo(x + 54, y0 + h); g.fill();
    }
    g.fillStyle = "#bfb193"; g.fillRect(0, y0 + h - 8, W, 8);
    g.fillStyle = "#c9bc9f"; g.fillRect(0, y0 - 10, W, 12);
  }

  function drawKaabah(g) {
    const fw = 176, sw = 56, h = 160, x = KX - fw / 2 - sw / 3, y = KY - h;
    // right side face
    g.fillStyle = "#0b0b0b";
    g.beginPath(); g.moveTo(x + fw, y); g.lineTo(x + fw + sw, y - 22); g.lineTo(x + fw + sw, y + h - 22); g.lineTo(x + fw, y + h); g.fill();
    // top face
    g.fillStyle = "#2a2a2a";
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + sw, y - 22); g.lineTo(x + fw + sw, y - 22); g.lineTo(x + fw, y); g.fill();
    // front face
    const fg = g.createLinearGradient(x, 0, x + fw, 0); fg.addColorStop(0, "#1a1a1a"); fg.addColorStop(1, "#050505");
    g.fillStyle = fg; g.fillRect(x, y, fw, h);
    // gold band (hizam)
    g.fillStyle = "#caa24c"; g.fillRect(x, y + 36, fw, 15);
    g.beginPath(); g.moveTo(x + fw, y + 36); g.lineTo(x + fw + sw, y + 14); g.lineTo(x + fw + sw, y + 29); g.lineTo(x + fw, y + 51); g.fill();
    g.fillStyle = "#8f7130"; g.fillRect(x, y + 41, fw, 2); g.fillRect(x, y + 46, fw, 1);
    // door
    g.fillStyle = "#c9a04a"; g.fillRect(x + fw - 54, y + 76, 32, 56);
    g.fillStyle = "#e3c472"; g.fillRect(x + fw - 50, y + 80, 24, 48);
  }

  function drawHijr(g) {             // low white wall of Hijr Ismail (north-west side)
    g.strokeStyle = "#f4efe4"; g.lineWidth = 9;
    g.beginPath(); g.ellipse(KX - 140, KY - 30, 84, 84 * RY, 0, Math.PI * 0.5, Math.PI * 1.5); g.stroke();
  }
  function drawMaqam(g) {
    g.fillStyle = "#cfa850"; g.beginPath(); g.ellipse(KX + 40, KY + 50, 10, 6, 0, 0, Math.PI * 2); g.fill();
    g.fillRect(KX + 32, KY + 30, 16, 20); g.beginPath(); g.arc(KX + 40, KY + 30, 8, Math.PI, 0); g.fill();
  }

  function drawPilgrims(g, t, back) {
    for (const p of pilgrims) {
      const th = p.th - p.omega * t;                        // counter-clockwise seen from above
      const s = Math.sin(th);
      if (back ? s > -0.05 : s <= -0.05) continue;
      const wob = Math.sin(t * 0.9 + p.ph) * 3;
      const px = KX + (p.rad + wob) * Math.cos(th);
      const py = KY + (p.rad + wob) * RY * s;
      if (px < -20 || px > W + 20) continue;
      const sz = 3.4 + Math.max(0, py - 120) / 260;          // nearer = larger
      g.fillStyle = p.col;
      g.beginPath(); g.ellipse(px, py - sz * 0.6, sz * 0.8, sz * 1.25, 0, 0, Math.PI * 2); g.fill();
    }
  }

  function drawTawaf(cv, t) {
    const g = cv.getContext("2d");
    drawArcade(g, 20, 70, "#f3cf86");
    const fl = g.createLinearGradient(0, 90, 0, H);
    fl.addColorStop(0, "#d9d3c6"); fl.addColorStop(0.25, "#efebe3"); fl.addColorStop(1, "#f6f3ed");
    g.fillStyle = fl; g.fillRect(0, 90, W, H - 90);
    g.strokeStyle = "rgba(160,150,130,.18)"; g.lineWidth = 2;   // marble ring seams
    for (let r = 160; r < 900; r += 120) { g.beginPath(); g.ellipse(KX, KY, r, r * RY, 0, 0, Math.PI * 2); g.stroke(); }
    // warm light pool around the Kaabah
    const glow = g.createRadialGradient(KX, KY - 40, 20, KX, KY - 40, 420);
    glow.addColorStop(0, "rgba(255,226,160,.35)"); glow.addColorStop(1, "rgba(255,226,160,0)");
    g.fillStyle = glow; g.fillRect(0, 0, W, 900);
    g.save(); g.beginPath(); g.rect(0, 96, W, H); g.clip();
    drawPilgrims(g, t, true);
    g.restore();
    drawHijr(g);
    drawKaabah(g);
    drawMaqam(g);
    drawPilgrims(g, t, false);
    // lamp posts at the far sides (visible beside the presenter)
    for (const lx of [70, 1010]) {
      g.fillStyle = "#b9ad93"; g.fillRect(lx - 5, 380, 10, 520);
      g.fillStyle = "#ffe2a0"; g.beginPath(); g.arc(lx, 372, 16, 0, Math.PI * 2); g.fill();
    }
  }

  // ---------------- MASJID NABAWI ----------------
  function minaret(g, x, top, base) {
    g.fillStyle = "#efe6d4"; g.fillRect(x - 16, top + 60, 32, base - top - 60);
    g.fillStyle = "#e2d6bf"; g.fillRect(x - 22, base - 120, 44, 120);
    for (const yy of [top + 120, top + 240]) {               // balconies
      g.fillStyle = "#d7c9ad"; g.fillRect(x - 26, yy, 52, 12);
      g.fillStyle = "#6fd39a"; g.fillRect(x - 20, yy - 10, 40, 6);
    }
    g.fillStyle = "#efe6d4"; g.beginPath(); g.moveTo(x - 14, top + 60); g.lineTo(x, top); g.lineTo(x + 14, top + 60); g.fill();
    g.strokeStyle = "#d8b45a"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, top); g.lineTo(x, top - 24); g.stroke();
    g.fillStyle = "#d8b45a"; g.beginPath(); g.arc(x, top - 30, 6, 0.6, Math.PI * 2 - 0.6); g.fill();
  }

  function greenDome(g, cx, by, r) {
    g.fillStyle = "#e7dcc6"; g.fillRect(cx - r - 10, by - 36, 2 * r + 20, 36);        // drum
    const dg = g.createLinearGradient(cx - r, 0, cx + r, 0);
    dg.addColorStop(0, "#1f7a4a"); dg.addColorStop(0.45, "#35a368"); dg.addColorStop(1, "#16603a");
    g.fillStyle = dg; g.beginPath(); g.moveTo(cx - r, by - 36);
    g.bezierCurveTo(cx - r, by - 36 - r * 1.3, cx + r, by - 36 - r * 1.3, cx + r, by - 36); g.fill();
    g.strokeStyle = "#d8b45a"; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, by - 36 - r * 0.98); g.lineTo(cx, by - 36 - r * 0.98 - 30); g.stroke();
    g.fillStyle = "#d8b45a"; g.beginPath(); g.arc(cx, by - 36 - r * 0.98 - 36, 7, 0.6, Math.PI * 2 - 0.6); g.fill();
  }

  function umbrella(g, x, y, open) {   // open: 0 folded .. 1 fully open
    const w = 40 + 160 * open, d = 90 - 60 * open;
    g.fillStyle = "#cfc6b3"; g.fillRect(x - 5, y, 10, 300);
    g.fillStyle = "rgba(255,230,170,.9)"; g.beginPath(); g.arc(x, y + 40, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fbf8f2"; g.beginPath(); g.moveTo(x - w, y + d * 0.2); g.quadraticCurveTo(x, y - d, x + w, y + d * 0.2);
    g.quadraticCurveTo(x, y + 8, x - w, y + d * 0.2); g.fill();
    g.strokeStyle = "rgba(180,170,150,.6)"; g.lineWidth = 2;
    for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x, y - d * 0.45); g.lineTo(x + (w * k) / 2.2, y + d * 0.12); g.stroke(); }
  }

  function drawNabawi(cv, t) {
    const g = cv.getContext("2d");
    const sky = g.createLinearGradient(0, 0, 0, 760);
    sky.addColorStop(0, "#1e2a52"); sky.addColorStop(0.55, "#7a5a8c"); sky.addColorStop(1, "#f0a96b");
    g.fillStyle = sky; g.fillRect(0, 0, W, 760);
    // facade
    g.fillStyle = "#e9dfcb"; g.fillRect(0, 470, W, 260);
    for (let x = -10; x < W + 40; x += 70) {
      g.fillStyle = "#f6cf86"; g.beginPath(); g.moveTo(x + 14, 720); g.lineTo(x + 14, 560); g.arc(x + 35, 560, 21, Math.PI, 0); g.lineTo(x + 56, 720); g.fill();
    }
    g.fillStyle = "#d6c9ae"; g.fillRect(0, 462, W, 14);
    greenDome(g, 880, 470, 92);
    minaret(g, 80, 60, 720);
    minaret(g, 1010, 150, 720);
    minaret(g, 640, 120, 470);
    // courtyard
    const fl = g.createLinearGradient(0, 730, 0, H); fl.addColorStop(0, "#e6dfd2"); fl.addColorStop(1, "#f5f1ea");
    g.fillStyle = fl; g.fillRect(0, 730, W, H - 730);
    // umbrellas open during the first 2.2 s, then breathe very slightly
    const o = Math.min(1, Math.max(0, (t - 0.3) / 2.2));
    const open = 1 - Math.pow(1 - o, 3);
    for (const [ux, uy] of [[60, 620], [290, 640], [800, 640], [1040, 620], [170, 770], [930, 770]]) umbrella(g, ux, uy, open);
  }

  window.__scenes = { drawTawaf, drawNabawi };
})();
