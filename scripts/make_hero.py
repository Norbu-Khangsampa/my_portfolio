"""Draw assets/hero-bench.svg: a top-down flat-lay ("knolling") illustration of
the hardware behind the portfolio projects, in the Machine Plate palette.

Usage, from the repo root: python3 scripts/make_hero.py .
The PID printout uses the real curves from js/pid-data.js.
"""
import json, math, sys, os

root = sys.argv[1]
src = open(os.path.join(root, 'js/pid-data.js')).read()
pid = json.loads(src[src.index('{'):src.rindex('}') + 1])

W, H = 1250, 900
out = []
def a(s): out.append(s)

# ---------- palette (illustration only; site UI colours stay in css/tokens.css) ----------
GREEN = '#1E3A2F'; ORANGE = '#F25C19'; SPOT = '#E0532A'
BLACK = '#232624'; BLACK2 = '#2E312F'
PAPER = '#EFEEE8'; SOFT = '#4B5A53'
BALSA = '#E2CDA0'; BALSA2 = '#D3BB89'; BALSA3 = '#BCA273'; CARD = '#CBB68E'
UNO = '#2C6496'; PI = '#2F6B4C'; SERVO = '#3E5FA0'
GOLD = '#C9A44C'

a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">')
a('<title>Illustration: the hardware behind these projects laid out on a bench</title>')
a('''<defs>
 <filter id="sh" x="-15%" y="-15%" width="140%" height="145%">
  <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b1"/><feOffset in="b1" dx="7" dy="13" result="o1"/>
  <feComponentTransfer in="o1" result="s1"><feFuncA type="linear" slope=".24"/></feComponentTransfer>
  <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="b2"/><feOffset in="b2" dx="1" dy="2" result="o2"/>
  <feComponentTransfer in="o2" result="s2"><feFuncA type="linear" slope=".38"/></feComponentTransfer>
  <feMerge><feMergeNode in="s1"/><feMergeNode in="s2"/><feMergeNode in="SourceGraphic"/></feMerge>
 </filter>
 <filter id="shs" x="-30%" y="-30%" width="170%" height="180%">
  <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b1"/><feOffset in="b1" dx="3" dy="5" result="o1"/>
  <feComponentTransfer in="o1" result="s1"><feFuncA type="linear" slope=".28"/></feComponentTransfer>
  <feMerge><feMergeNode in="s1"/><feMergeNode in="SourceGraphic"/></feMerge>
 </filter>
 <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F5F5"/><stop offset=".5" stop-color="#C3C9CB"/><stop offset="1" stop-color="#8F979A"/></linearGradient>
 <linearGradient id="steelh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F3F5F5"/><stop offset=".5" stop-color="#C3C9CB"/><stop offset="1" stop-color="#8F979A"/></linearGradient>
 <linearGradient id="can" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9ECEC"/><stop offset=".35" stop-color="#B9C0C2"/><stop offset=".55" stop-color="#DDE1E2"/><stop offset="1" stop-color="#858D90"/></linearGradient>
 <linearGradient id="uno" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3576AC"/><stop offset="1" stop-color="#245580"/></linearGradient>
 <linearGradient id="pi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#387C59"/><stop offset="1" stop-color="#265B40"/></linearGradient>
 <linearGradient id="balsa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAD8AE"/><stop offset="1" stop-color="#CDB37F"/></linearGradient>
 <linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D4C199"/><stop offset="1" stop-color="#BCA67C"/></linearGradient>
 <linearGradient id="handle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C6B58"/><stop offset=".5" stop-color="#2A5242"/><stop offset="1" stop-color="#1B372B"/></linearGradient>
 <radialGradient id="ball" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#E9EAE6"/><stop offset="1" stop-color="#C9CBC5"/></radialGradient>
 <radialGradient id="lens" cx=".4" cy=".38" r=".65"><stop offset="0" stop-color="#4A5868"/><stop offset=".5" stop-color="#1B222B"/><stop offset="1" stop-color="#0B0E12"/></radialGradient>
 <radialGradient id="cap" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FF8C55"/><stop offset="1" stop-color="#D9480F"/></radialGradient>
 <pattern id="holes" width="10" height="10" patternUnits="userSpaceOnUse"><rect x="3.5" y="3.5" width="3" height="3" fill="#B9B6AA"/></pattern>
 <pattern id="grain" width="6" height="40" patternUnits="userSpaceOnUse"><path d="M1 0V40M4 0V40" stroke="#C9AF7E" stroke-width=".6" opacity=".55"/></pattern>
</defs>''')

