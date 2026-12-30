/* THE FORGE: /get/ download page. Store links and flags live in assets/stores.js. */
(function () {
  'use strict';
  var ST = window.FORGE_STORES || {};
  var ANDROID_LIVE = !!ST.androidLive;
  var IOS_LIVE = !!ST.iosLive;

  var params = new URLSearchParams(location.search);
  var ref = (params.get('ref') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  if (ref) {
    document.getElementById('refBox').hidden = false;
    document.getElementById('refCode').textContent = ref;
  }

  var androidBtn = document.getElementById('androidBtn');
  var iosBtn = document.getElementById('iosBtn');

  var playUrl = ST.androidStoreUrl || androidBtn.getAttribute('data-store');
  // Play Install Referrer keeps the invite code through install.
  if (ref) playUrl += '&referrer=' + encodeURIComponent('ref=' + ref);
  androidBtn.href = playUrl;
  androidBtn.textContent = 'Download for Android on Google Play';

  // Until the App Store listing is live, iPhone visitors get a page that explains TestFlight first:
  // sent straight there, people did not know what they were looking at (owner 2026-12-30).
  if (IOS_LIVE && /apps\.apple\.com/.test(ST.iosUrl || '')) iosBtn.href = ST.iosUrl;

  // Auto-forward when we can tell the platform AND that store is live.
  var ua = navigator.userAgent || '';
  if (ANDROID_LIVE && /Android/i.test(ua)) location.replace(androidBtn.href);
  // With an invite code, stay so they can see and copy it (TestFlight has no
  // install referrer to carry it for them).
  else if (IOS_LIVE && !ref && /iPhone|iPad|iPod/i.test(ua)) location.replace(iosBtn.href);
})();
