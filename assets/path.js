/* THE FORGE: one path from a post to the app.
   Keeps ?src= (which platform) and ?ref= (who invited) on every link of this
   site, and points each "get the app" button at the right store for this phone.
   Needs assets/stores.js first. Stores nothing on the device. */
(function () {
  'use strict';
  var S = window.FORGE_STORES || {};
  var root = new URL('../', document.currentScript.src);
  var p = new URLSearchParams(location.search);
  // URL params are attacker-controlled: letters, digits, dot, dash and underscore only.
  var src = (p.get('src') || p.get('utm_source') || '').toLowerCase().replace(/[^\w.-]/g, '').slice(0, 30);
  var ref = (p.get('ref') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  var ua = navigator.userAgent || '';
  var android = /Android/i.test(ua), iphone = /iPhone|iPad|iPod/i.test(ua);

  // Google Play shows utm_source in its own install report, so an install can be traced to a platform.
  function playUrl() {
    var from = ['utm_source=' + (src || 'site'), 'utm_medium=' + (location.pathname.replace(/\W/g, '') || 'home')];
    if (ref) from.unshift('ref=' + ref);
    return S.androidStoreUrl + '&referrer=' + encodeURIComponent(from.join('&'));
  }
  function keep(href) {
    var u = new URL(href, location.href);
    if (u.origin !== location.origin) return u.href;
    if (src && !u.searchParams.has('src')) u.searchParams.set('src', src);
    if (ref && !u.searchParams.has('ref')) u.searchParams.set('ref', ref);
    return u.href;
  }
  function storeUrl() {
    if (android && S.androidLive) return playUrl();
    if (iphone && S.iosLive) return /apps\.apple\.com/.test(S.iosUrl || '') ? S.iosUrl : keep(new URL('iphone/', root));
    return keep(new URL('get/', root));
  }
  window.ForgePath = { src: src, ref: ref, playUrl: playUrl, keep: keep, storeUrl: storeUrl };

  function wire() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (/^(#|mailto:|tel:)/.test(h)) return;
      // On a phone a sign-up button goes to the store: the trial starts in the app, so a web sign-up first is a step for nothing.
      if (a.hasAttribute('data-get') || (a.hasAttribute('data-signup-cta') && (android || iphone))) a.href = storeUrl();
      else if (src || ref) a.href = keep(h);
    });
    document.querySelectorAll('[data-get-note]').forEach(function (n) {
      if (android) n.textContent = S.androidLive ? 'Opens Google Play. 14 days free, no card.' : 'Google Play is paused while Google reviews our developer name.';
      else if (iphone) n.textContent = 'Two taps through Apple’s TestFlight while the App Store version is on its way. 14 days free, no card.';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
