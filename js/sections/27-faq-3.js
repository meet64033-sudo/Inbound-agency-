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
