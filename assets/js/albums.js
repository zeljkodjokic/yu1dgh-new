/* Photo albums: generated cover art, one card per album */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* album covers: small generated drawings, so no photo files are needed */
  var rng = RK.rng;

  function coverArt(kind, seed) {
    var r = rng(seed * 977 + 13);
    var s = '';
    var i;

    if (kind === 'knobs') {
      [
        [110, 120, 52],
        [250, 120, 38],
        [330, 92, 24],
      ].forEach(function (k) {
        s += '<circle class="a-soft" cx="' + k[0] + '" cy="' + k[1] + '" r="' + k[2] + '"/>';
        for (var q = 0; q < 24; q++) {
          var ang = (q / 24) * Math.PI * 2;
          var r1 = k[2] + 4;
          var r2 = k[2] + (q % 6 === 0 ? 12 : 8);
          s +=
            '<path class="a-line" style="opacity:.55" d="M' +
            (k[0] + Math.cos(ang) * r1).toFixed(1) +
            ' ' +
            (k[1] + Math.sin(ang) * r1).toFixed(1) +
            'L' +
            (k[0] + Math.cos(ang) * r2).toFixed(1) +
            ' ' +
            (k[1] + Math.sin(ang) * r2).toFixed(1) +
            '"/>';
        }
        var pointer = (r() * 1.6 + 0.2) * Math.PI;
        s +=
          '<path class="a-line" style="stroke-width:3;opacity:1" d="M' +
          k[0] +
          ' ' +
          k[1] +
          'L' +
          (k[0] + Math.cos(pointer) * k[2] * 0.8).toFixed(1) +
          ' ' +
          (k[1] + Math.sin(pointer) * k[2] * 0.8).toFixed(1) +
          '"/>';
      });
      s += '<path class="a-line" style="opacity:.5" d="M40 232H360"/>';
    } else {
      for (i = 0; i < 6; i++) {
        var w = 60 + r() * 70;
        var h = Math.min(70 + r() * 90, 96);
        var x0 = 24 + (i % 3) * 124;
        var y0 = 24 + Math.floor(i / 3) * 112;
        s +=
          '<rect class="a-soft" x="' +
          x0 +
          '" y="' +
          y0 +
          '" width="' +
          w.toFixed(0) +
          '" height="' +
          h.toFixed(0) +
          '"/>' +
          '<path class="a-line" style="opacity:.5" d="M' +
          (x0 + 8) +
          ' ' +
          (y0 + 14) +
          'H' +
          (x0 + w - 8) +
          'M' +
          (x0 + 8) +
          ' ' +
          (y0 + 26) +
          'H' +
          (x0 + w * 0.6) +
          '"/>';
      }
    }

    return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + '</svg>';
  }

  function renderAlbums() {
    var box = $('#albums');
    if (!box) return;

    box.innerHTML = '';
    D.ALBUMS.forEach(function (a) {
      var el = document.createElement('article');
      el.className = 'album';
      el.innerHTML =
        '<div class="cover">' +
        coverArt(a.kind, a.seed) +
        '</div>' +
        '<div class="abody"><span class="meta"></span><h3></h3><p></p>' +
        '<a class="btn primary small" target="_blank" rel="noopener"></a></div>';
      $('.meta', el).textContent =
        T(a.date) + ' · ' + T(a.place) + ' · ' + a.count + ' ' + T({ sr: 'fotografija', en: 'photos' });
      $('h3', el).textContent = T(a.title);
      $('p', el).textContent = T(a.desc);
      var link = $('a.btn', el);
      link.href = a.url;
      link.textContent = T({ sr: 'Prikaži fotografije', en: 'View photos' }) + ' →';
      box.appendChild(el);
    });
  }

  RK.add(renderAlbums, renderAlbums);
})();
