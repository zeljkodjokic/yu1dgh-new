/* "Takmičenja": filterable list of well-known contests; the live calendar is an iframe in the HTML */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    T = RK.T,
    D = RK.D;
  var filter = 'all';
  var FILTERS = [
    ['all', { sr: 'Sva', en: 'All' }],
    ['HF', { sr: 'KT', en: 'HF' }],
    ['VHF', { sr: 'UKT', en: 'VHF' }],
    ['CW', { sr: 'CW', en: 'CW' }],
    ['SSB', { sr: 'SSB', en: 'SSB' }],
    ['Digital', { sr: 'Digitalni', en: 'Digital' }],
    ['Portable', { sr: 'Na terenu', en: 'Portable' }],
  ];

  function render() {
    var bar = $('#conFilters');
    var list = $('#conList');
    if (!bar || !list || !D.CONTESTS) return;

    bar.innerHTML = '';
    FILTERS.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('aria-pressed', String(f[0] === filter));
      b.textContent = T(f[1]);
      b.addEventListener('click', function () {
        filter = f[0];
        render();
      });
      bar.appendChild(b);
    });

    list.innerHTML = '';
    D.CONTESTS.filter(function (c) {
      return filter === 'all' || c.tags.indexOf(filter) !== -1;
    }).forEach(function (c) {
      var li = document.createElement('li');
      li.innerHTML = '<b></b><span class="when"></span><span class="tags"></span>';
      $('b', li).textContent = c.n;
      $('.when', li).textContent = T(c.when);
      $('.tags', li).textContent = c.tags.join(' · ');
      list.appendChild(li);
    });
  }

  RK.add(render, render);
})();
