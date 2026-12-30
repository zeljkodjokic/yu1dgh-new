/* Content blocks built from data/*.js: timeline, activity cards, steps, news */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* ---------- page sections built from data.js ---------- */

  var timelineIndex = 3;

  function renderTimeline() {
    var buttons = $('#tl');
    var panel = $('#tlPanel');
    if (!buttons || !panel) return;

    function yearOf(e) {
      return typeof e.y === 'string' ? e.y : T(e.y);
    }

    buttons.innerHTML = '';
    D.TIMELINE.forEach(function (e, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = yearOf(e);
      b.setAttribute('aria-pressed', String(i === timelineIndex));
      b.addEventListener('click', function () {
        timelineIndex = i;
        renderTimeline();
      });
      buttons.appendChild(b);
    });

    var cur = D.TIMELINE[timelineIndex];
    panel.innerHTML = '<div class="y"></div><h3></h3><p></p>';
    $('.y', panel).textContent = yearOf(cur);
    $('h3', panel).textContent = T(cur.t);
    $('p', panel).textContent = T(cur.d);
  }

  function renderCards() {
    var box = $('#cards');
    if (!box) return;
    var canTilt = !reduce && window.matchMedia('(hover: hover)').matches;

    box.innerHTML = '';
    D.CARDS.forEach(function (c) {
      var card = document.createElement('article');
      card.className = 'card rv in';
      card.innerHTML = '<span class="tag">' + c.k + '</span>' + D.ICON[c.i] + '<h3></h3><p></p>';
      $('h3', card).textContent = T(c.t);
      $('p', card).textContent = T(c.d);

      if (canTilt) {
        card.addEventListener('pointermove', function (ev) {
          var r = card.getBoundingClientRect();
          var x = (ev.clientX - r.left) / r.width - 0.5;
          var y = (ev.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            'perspective(700px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg)';
        });
        card.addEventListener('pointerleave', function () {
          card.style.transform = '';
        });
      }
      box.appendChild(card);
    });
  }

  function renderSteps() {
    var box = $('#steps');
    if (!box) return;

    box.innerHTML = '';
    D.STEPS.forEach(function (s, i) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="n">' + (i + 1) + '</span><h3></h3><p></p>';
      $('h3', li).textContent = T(s.t);
      $('p', li).textContent = T(s.d);
      box.appendChild(li);
    });
  }

  function renderNews() {
    var box = $('#news');
    if (!box) return;

    box.innerHTML = '';
    D.NEWS.forEach(function (n) {
      var post = document.createElement('article');
      post.className = 'post';
      post.innerHTML = '<time></time><h3></h3><p></p><a class="more" target="_blank" rel="noopener"></a>';
      $('time', post).textContent = n.date;
      $('h3', post).textContent = T(n.t);
      $('p', post).textContent = T(n.p);
      var more = $('.more', post);
      more.href = n.u;
      more.textContent = T({ sr: 'Pročitaj na sajtu kluba →', en: 'Read on the club website →' });
      box.appendChild(post);
    });
  }

  RK.add(
    function () {
      renderTimeline();
      renderCards();
      renderSteps();
      renderNews();
    },
    function () {
      renderTimeline();
      renderCards();
      renderSteps();
      renderNews();
    },
  );
})();
