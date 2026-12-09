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
