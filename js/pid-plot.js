// Step responses for project 04, plotted from js/pid-data.js, which
// scripts/pid_step.py computes from the MATLAB motor model and both gain sets.
// The viewBox follows the drawn width, so the 14 px labels stay 14 px on phones.
(function () {
  var svg = document.getElementById('pid');
  var D = window.PID_STEP;
  if (!svg || !D) return;
  var css = getComputedStyle(document.documentElement);
  var green = css.getPropertyValue('--green').trim();
  var soft = css.getPropertyValue('--green-soft').trim();
  var orange = css.getPropertyValue('--orange').trim();
  var lastW = 0;

  function draw() {
    var W = Math.round(svg.getBoundingClientRect().width) || 760;
    if (W === lastW) return;
    lastW = W;
    var narrow = W < 520;
    var H = narrow ? Math.round(W * 0.9) : Math.round(W * 520 / 760);
    var px = 48, py = narrow ? 48 : 24, pw = W - px - 16, ph = H - py - 48;
    function X(t) { return px + t / D.span * pw; }
    function Y(v) { return py + ph - v / 1.6 * ph; }
    function path(ys) {
      var p = '';
      for (var i = 0; i < ys.length && i * D.dt <= D.span + 1e-9; i++) {
        p += (i ? 'L' : 'M') + X(i * D.dt).toFixed(1) + ' ' + Y(ys[i]).toFixed(1);
      }
      return p;
    }
    function line(x1, y1, x2, y2, extra) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + extra + '/>';
    }
    var tb = D.baseline.settling, tr = D.retuned.settling;
    var ticks = narrow ? [0, 1, 2] : [0, 0.5, 1, 1.5, 2, 2.5];
    var g = '';
    ticks.forEach(function (t) {
      g += '<text x="' + X(t) + '" y="' + (py + ph + 28) + '" text-anchor="middle">' + t.toFixed(1) + ' s</text>';
    });
    [0, 0.5, 1, 1.5].forEach(function (v) {
      g += '<text x="' + (px - 12) + '" y="' + (Y(v) + 5) + '" text-anchor="end">' + v.toFixed(1) + '</text>';
    });
    // On narrow plots the two marker labels sit on separate lines above the axes.
    var ly1 = narrow ? 16 : py + 16, ly2 = narrow ? 36 : py + 16;
    var lx1 = narrow ? px : X(tr) + 8, lx2 = narrow ? px : X(tb) + 8;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML =
      '<g font-family="Archivo" font-size="14" fill="' + soft + '">' + g + '</g>' +
      line(px, py + ph, px + pw, py + ph, 'stroke="' + green + '" stroke-width="2"') +
      line(px, py, px, py + ph, 'stroke="' + green + '" stroke-width="2"') +
      line(px, Y(1), px + pw, Y(1), 'stroke="' + green + '" stroke-dasharray="4 6" opacity=".5"') +
      '<path d="' + path(D.baseline.y) + '" fill="none" stroke="' + soft + '" stroke-width="2" stroke-dasharray="8 6"/>' +
      '<path d="' + path(D.retuned.y) + '" fill="none" stroke="' + green + '" stroke-width="4"/>' +
      line(X(tr), py, X(tr), py + ph, 'stroke="' + orange + '" stroke-width="2"') +
      '<text x="' + lx1 + '" y="' + ly1 + '" font-family="Archivo" font-weight="700" font-size="14" fill="' + green + '">Retuned settles at ' + tr.toFixed(2) + ' s</text>' +
      line(X(tb), py, X(tb), py + ph, 'stroke="' + soft + '" stroke-dasharray="2 4"') +
      '<text x="' + lx2 + '" y="' + ly2 + '" font-family="Archivo" font-size="14" fill="' + soft + '">Baseline, ' + tb.toFixed(2) + ' s</text>';
  }
  var pending = false;
  window.addEventListener('resize', function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; draw(); });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  draw();
})();
