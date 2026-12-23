// Smooth vector illustrations for the hobbies section.
// Each drawing uses a 100x100 viewBox and its own prefixed gradient ids.

function Climbing() {
  const holds = [
    { d: "M20 24 C20 19 26 17 30 19 C34 21 33 27 29 29 C25 31 20 29 20 24 Z", fill: "#e0565b", bolt: [26, 24] },
    { d: "M64 20 C65 15 72 14 76 17 C79 20 76 25 71 25 C67 25 63 24 64 20 Z", fill: "#5fbf6a", bolt: [70.5, 20] },
    { d: "M38 46 C38 41 46 39 50 42 C53 45 51 50 46 51 C41 52 38 50 38 46 Z", fill: "#f2c14e", bolt: [45, 46] },
    { d: "M66 55 C67 50 75 50 78 54 C80 58 76 62 72 62 C68 62 65 59 66 55 Z", fill: "#4f8fe0", bolt: [72.5, 56] },
    { d: "M18 70 C18 65 25 63 29 66 C32 69 30 74 25 75 C21 76 18 74 18 70 Z", fill: "#8a5cd6", bolt: [24, 70] },
    { d: "M46 82 C47 78 54 77 57 80 C59 83 56 87 52 87 C48 87 45 85 46 82 Z", fill: "#f08a3c", bolt: [52, 82.5] },
  ];
  const tnuts = [];
  for (let y = 8; y < 100; y += 12) {
    for (let x = 8; x < 100; x += 12) tnuts.push([x, y]);
  }

  return (
    <>
      <defs>
        <linearGradient id="cl-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6a7a8e" />
          <stop offset="1" stopColor="#38424f" />
        </linearGradient>
        <radialGradient id="cl-shine" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill="url(#cl-wall)" />
      <path d="M0 50 L100 38 M48 0 L56 100" stroke="#2c343f" strokeWidth="0.8" />
      {tnuts.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" fill="#222a33" opacity="0.6" />
      ))}
      {holds.map((h) => (
        <g key={h.d}>
          <path d={h.d} fill="#000" opacity="0.35" transform="translate(1.6 2.2)" />
          <path d={h.d} fill={h.fill} />
          <path d={h.d} fill="url(#cl-shine)" />
          <circle cx={h.bolt[0]} cy={h.bolt[1]} r="1.3" fill="#2a2f38" />
        </g>
      ))}
      {/* quickdraw */}
      <circle cx="86" cy="30" r="1.8" fill="#9aa1ad" stroke="#5d6470" strokeWidth="0.6" />
      <rect x="84.6" y="31.5" width="2.8" height="8" rx="1.2" fill="#2a2f3a" />
      <ellipse cx="86.2" cy="43.5" rx="3" ry="4.4" fill="none" stroke="#d5dae2" strokeWidth="1.4" />
      {/* rope */}
      <path d="M93 0 C91 15 88 30 87 44 C86 60 91 80 87 100" fill="none" stroke="#e0565b" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M93 0 C91 15 88 30 87 44 C86 60 91 80 87 100" fill="none" stroke="#f6d36b" strokeWidth="1.1" strokeDasharray="2 3" />
    </>
  );
}

function Gaming() {
  const body =
    "M28 32 C18 32 12 40 10 52 C8 64 9 74 16 76 C22 78 27 72 31 66 L36 60 L64 60 L69 66 C73 72 78 78 84 76 C91 74 92 64 90 52 C88 40 82 32 72 32 Z";
  const buttons = [
    { cx: 73, cy: 40, fill: "#5fbf6a" },
    { cx: 79.5, cy: 46, fill: "#e0565b" },
    { cx: 73, cy: 52, fill: "#4f8fe0" },
    { cx: 66.5, cy: 46, fill: "#f2c14e" },
  ];

  return (
    <>
      <defs>
        <radialGradient id="gm-bg" cx="0.5" cy="0.45" r="0.7">
          <stop offset="0" stopColor="#243a5a" />
          <stop offset="1" stopColor="#0a111c" />
        </radialGradient>
        <linearGradient id="gm-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d6a7e" />
          <stop offset="0.5" stopColor="#3a4352" />
          <stop offset="1" stopColor="#1f252f" />
        </linearGradient>
        <radialGradient id="gm-btn" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id="gm-stick" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#4a5363" />
          <stop offset="1" stopColor="#14181f" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill="url(#gm-bg)" />
      <ellipse cx="50" cy="82" rx="36" ry="4" fill="#000" opacity="0.4" />
      <path d={body} fill="url(#gm-body)" stroke="#11151c" strokeWidth="1" />
      <path d="M28 33.5 C21 33.5 16 38 13.5 45" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.2" strokeLinecap="round" />
      {/* d-pad */}
      <rect x="20" y="43.5" width="14" height="5" rx="1" fill="#161a21" />
      <rect x="24.5" y="39" width="5" height="14" rx="1" fill="#161a21" />
      {/* face buttons */}
      {buttons.map((b) => (
        <g key={b.fill}>
          <circle cx={b.cx} cy={b.cy} r="3.4" fill={b.fill} />
          <circle cx={b.cx} cy={b.cy} r="3.4" fill="url(#gm-btn)" />
        </g>
      ))}
      {/* start / select */}
      <rect x="42" y="41" width="6" height="2.4" rx="1.2" fill="#161a21" />
      <rect x="52" y="41" width="6" height="2.4" rx="1.2" fill="#161a21" />
      {/* sticks */}
      {[39, 61].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="52" r="5.6" fill="#11151c" />
          <circle cx={cx} cy="52" r="4.3" fill="url(#gm-stick)" />
        </g>
      ))}
    </>
  );
}

