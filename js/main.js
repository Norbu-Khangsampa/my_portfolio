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
    btn.textContent = next.charAt(0).toUpperCase() + next.slice(1);
    btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }

  btn.addEventListener('click', function () {
    var next = current() === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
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
      status.textContent = 'Copy failed: select the address instead';
    }).then(function () {
      clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ''; }, 2500);
    });
  });
})();

// Fade sections in as they scroll into view.
(function () {
  // Sections are only hidden once this script is running (.reveal-ready);
  // without it, or without IntersectionObserver, everything stays visible.
  var items = document.querySelectorAll('[data-reveal]');
  if (!items.length || !('IntersectionObserver' in window)) return;

  // Anything already on screen is shown at once, so nothing flickers out and back.
  var fold = window.innerHeight;
  items.forEach(function (el) {
    if (el.getBoundingClientRect().top < fold) el.classList.add('is-in');
  });
  document.documentElement.classList.add('reveal-ready');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  items.forEach(function (el) {
    if (!el.classList.contains('is-in')) io.observe(el);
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
