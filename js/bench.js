// Watchdog bench: the motor testbed's state machine (firmware/motor_fsm.ino),
// run in the browser. Same states, same rules:
//   OFF      --button-->            KNOB
//   any but LOCKOUT --<1,speed>-->  WEB      (speed clamped to 0..255)
//   KNOB, WEB --<0>-->              OFF
//   KNOB: knob moved > 12 counts -> speed follows the knob
//   WEB:  no packet for > 2000 ms -> LOCKOUT (PWM 0)
//   WEB:  knob moved > 75 counts -> KNOB;  button -> OFF
//   LOCKOUT: web packets ignored;   button -> OFF
// The page plays the dashboard: a heartbeat <H> every 200 ms while the link
// is up. With reduced motion the motor graphic and LED don't animate; the
// state, PWM and timer readouts still update.
(function () {
  var panel = document.querySelector('[data-bench]');
  if (!panel) return;

  var HEARTBEAT_MS = 200;
  var TIMEOUT_MS = 2000;
  var KNOB_FOLLOW = 12;     // counts, KNOB state
  var KNOB_TAKEOVER = 75;   // counts, WEB -> KNOB
  var MAX_DEG_PER_MS = 0.36; // rotor at PWM 255: one turn per second

  var STATE = { OFF: 'OFF', KNOB: 'KNOB', WEB: 'WEB', LOCKOUT: 'LOCKOUT' };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function q(sel) { return panel.querySelector(sel); }
  var out = {
    state: q('[data-out="state"]'),
    pwm: q('[data-out="pwm"]'),
    since: q('[data-out="since"]'),
    led: q('[data-out="led"]'),
    hb: q('[data-out="hb"]'),
    dog: q('[data-out="dog"]'),
    log: q('[data-out="log"]'),
  };
  var web = q('[data-in="web"]');
  var knob = q('[data-in="knob"]');
  var cut = q('[data-in="cut"]');
  var d2 = q('[data-in="d2"]');
  var rotor = q('.m-rotor');

  // Firmware variables
  var state = STATE.WEB;
  var speed = Number(web.value);
  var pot = Number(knob.value);
  var baseline = pot;
  var lastPacket = performance.now();
  var tripMs = null;

  // Page side
  var linkUp = true;
  var nextBeat = lastPacket + HEARTBEAT_MS;
  var blinkUntil = 0;
  var angle = 0;
  var rotorSpeed = 0;        // deg per ms, lags PWM like a real rotor
  var lastFrame = null;
  var running = false;
  var pausedAt = null;

  function map(x) { return Math.round(x * 255 / 1023); }
  function pwm() { return state === STATE.KNOB || state === STATE.WEB ? speed : 0; }

  function say(text) { out.log.textContent = text; }

  function setState(next, why) {
    if (next === state) return;
    state = next;
    panel.classList.toggle('is-fault', state === STATE.LOCKOUT);
    if (why) say(why);
  }

  // A complete packet arrives at the Uno
  function receive(packet, now) {
    lastPacket = now;
    blinkUntil = now + 90;
    if (state === STATE.LOCKOUT) return;               // web is ignored while locked out
    if (packet.charAt(0) === '1') {
      if (packet.charAt(1) === ',') speed = Math.max(0, Math.min(255, parseInt(packet.slice(2), 10) || 0));
      baseline = pot;
      setState(STATE.WEB, 'Web override at PWM ' + speed + '.');
    } else if (packet === '0') {
      setState(STATE.OFF, 'Web turned the motor off.');
    }
  }

  // The page tries to send a packet; it only arrives if the link is up
  function send(packet) {
    var now = performance.now();
    if (linkUp) receive(packet, now);
    else if (packet !== 'H') say('Link down: the command never reached the Uno.');
  }

  // One pass of the firmware's loop()
  function step(now) {
    if (state === STATE.KNOB) {
      if (Math.abs(pot - baseline) > KNOB_FOLLOW) {
        speed = map(pot);
        baseline = pot;
      }
    } else if (state === STATE.WEB) {
      if (now - lastPacket > TIMEOUT_MS) {
        tripMs = Math.round(now - lastPacket);
        setState(STATE.LOCKOUT, 'Fault lockout ' + tripMs + ' ms after the last packet. Only the D2 button clears it.');
      } else if (Math.abs(pot - baseline) > KNOB_TAKEOVER) {
        baseline = pot;
        setState(STATE.KNOB, 'The knob took control back from the web.');
      }
    }
  }

  function render(now, dt) {
    var p = pwm();
    out.state.textContent = state;
    out.pwm.textContent = String(p);
    var since = Math.min(9999, Math.max(0, Math.round(now - lastPacket)));
    out.since.textContent = ('000' + since).slice(-4) + ' ms';
    out.dog.textContent = state === STATE.WEB ? 'armed, trips after 2000 ms'
      : state === STATE.LOCKOUT ? 'tripped at ' + tripMs + ' ms'
      : 'not armed (web not in control)';
    out.hb.textContent = linkUp ? 'every 200 ms' : 'none, link cut';

    var still = reduceMotion.matches;
    out.led.classList.toggle('is-dead', !linkUp);
    out.led.classList.toggle('is-dim', linkUp && !still && now > blinkUntil);

    // The rotor eases toward the PWM speed: quick to spin up, slower to coast down
    var target = p / 255 * MAX_DEG_PER_MS;
    var tau = target > rotorSpeed ? 350 : 900;
    rotorSpeed += (target - rotorSpeed) * Math.min(1, dt / tau);
    if (still) {
      rotor.removeAttribute('transform');
    } else {
      angle = (angle + rotorSpeed * dt) % 360;
      rotor.setAttribute('transform', 'rotate(' + angle.toFixed(2) + ' 60 60)');
    }
  }

  function frame(now) {
    if (!running) return;
    var dt = lastFrame === null ? 16 : Math.min(now - lastFrame, 50);
    lastFrame = now;
    while (linkUp && now >= nextBeat) {      // the dashboard's 200 ms heartbeat
      receive('H', nextBeat);
      nextBeat += HEARTBEAT_MS;
    }
    step(now);
    render(now, dt);
    requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    // Time doesn't pass for the bench while it is paused, so a hidden tab
    // can't trip it (the real dashboard had exactly that bug)
    var now = performance.now();
    if (pausedAt !== null) {
      lastPacket += now - pausedAt;
      nextBeat += now - pausedAt;
      blinkUntil = 0;
      pausedAt = null;
    }
    lastFrame = null;
    requestAnimationFrame(frame);
  }
  function stop() {
    if (!running) return;
    running = false;
    pausedAt = performance.now();
  }

  // Controls
  web.addEventListener('input', function () { send('1,' + web.value); });
  knob.addEventListener('input', function () { pot = Number(knob.value); });
  cut.addEventListener('click', function () {
    linkUp = !linkUp;
    cut.setAttribute('aria-pressed', String(!linkUp));
    cut.textContent = linkUp ? 'Cut Wi-Fi link' : 'Restore Wi-Fi link';
    if (linkUp) {
      nextBeat = performance.now();
      say(state === STATE.LOCKOUT
        ? 'Link restored. Still locked out: web packets are ignored until D2 is pressed.'
        : 'Link restored. Heartbeat every 200 ms.');
    } else {
      say(state === STATE.WEB
        ? 'Link cut. No heartbeat: the 2000 ms timer is running.'
        : 'Link cut. The watchdog is only armed while the web is in control.');
    }
  });
  d2.addEventListener('click', function () {
    if (state === STATE.OFF) {
      baseline = pot;
      setState(STATE.KNOB, 'Button: motor on, the knob sets the speed.');
    } else if (state === STATE.LOCKOUT) {
      setState(STATE.OFF, 'Button: fault cleared, motor off. Move the web slider to take control again.');
    } else {
      setState(STATE.OFF, 'Button: motor off.');
    }
  });

  // Run only while the bench is on screen and the tab is visible
  var onScreen = false;
  function update() {
    if (onScreen && document.visibilityState === 'visible') start();
    else stop();
  }
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      update();
    }).observe(panel.parentElement);
  } else {
    onScreen = true;
  }

  panel.hidden = false;
  render(performance.now(), 0);
  update();
})();
