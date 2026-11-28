/* vibin' for dummies: copy buttons, done ticks, the route's "you are here", and the weird idea machine. No libraries. */
(function () {
  'use strict';

  // ---- copy buttons on everything you might paste ----
  function copyText(text, btn) {
    function done() { var was = btn.textContent; btn.textContent = 'Copied'; btn.classList.add('did'); setTimeout(function () { btn.textContent = was; btn.classList.remove('did'); }, 1400); }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = 'Select and copy'; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }
  function addCopy(host, source) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy';
    b.addEventListener('click', function () { copyText(source.textContent.trim(), b); });
    host.appendChild(b);
  }
  Array.prototype.forEach.call(document.querySelectorAll('.say pre, .type pre'), function (pre) { addCopy(pre.parentNode, pre); });
  Array.prototype.forEach.call(document.querySelectorAll('.more li'), function (li) {
    var span = document.createElement('span'); while (li.firstChild) span.appendChild(li.firstChild); li.appendChild(span); addCopy(li, span);
  });

  // ---- done ticks, remembered on this device only ----
  var KEY = 'vibinfordummies.done', done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { done = {}; }
  function paint() {
    Array.prototype.forEach.call(document.querySelectorAll('.tick'), function (t) {
      var on = !!done[t.dataset.step]; t.setAttribute('aria-pressed', on ? 'true' : 'false'); t.textContent = on ? '☑ Done' : '☐ Done';
      var link = document.querySelector('.toc a[href="#' + t.dataset.step + '"]'); if (link) link.classList.toggle('done', on);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.tick'), function (t) {
    t.addEventListener('click', function () {
      done[t.dataset.step] = !done[t.dataset.step];
      try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) { /* private mode: ticks last until you leave */ }
      paint();
    });
  });
  paint();

  // ---- the weird idea machine: three reels, one silly prompt ----
  var lever = document.getElementById('lever');
  if (lever) {
    var R = [
      ['a houseplant', 'a toaster', 'a very old cat', 'the moon', 'a haunted spreadsheet', 'a sandwich', 'a filing cabinet', 'a lonely lighthouse', 'a sock', 'a vending machine', 'a cloud', 'a snail', 'a traffic cone', 'a grandfather clock', 'a garden gnome', 'a jellyfish'],
      ['that gets jealous', 'that only speaks in rhymes', 'that is afraid of the colour blue', 'that runs a tiny business', 'that is slowly melting', 'that grows when you ignore it', 'that remembers every visitor', 'that thinks it is a dog', 'that sneezes at random', 'that is training for a marathon', 'that tells the time wrong on purpose', 'that collects compliments', 'that is extremely polite', 'that falls in love with your cursor'],
      ['and sings about it', 'using the phone’s tilt', 'with a scoreboard', 'in the style of a nature documentary', 'and it gets worse every hour', 'as a game for two people', 'with physics', 'and a very dramatic narrator', 'that you play with your keyboard', 'with a fake museum label', 'that makes music when you type', 'and a weather forecast', 'with a secret ending', 'that only works at night']
    ];
    var reels = document.querySelectorAll('.reel'), out = document.getElementById('slot-prompt');
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var beep = function (f, t) {
      try {
        var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
        beep.c = beep.c || new C(); var c = beep.c, o = c.createOscillator(), g = c.createGain();
        o.type = 'square'; o.frequency.value = f; g.gain.value = .04; o.connect(g); g.connect(c.destination);
        o.start(c.currentTime + t); g.gain.setTargetAtTime(0, c.currentTime + t + .05, .02); o.stop(c.currentTime + t + .2);
      } catch (e) { /* no sound, still fine */ }
    };
    lever.addEventListener('click', function () {
      if (lever.disabled) return; lever.disabled = true;
      var final = R.map(pick), timers = [];
      // now and then the machine lands on the one idea everybody has
      if (Math.random() < 0.08) final = ['a million-dollar app', 'that ten thousand people asked for this morning', 'and it’s a to-do list'];
      Array.prototype.forEach.call(reels, function (el, i) {
        el.classList.add('spin');
        timers[i] = still ? null : setInterval(function () { el.textContent = pick(R[i]); }, 70);
        setTimeout(function () {
          if (timers[i]) clearInterval(timers[i]);
          el.classList.remove('spin'); el.textContent = final[i]; beep(330 + i * 165, 0);
          if (i === reels.length - 1) {
            out.textContent = 'Make me a single web page: ' + final.join(' ') + '. Make it funny, make it look good, and open it in my browser.';
            lever.disabled = false; lever.textContent = 'Pull it again';
          }
        }, still ? 0 : 500 + i * 380);
      });
    });
  }

  // ---- how much talking: a notched slider, verbose · short · TL;DR ----
  var LEVELS = ['verbose', 'short', 'tldr'], NAMES = ['Verbose', 'Short', 'TL;DR'];
  var dials = document.querySelectorAll('.dial');
  function anchor() {
    // the thing at the top of the screen, so changing level doesn't throw you somewhere else
    var best = null;
    Array.prototype.forEach.call(document.querySelectorAll('.mast, main section[id]'), function (el) {
      var r = el.getBoundingClientRect(); if (r.height && r.top <= 80 && r.bottom > 80) best = el;
    });
    return best;
  }
  function setLevel(i, keep) {
    i = Math.max(0, Math.min(2, +i || 0));
    var a = keep ? anchor() : null, before = a ? a.getBoundingClientRect().top : 0;
    document.body.dataset.say = LEVELS[i];
    try { localStorage.setItem('vibinfordummies.say', LEVELS[i]); } catch (e) { /* fine */ }
    Array.prototype.forEach.call(dials, function (d) {
      var r = d.querySelector('.dial-r'); r.value = i; r.setAttribute('aria-valuetext', NAMES[i]);
      Array.prototype.forEach.call(d.querySelectorAll('[data-to]'), function (b) { b.setAttribute('aria-pressed', +b.dataset.to === i ? 'true' : 'false'); });
    });
    if (a) window.scrollBy(0, a.getBoundingClientRect().top - before);
  }
  Array.prototype.forEach.call(dials, function (d) {
    d.querySelector('.dial-r').addEventListener('input', function (e) { setLevel(e.target.value, true); });
    Array.prototype.forEach.call(d.querySelectorAll('[data-to]'), function (b) { b.addEventListener('click', function () { setLevel(b.dataset.to, true); }); });
  });
  setLevel(Math.max(0, LEVELS.indexOf(document.body.dataset.say)), false);

  // ---- you are here ----
  var links = {}, toc = document.querySelector('.toc ol');
  Array.prototype.forEach.call(document.querySelectorAll('.toc a'), function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.remove('here'); });
        var a = links[e.target.id]; if (!a) return;
        a.classList.add('here');
        // on a phone the route is a strip: keep the current step in view
        if (toc && toc.scrollWidth > toc.clientWidth) toc.scrollTo({ left: a.offsetLeft - toc.offsetLeft - 12, behavior: 'smooth' });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('.doc > section'), function (s) { io.observe(s); });
  }
})();
