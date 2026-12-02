  (function scene() {
    var svg = $("land"), r = rng(42), g = mk(svg, "g", {});
    mk(g, "path", { d: "M0 190 L120 120 L230 175 L380 100 L520 170 L680 110 L840 175 L1000 95 L1200 170 V320 H0 Z", fill: "#5f87b8" });
    mk(g, "path", { d: "M0 215 Q300 170 600 210 T1200 195 V330 H0 Z", fill: "#a9c9e9", opacity: "0.45" });
    mk(g, "path", { d: "M0 240 Q300 190 600 235 T1200 225 V500 H0 Z", fill: "#2f8a3a" });
    function row(y, rmin, rmax, cols) {
      for (var x = -20; x < 1240; x += 26) {
        mk(g, "circle", { cx: x + r() * 14, cy: y + r() * 36, r: rmin + r() * (rmax - rmin), fill: cols[Math.floor(r() * cols.length)] });
      }
    }
    row(255, 26, 40, ["#46a64d", "#3a9843", "#52b257"]);
    for (var i = 0; i < 9; i++) {
      var hx = 40 + i * 135 + r() * 60, hy = 285 + r() * 30;
      mk(g, "rect", { x: hx, y: hy, width: 34, height: 18, fill: "#f4efe4" });
      mk(g, "polygon", { points: (hx - 4) + "," + hy + " " + (hx + 17) + "," + (hy - 14) + " " + (hx + 38) + "," + hy, fill: "#c93a2c" });
    }
    for (var p = 0; p < 9; p++) smallPalm(g, 50 + p * 140 + r() * 50, 330 + r() * 20, 95 + r() * 55, r);
    row(320, 28, 44, ["#2d8a3a", "#247d33", "#359443"]);
    row(390, 30, 46, ["#1d6e2d", "#17602a", "#237a33"]);
    row(450, 32, 48, ["#0f4d20", "#0b4219", "#135a25"]);
  })();