# ================= HOVERCRAFT (top view) =================
a('<g filter="url(#sh)">')
# cardboard base with the black and white tooth border
a(f'<rect x="566" y="72" width="584" height="336" rx="150" fill="url(#card)"/>')
a(f'<rect x="577" y="83" width="562" height="314" rx="139" fill="none" stroke="#F2F0E8" stroke-width="20"/>')
a(f'<rect x="577" y="83" width="562" height="314" rx="139" fill="none" stroke="{BLACK}" stroke-width="20" stroke-dasharray="11 11"/>')
a(f'<rect x="590" y="96" width="536" height="288" rx="126" fill="none" stroke="#8E7A55" stroke-width="1" opacity=".5"/>')
a('</g>')
# hull ring (lift shroud) with painted spots
cx, cy = 820, 240
a('<g filter="url(#sh)">')
a(f'<circle cx="{cx}" cy="{cy}" r="134" fill="url(#balsa)"/>')
a(f'<circle cx="{cx}" cy="{cy}" r="134" fill="url(#grain)" opacity=".6"/>')
a(f'<circle cx="{cx}" cy="{cy}" r="106" fill="#B39A6C"/>')
a(f'<circle cx="{cx}" cy="{cy}" r="106" fill="none" stroke="#9C845A" stroke-width="3"/>')
a(f'<circle cx="{cx}" cy="{cy}" r="133" fill="none" stroke="#F4E6C4" stroke-width="1.5" opacity=".8"/>')
for k in range(14):
    t = 2 * math.pi * k / 14 + .2
    r = 120
    rr = 9 if k % 2 else 7
    a(f'<ellipse cx="{cx + r*math.cos(t):.1f}" cy="{cy + r*math.sin(t):.1f}" rx="{rr}" ry="{rr*0.8:.1f}" fill="{SPOT}" stroke="#7A2A12" stroke-width="1" transform="rotate({math.degrees(t):.1f} {cx + r*math.cos(t):.1f} {cy + r*math.sin(t):.1f})"/>')
a('</g>')
# lift fan: mount strip, motor, two-blade prop
a(f'<rect x="{cx-118}" y="{cy-9}" width="236" height="18" rx="2" fill="{BALSA2}" stroke="{BALSA3}"/>')
a(f'<g filter="url(#shs)"><g transform="rotate(-28 {cx} {cy})"><path d="M{cx} {cy} C{cx+30} {cy-16} {cx+80} {cy-14} {cx+96} {cy-4} C{cx+80} {cy+8} {cx+30} {cy+10} {cx} {cy} Z" fill="{BLACK2}"/>'
  f'<path d="M{cx} {cy} C{cx-30} {cy+16} {cx-80} {cy+14} {cx-96} {cy+4} C{cx-80} {cy-8} {cx-30} {cy-10} {cx} {cy} Z" fill="{BLACK2}"/></g>'
  f'<circle cx="{cx}" cy="{cy}" r="17" fill="{BLACK}"/><circle cx="{cx}" cy="{cy}" r="7" fill="url(#steel)"/></g>')
# deck plank with ESC
a('<g filter="url(#sh)">')
a(f'<rect x="676" y="318" width="318" height="38" rx="3" fill="url(#balsa)"/>')
for k in range(6):
    a(f'<rect x="{688 + k*52}" y="318" width="22" height="38" fill="{SPOT}" opacity=".9"/>')
a(f'<rect x="748" y="322" width="96" height="30" rx="3" fill="{BLACK}"/><rect x="756" y="328" width="52" height="7" rx="1" fill="#5A605D"/><rect x="756" y="340" width="34" height="5" rx="1" fill="#5A605D"/>')
a(f'<path d="M844 330 C860 330 868 322 880 316" stroke="#C0392B" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M844 342 C862 342 872 336 884 332" stroke="{BLACK}" stroke-width="4" fill="none" stroke-linecap="round"/>')
a('</g>')
# fang servo and the ball-capture arms ("fangs") at the front, with a golf ball
a('<g filter="url(#sh)">')
a(f'<rect x="618" y="212" width="40" height="56" rx="3" fill="{BLACK}"/><circle cx="638" cy="226" r="6" fill="#E9E9E4"/>')
for yy, sgn in ((206, -1), (274, 1)):
    a(f'<path d="M612 {yy-8} L560 {yy-8+sgn*-2} L540 {yy+sgn*12} L556 {yy+sgn*14} L612 {yy+8} Z" fill="#F1EFE8" stroke="#B9B4A6" stroke-width="1.5"/>')
    for x in (574, 590, 604):
        a(f'<line x1="{x}" y1="{yy-7}" x2="{x}" y2="{yy+7}" stroke="#B9B4A6" stroke-width="1.5"/>')