function Hiking() {
  const trees = [
    [12, 80, 13],
    [20, 84, 10],
    [84, 78, 12],
    [91, 82, 9],
  ];

  return (
    <>
      <defs>
        <linearGradient id="hk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c2f55" />
          <stop offset="0.55" stopColor="#7a5a8c" />
          <stop offset="1" stopColor="#f2a65a" />
        </linearGradient>
        <linearGradient id="hk-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset="1" stopColor="#f08a3c" />
        </linearGradient>
        <linearGradient id="hk-mtn" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4c5f88" />
          <stop offset="1" stopColor="#2f3d5e" />
        </linearGradient>
        <linearGradient id="hk-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b6b52" />
          <stop offset="1" stopColor="#1e3d2e" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#hk-sky)" />
      <circle cx="64" cy="46" r="16" fill="url(#hk-sun)" />
      <polygon points="0,70 18,46 30,58 46,34 62,56 74,44 100,66 100,100 0,100" fill="url(#hk-mtn)" />
      {/* shadowed faces */}
      <polygon points="46,34 52,58 62,56" fill="#000" opacity="0.18" />
      <polygon points="74,44 80,66 100,66" fill="#000" opacity="0.18" />
      {/* snow caps */}
      <polygon points="46,34 40.7,42 43.5,40.5 46,43 49,40.5 51.8,42" fill="#eef3fa" />
      <polygon points="74,44 69,49 71.5,47.8 74,50 76.5,47.8 79.9,49" fill="#eef3fa" />
      <path d="M0 78 C20 70 35 74 50 76 C68 79 82 70 100 74 L100 100 L0 100 Z" fill="url(#hk-hill)" />
      {/* trail */}
      <path d="M46 100 C50 92 60 90 55 84 C52 80 57 78 62 76.5" fill="none" stroke="#c9a36b" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
      {trees.map(([x, y, h]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 0.8} y={y - 2} width="1.6" height="3.5" fill="#3a2a1c" />
          <polygon points={`${x},${y - h} ${x - h * 0.38},${y - h * 0.35} ${x + h * 0.38},${y - h * 0.35}`} fill="#183326" />
          <polygon points={`${x},${y - h * 0.7} ${x - h * 0.45},${y - 1.5} ${x + h * 0.45},${y - 1.5}`} fill="#1f4232" />
        </g>
      ))}
    </>
  );
}

