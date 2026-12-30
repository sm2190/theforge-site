/* THE FORGE: /iphone/ join page. The link itself lives in assets/stores.js. */
(function () {
  'use strict';
  var S = window.FORGE_STORES || {};
  var $ = function (id) { return document.getElementById(id); };
  if (S.iosUrl) $('joinBtn').href = S.iosUrl;
  var yr = $('year'); if (yr) yr.textContent = String(new Date().getFullYear());
  var tg = $('navToggle'), nl = $('navLinks');
  if (tg && nl) tg.addEventListener('click', function () { nl.classList.toggle('open'); });
  // Nobody scans a code with the phone that shows it.
  if (/iPhone|iPod/i.test(navigator.userAgent)) $('qr').hidden = true;
})();
