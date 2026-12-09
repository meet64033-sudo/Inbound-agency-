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
