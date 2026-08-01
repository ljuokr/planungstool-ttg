/* Kleine Ergänzungen ohne Abhängigkeiten. Die Seite funktioniert auch ohne JS. */

/* Navigation auf schmalen Bildschirmen standardmässig einklappen */
(function () {
  var nav = document.querySelector('.sitenav details');
  if (nav && window.matchMedia('(max-width: 800px)').matches) {
    nav.removeAttribute('open');
  }
})();

/* Beim Drucken alle klappbaren Abschnitte öffnen, danach Zustand wiederherstellen */
(function () {
  var geoeffnet = [];
  window.addEventListener('beforeprint', function () {
    geoeffnet = [];
    document.querySelectorAll('details:not([open])').forEach(function (d) {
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
    if (ziel && ziel.tagName === 'DETAILS') { ziel.setAttribute('open', ''); }
  }
  window.addEventListener('hashchange', zielOeffnen);
  zielOeffnen();
})();
