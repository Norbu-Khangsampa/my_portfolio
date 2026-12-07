// Hero disc as the DC motor: it spins up, a heartbeat ticks every 200 ms, the
// heartbeat stops, and 2000 ms after the last tick the watchdog trips: the disc
// coasts to a stop and shows FAULT. Clicking the disc resets and replays it.
// Skipped entirely (Anime.js is never loaded) with reduced motion or on narrow
// screens, where the disc sits half off-screen behind the text.

const ANIME_URL = 'https://cdn.jsdelivr.net/npm/animejs@4.5.0/+esm';

const HEARTBEAT_MS = 200;   // firmware heartbeat period
const WATCHDOG_MS = 2000;   // firmware timeout after the last heartbeat
const BEATS = 12;           // heartbeats before the link "drops"
const FULL_SPEED = 0.3;     // degrees per ms: one turn every 1.2 s
const EASE_OUT_CSS = 'cubic-bezier(0.23, 1, 0.32, 1)'; // --ease-out, for Web Animations

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const wideScreen = window.matchMedia('(min-width: 768px)');
const vinyl = document.querySelector('.vinyl');

if (vinyl && !reduceMotion.matches && wideScreen.matches) start();

async function start() {
  let anime;
  try {
    anime = await import(ANIME_URL);
  } catch (e) {
    return; // CDN unavailable: the disc stays still
  }
  const { animate, createTimer, cubicBezier } = anime;
  const easeOut = cubicBezier(0.23, 1, 0.32, 1); // same curve as --ease-out

  const disc = vinyl.querySelector('svg');
  const hud = buildHud();
  const blip = hud.querySelector('.motor-blip');
  const fault = hud.querySelector('.motor-fault');

  const motor = { speed: 0 }; // degrees per ms, eased by Anime.js
  let angle = 0;
  let beats = null;
  let watchdog = null;

  // Integrate speed into rotation every frame, so speed changes are smooth
  // and a reset mid-spin carries on from the current speed.
  const spin = createTimer({
    autoplay: false,
    onUpdate: (self) => {
      // Cap the step so a slow first frame or a hidden tab can't make it jump
      angle = (angle + motor.speed * Math.min(self.deltaTime, 50)) % 360;
      disc.style.transform = `rotate(${angle}deg)`;
    },
  });

  function beat() {
    // Web Animations on the blip's own <svg> box, so the pulse runs on the
    // compositor instead of forcing a layout every frame
    blip.animate(
      [
        { transform: 'scaleY(0)', easing: EASE_OUT_CSS },
        { transform: 'scaleY(1)', easing: EASE_OUT_CSS },
        { transform: 'scaleY(0)' },
      ],
      { duration: 180 },
    );
    // Each heartbeat restarts the watchdog, as in the firmware
    if (watchdog) watchdog.cancel();
    watchdog = createTimer({ duration: WATCHDOG_MS, onComplete: trip });
  }

  function trip() {
    animate(motor, {
      speed: 0,
      duration: 1600,
      ease: easeOut,
      onComplete: () => spin.pause(),
    });
    animate(fault, { opacity: [0, 1], translateY: [4, 0], duration: 200, ease: easeOut });
  }

  let started = false;
  let active = true;

  function run() {
    started = true;
    if (beats) beats.cancel();
    if (watchdog) watchdog.cancel();
    animate(fault, { opacity: 0, translateY: 0, duration: 120, ease: easeOut });
    spin.play();
    animate(motor, { speed: FULL_SPEED, duration: 900, ease: easeOut });
    beats = createTimer({
      duration: HEARTBEAT_MS,
      loop: BEATS - 1,
      onBegin: beat,
      onLoop: beat,
    });
  }

  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      run();
    }
  }

  // While the demo is active, the disc is a real button
  vinyl.classList.add('is-motor');
  vinyl.removeAttribute('aria-hidden');
  disc.setAttribute('aria-hidden', 'true');
  vinyl.setAttribute('role', 'button');
  vinyl.setAttribute('tabindex', '0');
  vinyl.setAttribute('aria-label', 'Replay the motor watchdog demo');
  vinyl.addEventListener('click', run);
  vinyl.addEventListener('keydown', onKey);

  // Turning on reduced motion, or narrowing the window, ends the demo
  function teardown() {
    active = false;
    if (beats) beats.cancel();
    if (watchdog) watchdog.cancel();
    spin.cancel();
    disc.style.transform = '';
    hud.remove();
    vinyl.classList.remove('is-motor');
    vinyl.removeEventListener('click', run);
    vinyl.removeEventListener('keydown', onKey);
    ['role', 'tabindex', 'aria-label'].forEach((a) => vinyl.removeAttribute(a));
    vinyl.setAttribute('aria-hidden', 'true');
    reduceMotion.removeEventListener('change', onMediaChange);
    wideScreen.removeEventListener('change', onMediaChange);
  }
  function onMediaChange() {
    if (reduceMotion.matches || !wideScreen.matches) teardown();
  }
  reduceMotion.addEventListener('change', onMediaChange);
  wideScreen.addEventListener('change', onMediaChange);

  // Start after the page has loaded (so the first heartbeats keep time) and after
  // the brush stroke on the name has drawn, so the two moves don't compete
  const loaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
  const slash = document.querySelector('.slash');
  const brushDone = slash && slash.getAnimations
    ? Promise.all(slash.getAnimations().map((a) => a.finished)).catch(() => {})
    : Promise.resolve();
  Promise.all([loaded, brushDone]).then(() => {
    if (active && !started) run();
  });

  function buildHud() {
    const el = document.createElement('div');
    el.className = 'motor-hud';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<div class="motor-trace">' +
      '<svg class="motor-line" viewBox="0 0 120 20"><path d="M0 10H120"/></svg>' +
      '<svg class="motor-blip" viewBox="0 0 120 20"><path d="M50 10h4l3-8 5 16 3-8h5"/></svg>' +
      '</div>' +
      '<p class="motor-fault mono">FAULT · press to reset</p>';
    // In the hero frame beside the disc, so CSS can keep it inside the hero
    vinyl.parentElement.appendChild(el);
    return el;
  }
}
