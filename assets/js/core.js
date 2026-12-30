/* Core: shared helpers, the RK namespace, and the language state. Loaded first. */
window.RK = (function () {
  'use strict';

  var RK = {};
  var inits = [];
  var langHandlers = [];

  RK.$ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  RK.$$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  RK.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  RK.D = window.SITE_DATA = window.SITE_DATA || {};

  /* current language: ?lang=en, then the saved choice, then Serbian */
  RK.lang = 'sr';
  try {
    var q = /[?&]lang=(sr|en)\b/.exec(location.search);
    var saved = localStorage.getItem('yu1dgh-lang');
    if (q) RK.lang = q[1];
    else if (saved === 'en' || saved === 'sr') RK.lang = saved;
  } catch (e) {}

  /* picks the text for the current language from {sr, en} */
  RK.T = function (o) {
    return o[RK.lang] !== undefined ? o[RK.lang] : o.sr;
  };

  /* modules register an init (runs once at start) and an optional handler for language changes */
  RK.add = function (init, onLang) {
    if (init) inits.push(init);
    if (onLang) langHandlers.push(onLang);
  };
  RK.onLang = function (fn) {
    langHandlers.push(fn);
  };

  RK.run = function () {
    inits.forEach(function (fn) {
      try {
        fn();
      } catch (e) {
        if (window.console) console.error(e);
      }
    });
  };

  RK.setLang = function (lang, save) {
    RK.lang = lang === 'en' ? 'en' : 'sr';
    if (save) {
      try {
        localStorage.setItem('yu1dgh-lang', RK.lang);
      } catch (e) {}
    }
    langHandlers.forEach(function (fn) {
      try {
        fn(RK.lang);
      } catch (e) {
        if (window.console) console.error(e);
      }
    });
  };

  /* small seeded random generator, used for the album covers and the dial illustration */
  RK.rng = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  return RK;
})();
