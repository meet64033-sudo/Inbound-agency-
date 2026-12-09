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