a('</g>')
a(f'<g filter="url(#shs)"><circle cx="528" cy="240" r="21" fill="url(#ball)"/>')
for k in range(18):
    t = k * 2.39996; r = 15 * math.sqrt((k + .5) / 18)
    a(f'<circle cx="{528 + r*math.cos(t):.1f}" cy="{240 + r*math.sin(t):.1f}" r="1.6" fill="#C7C9C3"/>')
a('</g>')
# thrust shroud (vertical ring, seen edge-on from above), motor, rudder
a('<g filter="url(#sh)">')
a(f'<rect x="1004" y="146" width="34" height="18" fill="{BALSA2}"/><rect x="1004" y="316" width="34" height="18" fill="{BALSA2}"/>')
a(f'<rect x="1036" y="112" width="30" height="256" rx="14" fill="url(#balsa)" stroke="{BALSA3}"/>')
a(f'<rect x="1036" y="112" width="30" height="256" rx="14" fill="url(#grain)" opacity=".5"/>')
for y in (132, 170, 300, 340):
    a(f'<ellipse cx="1051" cy="{y}" rx="9" ry="7" fill="{SPOT}" stroke="#7A2A12"/>')
a(f'<rect x="1046" y="190" width="10" height="100" rx="5" fill="{BLACK2}"/>')
a(f'<rect x="1006" y="222" width="34" height="36" rx="6" fill="{BLACK}"/><rect x="1012" y="230" width="22" height="20" rx="4" fill="#3A3E3B"/>')
a(f'<rect x="1074" y="231" width="70" height="18" rx="2" fill="url(#balsa)" stroke="{BALSA3}"/><rect x="1070" y="228" width="8" height="24" rx="2" fill="{BALSA3}"/>')
a(f'<rect x="1080" y="292" width="28" height="40" rx="3" fill="{BLACK}"/><line x1="1094" y1="292" x2="1110" y2="250" stroke="#9AA0A0" stroke-width="2"/>')
a('</g>')

# ================= PID PRINTOUT =================
px0, py0, pw0, ph0 = 64, 470, 324, 398
a('<g filter="url(#sh)">')
a(f'<rect x="{px0}" y="{py0}" width="{pw0}" height="{ph0}" rx="2" fill="{PAPER}"/>')
a(f'<path d="M{px0+pw0-28} {py0} L{px0+pw0} {py0+28} L{px0+pw0-28} {py0+28} Z" fill="#DCDAD2"/>')
a('</g>')
a(f'<rect x="{px0+24}" y="{py0+26}" width="150" height="9" rx="1" fill="{GREEN}"/>')
a(f'<rect x="{px0+24}" y="{py0+44}" width="210" height="6" rx="1" fill="#B9BCB4"/><rect x="{px0+24}" y="{py0+56}" width="170" height="6" rx="1" fill="#B9BCB4"/>')
gx, gy, gw, gh = px0 + 40, py0 + 92, pw0 - 64, 220
for i in range(6):
    xx = gx + gw * i / 5
    a(f'<line x1="{xx:.1f}" y1="{gy}" x2="{xx:.1f}" y2="{gy+gh}" stroke="#D9D8D0" stroke-width="1"/>')
for i in range(5):
    yy = gy + gh * i / 4
    a(f'<line x1="{gx}" y1="{yy:.1f}" x2="{gx+gw}" y2="{yy:.1f}" stroke="#D9D8D0" stroke-width="1"/>')
def X(t): return gx + t / pid['span'] * gw
def Y(v): return gy + gh - v / 1.6 * gh
a(f'<line x1="{gx}" y1="{Y(1):.1f}" x2="{gx+gw}" y2="{Y(1):.1f}" stroke="{GREEN}" stroke-width="1.5" stroke-dasharray="4 5" opacity=".6"/>')
for key, style in (('baseline', f'stroke="{SOFT}" stroke-width="2" stroke-dasharray="7 5"'), ('retuned', f'stroke="{GREEN}" stroke-width="3.2"')):
    ys = pid[key]['y']; dt = pid['dt']
    d = ' '.join(('M' if i == 0 else 'L') + f'{X(i*dt):.1f} {Y(v):.1f}' for i, v in enumerate(ys))
    a(f'<path d="{d}" fill="none" {style} stroke-linejoin="round"/>')
