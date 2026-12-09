// Pi Sentinel's tracking rule for project 03, plotted from the firmware's
// constants (pi_sentinel/src/sentinel.py and src/config.py): in a 640 px frame
// the error is cx - 320; beyond 20 px the servo angle changes by
// -1 * 0.05 * error degrees that frame, and inside it the servo holds still.
// This is the rule itself, not a measurement.
(function () {
  var svg = document.getElementById('sentinel-rule');
  if (!svg) return;
  var DEADBAND = 20, KP = 0.05, DIRECTION = -1, MIN = -320, MAX = 319;
  var css = getComputedStyle(document.documentElement);
  var green = css.getPropertyValue('--green').trim();
  var soft = css.getPropertyValue('--green-soft').trim();
  var orange = css.getPropertyValue('--orange').trim();
  var lastW = 0;

  function step(e) { return Math.abs(e) <= DEADBAND ? 0 : DIRECTION * KP * e; }

  function draw() {
    var W = Math.round(svg.getBoundingClientRect().width) || 760;
    if (W === lastW) return;
    lastW = W;
    var narrow = W < 520;
    var H = narrow ? Math.round(W * 0.9) : Math.round(W * 520 / 760);
    var px = 56, py = 40, pw = W - px - 32, ph = H - py - 56;
    function X(e) { return px + (e - MIN) / (MAX - MIN + 1) * pw; }
    function Y(d) { return py + ph / 2 - d / 17 * (ph / 2); }
    function line(x1, y1, x2, y2, extra) {
      return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" ' + extra + '/>';
    }
    function text(x, y, s, extra) {
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" ' + (extra || '') + '>' + s + '</text>';
    }
    var g = '';
    (narrow ? [-320, 0, 320] : [-320, -160, 0, 160, 320]).forEach(function (e) {
      g += text(X(e), py + ph + 28, (e > 0 ? '+' : e < 0 ? '−' : '') + Math.abs(e) + ' px', 'text-anchor="middle"');
    });
    [-16, -8, 0, 8, 16].forEach(function (d) {
      g += text(px - 12, Y(d) + 5, (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d) + '°', 'text-anchor="end"');
    });
    // the rule: two sloped segments joined by the flat hold zone
    var p = '';
    for (var e = MIN; e <= MAX; e++) {
      p += (e === MIN ? 'M' : 'L') + X(e).toFixed(1) + ' ' + Y(step(e)).toFixed(1);
    }
    var z1 = X(-DEADBAND), z2 = X(DEADBAND);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML =
      '<g font-family="Archivo" font-size="14" fill="' + soft + '">' + g + '</g>' +
      line(px, Y(0), px + pw, Y(0), 'stroke="' + green + '" stroke-dasharray="4 6" opacity=".5"') +
      line(px, py + ph, px + pw, py + ph, 'stroke="' + green + '" stroke-width="2"') +
      line(px, py, px, py + ph, 'stroke="' + green + '" stroke-width="2"') +
      line(z1, py, z1, py + ph, 'stroke="' + orange + '" stroke-width="2"') +
      line(z2, py, z2, py + ph, 'stroke="' + orange + '" stroke-width="2"') +
      '<path d="' + p + '" fill="none" stroke="' + green + '" stroke-width="4" stroke-linejoin="round"/>' +
      text(z2 + 8, py - 16, 'Hold zone, ±20 px', 'font-family="Archivo" font-weight="700" font-size="14" fill="' + green + '"') +
      text(px, 16, 'Servo step per frame', 'font-family="Archivo" font-size="14" fill="' + soft + '"');
  }
  var pending = false;
  window.addEventListener('resize', function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; draw(); });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { lastW = 0; draw(); });
  draw();
})();
