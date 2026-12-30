/* Theme switch and mobile menu */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* ---------- theme and menu ---------- */

  function initChrome() {
    var root = document.documentElement;
    var header = $('#top');

    try {
      var saved = localStorage.getItem('yu1dgh-theme');
      if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
    } catch (e) {}

    $('#themeBtn').addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      var dark = current ? current === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('yu1dgh-theme', next);
      } catch (e) {}
      if (RK.dialRefresh) RK.dialRefresh();
    });

    var menuBtn = $('#menuBtn');
    menuBtn.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('#nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) {
        mq.addEventListener('change', function () {
          if (RK.dialRefresh) RK.dialRefresh();
        });
      }
    }
  }

  RK.add(initChrome);
})();
