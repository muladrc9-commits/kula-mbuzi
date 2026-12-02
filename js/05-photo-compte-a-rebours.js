(function () {
  (function () {
    var hp = $("heroPhoto"), hero = $("accueil");
    if (!hp || !hero) return;
    function ok() { if (hp.naturalWidth) hero.classList.add("has-photo"); }
    if (hp.complete) ok(); else hp.addEventListener("load", ok);
  })();

  function tick() {
    var ms = DEPART - new Date();
    if (ms <= 0) {
      ["cd-d", "cd-h", "cd-m", "cd-s"].forEach(function (i) { $(i).textContent = "00"; });
      return;
    }
    var s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    $("cd-d").textContent = d;
    $("cd-h").textContent = String(h).padStart(2, "0");
    $("cd-m").textContent = String(m).padStart(2, "0");
    $("cd-s").textContent = String(sec).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);
})();
