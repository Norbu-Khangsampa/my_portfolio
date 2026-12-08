// Hero loop: plays muted unless the visitor asked for reduced motion, in
// which case the poster stays. The button pauses and resumes it, since it
// loops for longer than five seconds. It also pauses while off screen or in
// a hidden tab, and stops if reduced motion is turned on mid-visit; it only
// resumes on its own if the visitor didn't pause it.
(function () {
  var video = document.querySelector('.hero-video');
  var btn = document.querySelector('.fig-toggle');
  if (!video || !btn) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wanted = !reduce.matches;   // false once the visitor pauses it
  var onScreen = true;

  function label() { btn.textContent = video.paused ? 'Play' : 'Pause'; }
  function update() {
    if (wanted && onScreen && document.visibilityState === 'visible') {
      video.play().catch(function () {});   // autoplay can be refused; the button still works
    } else if (!video.paused) {
      video.pause();
    }
  }

  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  btn.addEventListener('click', function () {
    wanted = video.paused;
    if (wanted) video.play().catch(function () {});
    else video.pause();
  });
  reduce.addEventListener('change', function () {
    if (reduce.matches) { wanted = false; update(); }
  });
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      update();
    }).observe(video);
  }

  btn.hidden = false;
  update();
  label();
})();

// Copy the email address. The button stays hidden unless the Clipboard API
// is available, so the plain address (selectable text) is always the fallback.
// The button holds all three labels stacked in one grid cell and shows one,
// so it is always as wide as the longest and nothing beside it moves.
(function () {
  var btn = document.querySelector('.copy-btn');
  var status = document.querySelector('.copy-status');
  if (!btn || !status || !navigator.clipboard || !window.isSecureContext) return;

  var labels = btn.querySelectorAll('.copy-label');  // Copy, Copied, Failed
  function show(i, message) {
    for (var j = 0; j < labels.length; j++) labels[j].classList.toggle('is-on', j === i);
    status.textContent = message;  // announced to screen readers
  }

  var timer;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
      show(1, 'Email address copied');
    }, function () {
      show(2, 'Copy failed');
    }).then(function () {
      clearTimeout(timer);
      timer = setTimeout(function () { show(0, ''); }, 2500);
    });
  });
})();

// Highlight the nav link for the section currently on screen.
(function () {
  var links = document.querySelectorAll('.site-nav a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;

  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      var link = byId[entry.target.id];
      if (link) link.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  Object.keys(byId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
})();

// Scroll-progress rail on the header: sets --progress (0 to 1) on the header,
// once per frame while scrolling. It follows the scroll directly, so there is
// no easing to drop under reduced motion.
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var queued = false;

  function draw() {
    queued = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    header.style.setProperty('--progress', p.toFixed(4));
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(draw); }
  }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  draw();
})();
