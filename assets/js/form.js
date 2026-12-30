/* Contact form (Formspree + Cloudflare Turnstile) */
(function () {
  'use strict';
  var RK = window.RK;
  var $ = RK.$,
    $$ = RK.$$,
    T = RK.T,
    D = RK.D,
    reduce = RK.reduce;

  /* ---------- contact form ---------- */
  /* The form posts to a form-to-email service (see the action attribute in the HTML).
     The Cloudflare Turnstile widget adds the hidden field "cf-turnstile-response". */

  function initForm() {
    var form = $('#contactForm');
    if (!form) return;

    var nameEl = $('#cName');
    var mailEl = $('#cEmail');
    var msgEl = $('#cMsg');
    var btn = $('#sendBtn');
    var status = $('#cStatus');
    var count = $('#cCount');
    var counter = $('#cCounter');
    var MAX = parseInt(msgEl.getAttribute('maxlength'), 10) || 1000;
    var MIN = 10;

    function say(text, kind) {
      status.textContent = text;
      status.className = 'status' + (kind ? ' ' + kind : '');
    }

    function fail(el, text) {
      el.setAttribute('aria-invalid', 'true');
      el.focus();
      say(text, 'err');
    }

    function updateCount() {
      var n = msgEl.value.length;
      count.textContent = n;
      counter.classList.toggle('warn', n >= MAX * 0.9);
    }

    function resetCaptcha() {
      try {
        if (window.turnstile) window.turnstile.reset();
      } catch (e) {}
    }

    msgEl.addEventListener('input', updateCount);
    updateCount();

    [nameEl, mailEl, msgEl].forEach(function (el) {
      el.addEventListener('input', function () {
        el.removeAttribute('aria-invalid');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = nameEl.value.trim();
      var email = mailEl.value.trim();
      var msg = msgEl.value.trim();

      if (name.length < 2) {
        return fail(nameEl, T({ sr: 'Upiši ime i prezime.', en: 'Enter your name.' }));
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return fail(mailEl, T({ sr: 'Upiši ispravnu e-mail adresu.', en: 'Enter a valid email address.' }));
      }
      if (msg.length < MIN) {
        return fail(
          msgEl,
          T({
            sr: 'Poruka mora imati najmanje ' + MIN + ' karaktera.',
            en: 'The message needs at least ' + MIN + ' characters.',
          }),
        );
      }
      if (/YOUR_FORM_ID/.test(form.action)) {
        return say(
          T({
            sr: 'Forma još nije povezana sa servisom za e-poštu.',
            en: 'The form is not connected to the email service yet.',
          }),
          'err',
        );
      }
      var token = form.querySelector('[name="cf-turnstile-response"]');
      if (!token || !token.value) {
        return say(T({ sr: 'Potvrdi da nisi robot.', en: 'Please confirm you are not a robot.' }), 'err');
      }

      nameEl.value = name;
      mailEl.value = email;
      msgEl.value = msg;

      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = T({ sr: 'Šaljem…', en: 'Sending…' });
      say('', '');

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
        .then(function (res) {
          if (!res.ok) throw new Error('http ' + res.status);
          say(T({ sr: 'Poruka je poslata. Hvala!', en: 'Message sent. Thank you!' }), 'ok');
          form.reset();
          updateCount();
          resetCaptcha();
        })
        .catch(function () {
          say(
            T({
              sr: 'Slanje nije uspelo. Pokušaj ponovo kasnije.',
              en: 'Sending failed. Please try again later.',
            }),
            'err',
          );
          resetCaptcha();
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = label;
        });
    });

    var copy = $('#copyPhone');
    if (copy && navigator.clipboard) {
      copy.addEventListener('click', function () {
        var old = copy.textContent;
        navigator.clipboard.writeText('060/0181-025').then(function () {
          copy.textContent = T({ sr: 'Kopirano', en: 'Copied' });
          setTimeout(function () {
            copy.textContent = old;
          }, 1600);
        });
      });
    }
  }

  RK.add(initForm);
})();
