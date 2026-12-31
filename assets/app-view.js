/**
 * THE FORGE: legal pages opened from inside the app (?app=1).
 *
 * The App Store and Google Play do not allow an app to lead people to a page
 * that sells a membership outside their own billing. The home page does, so
 * the way back to it is hidden here, and the other legal pages keep the flag.
 */
(function () {
  'use strict';
  if (new URLSearchParams(location.search).get('app') !== '1') return;
  document.querySelectorAll('a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (a.classList.contains('back')) a.remove();
    else if (/^\.\.\/(terms|privacy|delete-account)\/$/.test(href)) a.setAttribute('href', href + '?app=1');
  });
})();
