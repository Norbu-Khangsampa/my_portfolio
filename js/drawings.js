// Drawing of the Pi Sentinel (camera on a servo, beside the Pi) for project 03,
// used until a photo of the real build replaces it.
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
