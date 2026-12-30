/* Reveal on scroll, counters, callsign sizing */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* ---------- reveal on scroll, counters, callsign size ---------- */

  function initReveal() {
    var rv = $$('.rv:not(.in)');
    var counters = $$('[data-count]');

    if (!('IntersectionObserver' in window)) {
      rv.forEach(function (n) {
        n.classList.add('in');
      });
      return;
    }

    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          revealObs.unobserve(e.target);
        });
      },
      { threshold: 0.12 },
    );
    rv.forEach(function (n) {
      revealObs.observe(n);
    });

    var countObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          countObs.unobserve(e.target);
          if (reduce) return;

          var node = e.target;
          var to = parseInt(node.dataset.count, 10);
          var suffix = node.dataset.suffix || '';
          var start = performance.now();

          (function step(now) {
            var k = Math.min(1, (now - start) / 1300);
            node.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suffix;
            if (k < 1) requestAnimationFrame(step);
          })(start);
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach(function (n) {
      countObs.observe(n);
    });
  }

  /* the callsign is sized to the width of its column, so it never runs into the text beside it */
  function initCallsign() {
    var node = $('#callsign');
    if (!node) return;

    var lastWidth = 0;

    function fit() {
      var width = node.parentElement.clientWidth;
      if (!width || width === lastWidth) return;
      node.style.fontSize = '100px';
      var natural = node.getBoundingClientRect().width;
      if (!natural) return;
      node.style.fontSize = Math.max(56, Math.min(320, Math.floor(((100 * width) / natural) * 0.985))) + 'px';
      lastWidth = width;
    }

    fit();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        lastWidth = 0;
        fit();
      });
    }
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(node.parentElement);
    else window.addEventListener('resize', fit);
  }

  RK.add(function () {
    initReveal();
    initCallsign();
    var year = $('#yr');
    if (year) year.textContent = String(new Date().getFullYear());
  });
})();
