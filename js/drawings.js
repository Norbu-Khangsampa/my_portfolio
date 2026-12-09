// Hardware illustrations for the hero and project spreads.
// These are drawings of the real parts, used until background-removed photos
// replace them (assets/photos/testbed-top.png, testbed-angle.png, hovercraft.png, sentinel.png).
function rig(id){
 const s=document.getElementById(id);
 const holes=(x,y,c,r)=>{let h='';for(let i=0;i<c;i++)for(let j=0;j<r;j++)h+=`<rect x="${x+i*11}" y="${y+j*11}" width="5" height="5" fill="#b7b4aa"/>`;return h};
 s.innerHTML=`<defs>
  <linearGradient id="can${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ecee"/><stop offset=".45" stop-color="#9ea5aa"/><stop offset=".55" stop-color="#c8cdd0"/><stop offset="1" stop-color="#6d7479"/></linearGradient>
  <linearGradient id="pcb${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a7fc0"/><stop offset="1" stop-color="#155a8f"/></linearGradient>
  <linearGradient id="pi${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8f4e"/><stop offset="1" stop-color="#1c6b36"/></linearGradient></defs>
 <g transform="rotate(-4 330 360)"><rect x="120" y="250" width="430" height="230" rx="8" fill="#f1efe7"/><rect x="120" y="356" width="430" height="16" fill="#e3e0d6"/>
  <line x1="130" y1="262" x2="540" y2="262" stroke="#d9473b" stroke-width="2"/><line x1="130" y1="468" x2="540" y2="468" stroke="#2c6fc0" stroke-width="2"/>
  ${holes(140,275,37,5)}${holes(140,380,37,5)}
  <rect x="300" y="300" width="24" height="10" fill="#222"/><rect x="345" y="390" width="30" height="12" rx="3" fill="#c49a5a"/><rect x="420" y="395" width="16" height="30" fill="#222"/>
  <circle cx="230" cy="420" r="26" fill="#3b3b3b"/><circle cx="230" cy="420" r="17" fill="#F25C19"/><circle cx="224" cy="414" r="6" fill="#ff8a54"/>
  <rect x="470" y="290" width="44" height="44" rx="4" fill="#2b5e9e"/><circle cx="492" cy="312" r="13" fill="#e6e6e6"/></g>
 <g transform="rotate(6 690 200)"><rect x="570" y="110" width="250" height="180" rx="10" fill="url(#pcb${id})"/>
  <rect x="580" y="128" width="58" height="46" fill="#c9ced2"/><rect x="580" y="200" width="44" height="36" fill="#1d1d1d"/>
  <rect x="680" y="190" width="100" height="26" fill="#1d1d1d"/><rect x="640" y="118" width="170" height="10" fill="#1d1d1d"/><rect x="660" y="272" width="140" height="10" fill="#1d1d1d"/>
  <text x="700" y="250" font-family="Archivo" font-weight="800" font-size="20" fill="#e8eef3" letter-spacing="2">UNO</text></g>
 <g transform="rotate(-8 700 480)"><rect x="590" y="390" width="250" height="170" rx="10" fill="url(#pi${id})"/>
  <rect x="610" y="410" width="60" height="60" fill="#1f1f1f"/><rect x="700" y="420" width="44" height="44" fill="#bfc4c7"/>
  <rect x="790" y="400" width="54" height="40" fill="#c9ced2"/><rect x="790" y="450" width="54" height="40" fill="#c9ced2"/><rect x="790" y="500" width="54" height="34" fill="#c9ced2"/>
  <rect x="610" y="396" width="160" height="10" fill="#1d1d1d"/></g>
 <g transform="rotate(-12 200 560)"><rect x="70" y="510" width="210" height="110" rx="14" fill="url(#can${id})"/><rect x="40" y="535" width="34" height="60" rx="6" fill="#8b6b3e"/>
  <rect x="280" y="556" width="70" height="16" fill="#cfd4d7"/><rect x="345" y="540" width="20" height="48" rx="3" fill="#F25C19"/></g>
 <g fill="none" stroke-width="7" stroke-linecap="round">
  <path d="M520 300 C560 230 580 210 610 200" stroke="#d63a2f"/><path d="M510 330 C580 300 620 280 660 280" stroke="#e8c51e"/>
  <path d="M470 440 C540 470 560 470 610 440" stroke="#1d1d1d"/><path d="M440 450 C520 520 560 520 620 480" stroke="#2c6fc0"/>
  <path d="M260 450 C230 500 220 520 210 540" stroke="#d63a2f"/><path d="M300 460 C290 510 270 540 250 560" stroke="#1d1d1d"/>
  <path d="M780 290 C790 330 790 360 760 400" stroke="#8a8f93" stroke-width="10"/></g>`;
}
["rig","rig2"].forEach(function(id){if(document.getElementById(id))rig(id)});
var hc=document.getElementById('hc');
if(hc)hc.innerHTML=`
 <defs><linearGradient id="fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f2ec"/><stop offset="1" stop-color="#cfcabd"/></linearGradient>
 <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#161616"/></linearGradient>
 <radialGradient id="duct" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#1a1a1a"/><stop offset=".8" stop-color="#4a4a4a"/><stop offset="1" stop-color="#262626"/></radialGradient></defs>
 <ellipse cx="420" cy="470" rx="360" ry="90" fill="url(#sk)"/>
 <path d="M80 430 Q420 300 760 430 L760 455 Q420 345 80 455 Z" fill="#e7e3d8"/>
 <ellipse cx="420" cy="420" rx="340" ry="70" fill="url(#fo)"/>
 <rect x="250" y="380" width="160" height="40" rx="4" fill="#d9d4c6" stroke="#b9b3a3"/>
 <rect x="270" y="388" width="50" height="22" fill="#2a2a2a"/><rect x="330" y="390" width="40" height="18" fill="#1c6b36"/>
 <circle cx="600" cy="270" r="140" fill="url(#duct)"/>
 <g transform="translate(600 270)"><ellipse rx="96" ry="18" fill="#F25C19" transform="rotate(25)"/><ellipse rx="96" ry="18" fill="#F25C19" transform="rotate(-65)" opacity=".9"/><circle r="16" fill="#333"/></g>
 <rect x="560" y="400" width="80" height="30" fill="#2a2a2a"/>
 <path d="M150 430 L210 330 L250 330 L230 430 Z" fill="#cfcabd" opacity=".9"/>
 <ellipse cx="190" cy="330" rx="70" ry="26" fill="#1a1a1a"/><ellipse cx="190" cy="326" rx="54" ry="16" fill="#3a3a3a"/>`;
