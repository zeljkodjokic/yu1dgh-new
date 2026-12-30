/* "Sekcije": tabs on the left, details of the chosen section on the right */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    T = RK.T,
    D = RK.D;
  var current = 0;

  function render() {
    var tabs = $('#secTabs');
    var panel = $('#secPanel');
    if (!tabs || !panel || !D.SECTIONS) return;

    tabs.innerHTML = '';
    D.SECTIONS.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(i === current));
      b.textContent = T(s.name);
      b.addEventListener('click', function () {
        current = i;
        render();
      });
      tabs.appendChild(b);
    });

    var s = D.SECTIONS[current];
    panel.innerHTML = '<span class="tag"></span><h3></h3><p></p><ul></ul><div class="secfoot"></div>';
    $('.tag', panel).textContent = (current + 1 < 10 ? '0' : '') + (current + 1) + ' / ' + D.SECTIONS.length;
    $('h3', panel).textContent = T(s.name);
    $('p', panel).textContent = T(s.desc);
    s.points.forEach(function (p) {
      var li = document.createElement('li');
      li.textContent = T(p);
      $('ul', panel).appendChild(li);
    });
    if (s.fb) {
      var a = document.createElement('a');
      a.className = 'btn small';
      a.href = s.fb;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = T({ sr: 'Pogledaj na Facebooku →', en: 'See it on Facebook →' });
      $('.secfoot', panel).appendChild(a);
    }
  }

  RK.add(render, render);
})();
