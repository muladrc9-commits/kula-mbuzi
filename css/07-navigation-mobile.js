// Téléphone ET ordinateur (depuis V2.6) : le site fonctionne comme une application.
// L'accueil montre les tuiles ; chaque section s'ouvre seule. L'adresse (#programme, #contact...) change à chaque écran,
// donc le bouton retour et les liens partagés marchent.
(function () {
  var mq = window.matchMedia("(min-width: 0px)"); // toujours vrai : même fonctionnement sur PC et téléphone
  var body = document.body;
  var secs = Array.prototype.slice.call(document.querySelectorAll("main > section"));
  // La liste des écrans vient des sections de la page : un nouvel écran (galerie...) marche sans modifier ce fichier.
  var VIEWS = secs.map(function (s) { return s.id; }).filter(function (id) { return id && id !== "accueil" && id !== "menu"; });
  var titleEl = document.getElementById("apptitle");
  var tabs = document.querySelectorAll(".tabs a");

  function current() {
    var id = "";
    try { id = decodeURIComponent((location.hash || "").slice(1)); } catch (e) { id = ""; }
    return VIEWS.indexOf(id) > -1 ? id : "home";
  }
  function setTabs(id) {
    var key = id === "home" ? "accueil" : id;
    tabs.forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-s") === key); });
  }
  function top() { try { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); } catch (e) { window.scrollTo(0, 0); } }

  function show() {
    if (!body.classList.contains("app")) return;
    var id = current();
    body.setAttribute("data-view", id);
    secs.forEach(function (s) { s.classList.toggle("on", s.id === id); });
    if (id !== "home" && titleEl) {
      var h = document.querySelector("#" + id + " h2");
      if (h) titleEl.textContent = h.textContent;
    }
    setTabs(id);
    top();
  }
  function apply() {
    var on = mq.matches;
    body.classList.toggle("app", on);
    if (!on) {
      body.removeAttribute("data-view");
      secs.forEach(function (s) { s.classList.remove("on"); });
      return;
    }
    show();
  }

  window.addEventListener("hashchange", show);
  if (mq.addEventListener) mq.addEventListener("change", apply); else if (mq.addListener) mq.addListener(apply);
  apply();
})();
