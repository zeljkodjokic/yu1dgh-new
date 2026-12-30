/* Language switch: Serbian is written in the HTML, English comes from i18n-en.js. */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$;
  var texts = []; /* { el, key, sr } for data-i18n */
  var attrs = []; /* { el, name, key, sr } for data-i18n-attr */

  var META = [
    ['meta[name="description"]', 'content', 'description'],
    ['meta[name="keywords"]', 'content', 'keywords'],
    ['meta[property="og:title"]', 'content', 'ogTitle'],
    ['meta[name="twitter:title"]', 'content', 'ogTitle'],
    ['meta[property="og:description"]', 'content', 'ogDescription'],
    ['meta[name="twitter:description"]', 'content', 'ogDescription'],
  ];
  var meta = [];
  var srTitle = document.title;

  function collect() {
    $$('[data-i18n]').forEach(function (el) {
      texts.push({ el: el, key: el.getAttribute('data-i18n'), sr: el.innerHTML });
    });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr')
        .split(';')
        .forEach(function (pair) {
          var p = pair.split(':');
          attrs.push({ el: el, name: p[0], key: p[1], sr: el.getAttribute(p[0]) });
        });
    });
    META.forEach(function (m) {
      var el = $(m[0]);
      if (el) meta.push({ el: el, name: m[1], key: m[2], sr: el.getAttribute(m[1]) });
    });
  }

  function apply(lang) {
    var en = lang === 'en';
    var EN = RK.EN || {};
    var EM = RK.EN_META || {};
    texts.forEach(function (t) {
      var v = en && EN[t.key] !== undefined ? EN[t.key] : t.sr;
      if (t.el.innerHTML !== v) t.el.innerHTML = v;
    });
    attrs.forEach(function (a) {
      a.el.setAttribute(a.name, en && EN[a.key] !== undefined ? EN[a.key] : a.sr);
    });
    meta.forEach(function (m) {
      m.el.setAttribute(m.name, en && EM[m.key] ? EM[m.key] : m.sr);
    });
    document.title = en && EM.title ? EM.title : srTitle;
    document.documentElement.lang = lang;

    var loc = $('meta[property="og:locale"]');
    if (loc) loc.setAttribute('content', en ? 'en_US' : 'sr_RS');
    var alt = $('meta[property="og:locale:alternate"]');
    if (alt) alt.setAttribute('content', en ? 'sr_RS' : 'en_US');

    $$('.seg button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
  }

  RK.add(function () {
    collect();
    $$('.seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        RK.setLang(b.getAttribute('data-lang'), true);
      });
    });
    apply(RK.lang);
  }, apply);
})();
