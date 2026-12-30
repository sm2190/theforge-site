(function () {
  'use strict';
  var SB_URL = 'https://hlvcjroskewmoxsxwksg.supabase.co';
  var SB_KEY = 'sb_publishable_yirT83I5CFpR3RHWdbwweA_6UlklZPT';
  var STANDARD = 100; // hours per year

  function n(id) { return document.getElementById(id); }
  function hrs(v) { return (Math.round(v * 10) / 10).toLocaleString(); }
  // "1 hrs" reads as a bug to the user even though the number is right.
  function unit(v) { return Math.abs(Math.round(v * 10) / 10 - 1) < 1e-9 ? ' hr' : ' hrs'; }

  n('gapForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var goal = (n('goal').value || '').trim() || 'this';
    var mins = parseFloat(n('mins').value) || 0;
    var days = parseFloat(n('days').value) || 0;

    var weekHrs = (mins * days) / 60;
    var yearHrs = weekHrs * 52;
    var pct     = Math.min(999, (yearHrs / STANDARD) * 100);
    var short   = Math.max(0, STANDARD - yearHrs);
    // What a realistic week needs to look like to hit the standard.
    var needWeek = STANDARD / 52;                       // ~1.92 hrs/week
    var needMins = days > 0 ? (needWeek * 60) / days : 0;

    var v = n('verdict');
    v.className = 'verdict' + (pct >= 100 ? ' good' : ' bad');

    // Count the verdict up rather than snapping to it. The number is the
    // whole point of the tool, so it gets the one animation on the page.
    // Falls back to a plain set if the library failed to load, and respects
    // the OS reduce-motion switch.
    var big = n('vbig');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.Motion && !reduce) {
      var from = parseInt(big.textContent, 10) || 0;
      Motion.animate(from, Math.round(pct), {
        duration: 1.1,
        ease: [0.2, 0.8, 0.2, 1],
        onUpdate: function (val) { big.textContent = Math.round(val) + '%'; }
      });
      Motion.animate(big, { scale: [0.92, 1] }, { duration: 0.6, ease: 'backOut' });
    } else {
      big.textContent = Math.round(pct) + '%';
    }
    n('vlabel').textContent = pct >= 100 ? 'You are on pace' : 'You are behind';
    // `goal` is free text the visitor typed, so it must never reach innerHTML.
    // Today nothing prefills this field from the URL, which keeps it merely
    // self-XSS. The moment a shareable "?goal=..." result link is added, and
    // that is the obvious next feature for this tool, the same line would
    // become reflected XSS on the main domain. Build the nodes instead.
    var vsub = n('vsub');
    var bold = function (t) { var e = document.createElement('b'); e.textContent = t; return e; };
    vsub.textContent = '';
    if (pct >= 100) {
      vsub.append('You will clear ', bold(hrs(yearHrs) + unit(yearHrs)),
                  ' this year on ', bold(goal), '. That is above the standard. Protect it.');
    } else {
      vsub.append('At this rate you will reach ', bold(hrs(yearHrs) + ' of the 100 hours'),
                  ' on ', bold(goal), '.');
    }

    n('rWeek').textContent  = hrs(weekHrs) + unit(weekHrs);
    n('rYear').textContent  = hrs(yearHrs) + unit(yearHrs);
    n('rShort').textContent = short > 0 ? hrs(short) + unit(short) : 'nothing';
    // Nothing to close once they are past the standard - showing a number
    // there reads as "you still owe this", which is the wrong message.
    n('rFixK').textContent  = pct >= 100 ? 'Pace needed' : 'To close it';
    n('rFix').textContent   = pct >= 100
      ? 'already clear'
      : (days > 0 ? Math.ceil(needMins) + ' min x ' + days + '/wk'
                  : 'start with 1 session');

    var line;
    if (days === 0 || weekHrs === 0) {
      line = 'Zero sessions is zero hours. Not a slow pace. No pace. The first session is the only one that matters right now.';
    } else if (pct < 35) {
      line = 'At this rate ' + goal + ' does not happen this year, or next. The fix is not more minutes per session. It is more sessions. ' + Math.ceil(needMins) + ' minutes, ' + days + ' times a week, gets you there.';
    } else if (pct < 100) {
      line = 'Closer than most people, and still short. You are ' + hrs(short) + unit(short) + ' down. Add one more session a week and you clear it with room to spare.';
    } else {
      line = 'You are past the standard. The risk now is not intensity. It is the week you skip and never restart.';
    }
    n('vline').textContent = line;

    n('result').classList.add('show');
    setTimeout(function () { n('fill').style.width = Math.min(100, pct) + '%'; }, 60);
    n('result').scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (window.forgeTrack) window.forgeTrack('gap_result', String(Math.round(pct)));
  });

  n('wlForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = n('wlMsg');
    // The app is open, so a signup also gets the way in, not only an email.
    function done(text) {
      msg.className = 'wl-note ok';
      msg.textContent = text + ' ';
      var a = document.createElement('a');
      a.href = window.ForgePath ? window.ForgePath.storeUrl() : '../get/';
      a.style.color = 'inherit';
      a.textContent = 'Or get the app now';
      msg.appendChild(a);
    }
    var email = (n('wlEmail').value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      msg.className = 'wl-note err';
      msg.textContent = 'Enter a real email. The Forge does not accept excuses.';
      return;
    }
    var params = new URLSearchParams(location.search);
    var btn = e.target.querySelector('button');
    btn.disabled = true; btn.textContent = 'Forging…';
    fetch(SB_URL + '/rest/v1/waitlist', {
      method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        // URL params are attacker-controlled: clamp to what the table accepts
        // (source <= 60, ref_code <= 40) so a long ?src= can't fail a real signup.
        source: (params.get('src') || params.get('utm_source') || 'gap').replace(/[^\w.-]/g, '').slice(0, 60) || 'gap',
        ref_code: (params.get('ref') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 40) || null
      })
    }).then(function (r) {
      if (r.ok || r.status === 201) {
        done('You are in. Check your inbox: the link is on its way.');
        e.target.style.display = 'none';
      } else if (r.status === 409) {
        done('Already on the list. Good, you don’t quit.');
        e.target.style.display = 'none';
      } else { throw new Error('bad status ' + r.status); }
    }).catch(function () {
      msg.className = 'wl-note err';
      msg.textContent = 'Something broke. Try again in a minute.';
      btn.disabled = false; btn.textContent = 'Send it to me';
    });
  });
})();
