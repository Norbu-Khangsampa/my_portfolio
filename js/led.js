// LED readout for project 01: the one animated element on the site.
// It plays the firmware's timing rule from js/firmware.js: press "Cut the link"
// and it counts real elapsed milliseconds to the modeled stop, then locks until reset.
(function () {
  var c = document.getElementById('led');
  var F = window.FIRMWARE;
  if (!c || !F) return;
  var font = {'0':['01110','10001','10011','10101','11001','10001','01110'],'1':['00100','01100','00100','00100','00100','00100','01110'],'2':['01110','10001','00001','00110','01000','10000','11111'],'3':['11110','00001','00001','01110','00001','00001','11110'],'4':['00010','00110','01010','10010','11111','00010','00010'],'5':['11111','10000','11110','00001','00001','10001','01110'],'6':['00110','01000','10000','11110','10001','10001','01110'],'7':['11111','00001','00010','00100','01000','01000','01000'],'8':['01110','10001','10001','01110','10001','10001','01110'],'9':['01110','10001','10001','01111','00001','00010','01100']};
  var css = getComputedStyle(document.documentElement);
  var on = css.getPropertyValue('--orange').trim();
  var off = css.getPropertyValue('--led-off').trim();
  var note = css.getPropertyValue('--led-note').trim();
  var x = c.getContext('2d');
  var st = document.getElementById('ledst');
  var MSG_OK = 'Link OK, heartbeat every ' + F.HEARTBEAT_MS + ' ms.';
  var MSG_CUT = 'The link is cut; counting toward the ' + F.TIMEOUT_MS + ' ms limit.';
  var MSG_LOCK = 'Motor stopped at ' + F.CUTOFF_MS + ' ms and locked until reset.';

  function draw(n) {
    x.clearRect(0, 0, 232, 48);
    String(n).padStart(4, '0').split('').forEach(function (ch, k) {
      font[ch].forEach(function (row, yy) {
        row.split('').forEach(function (b, xx) {
          x.beginPath(); x.arc(8 + k * 52 + xx * 8, 6 + yy * 6, 2.4, 0, 7);
          x.fillStyle = b === '1' ? on : off; x.fill();
        });
      });
    });
    x.fillStyle = note; x.font = '14px Archivo'; x.fillText('ms', 208, 46);
  }
  var raf = null, t0 = 0, locked = false;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function lock() { draw(F.CUTOFF_MS); locked = true; st.textContent = MSG_LOCK; }
  document.getElementById('cut').addEventListener('click', function () {
    if (locked || raf) return;
    st.textContent = MSG_CUT;
    if (reduce.matches) { lock(); return; }
    t0 = performance.now();
    function tick(now) {
      var e = Math.round(now - t0);
      if (e >= F.CUTOFF_MS) { raf = null; lock(); return; }
      draw(e);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
  });
  document.getElementById('rst').addEventListener('click', function () {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    locked = false; draw(0); st.textContent = MSG_OK;
  });
  st.textContent = MSG_OK;
  draw(0);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!raf) draw(locked ? F.CUTOFF_MS : 0); });
})();
