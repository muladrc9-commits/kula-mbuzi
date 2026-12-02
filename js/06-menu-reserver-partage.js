(function () {
  var fab = $("fab"), vis = {};
  if (fab && "IntersectionObserver" in window) {
    var fio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; });
      fab.classList.toggle("off", !!(vis.accueil || vis.paiement));
    });
    ["accueil", "paiement"].forEach(function (id) { var el = $(id); if (el) fio.observe(el); });
  }

  var tabs = document.querySelectorAll(".tabs a");
  function setOn(id) { tabs.forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-s") === id); }); }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting && document.querySelector('.tabs a[data-s="' + e.target.id + '"]')) setOn(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }

  function pageUrl() { var u = ""; try { u = window.top.location.href; } catch (e) { u = location.href; } return u; }
  $("wshare").href = "https://wa.me/?text=" + encodeURIComponent("Sortie Kula Mbuzi à Kitutu Miami, 25/12/2026, hôtel d’Elila Beach : " + pageUrl());
  function copyText(text, el, okMsg) {
    function fallback() { el.textContent = "Copie impossible ici. Sélectionne le lien dans la barre d'adresse."; }
    try { navigator.clipboard.writeText(text).then(function () { el.textContent = okMsg; }, fallback); }
    catch (err) { fallback(); }
  }
  $("share").addEventListener("click", function () { copyText(pageUrl(), $("shared"), "Lien copié."); });
})();
