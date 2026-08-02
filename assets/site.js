/* Kleine Ergänzungen ohne Abhängigkeiten. Die Seite funktioniert auch ohne JS
   (der Navigations-Drawer ist ein details-Element und damit nativ bedienbar). */

/* Drawer: Klick auf die Abdunkelung oder Esc schliesst die Navigation */
(function () {
  var drawer = document.querySelector('.nav-drawer');
  if (!drawer) { return; }
  document.addEventListener('click', function (e) {
    if (!drawer.open) { return; }
    /* Klick auf die Abdunkelung trifft das details-Element selbst */
    if (e.target === drawer) { drawer.removeAttribute('open'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.open) { drawer.removeAttribute('open'); }
  });
})();

/* Beim Drucken alle klappbaren Abschnitte öffnen, danach Zustand wiederherstellen */
(function () {
  var geoeffnet = [];
  window.addEventListener('beforeprint', function () {
    geoeffnet = [];
    document.querySelectorAll('details.abschnitt:not([open])').forEach(function (d) {
      geoeffnet.push(d);
      d.setAttribute('open', '');
    });
  });
  window.addEventListener('afterprint', function () {
    geoeffnet.forEach(function (d) { d.removeAttribute('open'); });
    geoeffnet = [];
  });
})();

/* Sprungziele in geschlossenen Abschnitten beim Anspringen öffnen */
(function () {
  function zielOeffnen() {
    if (!location.hash) { return; }
    var ziel = document.getElementById(location.hash.slice(1));
    if (!ziel) { return; }
    var abschnitt = ziel.closest('details');
    if (abschnitt) {
      abschnitt.setAttribute('open', '');
      /* Browser scrollt vor dem Aufklappen; danach Position korrigieren */
      ziel.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', zielOeffnen);
  zielOeffnen();
})();
