// Phone menu and the footer's copy-email button.
(function () {
  var btn = document.querySelector('.menu');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
    });
  }
  var copy = document.querySelector('[data-copy]');
  if (copy) {
    var label = copy.textContent, timer = null;
    copy.addEventListener('click', function () {
      var text = copy.getAttribute('data-copy');
      var done = function () {
        copy.textContent = 'Copied';
        clearTimeout(timer);
        timer = setTimeout(function () { copy.textContent = label; }, 2000);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  }
})();
