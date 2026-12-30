(function () {
  var SB  = 'https://hlvcjroskewmoxsxwksg.supabase.co';
  var KEY = 'sb_publishable_yirT83I5CFpR3RHWdbwweA_6UlklZPT';

  var form  = document.getElementById('wlForm');
  var msg   = document.getElementById('wlMsg');
  var btn   = document.getElementById('wlBtn');
  var count = document.getElementById('wlCount');
  var input = document.getElementById('wlEmail');
  var track = function (e, l) { if (window.forgeTrack) window.forgeTrack(e, l); };
  // The app is open, so a signup also gets the way in, not only an email.
  function done(text) {
    msg.className = 'note ok';
    msg.textContent = text + ' ';
    var a = document.createElement('a');
    a.href = window.ForgePath ? window.ForgePath.storeUrl() : '../get/';
    a.style.color = 'inherit';
    a.textContent = 'Or get the app now';
    msg.appendChild(a);
  }

  // Real signup count, shown as momentum once it means something. There is no
  // cap: signups stay open past 100, the number just keeps climbing.
  fetch(SB + '/rest/v1/rpc/waitlist_count', {
    method: 'POST',
    headers: { apikey: KEY, 'Content-Type': 'application/json' },
    body: '{}'
  }).then(function (r) { return r.json(); }).then(function (n) {
    if (typeof n === 'number' && n >= 25) {
      count.textContent = n + ' people have already signed up.';
    }
  }).catch(function () {});

  input.addEventListener('focus', function () { track('wl_focus', 'email'); }, { once: true });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = (input.value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      msg.className = 'note err';
      msg.textContent = 'Enter a real email. The Forge does not accept excuses.';
      track('wl_error', 'invalid_email');
      return;
    }
    var p = new URLSearchParams(location.search);
    btn.disabled = true; btn.textContent = 'Forging...';
    track('wl_submit', 'join');

    fetch(SB + '/rest/v1/waitlist', {
      method: 'POST',
      headers: {
        apikey: KEY, Authorization: 'Bearer ' + KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email,
        // URL params are attacker-controlled: clamp to what the table accepts
        // (source <= 60, ref_code <= 40) so a long ?src= can't fail a real signup.
        source: (p.get('src') || p.get('utm_source') || 'join').replace(/[^\w.-]/g, '').slice(0, 60) || 'join',
        ref_code: (p.get('ref') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 40) || null
      })
    }).then(function (r) {
      if (r.ok || r.status === 201) {
        done('You are in. Check your inbox: the link is on its way.');
        form.style.display = 'none';
        track('wl_success', 'join');
      } else if (r.status === 409) {
        done('Already on the list. Good, you don’t quit.');
        form.style.display = 'none';
        track('wl_duplicate', 'join');
      } else {
        throw new Error('status ' + r.status);
      }
    }).catch(function () {
      msg.className = 'note err';
      msg.textContent = 'Something broke. Try again in a minute.';
      btn.disabled = false; btn.textContent = 'Send it to me';
      track('wl_error', 'network');
    });
  });
})();
