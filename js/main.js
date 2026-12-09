/* ===== 01-header.js ===== */
(function(){
(function () {
  var header = document.querySelector('.s-header');
  if (!header) return;
  var toggle = header.querySelector('.s-header__toggle');
  var menu = header.querySelector('.s-header__menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) { menu.removeAttribute('hidden'); } else { menu.setAttribute('hidden', ''); }
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) setOpen(false);
  });
})();

})();
/* ===== 18-testimonial-3.js ===== */
(function(){
/* Testimonial slider: moves by one page (visible cards) at a time. */
(function () {
  document.querySelectorAll('.s-testimonial-3 [data-slider]').forEach(function (root) {
    var track = root.querySelector('[data-track]');
    var cards = track.children;
    var dotsBox = root.querySelector('[data-dots]');
    var prev = root.querySelector('.s-testimonial-3__arrow--prev');
    var next = root.querySelector('.s-testimonial-3__arrow--next');
    var viewport = root.querySelector('.s-testimonial-3__viewport');
    var page = 0, perView = 3, pages = 3, step = 0;

    function measure() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var cw = cards[0].getBoundingClientRect().width;
      step = cw + gap;
      perView = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));
      pages = Math.ceil(cards.length / perView);
      if (page > pages - 1) page = pages - 1;
    }
    function buildDots() {
      dotsBox.innerHTML = '';
      for (var i = 0; i < pages; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 's-testimonial-3__dot';
        b.setAttribute('aria-label', 'Go to slide group ' + (i + 1));
        (function (n) { b.addEventListener('click', function () { go(n); }); })(i);
        dotsBox.appendChild(b);
      }
    }
    function render() {
      var first = Math.min(page * perView, cards.length - perView);
      track.style.transform = 'translateX(' + (-first * step) + 'px)';
      Array.prototype.forEach.call(dotsBox.children, function (d, i) {
        var on = i === page;
        d.classList.toggle('is-active', on);
        if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }
    function go(n) { page = (n + pages) % pages; render(); }

    prev.addEventListener('click', function () { go(page - 1); });
    next.addEventListener('click', function () { go(page + 1); });
    window.addEventListener('resize', function () { measure(); buildDots(); render(); });
    measure(); buildDots(); render();
  });
})();

})();
/* ===== 22-animated-counter.js ===== */
(function(){
/* Animated counter: counts each [data-count] up from 0 when it scrolls into view. */
(function () {
  var nums = document.querySelectorAll('.s-animated-counter [data-count]');
  if (!nums.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fmt(n, el) { return n.toLocaleString('en-US') + (el.getAttribute('data-suffix') || ''); }
  function run(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { el.textContent = fmt(target, el); return; }
    var dur = 1800, start = null;
    function tick(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * eased), el);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (!('IntersectionObserver' in window)) return; /* keep final values */
  nums.forEach(function (el) { el.textContent = fmt(0, el); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  nums.forEach(function (el) { io.observe(el); });
})();

})();
/* ===== 23-logo-section-2.js ===== */
(function(){
/* Logo carousel: arrows step the track one logo at a time and loop at the ends. */
(function () {
  document.querySelectorAll('.s-logo-section-2 [data-logo-carousel]').forEach(function (root) {
    var track = root.querySelector('[data-track]');
    var slots = track.children;
    var idx = 0;

    function slotW() { return slots[0].getBoundingClientRect().width; }
    function perView() { return Math.max(1, Math.round(track.parentNode.clientWidth / slotW())); }
    function maxIdx() { return Math.max(0, slots.length - perView()); }
    function render() {
      if (idx > maxIdx()) idx = maxIdx();
      track.style.transform = 'translateX(' + (-idx * slotW()) + 'px)';
    }
    root.querySelector('[data-prev]').addEventListener('click', function () { idx = idx <= 0 ? maxIdx() : idx - 1; render(); });
    root.querySelector('[data-next]').addEventListener('click', function () { idx = idx >= maxIdx() ? 0 : idx + 1; render(); });
    window.addEventListener('resize', render);
  });
})();

})();
/* ===== 24-logo-section-1.js ===== */
(function(){
/* Logo carousel: arrows step the track one logo at a time and loop at the ends. */
(function () {
  document.querySelectorAll('.s-logo-section-1 [data-logo-carousel]').forEach(function (root) {
    var track = root.querySelector('[data-track]');
    var slots = track.children;
    var idx = 0;

    function slotW() { return slots[0].getBoundingClientRect().width; }
    function perView() { return Math.max(1, Math.round(track.parentNode.clientWidth / slotW())); }
    function maxIdx() { return Math.max(0, slots.length - perView()); }
    function render() {
      if (idx > maxIdx()) idx = maxIdx();
      track.style.transform = 'translateX(' + (-idx * slotW()) + 'px)';
    }
    root.querySelector('[data-prev]').addEventListener('click', function () { idx = idx <= 0 ? maxIdx() : idx - 1; render(); });
    root.querySelector('[data-next]').addEventListener('click', function () { idx = idx >= maxIdx() ? 0 : idx + 1; render(); });
    window.addEventListener('resize', render);
  });
})();

})();
/* ===== 25-faq-1.js ===== */
(function(){
(function () {
  document.querySelectorAll('.s-faq-1').forEach(function (root) {
    var items = root.querySelectorAll('.s-faq-1__item');
    function setOpen(item, open) {
      item.classList.toggle('is-open', open);
      item.querySelector('.s-faq-1__btn').setAttribute('aria-expanded', open ? 'true' : 'false');
      item.querySelector('.s-faq-1__answer').hidden = !open;
    }
    items.forEach(function (item) {
      item.querySelector('.s-faq-1__btn').addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        items.forEach(function (o) { setOpen(o, false); });
        setOpen(item, open);
      });
    });
  });
})();

})();
/* ===== 27-faq-3.js ===== */
(function(){
(function () {
  document.querySelectorAll('.s-faq-3').forEach(function (root) {
    var items = root.querySelectorAll('.s-faq-3__item');
    function setOpen(item, open) {
      item.classList.toggle('is-open', open);
      item.querySelector('.s-faq-3__btn').setAttribute('aria-expanded', open ? 'true' : 'false');
      item.querySelector('.s-faq-3__answer').hidden = !open;
    }
    items.forEach(function (item) {
      item.querySelector('.s-faq-3__btn').addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        items.forEach(function (o) { setOpen(o, false); });
        setOpen(item, open);
      });
    });
  });
})();

})();
/* ===== 31-tab-section-1.js ===== */
(function(){
(function () {
  document.querySelectorAll('.s-tab-section-1').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
    function select(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i, false); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, k = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') k = (i + 1) % n;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') k = (i - 1 + n) % n;
        else if (e.key === 'Home') k = 0;
        else if (e.key === 'End') k = n - 1;
        if (k !== null) { e.preventDefault(); select(k, true); }
      });
    });
  });
})();

})();
/* ===== 32-tab-section-2.js ===== */
(function(){
(function () {
  document.querySelectorAll('.s-tab-section-2').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
    function select(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i, false); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, k = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') k = (i + 1) % n;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') k = (i - 1 + n) % n;
        else if (e.key === 'Home') k = 0;
        else if (e.key === 'End') k = n - 1;
        if (k !== null) { e.preventDefault(); select(k, true); }
      });
    });
  });
})();

})();
/* ===== 41-video-section.js ===== */
(function(){
/* Click-to-play: replaces the poster with a YouTube embed (the poster is a normal link if JS is off). */
(function () {
  document.querySelectorAll('.s-video-section__player').forEach(function (box) {
    var poster = box.querySelector('.s-video-section__poster');
    var id = box.getAttribute('data-video-id');
    if (!poster || !id) return;
    poster.addEventListener('click', function (e) {
      e.preventDefault();
      var f = document.createElement('iframe');
      f.className = 's-video-section__iframe';
      f.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0';
      f.title = 'See how our process works in two minutes';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      box.replaceChild(f, poster);
    });
  });
})();

})();
/* ===== 45-header-countdown.js ===== */
(function(){
/* Live countdown. Set data-target="2027-01-31T18:00:00Z" on [data-countdown] for a fixed date;
   otherwise it counts down from the data-days/hours/minutes/seconds offset (3d 12h 45m 30s) starting at page load. */
(function () {
  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var attr = el.getAttribute('data-target');
    var target = attr ? new Date(attr).getTime() : NaN;
    if (isNaN(target)) {
      var n = function (k) { return parseInt(el.getAttribute('data-' + k), 10) || 0; };
      target = Date.now() + (((n('days') * 24 + n('hours')) * 60 + n('minutes')) * 60 + n('seconds')) * 1000;
    }
    var out = {};
    ['days', 'hours', 'minutes', 'seconds'].forEach(function (k) { out[k] = el.querySelector('[data-unit="' + k + '"]'); });
    var pad = function (v) { return v < 10 ? '0' + v : String(v); };
    var timer;
    function tick() {
      var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      var vals = { days: Math.floor(s / 86400), hours: Math.floor(s % 86400 / 3600), minutes: Math.floor(s % 3600 / 60), seconds: s % 60 };
      for (var k in vals) { if (out[k]) out[k].textContent = pad(vals[k]); }
      if (s === 0) clearInterval(timer);
    }
    tick();
    timer = setInterval(tick, 1000);
  });
})();

})();