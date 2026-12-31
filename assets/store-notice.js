/* THE FORGE: a short notice while Google Play is paused.
   One switch: androidLive in assets/stores.js. Set it back to true and this file does nothing. */
(function () {
  'use strict';
  var S = window.FORGE_STORES || {};
  if (S.androidLive) return;
  var root = new URL('../', document.currentScript.src);
  var keep = function (h) { return window.ForgePath ? window.ForgePath.keep(h) : h; };
  var tell = keep(new URL('join/', root).href) + '#mailT';

  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('assets/store-notice.css', root);
  document.head.appendChild(css);

  function link(text, href, name) {
    var a = document.createElement('a');
    a.textContent = text;
    a.href = href;
    a.setAttribute('data-track', name);
    return a;
  }
  function run() {
    var box = document.createElement('aside');
    box.className = 'store-notice';
    box.setAttribute('aria-label', 'Where to get The Forge');
    var p = document.createElement('p');
    p.append('Android: The Forge is off Google Play while Google reviews our developer name. If you have the app, keep using it. ',
      link('Email me when it is back', tell, 'notice_android_email'));
    box.append(p);
    if (!/\/iphone\//.test(location.pathname)) {
      var q = document.createElement('p');
      q.append('iPhone: the test is open to everyone today. ', link('Join on iPhone', keep(new URL('iphone/', root).href), 'notice_iphone'));
      box.append(q);
    }
    var main = document.querySelector('main') || document.querySelector('h1').parentElement;
    main.prepend(box);

    // Every way to Google Play now leads to the email form.
    document.querySelectorAll('a[href*="play.google.com"], #androidBtn, [data-track="hero_google_play"]').forEach(function (a) {
      a.href = tell;
      var small = a.querySelector('small'), b = a.querySelector('b');
      if (small && b) { small.textContent = 'Paused. Email me on'; b.textContent = 'Google Play'; }
      else if (a.dataset.track !== 'iphone_to_android') a.textContent = 'Android: email me when it is back';
      else a.textContent = 'get an email when it is back on Google Play';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