function Bowling() {
  const pin =
    "M34 18 C38 18 41 21 41 26 C41 31 37.5 33 37.5 38 C37.5 44 46 50 46 60 C46 70 42 76 40 82 L28 82 C26 76 22 70 22 60 C22 50 30.5 44 30.5 38 C30.5 33 27 31 27 26 C27 21 30 18 34 18 Z";

  return (
    <>
      <defs>
        <linearGradient id="bw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1524" />
          <stop offset="1" stopColor="#24324a" />
        </linearGradient>
        <linearGradient id="bw-lane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a56a" />
          <stop offset="1" stopColor="#8a5a30" />
        </linearGradient>
        <linearGradient id="bw-pin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b9c0cc" />
          <stop offset="0.4" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#e6e9ef" />
          <stop offset="1" stopColor="#9aa2b0" />
        </linearGradient>
        <radialGradient id="bw-ball" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#b79bf0" />
          <stop offset="0.45" stopColor="#6a3fc4" />
          <stop offset="1" stopColor="#24124f" />
        </radialGradient>
        <clipPath id="bw-pin-clip">
          <path d={pin} />
        </clipPath>
      </defs>
      <rect width="100" height="100" fill="url(#bw-wall)" />
      <rect y="74" width="100" height="26" fill="url(#bw-lane)" />
      {[12, 30, 50, 70, 88].map((x) => (
        <line key={x} x1={50 + (x - 50) * 0.7} y1="74" x2={x} y2="100" stroke="#6e4524" strokeWidth="0.5" opacity="0.6" />
      ))}
      <ellipse cx="34" cy="82.5" rx="10" ry="2" fill="#000" opacity="0.35" />
      <ellipse cx="67" cy="83.5" rx="14" ry="2.6" fill="#000" opacity="0.4" />
      {/* pin */}
      <path d={pin} fill="url(#bw-pin)" />
      <g clipPath="url(#bw-pin-clip)">
        <rect x="20" y="35" width="30" height="2.2" fill="#d8434a" />
        <rect x="20" y="39.6" width="30" height="2.2" fill="#d8434a" />
      </g>
      {/* ball */}
      <circle cx="67" cy="66" r="17" fill="url(#bw-ball)" />
      <circle cx="69" cy="58" r="2.2" fill="#140b2b" />
      <circle cx="75.5" cy="61" r="2.2" fill="#140b2b" />
      <circle cx="71" cy="67" r="2.8" fill="#140b2b" />
      <ellipse cx="59" cy="57" rx="5" ry="2.6" fill="#fff" opacity="0.3" transform="rotate(-35 59 57)" />
    </>
  );
}

function Hardware() {
  const pads = Array.from({ length: 8 }, (_, i) => 25.5 + i * 6.8);
  const traces = [
    "M40 22 V12 H28 V4",
    "M60 22 V10 H74",
    "M78 40 H88 V28",
    "M78 62 H92",
    "M58 78 V88 H70 V96",
    "M36 78 V92",
    "M22 56 H10 V70",
    "M22 36 H8",
  ];

  return (
    <>
      <defs>
        <linearGradient id="hw-pcb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#17573f" />
          <stop offset="1" stopColor="#0a2e22" />
        </linearGradient>
        <linearGradient id="hw-ihs" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3f5f8" />
          <stop offset="0.35" stopColor="#b8bec8" />
          <stop offset="0.6" stopColor="#e3e6ea" />
          <stop offset="1" stopColor="#8f97a3" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#hw-pcb)" />
      {traces.map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#4fae86" strokeWidth="1" opacity="0.7" />
        </g>
      ))}
      {[[28, 4], [74, 10], [88, 28], [92, 62], [70, 96], [36, 92], [10, 70], [8, 36]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#0a2e22" stroke="#e0b547" strokeWidth="0.8" />
      ))}
      <rect x="21" y="23" width="58" height="58" rx="3" fill="#000" opacity="0.35" />
      <rect x="20" y="20" width="60" height="60" rx="3" fill="#2d7c55" stroke="#1b4e36" strokeWidth="0.8" />
      {pads.map((p) => (
        <g key={p} fill="#e0b547">
          <rect x={p - 1.3} y="21.5" width="2.6" height="4" rx="0.4" />
          <rect x={p - 1.3} y="74.5" width="2.6" height="4" rx="0.4" />
          <rect x="21.5" y={p - 1.3} width="4" height="2.6" rx="0.4" />
          <rect x="74.5" y={p - 1.3} width="4" height="2.6" rx="0.4" />
        </g>
      ))}
      <polygon points="22,22 27,22 22,27" fill="#e0b547" />
      {/* heat spreader */}
      <rect x="29" y="29" width="42" height="42" rx="3" fill="url(#hw-ihs)" stroke="#7d8591" strokeWidth="0.8" />
      <rect x="35" y="45" width="30" height="2.4" rx="1" fill="#6d7581" opacity="0.6" />
      <rect x="35" y="50" width="22" height="1.8" rx="0.9" fill="#6d7581" opacity="0.5" />
      <rect x="35" y="54" width="26" height="1.8" rx="0.9" fill="#6d7581" opacity="0.5" />
    </>
  );
}

const ART = {
  climbing: Climbing,
  gaming: Gaming,
  hiking: Hiking,
  bowling: Bowling,
  hardware: Hardware,
};

export default function HobbyArt({ name, title }) {
  const Drawing = ART[name];
  if (!Drawing) return null;

  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" role="img" aria-label={title}>
      <Drawing />
    </svg>
  );
}
