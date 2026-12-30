(function () {
  'use strict';
  var SB_URL = 'https://hlvcjroskewmoxsxwksg.supabase.co';
  var SB_KEY = 'sb_publishable_yirT83I5CFpR3RHWdbwweA_6UlklZPT';
  function n(id){ return document.getElementById(id); }

  /* Templates mirror the four inside the app (settings.tsx) so the free tool
     and the product say the same thing. */
  var T = [
    { name:'Sacred Track',
      yearGoal:'Become consistent in worship and Quranic study',
      monthGoal:'Pray every Fajr on time and read 1 juz of Quran',
      weekGoal:'Complete morning Dhikr and daily Quran portion every day this week',
      why:'Because my relationship with Allah is the foundation of everything else in my life. Without it, everything I build is hollow.',
      pain:'Waking up having missed Fajr again and carrying that heaviness all day\nThe spiritual emptiness that settles in after weeks of neglect\nLooking back in 5 years and realising I never built the habit that matters most',
      pleasure:'The clarity and peace that follow a morning of genuine worship\nThe feeling of being exactly where I am supposed to be\nBuilding a legacy my children will inherit',
      daily:'Fajr on time\nMorning Dhikr (10 min)\nQuran (30 min)',
      reward:'30 minutes of leisure with complete peace of mind',
      punish:'No phone for the first 2 hours tomorrow' },
    { name:'Academic Grind',
      yearGoal:'Master my field and achieve academic excellence',
      monthGoal:'Complete my study plan and score above target on next exam',
      weekGoal:'Cover all planned material and review notes every single day',
      why:'Because mastery is not accidental. Every hour I invest now compounds into who I become.',
      pain:'Seeing the exam and knowing I could have prepared more\nWatching others advance while I stayed comfortable\nThe shame of potential wasted through distraction',
      pleasure:'The confidence that comes from genuinely knowing my material\nEarning the grade that reflects real effort, not luck\nBeing the person others ask for help',
      daily:'2 hrs deep study (no phone)\nReview yesterday\'s notes\nPractice questions (30 min)',
      reward:'1 hour of guilt-free entertainment',
      punish:'No social media tomorrow morning until study target is hit' },
    { name:'Fitness Forge',
      yearGoal:'Transform my body and make fitness a permanent part of my identity',
      monthGoal:'Train 5 days a week and hit nutrition targets consistently',
      weekGoal:'Complete every planned workout and track meals daily',
      why:'Because my body is the vessel for everything else I want to do. I refuse to let weakness be my default state.',
      pain:'Looking in the mirror and not recognising myself\nRunning out of breath doing things that should be easy\nThe slow, invisible damage of years without training',
      pleasure:'The energy and clarity that come from a strong, trained body\nMoving through the world with confidence\nThe discipline built in the gym that bleeds into everything else',
      daily:'Workout (45 min)\nHit protein target\nIn bed by 10:30 PM',
      reward:'A meal I enjoy, with zero guilt',
      punish:'Double the missed workout tomorrow, no exceptions' },
    { name:"Builder's Path",
      yearGoal:'Ship a product that reaches real users and generates revenue',
      monthGoal:'Launch my MVP and get the first 10 paying customers',
      weekGoal:'Ship at least one meaningful feature or piece of content this week',
      why:'Because ideas die in people who wait. I build because the version of me who shipped is who I choose to become.',
      pain:'Having an idea for years and never shipping it\nWatching others build what I imagined first\nThe creeping feeling that potential is expiring unused',
      pleasure:'The first user who tells me what I built changed something for them\nWaking up to notifications of people using something I made\nThe compounding confidence of someone who has shipped',
      daily:'2 hrs deep build time\nShip or publish something\nLearn one new thing',
      reward:'1 hour of games or entertainment with zero guilt',
      punish:'No entertainment tomorrow until build target is hit first' },
    { name:'Blank Slate', yearGoal:'',monthGoal:'',weekGoal:'',why:'',pain:'',pleasure:'',daily:'',reward:'',punish:'' }
  ];

  /* Build the template chips */
  var chips = n('chips');
  T.forEach(function (t, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = t.name;
    b.addEventListener('click', function () {
      [].forEach.call(chips.children, function (c) { c.classList.remove('on'); });
      b.classList.add('on');
      n('yearGoal').value = t.yearGoal; n('monthGoal').value = t.monthGoal;
      n('weekGoal').value = t.weekGoal; n('whyText').value = t.why;
      n('pain').value = t.pain; n('pleasure').value = t.pleasure;
      n('daily').value = t.daily; n('reward').value = t.reward; n('punish').value = t.punish;
      if (window.forgeTrack) window.forgeTrack('creed_template', t.name);
    });
    chips.appendChild(b);
  });

  /* ── Canvas render: a shareable 4:5 Creed card ─────────── */
  function wrap(ctx, text, x, y, maxW, lh, max) {
    var out = 0;
    String(text || '').split('\n').forEach(function (para) {
      if (out >= max) return;
      var words = para.split(' '), line = '';
      for (var i = 0; i < words.length; i++) {
        var test = line ? line + ' ' + words[i] : words[i];
        if (ctx.measureText(test).width > maxW && line) {
          ctx.fillText(line, x, y + out * lh); out++; line = words[i];
          if (out >= max) return;
        } else { line = test; }
      }
      if (line && out < max) { ctx.fillText(line, x, y + out * lh); out++; }
    });
    return out;
  }

  function render() {
    var c = n('creedCanvas'), ctx = c.getContext('2d');
    var W = c.width, H = c.height, P = 78;

    ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FACC15'; ctx.fillRect(0, 0, W, 14);

    ctx.fillStyle = '#FACC15';
    ctx.font = '700 26px Inter, sans-serif';
    ctx.fillText('M Y   C R E E D', P, 104);

    ctx.fillStyle = '#6B7280';
    ctx.font = '600 22px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(new Date().toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}).toUpperCase(), W - P, 104);
    ctx.textAlign = 'left';

    var y = 190;
    function block(label, value, color, size, maxLines) {
      if (!String(value || '').trim()) return;
      ctx.fillStyle = '#6B7280';
      ctx.font = '800 20px Inter, sans-serif';
      ctx.fillText(label, P, y); y += 34;
      ctx.fillStyle = color;
      ctx.font = '700 ' + size + 'px Inter, sans-serif';
      var used = wrap(ctx, value, P, y, W - P * 2, size + 12, maxLines);
      y += used * (size + 12) + 34;
    }

    block('THIS YEAR',  n('yearGoal').value,  '#FFFFFF', 40, 3);
    block('THIS MONTH', n('monthGoal').value, '#D1D5DB', 30, 2);
    block('THIS WEEK',  n('weekGoal').value,  '#D1D5DB', 30, 2);

    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(P, y - 12); ctx.lineTo(W - P, y - 12); ctx.stroke();
    y += 24;

    block('TODAY',      n('daily').value,    '#FACC15', 30, 4);
    block('THE COST',   n('pain').value,     '#9CA3AF', 24, 3);
    block('THE PRIZE',  n('pleasure').value, '#9CA3AF', 24, 3);

    ctx.fillStyle = '#6B7280';
    ctx.font = '800 20px Inter, sans-serif';
    ctx.fillText('J O I N T H E F O R G E . A P P', P, H - 54);
  }

  n('buildBtn').addEventListener('click', function () {
    render();
    n('out').classList.add('show');
    n('out').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  n('dlBtn').addEventListener('click', function () {
    render();
    var a = document.createElement('a');
    a.download = 'my-creed.png';
    a.href = n('creedCanvas').toDataURL('image/png');
    a.click();
  });

  n('printBtn').addEventListener('click', function () { window.print(); });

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
        source: (params.get('src') || params.get('utm_source') || 'creed').replace(/[^\w.-]/g, '').slice(0, 60) || 'creed',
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
