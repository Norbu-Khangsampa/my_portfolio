// Pi Sentinel tracking controller, simulated in the browser (index.html, FIG. 03).
//
// The rule is the one in pi_sentinel/src/sentinel.py with the defaults in
// src/config.py: in a 640 px frame the error is cx - 320; if |error| is more
// than 20 px the servo angle changes by SERVO_DIRECTION * 0.05 * error degrees
// that frame (SERVO_DIRECTION = -1), otherwise it holds still.
//
// The visitor places the target; the page shows what the controller would
// command for that frame. It does not simulate the camera panning, because the
// camera's field of view and the loop's frame rate were never measured.
//
// Motion: the target sweeps once (4.8 s, under WCAG 2.2.2's 5 s) when the
// figure first comes into view, never under reduced motion, and stops the
// moment the visitor hovers, touches, focuses or presses a key. Everything
// else follows the visitor's input directly, with no easing.
(function () {
  var root = document.querySelector('[data-track]');
  if (!root) return;

  var CENTER = 320;        // FRAME_WIDTH / 2
  var MIN_ERR = -320;      // cx = 0
  var MAX_ERR = 319;       // cx = 639
  var DEADBAND = 20;       // DEADBAND_PX
  var KP = 0.05;           // degrees per pixel
  var DIRECTION = -1;      // SERVO_DIRECTION
  var Y = 220;             // the target's row in the drawing
  var PIVOT = ' 320 404';  // servo horn pivot in the drawing
  var REST = 48;           // the snapshot shown before and after the sweep
  var SWEEP_MS = 4800;
  var SWEEP_AMP = 120;
  var PHASE = Math.asin(REST / SWEEP_AMP);   // the sweep starts and ends at REST

  var frame = root.closest('.fig-frame');
  function q(name) { return frame.querySelector('[data-out="' + name + '"]'); }
  var out = {
    err: q('err'), cmd: q('cmd'), status: q('status'), target: q('target'),
    errline: q('errline'), horn: q('horn'), announce: q('announce')
  };
  var steps = frame.querySelector('[data-steps]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var error = REST;
  var locked = null;
  var sweeping = false;
  var swept = false;       // the sweep runs once per visit
  var dragging = false;
  var raf = 0;
  var start = 0;

  // Signed, zero-padded readouts; a figure space keeps zero aligned with the signs
  function sign(v) { return v > 0 ? '+' : v < 0 ? '−' : ' '; }
  function px(v) { return sign(v) + ('00' + Math.abs(v)).slice(-3); }
  function deg(v) { return sign(v) + Math.abs(v).toFixed(2) + '°'; }

  function set(e, speak) {
    error = Math.max(MIN_ERR, Math.min(MAX_ERR, Math.round(e)));
    var inside = Math.abs(error) <= DEADBAND;
    // Rounded to the readout's two decimals so the sign never disagrees with the value
    var cmd = inside ? 0 : Math.round(DIRECTION * KP * error * 100) / 100;
    var x = CENTER + error;

    out.err.textContent = px(error);
    out.cmd.textContent = deg(cmd);
    out.target.setAttribute('cx', x);
    out.errline.setAttribute('d', 'M320 ' + Y + 'H' + x);
    // The servo angle falls as the camera pans right, so the horn turns by -cmd: toward the target
    out.horn.setAttribute('transform', 'rotate(' + (-cmd).toFixed(2) + PIVOT + ')');

    var text = px(error).replace(' ', '') + ' px from center, ' +
      (inside ? 'locked inside the deadband, servo command 0 degrees'
              : 'tracking, servo command ' + deg(cmd).replace('−', 'minus ') + ' this frame');
    root.setAttribute('aria-valuenow', error);
    root.setAttribute('aria-valuetext', text);

    if (inside !== locked) {
      locked = inside;
      out.status.textContent = inside ? 'LOCKED // INSIDE DEADBAND' : 'TRACKING // PROPORTIONAL';
      out.status.classList.toggle('is-locked', inside);
      // Announce state changes the visitor caused, not the ones the sweep makes
      if (speak) out.announce.textContent = inside ? 'Locked inside the deadband' : 'Tracking';
    }
  }

  // ---- The one-time sweep ----
  function tick(now) {
    if (!start) start = now;
    var t = now - start;
    if (t >= SWEEP_MS) { stopSweep(); set(REST, false); return; }
    set(SWEEP_AMP * Math.sin(2 * Math.PI * t / SWEEP_MS + PHASE), false);
    raf = requestAnimationFrame(tick);
  }
  function startSweep() {
    if (swept || reduce.matches || document.visibilityState !== 'visible') return;
    swept = true;
    sweeping = true;
    start = 0;
    raf = requestAnimationFrame(tick);
  }
  function stopSweep() {
    if (!sweeping) return;
    sweeping = false;
    cancelAnimationFrame(raf);
  }
  function takeOver() { swept = true; stopSweep(); }

  // ---- Input ----
  function fromPointer(ev) {
    var r = root.getBoundingClientRect();
    return (ev.clientX - r.left) / r.width * 640 - CENTER;
  }
  root.addEventListener('pointerenter', function (ev) {
    if (ev.pointerType === 'mouse') takeOver();
  });
  root.addEventListener('pointermove', function (ev) {
    // A mouse moves the target just by hovering; touch and pen drag it
    if (ev.pointerType !== 'mouse' && !dragging) return;
    takeOver();
    set(fromPointer(ev), true);
  });
  root.addEventListener('pointerdown', function (ev) {
    takeOver();
    dragging = true;
    set(fromPointer(ev), true);
    // Keep receiving moves when the finger leaves the frame; capture can be
    // refused for a pointer that is already gone, which must not stop the drag
    try { root.setPointerCapture(ev.pointerId); } catch (e) { /* drag still works inside the frame */ }
  });
  function endDrag() { dragging = false; }
  root.addEventListener('pointerup', endDrag);
  root.addEventListener('pointercancel', endDrag);

  root.addEventListener('focus', takeOver);
  root.addEventListener('keydown', function (ev) {
    var step = ev.shiftKey ? 20 : 4;
    var next = null;
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') next = error - step;
    else if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') next = error + step;
    else if (ev.key === 'PageDown') next = error - 40;
    else if (ev.key === 'PageUp') next = error + 40;
    else if (ev.key === 'Home') next = 0;
    if (next === null) return;
    ev.preventDefault();
    takeOver();
    set(next, true);
  });

  // Step buttons: a way to move the target without dragging (WCAG 2.5.7)
  steps.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-step]');
    if (!btn) return;
    takeOver();
    set(error + Number(btn.getAttribute('data-step')), true);
  });
  steps.addEventListener('focusin', takeOver);

  // ---- When the sweep may run ----
  reduce.addEventListener('change', function () { if (reduce.matches) stopSweep(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') stopSweep();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) startSweep();
      else stopSweep();
    }, { threshold: 0.6 }).observe(root);
  }

  steps.hidden = false;
  set(REST, false);
})();
