// Einladungsseite für BLOXIVA-Duelle. Speichert nichts und lädt nichts von anderen Servern.
(function () {
  'use strict';
  var PLAY = 'https://play.google.com/store/apps/details?id=com.ststudios.bloxiva';
  var APPLE = 'https://apps.apple.com/app/id6823301213';
  var body = document.body, show = function (id, on) { document.getElementById(id).hidden = !on; };
  var raw = (new URLSearchParams(location.search).get('code') || '').trim().toUpperCase();
  var code = /^[A-Z0-9]{6}$/.test(raw) ? raw : '';
  var ua = navigator.userAgent || '';
  var android = /Android/i.test(ua);
  var apple = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);

  // Der Play Store gibt den Zusatz "referrer" nach der Installation an das Spiel weiter.
  var play = PLAY + '&hl=' + document.documentElement.lang + (code ? '&referrer=' + encodeURIComponent('duell=' + code) : '');
  document.getElementById('play').href = play;
  document.getElementById('apple').href = APPLE;
  if (android || apple) {
    show('play', android);
    show('apple', apple);
    document.getElementById(android ? 'play' : 'apple').textContent = body.dataset.laden;
  }

  if (android) {
    // Öffnet das installierte Spiel, sonst den Play Store (auch aus Messenger-Browsern heraus).
    document.getElementById('oeffnen').href = 'intent://' + location.host + location.pathname + (code ? '?code=' + code : '') +
      '#Intent;scheme=https;package=com.ststudios.bloxiva;S.browser_fallback_url=' + encodeURIComponent(play) + ';end';
    show('oeffnen', true);
  }

  if (code) {
    var box = document.getElementById('code');
    code.split('').forEach(function (c) { var s = document.createElement('span'); s.textContent = c; box.appendChild(s); });
    box.setAttribute('aria-label', code.split('').join(' '));
    show('kasten', true);
    show('hinweis-android', android);
    show('hinweis-tippen', !android);
  } else show('hinweis-ohne', true);
  // Die andere Sprache behält den Code.
  var other = document.getElementById('sprache');
  if (code) other.href += '?code=' + code;
})();
