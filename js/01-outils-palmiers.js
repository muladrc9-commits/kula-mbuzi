// Outils partagés + dessin des palmiers. À charger en premier.
  var TOTAL = 150000;
  var DEPART = new Date("2026-12-24T08:00:00+02:00");

  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FC"; }
  function $(id) { return document.getElementById(id); }

  var NS = "http://www.w3.org/2000/svg";
  var GREENS = ["#1b6e2b", "#2a9137", "#43ad48", "#14602a", "#68bf4f", "#2f8f3d"];
  function mk(p, n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function frond(g, ox, oy, ang, len, bend, r) {
    var a = ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
    var tx = ox + dx * len, ty = oy + dy * len + bend;
    var cx = ox + dx * len * 0.55, cy = oy + dy * len * 0.55 - bend * 0.1;
    mk(g, "path", { d: "M" + ox + " " + oy + " Q" + cx + " " + cy + " " + tx + " " + ty, fill: "none", stroke: "#2c5a1b", "stroke-width": Math.max(2, len / 55), "stroke-linecap": "round" });
    var N = Math.max(6, Math.round(len / 13));
    for (var i = 1; i <= N; i++) {
      var t = i / (N + 1), u = 1 - t;
      var x = u * u * ox + 2 * u * t * cx + t * t * tx, y = u * u * oy + 2 * u * t * cy + t * t * ty;
      var vx = 2 * u * (cx - ox) + 2 * t * (tx - cx), vy = 2 * u * (cy - oy) + 2 * t * (ty - cy);
      var vl = Math.sqrt(vx * vx + vy * vy); vx /= vl; vy /= vl;
      for (var s = -1; s <= 1; s += 2) {
        var ca = Math.cos(s * 1.05), sa = Math.sin(s * 1.05);
        var lx = vx * ca - vy * sa, ly = vx * sa + vy * ca + 0.5;
        var ll = Math.sqrt(lx * lx + ly * ly); lx /= ll; ly /= ll;
        var L = len * 0.3 * (1 - t * 0.65) * (0.85 + r() * 0.3);
        var qx = x + lx * L, qy = y + ly * L, mx = x + lx * L * 0.5, my = y + ly * L * 0.5, w = L * 0.17;
        mk(g, "path", { d: "M" + x + " " + y + " Q" + (mx - ly * w) + " " + (my + lx * w) + " " + qx + " " + qy + " Q" + (mx + ly * w) + " " + (my - lx * w) + " " + x + " " + y + "Z", fill: GREENS[Math.floor(r() * GREENS.length)] });
      }
    }
  }

  document.querySelectorAll("svg.palm").forEach(function (svg) {
    var r = rng(+svg.getAttribute("data-seed") || 1);
    var g = mk(svg, "g", {});
    g.style.animationDelay = (-r() * 6).toFixed(2) + "s";
    var angs = [4, 20, 36, 52, 68, 84], lens = [300, 350, 380, 360, 320, 270], bends = [70, 70, 55, 40, 20, 5];
    for (var i = 0; i < angs.length; i++) frond(g, -10, -10, angs[i] + (r() - 0.5) * 6, lens[i] * (0.92 + r() * 0.16), bends[i], r);
  });

  function smallPalm(g, x, y, h, r) {
    mk(g, "path", { d: "M" + x + " " + y + " Q" + (x + h * 0.12) + " " + (y - h * 0.5) + " " + (x + h * 0.18) + " " + (y - h), fill: "none", stroke: "#6b4a2b", "stroke-width": Math.max(3, h / 14), "stroke-linecap": "round" });
    var cx = x + h * 0.18, cy = y - h, angs = [-170, -140, -112, -88, -64, -38, -10];
    for (var i = 0; i < angs.length; i++) frond(g, cx, cy, angs[i], h * 0.5, h * 0.22, r);
  }
