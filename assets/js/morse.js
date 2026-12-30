/* Morse code: hero dots and the Morse studio */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* ---------- morse code ---------- */

  var MORSE = {
    A: '.-',
    B: '-...',
    C: '-.-.',
    D: '-..',
    E: '.',
    F: '..-.',
    G: '--.',
    H: '....',
    I: '..',
    J: '.---',
    K: '-.-',
    L: '.-..',
    M: '--',
    N: '-.',
    O: '---',
    P: '.--.',
    Q: '--.-',
    R: '.-.',
    S: '...',
    T: '-',
    U: '..-',
    V: '...-',
    W: '.--',
    X: '-..-',
    Y: '-.--',
    Z: '--..',
    0: '-----',
    1: '.----',
    2: '..---',
    3: '...--',
    4: '....-',
    5: '.....',
    6: '-....',
    7: '--...',
    8: '---..',
    9: '----.',
    '/': '-..-.',
    '?': '..--..',
    '.': '.-.-.-',
    ',': '--..--',
  };

  RK.MORSE = MORSE; /* shared with the dial illustration */

  /* strips diacritics (č, ć, š, ž) and turns đ into d */
  function normalize(s) {
    return s.replace(/[đĐ]/g, 'D').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  }

  /* draws a text as dots and dashes; returns one entry per letter */
  function buildMorse(container, text, opts) {
    var showLetters = !opts || opts.letters !== false;
    var chars = [];
    container.innerHTML = '';

    normalize(text)
      .split(/\s+/)
      .filter(Boolean)
      .forEach(function (word) {
        var wordEl = document.createElement('div');
        wordEl.className = 'mw';

        word.split('').forEach(function (ch) {
          var code = MORSE[ch];
          if (!code) return;

          var charEl = document.createElement('div');
          charEl.className = 'mchar';
          if (showLetters) {
            var b = document.createElement('b');
            b.textContent = ch;
            charEl.appendChild(b);
          }

          var symsEl = document.createElement('div');
          symsEl.className = 'syms';
          var syms = [];
          code.split('').forEach(function (s) {
            var el = document.createElement('span');
            el.className = 'sym ' + (s === '.' ? 'dot' : 'dash');
            symsEl.appendChild(el);
            syms.push({ el: el, dash: s === '-' });
          });

          charEl.appendChild(symsEl);
          wordEl.appendChild(charEl);
          chars.push({ el: charEl, syms: syms, wordEnd: false });
        });

        if (wordEl.children.length) {
          container.appendChild(wordEl);
          chars[chars.length - 1].wordEnd = true;
        }
      });

    return chars;
  }

  /* hero: a single dot or dash lights up at a time */
  function initHeroMorse() {
    var box = $('#heroMorse');
    if (!box) return;

    var dots = [];
    buildMorse(box, 'YU1DGH', { letters: false }).forEach(function (c) {
      c.syms.forEach(function (s) {
        dots.push(s.el);
      });
    });

    if (reduce) {
      dots.forEach(function (el) {
        el.classList.add('on');
      });
      return;
    }

    var i = 0;
    setInterval(function () {
      dots.forEach(function (el, k) {
        el.classList.toggle('on', k === i);
      });
      i = (i + 1) % (dots.length + 3);
    }, 230);
  }

  /* morse studio: type a text, press Play */
  function initMorseStudio() {
    var input = $('#mIn');
    var out = $('#mOut');
    var playBtn = $('#mPlay');
    var lamp = $('#lamp');
    var speed = $('#mWpm');
    if (!input || !out) return;

    var PRESETS = ['CQ CQ DE YU1DGH', 'YU1DGH', '73', 'SOS', 'NIS'];
    var chars = [];
    var timers = [];
    var playing = false;
    var audio = null;
    var osc = null;
    var gain = null;

    function label(playingNow) {
      playBtn.textContent = playingNow ? T({ sr: 'Zaustavi', en: 'Stop' }) : T({ sr: 'Pusti', en: 'Play' });
    }

    function render() {
      chars = buildMorse(out, input.value || '');
      if (!chars.length) out.textContent = '—';
    }

    function markPreset() {
      $$('#mChips .chip').forEach(function (chip) {
        chip.setAttribute('aria-pressed', String(chip.textContent === input.value));
      });
    }

    function stop() {
      timers.forEach(clearTimeout);
      timers = [];
      playing = false;
      lamp.classList.remove('on');
      chars.forEach(function (c) {
        c.el.classList.remove('cur');
        c.syms.forEach(function (s) {
          s.el.classList.remove('on');
        });
      });
      if (gain && audio) {
        try {
          gain.gain.cancelScheduledValues(audio.currentTime);
          gain.gain.setTargetAtTime(0, audio.currentTime, 0.01);
        } catch (e) {}
      }
      label(false);
    }

    function startAudio() {
      try {
        if (!audio) {
          var AC = window.AudioContext || window.webkitAudioContext;
          audio = new AC();
          osc = audio.createOscillator();
          gain = audio.createGain();
          osc.type = 'sine';
          osc.frequency.value = 620;
          gain.gain.value = 0;
          osc.connect(gain);
          gain.connect(audio.destination);
          osc.start();
        }
        if (audio.state === 'suspended') audio.resume();
      } catch (e) {
        audio = null;
      }
    }

    function play() {
      if (playing) {
        stop();
        return;
      }
      render();
      if (!chars.length) return;
      startAudio();

      var unit = 1.2 / parseInt(speed.value, 10); /* seconds per dot */
      var now = audio ? audio.currentTime : 0;
      var t = 0.15;
      playing = true;
      label(true);

      chars.forEach(function (c) {
        timers.push(
          setTimeout(function () {
            c.el.classList.add('cur');
          }, t * 1000),
        );

        c.syms.forEach(function (s) {
          var len = s.dash ? 3 * unit : unit;
          if (audio) {
            gain.gain.setValueAtTime(0, now + t);
            gain.gain.linearRampToValueAtTime(0.2, now + t + 0.006);
            gain.gain.setValueAtTime(0.2, now + t + len - 0.006);
            gain.gain.linearRampToValueAtTime(0, now + t + len);
          }
          (function (el, start, dur) {
            timers.push(
              setTimeout(function () {
                el.classList.add('on');
                lamp.classList.add('on');
              }, start * 1000),
            );
            timers.push(
              setTimeout(
                function () {
                  el.classList.remove('on');
                  lamp.classList.remove('on');
                },
                (start + dur) * 1000,
              ),
            );
          })(s.el, t, len);
          t += len + unit;
        });

        (function (el, end) {
          timers.push(
            setTimeout(function () {
              el.classList.remove('cur');
            }, end * 1000),
          );
        })(c.el, t);

        t += 2 * unit; /* gap between letters */
        if (c.wordEnd) t += 4 * unit; /* gap between words */
      });

      timers.push(setTimeout(stop, (t + 0.2) * 1000));
    }

    PRESETS.forEach(function (text) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.textContent = text;
      chip.addEventListener('click', function () {
        input.value = text;
        stop();
        render();
        markPreset();
      });
      $('#mChips').appendChild(chip);
    });

    input.addEventListener('input', function () {
      stop();
      render();
      markPreset();
    });
    playBtn.addEventListener('click', play);
    speed.addEventListener('input', function () {
      $('#mWpmV').textContent = speed.value;
      if (playing) stop();
    });

    RK.onLang(function () {
      label(playing);
    });
    label(false);
    render();
    markPreset();
  }

  RK.add(function () {
    initHeroMorse();
    initMorseStudio();
  });
})();
