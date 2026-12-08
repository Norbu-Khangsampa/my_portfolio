// Theme toggle: follows the system setting until the visitor picks one.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function current() {
    var set = root.getAttribute('data-theme');
    if (set === 'light' || set === 'dark') return set;
    return systemDark && systemDark.matches ? 'dark' : 'light';
  }

  if (systemDark && systemDark.addEventListener) {
    systemDark.addEventListener('change', function () { label(); });
  }

  function label() {
    var next = current() === 'light' ? 'dark' : 'light';
    btn.setAttribute('data-next', next);
    btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }

  btn.addEventListener('click', function () {
    var next = current() === 'light' ? 'dark' : 'light';
    function apply() {
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    }
    // Crossfade a snapshot of the whole page, so every surface changes together
    // instead of some snapping ahead of others. Instant where unsupported or
    // with reduced motion.
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(apply);
    else apply();
  });

  label();
})();

// Copy the email address. The button stays hidden unless the Clipboard API
// is available, so the plain address (selectable text) is always the fallback.
(function () {
  var btn = document.querySelector('.copy-btn');
  var status = document.querySelector('.copy-status');
  if (!btn || !status || !navigator.clipboard || !window.isSecureContext) return;

  var timer;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
      status.textContent = 'Copied';
    }, function () {
      status.textContent = 'Copy failed';  // short enough to fit beside the button at every width
    }).then(function () {
      clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ''; }, 2500);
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
