// Pass the one-time token on to the app (custom scheme). Only a short
// URL-safe token is accepted; anything else is ignored.
(function () {
  var t = new URLSearchParams(location.search).get('t') || '';
  if (/^[A-Za-z0-9_-]{16,64}$/.test(t)) {
    document.getElementById('openApp').href = 'theforge://verify?t=' + encodeURIComponent(t);
  }
})();
