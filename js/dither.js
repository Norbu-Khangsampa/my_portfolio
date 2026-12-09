// Research concept figure: a 1-bit ordered dither of a jitter trace with one
// spike (top) and the deadband band widening with it (bottom). A drawing of
// the proposed method, not measured data.
(function () {
  var c = document.getElementById('dither');
  if (!c) return;
  var x = c.getContext('2d'), W = c.width, H = c.height;
  var ink = getComputedStyle(document.documentElement).getPropertyValue('--green').trim();
  var rgb = [parseInt(ink.slice(1, 3), 16), parseInt(ink.slice(3, 5), 16), parseInt(ink.slice(5, 7), 16)];
  var o = document.createElement('canvas'); o.width = W; o.height = H;
  var g = o.getContext('2d');
  g.fillStyle = 'white'; g.fillRect(0, 0, W, H); g.filter = 'blur(1.4px)';
  // channel 1: jitter trace with a spike
  g.strokeStyle = 'black'; g.lineWidth = 2.4; g.beginPath();
  for (var i = 0; i <= W; i++) {
    var t = i / W, y = 46 + Math.sin(i * .55) * 3 + Math.sin(i * 1.7) * 2;
    if (t > .45 && t < .62) y += Math.sin(i * 1.3) * 22 * Math.sin((t - .45) / .17 * Math.PI);
    if (i) g.lineTo(i, y); else g.moveTo(i, y);
  }
  g.stroke();
  // channel 2: adaptive deadband band
  function band(t) { return 8 + 30 * Math.max(0, Math.exp(-(((t - .6) / .12) ** 2))); }
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath();
  for (i = 0; i <= W; i++) g.lineTo(i, 132 - band(i / W));
  for (i = W; i >= 0; i--) g.lineTo(i, 132 + band(i / W));
  g.closePath(); g.fill();
  g.strokeStyle = 'black'; g.lineWidth = 2; g.beginPath();
  for (i = 0; i <= W; i++) { var yy = 132 + Math.sin(i * .3) * 4; if (i) g.lineTo(i, yy); else g.moveTo(i, yy); }
  g.stroke();
  g.filter = 'none'; g.fillStyle = 'black'; g.fillRect(0, 90, W, 2);
  var d = g.getImageData(0, 0, W, H).data, img = x.createImageData(W, H);
  var B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  for (var r = 0; r < H; r++) for (var q = 0; q < W; q++) {
    var k = (r * W + q) * 4, l = d[k] / 255, th = (B[r % 4][q % 4] + .5) / 16;
    img.data[k] = rgb[0]; img.data[k + 1] = rgb[1]; img.data[k + 2] = rgb[2]; img.data[k + 3] = l < th ? 255 : 0;
  }
  x.putImageData(img, 0, 0);
})();
