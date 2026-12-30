/* Countdown to the next club evening (Tuesday and Friday, 19:00) */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* ---------- next club evening (Tuesday and Friday, 19:00 Serbian time) ---------- */

  function belgradeNow() {
    var parts = {};
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Belgrade',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    })
      .formatToParts(new Date())
      .forEach(function (p) {
        parts[p.type] = p.value;
      });
    return {
      wd: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[parts.weekday],
      h: parseInt(parts.hour, 10) % 24,
      m: parseInt(parts.minute, 10),
    };
  }

  function updateNext() {
    var big = $('#nextBig');
    var txt = $('#nextTxt');
    if (!big || !txt) return;

    var n = belgradeNow();
    var mins = n.h * 60 + n.m;

    if ((n.wd === 2 || n.wd === 5) && mins >= 19 * 60) {
      big.textContent = T({ sr: 'Večeras', en: 'Tonight' });
      txt.textContent = T({
        sr: 'Druženje je od 19h. Svrati u Tvrđavu, iza Gradske bašte.',
        en: 'The club evening starts at 19:00. Drop by the fortress, behind the City Garden.',
      });
      return;
    }

    var wait = 0;
    var day = 0;
    for (var k = 0; k <= 7; k++) {
      var d = (n.wd + k) % 7;
      var diff = k * 1440 + 19 * 60 - mins;
      if ((d === 2 || d === 5) && diff > 0) {
        wait = diff;
        day = d;
        break;
      }
    }

    var days = Math.floor(wait / 1440);
    var hours = Math.floor((wait % 1440) / 60);
    var minutes = wait % 60;
    big.textContent = (days ? days + 'd ' : '') + hours + 'h ' + ('0' + minutes).slice(-2) + 'm';
    txt.textContent =
      T({ sr: 'do sledećeg druženja: ', en: 'until the next club evening: ' }) +
      (day === 2 ? T({ sr: 'utorak', en: 'Tuesday' }) : T({ sr: 'petak', en: 'Friday' })) +
      T({ sr: ', 19h (vreme u Srbiji).', en: ', 19:00 (Serbian time).' });
  }

  RK.add(function () {
    updateNext();
    setInterval(updateNext, 30000);
  }, updateNext);
})();
