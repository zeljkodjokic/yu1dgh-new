/* "Propagacija": tabs with banner images from hamqsl.com; falls back to a link if an image cannot load */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    T = RK.T,
    D = RK.D;
  var current = 0;

  function render() {
    var tabs = $('#propTabs');
    var box = $('#propImg');
    if (!tabs || !box || !D.PROP) return;

    tabs.innerHTML = '';
    D.PROP.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('aria-pressed', String(i === current));
      b.textContent = T(p.label);
      b.addEventListener('click', function () {
        current = i;
        render();
      });
      tabs.appendChild(b);
    });

    var p = D.PROP[current];
    box.innerHTML = '';
    var a = document.createElement('a');
    a.href = 'https://www.hamqsl.com/solar.html';
    a.target = '_blank';
    a.rel = 'noopener';
    var img = document.createElement('img');
    img.alt = T(p.alt);
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', function () {
      box.innerHTML = '';
      var m = document.createElement('p');
      m.className = 'propfail';
      m.textContent = T({
        sr: 'Slika trenutno nije dostupna (potrebna je internet veza).',
        en: 'The image is not available right now (an internet connection is needed).',
      });
      box.appendChild(m);
    });
    img.src = p.img;
    a.appendChild(img);
    box.appendChild(a);
  }

  RK.add(render, render);
})();
