  (function ambiance() {
    var svg = $("scene"); if (!svg) return;
    var HAIR = "#1b0f0a";
    var defs = mk(svg, "defs", {});
    var sg = mk(defs, "radialGradient", { id: "sunG", cx: 0.5, cy: 0.5, r: 0.5 });
    mk(sg, "stop", { offset: 0, "stop-color": "#fff6b0" });
    mk(sg, "stop", { offset: 0.62, "stop-color": "#ffb347" });
    mk(sg, "stop", { offset: 1, "stop-color": "#ff6f91" });
    mk(svg, "circle", { cx: 380, cy: 272, r: 232, fill: "url(#sunG)", opacity: 0.95 });
    mk(svg, "ellipse", { cx: 380, cy: 518, rx: 372, ry: 24, fill: "rgba(255,255,255,0.42)" });

    var r = rng(5), cols = ["#ffffff", "#ffd21f", "#ff3d8b", "#19c4c9"];
    for (var i = 0; i < 30; i++) {
      var sx = 24 + r() * 712, sy = 24 + r() * 320, z = 3 + r() * 6, c = cols[Math.floor(r() * cols.length)], q = z * 0.3;
      mk(svg, "path", { d: "M" + sx + " " + (sy - z) + " L" + (sx + q) + " " + (sy - q) + " L" + (sx + z) + " " + sy + " L" + (sx + q) + " " + (sy + q) + " L" + sx + " " + (sy + z) + " L" + (sx - q) + " " + (sy + q) + " L" + (sx - z) + " " + sy + " L" + (sx - q) + " " + (sy - q) + " Z", fill: c, opacity: 0.9 });
    }

    function girl(p, x, y, o) {
      var g = mk(p, "g", { transform: "translate(" + x + " " + y + ") scale(" + (o.flip ? -o.s : o.s) + " " + o.s + ")" });
      var K = o.skin;
      mk(g, "ellipse", { cx: 0, cy: 3, rx: 80, ry: 8, fill: "rgba(80,20,70,0.3)" });
      if (o.hair === "braids") {
        [-1, 1].forEach(function (s) {
          mk(g, "path", { d: "M" + 25 * s + " -410 Q" + 40 * s + " -330 " + 32 * s + " -240 L" + 21 * s + " -240 Q" + 28 * s + " -330 " + 18 * s + " -392 Z", fill: HAIR });
        });
      }
      if (o.hair === "bob") mk(g, "path", { d: "M-28 -412 Q-36 -366 -24 -350 L24 -350 Q36 -366 28 -412 Z", fill: HAIR });
      if (o.hair === "puff") mk(g, "circle", { cx: 0, cy: -446, r: 37, fill: HAIR });
      if (o.outfit !== "jumpsuit") {
        [-1, 1].forEach(function (s) {
          mk(g, "path", { d: "M" + 26 * s + " -252 Q" + 24 * s + " -130 " + 17 * s + " -16 L" + 7 * s + " -16 Q" + 4 * s + " -130 " + 3 * s + " -252 Z", fill: K });
        });
      }
      [-1, 1].forEach(function (s) {
        mk(g, "path", { d: "M" + 18 * s + " -17 L" + 6 * s + " -17 L" + 5 * s + " -5 Q" + 15 * s + " 0 " + 28 * s + " -3 L" + 26 * s + " -10 Q" + 20 * s + " -10 " + 18 * s + " -17 Z", fill: o.shoe });
      });
      mk(g, "path", { d: "M-30 -352 Q0 -362 30 -352 L25 -256 Q0 -248 -25 -256 Z", fill: K });
      mk(g, "rect", { x: -7, y: -382, width: 14, height: 36, rx: 6, fill: K });
      [o.armL, o.armR].forEach(function (d) { mk(g, "path", { d: d, fill: "none", stroke: K, "stroke-width": 12, "stroke-linecap": "round" }); });

      if (o.outfit === "dress") {
        mk(g, "path", { d: "M-30 -346 Q0 -330 30 -346 L23 -264 Q20 -250 24 -246 L56 -140 Q0 -126 -56 -140 L-24 -246 Q-20 -250 -23 -264 Z", fill: o.c1 });
        [[-18, -200], [10, -175], [30, -210], [-34, -165], [-4, -225], [22, -150], [-10, -150], [-40, -190]].forEach(function (d) { mk(g, "circle", { cx: d[0], cy: d[1], r: 5, fill: o.c2 }); });
        mk(g, "path", { d: "M-22 -346 L-22 -356 M22 -346 L22 -356", fill: "none", stroke: o.c1, "stroke-width": 4, "stroke-linecap": "round" });
      } else if (o.outfit === "jumpsuit") {
        mk(g, "path", { d: "M-24 -268 L24 -268 L52 -6 Q28 0 8 -6 L0 -150 L-8 -6 Q-28 0 -52 -6 Z", fill: o.c1 });
        mk(g, "path", { d: "M-28 -348 Q0 -332 28 -348 L22 -262 L-22 -262 Z", fill: o.c1 });
        mk(g, "rect", { x: -24, y: -276, width: 48, height: 9, rx: 3, fill: "#ffd21f" });
      } else {
        mk(g, "path", { d: "M-28 -348 Q0 -334 28 -348 L24 -304 Q0 -296 -24 -304 Z", fill: o.c1 });
        mk(g, "path", { d: "M-27 -276 L27 -276 L32 -224 L4 -224 L0 -244 L-4 -224 L-32 -224 Z", fill: o.c2 });
        mk(g, "rect", { x: -27, y: -280, width: 54, height: 7, rx: 3, fill: "#ffd21f" });
      }

      [-1, 1].forEach(function (s) { mk(g, "ellipse", { cx: 24 * s, cy: -400, rx: 5, ry: 7, fill: K }); });
      mk(g, "ellipse", { cx: 0, cy: -404, rx: 24, ry: 29, fill: K });
      mk(g, "path", { d: "M-26 -404 Q-31 -438 0 -438 Q31 -438 26 -404 Q12 -422 0 -420 Q-12 -422 -26 -404 Z", fill: HAIR });
      [-1, 1].forEach(function (s) {
        if (o.glasses === "round") mk(g, "circle", { cx: 12 * s, cy: -404, r: 10, fill: "#1a1020" });
        else mk(g, "rect", { x: s > 0 ? 2 : -24, y: -410, width: 22, height: 13, rx: 6, fill: "#1a1020" });
        mk(g, "circle", { cx: 15 * s, cy: -407, r: 2, fill: "#fff", opacity: 0.55 });
      });
      mk(g, "path", { d: "M-4 -404 L4 -404", stroke: "#1a1020", "stroke-width": 2.5 });
      mk(g, "path", { d: "M-7 -388 Q0 -381 7 -388 Q0 -385 -7 -388 Z", fill: o.lip, stroke: o.lip, "stroke-width": 2, "stroke-linejoin": "round" });
      [-1, 1].forEach(function (s) { mk(g, "circle", { cx: 26 * s, cy: -390, r: 5, fill: "none", stroke: "#ffd21f", "stroke-width": 2.5 }); });

      if (o.hat) {
        mk(g, "ellipse", { cx: 0, cy: -430, rx: 66, ry: 11, fill: "#f6e3b0", stroke: "#d9b873", "stroke-width": 2 });
        mk(g, "path", { d: "M-30 -430 Q-28 -466 0 -466 Q28 -466 30 -430 Z", fill: "#f6e3b0" });
        mk(g, "rect", { x: -30, y: -440, width: 60, height: 9, fill: o.c1 });
      }

      if (o.drink) mk(g, "use", { href: "#" + o.drink, x: o.hand[0] - 24, y: o.hand[1] - 40, width: 48, height: 64 });
      [o.hand, o.hand2].forEach(function (h) { if (h) mk(g, "circle", { cx: h[0], cy: h[1], r: 7.5, fill: K }); });
      return g;
    }

    var base = 514;
    girl(svg, 175, base, { s: 0.96, skin: "#7a4a2e", hair: "braids", outfit: "dress", c1: "#ffd21f", c2: "#ff3d8b", shoe: "#ffffff", lip: "#c2185b", glasses: "rect",
      armL: "M-31 -348 Q-46 -300 -38 -256", hand2: [-38, -254], armR: "M31 -348 Q64 -330 60 -392", hand: [60, -392], drink: "c-sunset" });
    girl(svg, 585, base, { s: 0.96, flip: true, skin: "#8a5535", hair: "puff", outfit: "crop", c1: "#ff3d8b", c2: "#ffffff", shoe: "#ff3d8b", lip: "#e3262d", glasses: "round",
      armL: "M-31 -348 Q-64 -308 -30 -272", hand2: [-30, -272], armR: "M31 -348 Q64 -330 60 -392", hand: [60, -392], drink: "c-mojito" });
    girl(svg, 380, base, { s: 1.06, skin: "#5a3320", hair: "bob", hat: true, outfit: "jumpsuit", c1: "#17b3a3", shoe: "#ff3d8b", lip: "#b3124f", glasses: "rect",
      armL: "M-31 -348 Q-64 -308 -30 -272", hand2: [-30, -272], armR: "M31 -348 Q62 -332 60 -392", hand: [60, -392], drink: "c-coco" });
  })();
