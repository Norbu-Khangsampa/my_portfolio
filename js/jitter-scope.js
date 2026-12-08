// FIG. 06 on index.html: a concept model of the SURE proposal, not measured
// data. Packet jitter is synthetic noise from a seeded generator; the sender
// tracks its standard deviation with Welford's online algorithm over a
// sliding window, widens the perceptual deadband as that deviation rises,
// and transmits a force sample only when the force leaves the deadband.
// All readouts are relative to the steady link, so no unit is claimed.
//
// Motion: the trace scrolls for at most 4.8 s at a time (once when the figure
// first comes into view, then after each injected spike), so nothing moves
// on its own for longer than 5 s. Under reduced motion it never scrolls: the
// button switches between two fixed frames instead.
(function () {
  var root = document.querySelector('[data-jitter]');
  if (!root) return;

  var svg = root.querySelector('.jit-svg');
  var button = root.querySelector('[data-jitter-button]');
  var hud = {
    sigma: root.querySelector('[data-out="sigma"]'),
    band: root.querySelector('[data-out="band"]'),
    tx: root.querySelector('[data-out="tx"]'),
    frame: root.querySelector('[data-out="frame"]')
  };
  var announce = root.querySelector('[data-out="announce"]');
  var NS = 'http://www.w3.org/2000/svg';

  // ---- Model parameters (concept values, chosen to make the rule visible) ----
  var RATE = 60;            // packets per second, one per simulation step
  var DT = 1 / RATE;
  var SPAN = 4;             // seconds of history on screen
  var N = SPAN * RATE;      // samples on screen
  var WINDOW = 24;          // Welford sliding window, packets
  var SPIKE_SIGMA = 4;      // jitter deviation during a spike, times the steady link
  var SPIKE_S = 1.2;        // spike length, s
  var DB_BASE = 0.08;       // deadband half-width on a steady link, fraction of full scale
  var DB_GAIN = 0.75;       // deadband growth per unit of sigma above the steady link
  var DB_MAX = 3;           // deadband ceiling, times the base
  var BACKOFF_AT = 1.6;     // sigma ratio above which the sender is backing off
  var RUN_S = 4.8;          // longest stretch of self-moving trace
  var SIGMA_MAX = 6;        // top of the CH 01 scale

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Small seeded generator, so the static frames are the same on every visit
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // Force felt by the operator: a smooth synthetic contact profile in -1..1
  function force(t) {
    return 0.55 * Math.sin(2 * Math.PI * 0.31 * t) +
      0.28 * Math.sin(2 * Math.PI * 0.83 * t + 1.3) +
      0.08 * Math.sin(2 * Math.PI * 2.1 * t + 0.4);
  }

  function Model(seed) {
    var rng = mulberry32(seed);
    var spare = null;
    function gauss() {   // Box-Muller, one pair at a time
      if (spare !== null) { var s = spare; spare = null; return s; }
      var u = 1 - rng();
      var v = rng();
      var m = Math.sqrt(-2 * Math.log(u));
      spare = m * Math.sin(2 * Math.PI * v);
      return m * Math.cos(2 * Math.PI * v);
    }

    // Welford over a sliding window: add the newest sample, remove the oldest
    var win = new Float64Array(WINDOW);
    var wHead = 0;
    var n = 0;
    var mean = 0;
    var m2 = 0;
    function welford(x) {
      if (n === WINDOW) {
        var y = win[wHead];
        n -= 1;
        var dy = y - mean;
        mean -= dy / n;
        m2 -= dy * (y - mean);
      }
      win[wHead] = x;
      wHead = (wHead + 1) % WINDOW;
      n += 1;
      var dx = x - mean;
      mean += dx / n;
      m2 += dx * (x - mean);
      if (m2 < 0) m2 = 0;
      return n > 1 ? Math.sqrt(m2 / (n - 1)) : 1;
    }

    var self = {
      t: 0,
      spikeUntil: -1,
      sent: 0,
      head: 0,               // ring buffers: head is the next slot to write
      ratio: new Float32Array(N),
      band: new Float32Array(N),
      f: new Float32Array(N),
      held: new Float32Array(N),
      tx: new Uint8Array(N),
      now: { ratio: 1, band: 1, backoff: false }
    };

    self.step = function () {
      self.t += DT;
      var spiking = self.t < self.spikeUntil;
      var ratio = welford(gauss() * (spiking ? SPIKE_SIGMA : 1));   // steady sigma is 1
      var band = Math.min(DB_MAX, 1 + DB_GAIN * Math.max(0, ratio - 1));
      var f = force(self.t);
      var sendNow = Math.abs(f - self.sent) > DB_BASE * band;
      if (sendNow) self.sent = f;
      var i = self.head;
      self.ratio[i] = ratio;
      self.band[i] = band;
      self.f[i] = f;
      self.held[i] = self.sent;
      self.tx[i] = sendNow ? 1 : 0;
      self.head = (i + 1) % N;
      self.now = { ratio: ratio, band: band, backoff: ratio > BACKOFF_AT };
    };
    self.spike = function () { self.spikeUntil = self.t + SPIKE_S; };

    self.sent = force(0);
    for (var k = 0; k < N + WINDOW; k++) self.step();   // fill the window and the screen
    return self;
  }

  // ---- Drawing ----
  // The SVG is rebuilt at its own pixel size, so text renders at its CSS size
  var geo = null;
  var parts = {};

  function el(name, attrs, text) {
    var node = document.createElementNS(NS, name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (text != null) node.textContent = text;
    return node;
  }

  function build() {
    var w = Math.round(svg.clientWidth);
    var h = Math.round(svg.clientHeight);
    if (!w || !h) return false;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    while (svg.lastChild) svg.removeChild(svg.lastChild);

    var LABEL = 20;          // room for a channel's label row
    var split = Math.round(h * 0.4);
    geo = {
      w: w, left: 0, right: w,
      c1: { top: LABEL, bottom: split - 8 },
      c2: { top: split + LABEL, bottom: h - 12 },
      lane: { top: h - 8, bottom: h }   // transmission ticks
    };

    var defs = el('defs', {});
    var clip = el('clipPath', { id: 'jit-clip' });
    clip.appendChild(el('rect', { x: 0, y: 0, width: w, height: h }));
    defs.appendChild(clip);
    // Hatch for the deadband envelope: 1px signal lines, no transparency
    var pat = el('pattern', { id: 'jit-hatch', width: 5, height: 5, patternUnits: 'userSpaceOnUse' });
    pat.appendChild(el('path', { 'class': 'jit-hatch', d: 'M0 0V5' }));
    defs.appendChild(pat);
    parts.pattern = pat;
    svg.appendChild(defs);

    // Graticule and channel divider
    var grid = '';
    for (var i = 1; i < 8; i++) grid += 'M' + (w * i / 8).toFixed(1) + ' 0V' + h;
    grid += 'M0 ' + geo.c1.bottom + 'H' + w + 'M0 ' + geo.c2.bottom + 'H' + w;
    svg.appendChild(el('path', { 'class': 'jit-grid', d: grid }));
    svg.appendChild(el('path', { 'class': 'jit-divider', d: 'M0 ' + (split - 0.5) + 'H' + w }));
    // Steady-link reference on CH 01
    var yOne = y1(1).toFixed(1);
    svg.appendChild(el('path', { 'class': 'jit-ref', d: 'M0 ' + yOne + 'H' + w }));

    var g = el('g', { 'clip-path': 'url(#jit-clip)' });
    parts.fill = g.appendChild(el('path', { 'class': 'jit-fill', fill: 'url(#jit-hatch)' }));
    parts.upper = g.appendChild(el('path', { 'class': 'jit-edge' }));
    parts.lower = g.appendChild(el('path', { 'class': 'jit-edge' }));
    parts.force = g.appendChild(el('path', { 'class': 'jit-force' }));
    parts.tx = g.appendChild(el('path', { 'class': 'jit-tx' }));
    parts.calm = g.appendChild(el('path', { 'class': 'jit-sigma' }));
    parts.hot = g.appendChild(el('path', { 'class': 'jit-sigma is-backoff' }));
    svg.appendChild(g);

    svg.appendChild(el('text', { x: 8, y: 14 }, 'CH 01 // WIRELESS PACKET JITTER σ'));
    svg.appendChild(el('text', { x: 8, y: split + 14 }, 'CH 02 // WELFORD ADAPTIVE DEADBAND'));
    svg.appendChild(el('text', { x: w - 8, y: (y1(1) - 5).toFixed(1), 'text-anchor': 'end' }, 'STEADY LINK'));
    svg.appendChild(el('text', { x: w - 8, y: h - 14, 'text-anchor': 'end' }, 'TX'));
    return true;
  }

  function y1(ratio) {
    var c = geo.c1;
    return c.bottom - Math.min(ratio, SIGMA_MAX) / SIGMA_MAX * (c.bottom - c.top);
  }
  function y2(v) {
    var c = geo.c2;
    return c.bottom - (v + 1.15) / 2.3 * (c.bottom - c.top);
  }

  // frac: how far (0..1) the next sample is through its step, so the trace
  // glides between samples on any refresh rate
  function render(m, frac) {
    if (!geo && !build()) return;
    var step = geo.w / (N - 1);
    var trace = { calm: '', hot: '' };
    var fl = '', up = '', lo = '', tx = '';
    var back = [];
    var prevHot = null;
    var prevPt = '';
    for (var i = 0; i < N; i++) {
      var k = (m.head + i) % N;
      var x = ((i - frac) * step).toFixed(1);
      // CH 01: the sigma trace turns signal while the sender is backing off.
      // A colour change starts the new path at the previous point, so the
      // two colours join without a gap
      var isHot = m.ratio[k] > BACKOFF_AT;
      var pt = x + ' ' + y1(m.ratio[k]).toFixed(1);
      var seg = isHot ? 'hot' : 'calm';
      if (prevHot === null) trace[seg] += 'M' + pt;
      else if (isHot !== prevHot) trace[seg] += 'M' + prevPt + 'L' + pt;
      else trace[seg] += 'L' + pt;
      prevHot = isHot;
      prevPt = pt;

      // CH 02: the envelope is the last transmitted value plus or minus the
      // deadband; the force line is what the operator's side is producing
      var half = DB_BASE * m.band[k];
      var cmd = i ? 'L' : 'M';
      up += cmd + x + ' ' + y2(m.held[k] + half).toFixed(1);
      var lower = x + ' ' + y2(m.held[k] - half).toFixed(1);
      lo += cmd + lower;
      back.push(lower);
      fl += cmd + x + ' ' + y2(m.f[k]).toFixed(1);
      if (m.tx[k]) tx += 'M' + x + ' ' + geo.lane.top + 'V' + geo.lane.bottom;
    }
    parts.calm.setAttribute('d', trace.calm);
    parts.hot.setAttribute('d', trace.hot);
    parts.upper.setAttribute('d', up);
    parts.lower.setAttribute('d', lo);
    parts.fill.setAttribute('d', up + 'L' + back.reverse().join('L') + 'Z');
    parts.force.setAttribute('d', fl);
    parts.tx.setAttribute('d', tx);
    // The hatch travels with the data instead of sitting still behind it
    // A 45 degree hatch with 5px spacing repeats every 5 * sqrt 2 px along x
    var shift = ((m.t / DT + frac) * step) % (5 * Math.SQRT2);
    parts.pattern.setAttribute('patternTransform', 'translate(' + (-shift).toFixed(2) + ' 0) rotate(45)');
  }

  function readout(m) {
    hud.sigma.textContent = m.now.ratio.toFixed(1) + '×';
    hud.band.textContent = m.now.band.toFixed(1) + '×';
    hud.tx.textContent = m.now.backoff ? 'BACKOFF' : 'NORMAL';
    root.classList.toggle('is-backoff', m.now.backoff);
  }

  // ---- Reduced motion: two fixed frames from the same model ----
  if (reduced) {
    // Same model, same seed. The spike frame is taken 1.1 s into a spike
    // that starts where the force is flattest, so the widened band reads
    // clearly; the steady frame is taken where sigma sits at the steady level
    var flattest = 0;
    var best = Infinity;
    for (var lead = 0; lead < 4 * RATE; lead++) {
      var t0 = (N + WINDOW + lead) * DT;
      var swing = 0;   // total variation of the force over the 1.1 s shown
      for (var q = 1; q <= 66; q++) swing += Math.abs(force(t0 + q * DT) - force(t0 + (q - 1) * DT));
      if (swing < best) { best = swing; flattest = lead; }
    }
    var spiked = Model(7);
    for (var a = 0; a < flattest; a++) spiked.step();
    spiked.spike();
    for (var s = 0; s < Math.round(1.1 * RATE); s++) spiked.step();
    var steady = Model(7);
    for (var c = 0; c < 4 * RATE && Math.abs(steady.now.ratio - 1) > 0.04; c++) steady.step();
    var frames = { steady: steady, spike: spiked };
    var current = 'spike';
    var showFrame = function (name, speak) {
      current = name;
      var m = frames[name];
      render(m, 0);
      hud.frame.textContent = name === 'spike' ? 'JITTER SPIKE' : 'STEADY LINK';
      readout(m);
      button.setAttribute('aria-pressed', String(name === 'spike'));
      if (speak) announce.textContent = name === 'spike'
        ? 'Jitter spike frame. Jitter ' + m.now.ratio.toFixed(1) + ' times the steady link, deadband ' + m.now.band.toFixed(1) + ' times its base, sender backing off.'
        : 'Steady link frame. Deadband at its base width, normal transmit rate.';
    };
    button.textContent = 'JITTER SPIKE';
    hud.frame.parentNode.hidden = false;
    button.addEventListener('click', function () { showFrame(current === 'spike' ? 'steady' : 'spike', true); });
    root.classList.add('is-ready');
    showFrame('spike', false);
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () { geo = null; showFrame(current, false); }).observe(svg);
    }
    return;
  }

  // ---- Motion: scroll in bounded runs ----
  var model = Model(7);
  var runLeft = 0;          // seconds of scrolling left in this run
  var acc = 0;              // simulation time not yet stepped
  var last = 0;
  var lastHud = 0;
  var raf = 0;
  var wasBackoff = false;

  function frame(now) {
    var dt = Math.min((now - last) / 1000, 0.1);   // a hidden tab resumes without a jump
    last = now;
    acc += dt;
    runLeft -= dt;
    while (acc >= DT) { model.step(); acc -= DT; }
    var done = runLeft <= 0;
    render(model, done ? 0 : acc / DT);
    if (now - lastHud > 100 || done) {   // ten readout updates a second keep the digits legible
      readout(model);
      lastHud = now;
      if (model.now.backoff !== wasBackoff) {
        wasBackoff = model.now.backoff;
        if (spoke) announce.textContent = wasBackoff
          ? 'Jitter rising. Deadband widening, sender backing off.'
          : 'Link steady. Deadband back to base, normal transmit rate.';
      }
    }
    raf = done ? 0 : requestAnimationFrame(frame);
  }

  function run() {
    runLeft = RUN_S;
    if (!raf) {
      acc = 0;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  var spoke = false;   // announce only after the visitor has asked for a spike
  button.addEventListener('click', function () {
    spoke = true;
    model.spike();
    announce.textContent = 'Jitter spike injected.';
    run();
  });

  root.classList.add('is-ready');
  render(model, 0);
  readout(model);
  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { geo = null; if (!raf) render(model, 0); }).observe(svg);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); run(); }
    }, { threshold: 0.6 });
    io.observe(root);
  }
})();