a(f'<line x1="{X(pid["retuned"]["settling"]):.1f}" y1="{gy}" x2="{X(pid["retuned"]["settling"]):.1f}" y2="{gy+gh}" stroke="{ORANGE}" stroke-width="2.4"/>')
a(f'<line x1="{gx}" y1="{gy+gh}" x2="{gx+gw}" y2="{gy+gh}" stroke="{GREEN}" stroke-width="2"/><line x1="{gx}" y1="{gy}" x2="{gx}" y2="{gy+gh}" stroke="{GREEN}" stroke-width="2"/>')
for i in range(4):
    a(f'<rect x="{px0+24}" y="{gy+gh+30+i*14}" width="{[250,230,262,140][i]}" height="5" rx="1" fill="#C8CAC2"/>')

# ================= SCREWDRIVER (top strip, handle on the right) =================
a('<g filter="url(#sh)" transform="translate(1214 0) scale(-1 1) translate(0 -398)">')
a(f'<rect x="70" y="422" width="128" height="30" rx="14" fill="url(#handle)"/>')
for k in range(7):
    a(f'<rect x="{84 + k*14}" y="426" width="6" height="22" rx="3" fill="#183126" opacity=".55"/>')
a(f'<rect x="196" y="426" width="18" height="22" rx="3" fill="url(#steel)"/>')
a(f'<rect x="212" y="432" width="160" height="10" rx="2" fill="url(#steel)"/><path d="M372 432 L392 435 L392 439 L372 442 Z" fill="#8F979A"/>')
a('</g>')

# ================= ARDUINO UNO =================
ux, uy, uw, uh = 444, 470, 268, 206
a('<g filter="url(#sh)">')
a(f'<rect x="{ux}" y="{uy}" width="{uw}" height="{uh}" rx="8" fill="url(#uno)"/>')
for hx, hy in ((ux+14, uy+uh-14), (ux+uw-14, uy+14), (ux+uw-14, uy+uh-14), (ux+70, uy+14)):
    a(f'<circle cx="{hx}" cy="{hy}" r="6" fill="#1A3E5E" stroke="{GOLD}" stroke-width="2"/>')
# silkscreen hints
a(f'<rect x="{ux+150}" y="{uy+80}" width="70" height="4" rx="1" fill="#CFE0EE" opacity=".6"/><rect x="{ux+150}" y="{uy+90}" width="46" height="4" rx="1" fill="#CFE0EE" opacity=".6"/>')
# USB-B and barrel jack hanging off the left edge
a(f'<rect x="{ux-26}" y="{uy+18}" width="76" height="54" rx="3" fill="url(#steel)" stroke="#7E8689"/><rect x="{ux-20}" y="{uy+30}" width="30" height="30" rx="2" fill="#5E6668"/>')
a(f'<rect x="{ux-20}" y="{uy+136}" width="58" height="46" rx="4" fill="{BLACK}"/><circle cx="{ux-2}" cy="{uy+159}" r="9" fill="#3D4240"/>')
# headers
for x0, n, yy in ((ux+110, 10, uy+6), (ux+214, 8, uy+6), (ux+128, 8, uy+uh-20), (ux+214, 6, uy+uh-20)):
    a(f'<rect x="{x0}" y="{yy}" width="{n*9+4}" height="14" rx="1" fill="{BLACK}"/>')
    for k in range(n):
        a(f'<rect x="{x0+4+k*9}" y="{yy+5}" width="4" height="4" fill="{GOLD}"/>')
# ATmega DIP
a(f'<rect x="{ux+138}" y="{uy+122}" width="116" height="34" rx="2" fill="{BLACK2}"/><circle cx="{ux+148}" cy="{uy+139}" r="4" fill="#1C1F1D"/>')
for k in range(14):
    a(f'<rect x="{ux+142+k*8}" y="{uy+117}" width="4" height="5" fill="#C6CCCE"/><rect x="{ux+142+k*8}" y="{uy+156}" width="4" height="5" fill="#C6CCCE"/>')
