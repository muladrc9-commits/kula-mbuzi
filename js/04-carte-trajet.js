(function tripMap() {
    var svg = $("map"); if (!svg) return;
    var W = 440, H = 340, FONT = "Poppins, system-ui, sans-serif";
    var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var r = rng(11);
    function T(p) { return { x: (p[0] - 640) * 0.62 + 24, y: (p[1] - 150) * 0.62 + 30 }; }
    var raw = [[668,543],[700,540],[745,540],[775,533],[815,517],[830,500],[858,490],[878,488],[905,505],[930,513],[950,500],[965,470],[975,445],[1000,430],[1020,425],[1045,425],[1060,412],[1080,398],[1105,385],[1105,365],[1125,345],[1140,325],[1165,318],[1190,298],[1215,285],[1218,255],[1225,245],[1245,240],[1250,185]];
    var pts = raw.map(T), A = pts[0], B = pts[pts.length - 1];

    var defs = mk(svg, "defs", {});
    var bg = mk(defs, "linearGradient", { id: "mbg", x1: 0, y1: 0, x2: 0, y2: 1 });
    mk(bg, "stop", { offset: 0, "stop-color": "#13321e" }); mk(bg, "stop", { offset: 1, "stop-color": "#08150c" });
    var rg = mk(defs, "linearGradient", { id: "rg", gradientUnits: "userSpaceOnUse", x1: A.x, y1: A.y, x2: B.x, y2: B.y });
    mk(rg, "stop", { offset: 0, "stop-color": "#ff4a50" }); mk(rg, "stop", { offset: 0.5, "stop-color": "#ffd21f" }); mk(rg, "stop", { offset: 1, "stop-color": "#2fd36b" });
    mk(svg, "rect", { width: W, height: H, fill: "url(#mbg)" });

    function txt(x, y, t, anchor, size, fill, weight, halo) {
      var o = { x: x, y: y, "text-anchor": anchor, "font-size": size, "font-weight": weight || 700, fill: fill, "font-family": FONT };
      if (halo) { o.stroke = "#06110a"; o["stroke-width"] = 4; o["paint-order"] = "stroke"; o["stroke-linejoin"] = "round"; }
      var e = mk(svg, "text", o); e.textContent = t; return e;
    }
    function blob(cx, cy, rad) {
      var n = 22, p2 = [], i, j;
      for (i = 0; i < n; i++) { var an = i / n * Math.PI * 2, k = rad * (1 + (r() - 0.5) * 0.22); p2.push({ x: cx + Math.cos(an) * k, y: cy + Math.sin(an) * k * 0.82 }); }
      var l = p2[n - 1], f = p2[0], d = "M" + (l.x + f.x) / 2 + " " + (l.y + f.y) / 2;
      for (j = 0; j < n; j++) { var p = p2[j], q = p2[(j + 1) % n]; d += " Q" + p.x + " " + p.y + " " + (p.x + q.x) / 2 + " " + (p.y + q.y) / 2; }
      return d;
    }
    [[0.82, 0.18], [0.16, 0.2], [0.9, 0.78], [0.3, 0.9], [0.55, 0.5]].forEach(function (c) {
      for (var i = 1; i <= 4; i++) mk(svg, "path", { d: blob(W * c[0], H * c[1], 18 * i), fill: "none", stroke: "rgba(255,226,140,0.09)", "stroke-width": 1.2 });
    });

    var d = "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1), i;
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2b = pts[i + 1], p3 = pts[i + 2] || p2b;
      d += " C" + (p1.x + (p2b.x - p0.x) / 6).toFixed(1) + " " + (p1.y + (p2b.y - p0.y) / 6).toFixed(1) + ", " +
        (p2b.x - (p3.x - p1.x) / 6).toFixed(1) + " " + (p2b.y - (p3.y - p1.y) / 6).toFixed(1) + ", " + p2b.x.toFixed(1) + " " + p2b.y.toFixed(1);
    }
    mk(svg, "path", { d: d, fill: "none", stroke: "rgba(0,0,0,0.55)", "stroke-width": 11, "stroke-linecap": "round", "stroke-linejoin": "round" });
    var route = mk(svg, "path", { id: "route", d: d, fill: "none", stroke: "url(#rg)", "stroke-width": 4.5, "stroke-linecap": "round", "stroke-dasharray": "1 10" });
    if (!calm) route.setAttribute("class", "flow");
    if (!calm) {
      var bus = mk(svg, "circle", { r: 7, fill: "#ffd21f", stroke: "#000", "stroke-width": 2.5 });
      var am = mk(bus, "animateMotion", { dur: "9s", repeatCount: "indefinite" });
      mk(am, "mpath", { href: "#route" });
    }

    var STOPS = [["Luliba", 4, "end"], ["Lutunda", 7, "start"], ["Mazozo", 11, "end"], ["Bigombe", 14, "start"], ["Sugulu", 18, "end"], ["Mitobo", 21, "start"], ["Nyamibungu", 25, "end", 17]];
    STOPS.forEach(function (v) {
      var q = pts[v[1]], left = v[2] === "end";
      mk(svg, "circle", { cx: q.x, cy: q.y, r: 4.5, fill: "#ffd21f", stroke: "#06110a", "stroke-width": 2 });
      txt(q.x + (left ? -9 : 9), q.y + (v[3] !== undefined ? v[3] : (left ? -7 : 15)), v[0], v[2], 11, "rgba(255,255,255,0.9)", 700, true);
    });
    var nm = T([1010, 470]); txt(nm.x, nm.y, "N2", "middle", 11, "#ffd21f", 800, true);

    function tag(x, y, t, color, anchor) {
      var w = t.length * 6.8 + 18, x0 = anchor === "end" ? x - w : x;
      mk(svg, "rect", { x: x0, y: y - 14, width: w, height: 21, rx: 10.5, fill: color });
      txt(x0 + w / 2, y + 0.5, t, "middle", 11, "#fff", 700);
    }
    function pin(p, color) {
      mk(svg, "circle", { cx: p.x, cy: p.y, r: 14, fill: color, opacity: 0.4, class: "pulse" });
      mk(svg, "circle", { cx: p.x, cy: p.y, r: 8.5, fill: color, stroke: "#fff", "stroke-width": 3 });
    }
    pin(A, "#e3262d"); pin(B, "#1fa34a");
    txt(A.x - 8, A.y + 32, "Kamituga", "start", 19, "#fff", 800, true);
    tag(A.x - 8, A.y + 56, "Départ 24/12", "#e3262d", "start");
    txt(B.x - 18, B.y + 6, "Kitutu", "end", 19, "#fff", 800, true);
    tag(B.x - 18, B.y + 30, "Fête 25/12", "#1fa34a", "end");
    var rt = T([930, 513]); tag(rt.x - 30, rt.y + 34, "Retour 26/12", "#2a62e0", "start");
    var kmL = T([880, 300]); txt(kmL.x, kmL.y, "45 km", "middle", 14, "#ffd21f", 800, true);
    txt(kmL.x, kmL.y + 16, "par la N2", "middle", 10.5, "rgba(255,255,255,0.7)", 600, true);

    mk(svg, "path", { d: "M26 20 L34 46 L26 40 L18 46 Z", fill: "#ffd21f" });
    txt(26, 64, "N", "middle", 12, "#ffd21f", 800);
  })();
