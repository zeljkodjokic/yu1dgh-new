/* Receiver dial: an illustration, not a live feed */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* ---------- receiver dial: an illustration, not a live feed ---------- */

  var MORSE = RK.MORSE;
  var rng = RK.rng;
  var cols = null; /* canvas colours, read again when the theme changes */

  var BANDS = [
    ['160 m', 1.81, 2.0],
    ['80 m', 3.5, 3.8],
    ['40 m', 7.0, 7.2],
    ['20 m', 14.0, 14.35],
    ['15 m', 21.0, 21.45],
    ['10 m', 28.0, 29.7],
    ['6 m', 50, 52],
    ['2 m', 144, 146],
    ['70 cm', 430, 440],
  ];
  var NB = BANDS.length;
  var clubU = (2 + 0.15) / NB; /* the club "answers" on 40 m */
  var UNIT = 0.17; /* seconds per dot of the club signal */

  function uToFreq(u) {
    var x = Math.min(0.9999, Math.max(0, u)) * NB;
    var i = Math.floor(x);
    var b = BANDS[i];
    return { f: b[1] + (x - i) * (b[2] - b[1]), band: b[0] };
  }

  function morseSeq(text) {
    var seq = [];
    text.split(' ').forEach(function (word) {
      word.split('').forEach(function (ch) {
        MORSE[ch].split('').forEach(function (s) {
          var len = s === '-' ? 3 : 1;
          for (var k = 0; k < len; k++) seq.push(1);
          seq.push(0);
        });
        seq.push(0, 0);
      });
      seq.push(0, 0, 0, 0);
    });
    return seq;
  }

  var clubSeq = morseSeq('CQ CQ DE YU1DGH');

  /* made-up stations: CW (telegraphy) and SSB (voice) */
  var SIGS = (function () {
    var r = rng(20481);
    var list = [];
    for (var b = 0; b < NB; b++) {
      var count = 2 + Math.floor(r() * 3);
      for (var k = 0; k < count; k++) {
        var u = (b + 0.08 + r() * 0.84) / NB;
        var isCw = r() < 0.55;
        var amp = 0.55 + r() * 0.6;
        var seed = Math.floor(r() * 1e6);
        var rate = isCw ? 3 + r() * 6 : 0;
        if (Math.abs(u - clubU) < 0.025) continue;
        list.push({ u: u, type: isCw ? 'cw' : 'ssb', w: isCw ? 0.0042 : 0.011, amp: amp, seed: seed, rate: rate });
      }
    }
    list.push({ u: clubU, type: 'club', w: 0.0042, amp: 1.25, seed: 7 });
    return list;
  })();

  function hash(n) {
    n = n ^ 61 ^ (n >>> 16);
    n = n + (n << 3);
    n = n ^ (n >>> 4);
    n = Math.imul(n, 0x27d4eb2d);
    n = n ^ (n >>> 15);
    return (n >>> 0) / 4294967296;
  }

  /* how strongly a station transmits at time t (0 = silent) */
  function keyed(s, t) {
    if (s.type === 'club') return clubSeq[Math.floor(t / UNIT) % clubSeq.length];
    if (s.type === 'cw') return hash(Math.floor(t * s.rate) + s.seed) > 0.38 ? 1 : 0;
    return 0.45 + 0.55 * Math.abs(Math.sin(t * 7.3 + s.seed) * Math.sin(t * 3.1 + s.seed * 0.37));
  }

  var cv = null;
  var cx = null;
  var wf = null; /* off-screen canvas holding the waterfall */
  var wx = null;
  var cw = 0;
  var ch = 0;
  var wfH = 0;
  var rowH = 2;
  var dpr = 1;
  var rowImg = null;
  var needleU = 0.16;
  var targetU = 0.16;
  var auto = !reduce;
  var visible = true;
  var sMeter = 0;
  var el = {};

  function hex(c) {
    c = c.trim();
    if (c[0] !== '#') return [20, 30, 35];
    if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  }

  function mix(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }

  function getCols() {
    if (cols) return cols;
    var cs = getComputedStyle(document.documentElement);
    cols = {
      bg: hex(cs.getPropertyValue('--panel')),
      dial: hex(cs.getPropertyValue('--dial')),
      fg: hex(cs.getPropertyValue('--panel-fg')),
      needle: cs.getPropertyValue('--needle').trim() || '#ff5a4f',
    };
    return cols;
  }

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    var r = cv.getBoundingClientRect();
    var nw = Math.max(200, Math.round(r.width * dpr));
    var nh = Math.max(150, Math.round(r.height * dpr));
    if (nw === cw && nh === ch) return;

    cw = cv.width = nw;
    ch = cv.height = nh;
    wfH = Math.round(ch * 0.64);
    wf.width = cw;
    wf.height = wfH;
    rowH = Math.max(1, Math.round(dpr * 1.5));
    rowImg = null;

    var now = performance.now() / 1000;
    for (var k = Math.ceil(wfH / rowH); k >= 0; k--) tick(now - k / 20);
  }

  /* adds one new line of noise and signals at the top of the waterfall */
  function tick(t) {
    var c = getCols();
    var row = new Float32Array(cw);
    var x, i;

    for (x = 0; x < cw; x++) row[x] = 0.05 + Math.random() * 0.1;

    for (i = 0; i < SIGS.length; i++) {
      var s = SIGS[i];
      var k = keyed(s, t);
      if (!k) continue;
      var centre = s.u * cw;
      var half = s.w * cw * (s.type === 'ssb' ? 1.4 : 1);
      var from = Math.max(0, Math.floor(centre - half - 1));
      var to = Math.min(cw - 1, Math.ceil(centre + half + 1));
      for (x = from; x <= to; x++) {
        var d = Math.abs(x - centre) / half;
        if (d > 1) continue;
        row[x] += s.amp * k * Math.pow(1 - d, 1.4) * (0.85 + Math.random() * 0.3);
      }
    }

    if (!rowImg || rowImg.width !== cw || rowImg.height !== rowH) rowImg = wx.createImageData(cw, rowH);
    var data = rowImg.data;
    var mid = mix(c.bg, c.dial, 0.82);

    for (x = 0; x < cw; x++) {
      var v = Math.min(1.25, row[x]);
      var col = v < 0.6 ? mix(c.bg, mid, (v / 0.6) * 0.9) : mix(mid, c.fg, Math.min(1, (v - 0.6) / 0.65));
      for (var y = 0; y < rowH; y++) {
        var p = (y * cw + x) * 4;
        data[p] = col[0];
        data[p + 1] = col[1];
        data[p + 2] = col[2];
        data[p + 3] = 255;
      }
    }

    wx.drawImage(wf, 0, 0, cw, wfH - rowH, 0, rowH, cw, wfH - rowH);
    wx.putImageData(rowImg, 0, 0);
  }

  function drawScale() {
    var c = getCols();
    var y0 = wfH;
    var H = ch - wfH;
    var fg = c.fg.join(',');
    var seg = cw / NB;
    var fs = Math.max(10, Math.round((seg < 70 ? 10 : 12) * dpr));

    cx.fillStyle = 'rgb(' + c.bg.join(',') + ')';
    cx.fillRect(0, y0, cw, H);

    cx.strokeStyle = 'rgba(' + fg + ',.5)';
    cx.lineWidth = dpr;
    cx.beginPath();
    cx.moveTo(0, y0 + 0.5);
    cx.lineTo(cw, y0 + 0.5);
    cx.stroke();

    for (var b = 0; b < NB; b++) {
      var x0 = b * seg;

      cx.strokeStyle = 'rgba(' + fg + ',.6)';
      cx.beginPath();
      cx.moveTo(x0 + 0.5, y0);
      cx.lineTo(x0 + 0.5, y0 + H * 0.9);
      cx.stroke();

      for (var k = 1; k < 20; k++) {
        var tx = x0 + (seg * k) / 20;
        var major = k % 5 === 0;
        cx.strokeStyle = 'rgba(' + fg + ',' + (major ? 0.7 : 0.35) + ')';
        cx.beginPath();
        cx.moveTo(tx, y0);
        cx.lineTo(tx, y0 + (major ? H * 0.2 : H * 0.11));
        cx.stroke();
      }

      cx.fillStyle = 'rgb(' + c.dial.map(Math.round).join(',') + ')';
      cx.font = '500 ' + fs + 'px "IBM Plex Mono", monospace';
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillText(BANDS[b][0], x0 + seg / 2, y0 + H * 0.52);

      if (seg > (64 * dpr) / 1.5) {
        cx.fillStyle = 'rgba(' + fg + ',.62)';
        cx.font = '400 ' + Math.round(fs * 0.82) + 'px "IBM Plex Mono", monospace';
        cx.fillText(String(BANDS[b][1]), x0 + seg / 2, y0 + H * 0.78);
      }
    }

    cx.strokeStyle = 'rgba(' + fg + ',.6)';
    cx.beginPath();
    cx.moveTo(cw - 0.5, y0);
    cx.lineTo(cw - 0.5, y0 + H * 0.9);
    cx.stroke();
  }

  function draw() {
    var c = getCols();
    var x = needleU * cw;

    cx.clearRect(0, 0, cw, ch);
    cx.drawImage(wf, 0, 0);
    drawScale();

    var glow = cx.createLinearGradient(x - 14 * dpr, 0, x + 14 * dpr, 0);
    glow.addColorStop(0, 'rgba(255,90,74,0)');
    glow.addColorStop(0.5, 'rgba(255,90,74,.22)');
    glow.addColorStop(1, 'rgba(255,90,74,0)');
    cx.fillStyle = glow;
    cx.fillRect(x - 14 * dpr, 0, 28 * dpr, ch);

    cx.strokeStyle = c.needle;
    cx.lineWidth = Math.max(1.5, 1.6 * dpr);
    cx.beginPath();
    cx.moveTo(x, 0);
    cx.lineTo(x, ch);
    cx.stroke();

    cx.fillStyle = c.needle;
    cx.beginPath();
    cx.moveTo(x - 6 * dpr, 0);
    cx.lineTo(x + 6 * dpr, 0);
    cx.lineTo(x, 9 * dpr);
    cx.fill();
  }

  function drawOnce() {
    if (cv && cw) draw();
  }

  function readout(t) {
    var f = uToFreq(needleU);
    var best = null;
    var dist = 1;

    SIGS.forEach(function (s) {
      var d = Math.abs(s.u - needleU);
      if (d < dist) {
        dist = d;
        best = s;
      }
    });

    var range = best ? best.w * 2.5 + 0.007 : 1;
    var str = best ? Math.max(0, 1 - dist / range) : 0;
    var on = best ? keyed(best, t) : 0;
    var text = '';
    var found = false;

    if (best && str > 0.25) {
      if (best.type === 'club') {
        text = 'YU1DGH · CQ CQ DE YU1DGH';
        found = true;
      } else if (best.type === 'cw') {
        text = T({ sr: 'CW signal, tuđa stanica', en: 'CW signal, another station' });
      } else {
        text = T({ sr: 'SSB signal, govor', en: 'SSB signal, voice' });
      }
    } else {
      text = T({ sr: 'samo šum (' + f.band + ')', en: 'noise only (' + f.band + ')' });
    }

    if (el.sig.textContent !== text) el.sig.textContent = text;
    el.sig.classList.toggle('found', found);
    el.freq.textContent = f.f.toFixed(f.f < 100 ? 3 : 2);

    var target =
      best && str > 0 ? Math.min(1, str * (best.amp > 1 ? 1 : 0.82) * (0.35 + 0.65 * (on > 0 ? 1 : 0.35))) : 0;
    sMeter += (target - sMeter) * 0.25;
    el.smeter.style.width = (sMeter * 100).toFixed(0) + '%';

    cv.setAttribute('aria-valuenow', String(Math.round(needleU * 100)));
    cv.setAttribute('aria-valuetext', f.f.toFixed(3) + ' MHz, ' + f.band);
  }

  function loop(now) {
    requestAnimationFrame(loop);
    if (!visible || document.hidden) return;

    var t = now / 1000;
    if (auto) needleU = 0.17 + 0.1 * Math.sin(t * 0.22) + 0.04 * Math.sin(t * 0.7);
    else needleU += (targetU - needleU) * 0.35;

    if (!reduce) loop.n = (loop.n || 0) + 1;
    if (!reduce && loop.n % 3 === 0) tick(t);
    draw();
    readout(t);
  }

  function initDial() {
    cv = $('#dial');
    if (!cv) return;

    cx = cv.getContext('2d');
    wf = document.createElement('canvas');
    wx = wf.getContext('2d');
    el = { sig: $('#rSig'), freq: $('#rFreq'), smeter: $('#rS') };

    function pointerU(e) {
      var r = cv.getBoundingClientRect();
      return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    }

    function moveTo(u) {
      auto = false;
      targetU = u;
      if (reduce) {
        needleU = u;
        draw();
        readout(performance.now() / 1000);
      }
    }

    cv.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' && !(e.buttons & 1)) return;
      moveTo(pointerU(e));
    });
    cv.addEventListener('pointerdown', function (e) {
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (err) {}
      moveTo(pointerU(e));
    });
    cv.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 0.02 : 0.004;
      var d = 0;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') d = step;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') d = -step;
      else return;
      e.preventDefault();
      moveTo(Math.min(1, Math.max(0, targetU + d)));
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe($('#dialBox'));
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        resize();
        draw();
      }).observe(cv);
    } else {
      window.addEventListener('resize', function () {
        resize();
        draw();
      });
    }

    resize();
    draw();
    readout(performance.now() / 1000);
    requestAnimationFrame(loop);
  }

  RK.dialRefresh = function () {
    cols = null;
    drawOnce();
  };
  RK.add(initDial);
})();