# crystal, caps, reset button, LEDs
a(f'<rect x="{ux+88}" y="{uy+96}" width="34" height="14" rx="7" fill="url(#steel)"/>')
for k in range(2):
    a(f'<circle cx="{ux+80+k*24}" cy="{uy+150}" r="10" fill="url(#steel)" stroke="#7E8689"/><path d="M{ux+74+k*24} {uy+150}h12M{ux+80+k*24} {uy+144}v12" stroke="#7E8689" stroke-width="1.5"/>')
a(f'<rect x="{ux+56}" y="{uy+8}" width="18" height="18" rx="2" fill="#B9BFC1"/><circle cx="{ux+65}" cy="{uy+17}" r="5" fill="#2A2D2B"/>')
a(f'<rect x="{ux+86}" y="{uy+50}" width="7" height="5" fill="#F5B740"/><rect x="{ux+86}" y="{uy+60}" width="7" height="5" fill="#9BE07A"/>')
a('</g>')

# ================= BREADBOARD =================
bx, by, bw, bh = 444, 708, 296, 160
a('<g filter="url(#sh)">')
a(f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="4" fill="#F2F0E8"/>')
a(f'<rect x="{bx+8}" y="{by+8}" width="{bw-16}" height="14" fill="url(#holes)"/><rect x="{bx+8}" y="{by+bh-22}" width="{bw-16}" height="14" fill="url(#holes)"/>')
a(f'<line x1="{bx+8}" y1="{by+6}" x2="{bx+bw-8}" y2="{by+6}" stroke="#D9473B" stroke-width="1.5"/><line x1="{bx+8}" y1="{by+bh-6}" x2="{bx+bw-8}" y2="{by+bh-6}" stroke="#2C6FC0" stroke-width="1.5"/>')
a(f'<rect x="{bx+8}" y="{by+30}" width="{bw-16}" height="44" fill="url(#holes)"/><rect x="{bx+8}" y="{by+86}" width="{bw-16}" height="44" fill="url(#holes)"/>')
a(f'<rect x="{bx}" y="{by+76}" width="{bw}" height="8" fill="#E2DFD5"/>')
a('</g>')
# parts on the breadboard
a(f'<g filter="url(#shs)">'
  f'<rect x="{bx+26}" y="{by+34}" width="38" height="38" rx="3" fill="{SERVO}"/><circle cx="{bx+45}" cy="{by+53}" r="13" fill="#F1F1EE"/><line x1="{bx+38}" y1="{by+53}" x2="{bx+52}" y2="{by+53}" stroke="#9AA0A0" stroke-width="2.5"/>'
  f'<rect x="{bx+96}" y="{by+92}" width="30" height="30" rx="3" fill="{BLACK}"/><circle cx="{bx+111}" cy="{by+107}" r="10" fill="url(#cap)"/>'
  f'<path d="M{bx+160} {by+44} a11 11 0 0 1 22 0 v6 h-22 Z" fill="{BLACK}"/>'
  f'<rect x="{bx+196}" y="{by+102}" width="34" height="10" rx="5" fill="{BLACK}"/><rect x="{bx+222}" y="{by+102}" width="5" height="10" fill="#D7DADB"/>'
  f'<rect x="{bx+206}" y="{by+40}" width="40" height="11" rx="5" fill="#E6D2A6"/><rect x="{bx+214}" y="{by+40}" width="4" height="11" fill="#C0392B"/><rect x="{bx+222}" y="{by+40}" width="4" height="11" fill="#E39B2D"/><rect x="{bx+230}" y="{by+40}" width="4" height="11" fill="#6B3E1E"/>'
  f'</g>')
for d, col in ((f'M{bx+70} {by+60} C{bx+90} {by+66} {bx+130} {by+66} {bx+158} {by+52}', '#3E9E5A'),
               (f'M{bx+130} {by+96} C{bx+150} {by+90} {bx+180} {by+90} {bx+196} {by+104}', '#E8C51E'),
               (f'M{bx+250} {by+60} C{bx+262} {by+80} {bx+262} {by+100} {bx+250} {by+118}', '#F2F2EF')):
    a(f'<path d="{d}" stroke="{col}" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#shs)"/>')
# jumpers from the Uno's bottom header down to the breadboard
for x1, x2, col in ((ux+140, bx+60, '#D63A2F'), (ux+158, bx+120, BLACK), (ux+176, bx+196, '#E8C51E'), (ux+232, bx+252, '#2C6FC0')):
    a(f'<path d="M{x1} {uy+uh-8} C{x1} {uy+uh+16} {x2} {by-14} {x2} {by+16}" stroke="{col}" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#shs)"/>')

# ================= RASPBERRY PI 5 + CAMERA ON SG90 =================
qx, qy, qw, qh = 776, 470, 250, 166
a('<g filter="url(#sh)">')
a(f'<rect x="{qx}" y="{qy}" width="{qw}" height="{qh}" rx="8" fill="url(#pi)"/>')
for hx, hy in ((qx+12, qy+12), (qx+12, qy+qh-12), (qx+qw-70, qy+12), (qx+qw-70, qy+qh-12)):
    a(f'<circle cx="{hx}" cy="{hy}" r="6" fill="#1E4231" stroke="{GOLD}" stroke-width="2"/>')
a(f'<rect x="{qx+26}" y="{qy+6}" width="186" height="22" rx="1" fill="{BLACK}"/>')
for k in range(20):
    for r in range(2):
        a(f'<rect x="{qx+30+k*9}" y="{qy+10+r*9}" width="4" height="4" fill="{GOLD}"/>')
a(f'<rect x="{qx+62}" y="{qy+66}" width="62" height="62" rx="6" fill="url(#steel)" stroke="#7E8689"/><rect x="{qx+134}" y="{qy+72}" width="42" height="50" rx="2" fill="{BLACK2}"/>')
a(f'<rect x="{qx+186}" y="{qy+82}" width="18" height="18" rx="2" fill="{BLACK2}"/>')
for yy, hh in ((qy+16, 42), (qy+64, 42), (qy+112, 48)):
    a(f'<rect x="{qx+qw-36}" y="{yy}" width="56" height="{hh}" rx="3" fill="url(#steelh)" stroke="#7E8689"/><rect x="{qx+qw-28}" y="{yy+8}" width="40" height="{hh-16}" rx="2" fill="#6F777A" opacity=".55"/>')
for x0, ww in ((qx+20, 22), (qx+58, 26), (qx+96, 26)):
    a(f'<rect x="{x0}" y="{qy+qh-12}" width="{ww}" height="16" rx="3" fill="url(#steel)" stroke="#7E8689"/>')
a(f'<rect x="{qx+146}" y="{qy+qh-12}" width="32" height="9" rx="1" fill="#E7DFC6" stroke="#B9AF92"/>')
a('</g>')
# ribbon from the Pi's camera connector to the camera, tucked under the servo
a(f'<path d="M{qx+162} {qy+qh-4} V{qy+qh+26} H1108 V600" fill="none" stroke="#E7DFC6" stroke-width="14" stroke-linejoin="round" filter="url(#shs)"/>')
a(f'<path d="M{qx+162} {qy+qh-4} V{qy+qh+26} H1108 V600" fill="none" stroke="#C9BFA2" stroke-width="1" stroke-dasharray="2 4"/>')
a('<g filter="url(#sh)">')
a(f'<rect x="1058" y="560" width="104" height="12" rx="2" fill="{SERVO}"/><circle cx="1066" cy="566" r="3" fill="#24396A"/><circle cx="1154" cy="566" r="3" fill="#24396A"/>')
a(f'<rect x="1068" y="540" width="84" height="56" rx="4" fill="{SERVO}"/><rect x="1074" y="548" width="44" height="6" rx="1" fill="#2D4C86"/>')
a(f'<path d="M1094 536 h28 a6 6 0 0 1 0 12 h-28 a6 6 0 0 1 0 -12 Z" fill="#F3F3EF"/>')
a(f'<rect x="1070" y="466" width="82" height="80" rx="4" fill="#2F7A44"/><circle cx="1078" cy="474" r="3" fill="{GOLD}"/><circle cx="1144" cy="474" r="3" fill="{GOLD}"/><circle cx="1078" cy="538" r="3" fill="{GOLD}"/><circle cx="1144" cy="538" r="3" fill="{GOLD}"/>')
a(f'<rect x="1093" y="488" width="36" height="36" rx="3" fill="{BLACK}"/><circle cx="1111" cy="506" r="15" fill="url(#lens)"/><circle cx="1106" cy="500" r="4" fill="#9FB0C4" opacity=".8"/>')
a('</g>')

# ================= DC MOTOR =================
a('<g filter="url(#sh)">')
a(f'<rect x="806" y="694" width="122" height="62" rx="16" fill="url(#can)"/>')
a(f'<rect x="786" y="698" width="26" height="54" rx="4" fill="#F1EFE8" stroke="#C9C5B8"/>')
a(f'<rect x="776" y="706" width="12" height="7" rx="1" fill="#C98B4C"/><rect x="776" y="737" width="12" height="7" rx="1" fill="#C98B4C"/>')
a(f'<rect x="926" y="718" width="10" height="14" rx="2" fill="#B9BFC1"/><rect x="934" y="722" width="36" height="6" rx="1" fill="url(#steel)"/>')
a('</g>')
a(f'<path d="M778 709 C752 709 748 760 738 790" stroke="#D63A2F" stroke-width="4" fill="none" stroke-linecap="round" filter="url(#shs)"/>')
a(f'<path d="M778 741 C760 741 756 790 740 820" stroke="{BLACK}" stroke-width="4" fill="none" stroke-linecap="round" filter="url(#shs)"/>')

# ================= SMALL PARTS =================
a('<g filter="url(#shs)">')
for k, (fill, edge) in enumerate((('#F7A27C', '#D9480F'), ('#E9EEF0', '#A9B3B8'), ('#E9EEF0', '#A9B3B8'))):
    x = 1004 + k * 30
    a(f'<line x1="{x-3}" y1="{702}" x2="{x-3}" y2="{746}" stroke="#AEB4B6" stroke-width="2"/><line x1="{x+3}" y1="{702}" x2="{x+3}" y2="{740}" stroke="#AEB4B6" stroke-width="2"/>')
    a(f'<circle cx="{x}" cy="700" r="10" fill="{fill}" stroke="{edge}" stroke-width="1.5"/><circle cx="{x-3}" cy="697" r="3" fill="#FFFFFF" opacity=".7"/>')
for k in range(2):
    x = 1110 + k * 30
    a(f'<line x1="{x}" y1="688" x2="{x}" y2="752" stroke="#AEB4B6" stroke-width="2"/><rect x="{x-6}" y="704" width="12" height="32" rx="6" fill="#E6D2A6"/>')
    for j, c in enumerate(('#6B3E1E', BLACK, '#C0392B', GOLD)):
        a(f'<rect x="{x-6}" y="{709+j*6}" width="12" height="3" fill="{c}"/>')
for k in range(4):
    x = 1000 + k * 42
    a(f'<rect x="{x}" y="766" width="12" height="16" rx="3" fill="url(#steel)" stroke="#7E8689"/><rect x="{x+11}" y="770" width="22" height="8" fill="#BFC5C7"/>')
    for j in range(5):
        a(f'<line x1="{x+14+j*4}" y1="770" x2="{x+12+j*4}" y2="778" stroke="#8F979A" stroke-width="1"/>')
a('</g>')

# ================= CALIPER =================
a('<g filter="url(#sh)">')
a(f'<rect x="784" y="826" width="390" height="20" rx="2" fill="url(#steel)"/>')
for k in range(60):
    x = 1000 + k * 2.8
    if x > 1168: break
    a(f'<line x1="{x:.1f}" y1="826" x2="{x:.1f}" y2="{832 + (4 if k % 5 == 0 else 0)}" stroke="#5E6668" stroke-width=".8"/>')
a(f'<path d="M784 810 H806 V870 L794 874 L788 846 H784 Z" fill="url(#steelh)" stroke="#7E8689"/>')
a(f'<rect x="880" y="814" width="108" height="50" rx="6" fill="#D9DCDD" stroke="#7E8689"/>')
a(f'<path d="M880 820 H866 L872 874 L884 870 Z" fill="url(#steelh)" stroke="#7E8689"/>')
a(f'<rect x="894" y="824" width="62" height="24" rx="2" fill="#A3AE9F"/>')
for k in range(4):
    a(f'<rect x="{900 + k*13}" y="829" width="9" height="14" rx="1" fill="{SOFT}" opacity=".85"/>')
a(f'<circle cx="972" cy="836" r="7" fill="{BLACK2}"/><circle cx="938" cy="858" r="4" fill="#9AA0A0"/>')
a('</g>')

a('</svg>')
open(os.path.join(root, 'assets/hero-bench.svg'), 'w').write('\n'.join(out) + '\n')
print('wrote', os.path.getsize(os.path.join(root, 'assets/hero-bench.svg')), 'bytes')
