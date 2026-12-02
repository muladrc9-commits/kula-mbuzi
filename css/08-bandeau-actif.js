/* 1) Bandeau du haut : met en avant le lien de la section affichée (téléphone).
   2) Retour à l'accueil : on retrouve l'endroit exact où on avait appuyé (au lieu de revenir tout en haut). */
(function () {
  var nav = document.querySelector('.top .nav');
  if (!nav) return;
  var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
  var sections = [].slice.call(document.querySelectorAll('main > section'));
  var wide = { matches: false }; // le bandeau met la section ouverte en avant aussi sur PC

  function currentId() {
    var b = document.body;
    if (b.classList.contains('app')) {
      if (b.getAttribute('data-view') === 'home') return 'accueil';
      var on = document.querySelector('main > section.on');
      return on ? on.id : '';
    }
    var id = '';
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= 120) id = s.id;
    });
    return id;
  }

  var last = null;
  function update() {
    var id = wide.matches ? '' : currentId();
    var active = null;
    links.forEach(function (a) {
      var on = !!id && a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      if (on) active = a;
    });
    if (active && active !== last && !wide.matches) {
      var left = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
      try { nav.scrollTo({ left: left, behavior: 'smooth' }); } catch (e) { nav.scrollLeft = left; }
    }
    last = active;
  }

  /* ---- Retour à l'accueil sans perdre sa place ---- */
  var homeY = 0;
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  var lockUntil = 0;
  function isHome() {
    var b = document.body;
    return b.classList.contains('app') && b.getAttribute('data-view') === 'home';
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (a && isHome()) {
      homeY = window.pageYOffset || document.documentElement.scrollTop || 0;
      lockUntil = Date.now() + 700;
    }
  }, true);
  window.addEventListener('scroll', function () {
    if (isHome() && Date.now() > lockUntil) {
      homeY = window.pageYOffset || document.documentElement.scrollTop || 0;
    }
  }, { passive: true });

  function restoreHome() {
    var y = homeY;
    lockUntil = Date.now() + 700;
    function go() {
      var de = document.documentElement;
      de.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      de.style.scrollBehavior = '';
    }
    go();
    requestAnimationFrame(go);
    setTimeout(go, 80);
  }
  var wasHome = isHome();
  function viewChanged() {
    var h = isHome();
    if (h && !wasHome) restoreHome();
    wasHome = h;
  }

  var queued = false;
  function soon() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }

  window.addEventListener('hashchange', function () { viewChanged(); soon(); });
  window.addEventListener('resize', soon);
  window.addEventListener('scroll', soon, { passive: true });
  if (window.MutationObserver) {
    var mo = new MutationObserver(function () { viewChanged(); soon(); });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-view'] });
    var main = document.querySelector('main');
    if (main) mo.observe(main, { attributes: true, attributeFilter: ['class'], subtree: true });
  }
  update();
  setTimeout(update, 300);
})();

/* 3) Galerie : appui sur une photo = affichage en grand (flèches ou glissement pour changer, croix ou fond pour fermer). */
(function () {
  var box = null, img = null, shots = [], idx = 0, startX = null;
  function list() { return [].slice.call(document.querySelectorAll('.gallery .shot:not(.nophoto)')); }
  function show(i) {
    idx = (i + shots.length) % shots.length;
    var small = shots[idx].querySelector('img');
    img.onerror = function () { img.onerror = null; if (small) img.src = small.currentSrc || small.src; };
    img.src = shots[idx].getAttribute('data-full');
    img.alt = small ? small.alt : '';
  }
  function close() {
    if (!box) return;
    document.body.removeChild(box);
    box = null;
    document.body.style.overflow = '';
  }
  function open(i) {
    shots = list();
    if (!shots.length) return;
    box = document.createElement('div');
    box.className = 'lightbox' + (shots.length < 2 ? ' one' : '');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<img alt=""><button type="button" class="lb-close" aria-label="Fermer">\u00d7</button><button type="button" class="lb-prev" aria-label="Photo précédente">\u2039</button><button type="button" class="lb-next" aria-label="Photo suivante">\u203a</button>';
    img = box.querySelector('img');
    document.body.appendChild(box);
    document.body.style.overflow = 'hidden';
    show(i);
    box.addEventListener('click', function (e) {
      var c = e.target.className || '';
      if (c === 'lb-prev') show(idx - 1);
      else if (c === 'lb-next') show(idx + 1);
      else close();
    });
    box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50 && shots.length > 1) show(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.gallery .shot:not(.nophoto)') : null;
    if (b) { e.preventDefault(); open(list().indexOf(b)); }
  });
  document.addEventListener('keydown', function (e) {
    if (!box) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });
  window.addEventListener('hashchange', close);
})();

/* 4) Galerie : si une photo ne charge pas (fichier absent), on essaie la grande, sinon on affiche « Photo bientôt ». */
(function () {
  var imgs = [].slice.call(document.querySelectorAll('.gallery .shot img'));
  if (!imgs.length) return;
  function note() {
    var shots = [].slice.call(document.querySelectorAll('.gallery .shot'));
    var all = shots.every(function (b) { return b.classList.contains('nophoto'); });
    var n = document.getElementById('galNote');
    var g = document.querySelector('.gallery');
    if (all && !n && g) {
      var p = document.createElement('p');
      p.id = 'galNote'; p.className = 'note'; p.textContent = 'Les photos du lieu arrivent bientôt.';
      g.parentNode.appendChild(p);
    } else if (!all && n) { n.parentNode.removeChild(n); }
  }
  function fail(img) {
    var b = img.closest('.shot');
    var full = b && b.getAttribute('data-full');
    if (full && !img.getAttribute('data-retry') && img.getAttribute('src') !== full) {
      img.setAttribute('data-retry', '1'); img.src = full; return;
    }
    if (b) b.classList.add('nophoto');
    img.style.display = 'none';
    note();
  }
  function check(img) { if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail(img); }
  imgs.forEach(function (img) { img.addEventListener('error', function () { fail(img); }); check(img); });
  window.addEventListener('hashchange', function () { imgs.forEach(check); });
  window.addEventListener('load', function () { imgs.forEach(check); });
})();