var sentinel=document.getElementById('sentinel');
if(sentinel)sentinel.innerHTML=`
 <defs><linearGradient id="srv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a6fd1"/><stop offset="1" stop-color="#244a99"/></linearGradient>
 <linearGradient id="pi3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8f4e"/><stop offset="1" stop-color="#1c6b36"/></linearGradient></defs>
 <rect x="150" y="470" width="620" height="40" rx="6" fill="#bdbab0"/><rect x="150" y="470" width="620" height="8" fill="#d8d5cb"/>
 <g transform="rotate(-6 300 420)"><rect x="170" y="360" width="250" height="110" rx="10" fill="url(#pi3)"/><rect x="190" y="380" width="56" height="56" fill="#1f1f1f"/><rect x="270" y="384" width="40" height="40" fill="#bfc4c7"/><rect x="360" y="372" width="54" height="36" fill="#c9ced2"/><rect x="360" y="416" width="54" height="36" fill="#c9ced2"/></g>
 <rect x="500" y="330" width="170" height="140" rx="6" fill="#2b2b2b"/>
 <rect x="520" y="250" width="130" height="90" rx="6" fill="url(#srv)"/><rect x="500" y="282" width="170" height="16" rx="3" fill="#2f5fbf"/><circle cx="560" cy="250" r="14" fill="#f2f2f2"/>
 <rect x="520" y="236" width="160" height="16" rx="8" fill="#f2f2f2" transform="rotate(-8 560 244)"/>
 <rect x="540" y="96" width="14" height="150" fill="#2b2b2b"/>
 <rect x="490" y="80" width="150" height="120" rx="6" fill="#1f7a3e"/><circle cx="565" cy="140" r="34" fill="#111"/><circle cx="565" cy="140" r="20" fill="#2a3340"/><circle cx="558" cy="132" r="6" fill="#7f8ea0"/>
 <path d="M520 200 C470 260 420 300 380 370" stroke="#e8e3d2" stroke-width="22" fill="none"/>
 <path d="M600 330 C560 390 470 410 420 410" stroke="#d63a2f" stroke-width="6" fill="none"/><path d="M610 334 C570 400 480 424 420 424" stroke="#e8c51e" stroke-width="6" fill="none"/>
 <circle cx="780" cy="160" r="30" fill="#F25C19"/>`;
