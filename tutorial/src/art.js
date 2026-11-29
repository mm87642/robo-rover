// =====================================================================
//  Robo Rover tutorial - ILLUSTRATIONS
//  One simple drawing per part (viewBox 160 x 100). The colours are
//  the parts' real colours, so a kid can match picture to part.
// =====================================================================
const pins = (x, y, n, gap = 8, c = "#c9b458") =>
  Array.from({ length: n }, (_, i) => `<rect x="${x + i * gap}" y="${y}" width="4" height="9" rx="1" fill="${c}"/>`).join("");
const holes = (x, y, cols, rows, gap = 7, c = "#9aa3ad") =>
  Array.from({ length: cols * rows }, (_, i) =>
    `<rect x="${x + (i % cols) * gap}" y="${y + Math.floor(i / cols) * gap}" width="3" height="3" fill="${c}"/>`).join("");

const ART = {
  unoR4: `<rect x="14" y="14" width="132" height="76" rx="6" fill="#1d2126"/>
    <rect x="6" y="24" width="18" height="16" rx="3" fill="#b8bec6"/>
    <rect x="6" y="62" width="16" height="20" rx="2" fill="#2d3238"/>
    <rect x="40" y="16" width="100" height="7" rx="1" fill="#0d0f12"/>${pins(43, 15, 12, 8, "#c9b458")}
    <rect x="58" y="82" width="82" height="7" rx="1" fill="#0d0f12"/>
    <rect x="30" y="34" width="30" height="24" rx="2" fill="#c7ccd2"/><rect x="33" y="37" width="24" height="18" fill="#aeb4bb"/>
    ${Array.from({ length: 48 }, (_, i) => `<rect x="${72 + (i % 12) * 5.6}" y="${36 + Math.floor(i / 12) * 8}" width="3.4" height="3.4" fill="${[3, 8, 14, 15, 20, 21, 26, 27, 33, 38].includes(i) ? "#ff4d3d" : "#3a3f46"}"/>`).join("")}
    <text x="80" y="76" font-size="9" font-family="monospace" fill="#e9ecef" text-anchor="middle">UNO R4 WiFi</text>`,
  usbc: `<path d="M30 50 C60 10, 100 90, 130 50" stroke="#2b2f35" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="8" y="42" width="26" height="16" rx="4" fill="#3a3f46"/><rect x="2" y="46" width="8" height="8" rx="2" fill="#c7ccd2"/>
    <rect x="126" y="42" width="26" height="16" rx="4" fill="#3a3f46"/><rect x="150" y="45" width="6" height="10" rx="1" fill="#c7ccd2"/>`,
  breadboard: `<rect x="8" y="16" width="144" height="68" rx="5" fill="#f4f4ef" stroke="#cfd3cc"/>
    <rect x="14" y="21" width="132" height="2" fill="#d33"/><rect x="14" y="77" width="132" height="2" fill="#2f6fd6"/>
    ${holes(16, 27, 19, 2)}${holes(16, 44, 19, 2)}${holes(16, 62, 19, 2)}<rect x="12" y="55" width="136" height="3" fill="#e2e4de"/>`,
  jumpers: `<path d="M20 25 C70 25, 80 75, 140 75" stroke="#d7263d" stroke-width="5" fill="none"/>
    <path d="M20 50 C70 50, 80 50, 140 50" stroke="#2e9e4f" stroke-width="5" fill="none"/>
    <path d="M20 75 C70 75, 80 25, 140 25" stroke="#2f6fd6" stroke-width="5" fill="none"/>
    ${[25, 50, 75].map(y => `<rect x="8" y="${y - 5}" width="14" height="10" rx="1" fill="#16181b"/><rect x="138" y="${y - 5}" width="14" height="10" rx="1" fill="#16181b"/>`).join("")}`,
  oled: `<rect x="34" y="12" width="92" height="80" rx="5" fill="#1d4f9c"/>${pins(60, 4, 4, 11)}
    ${["GND", "VCC", "SCL", "SDA"].map((t, i) => `<text x="${62 + i * 11}" y="22" font-size="5" fill="#fff" text-anchor="middle" font-family="monospace">${t}</text>`).join("")}
    <rect x="40" y="28" width="80" height="52" rx="2" fill="#0a0d12"/>
    <text x="80" y="52" font-size="13" font-family="monospace" fill="#7fe0ff" text-anchor="middle" font-weight="bold">ROVER</text>
    <rect x="48" y="62" width="44" height="5" fill="#7fe0ff"/>`,
  hcsr04: `<rect x="10" y="20" width="140" height="56" rx="5" fill="#1f5fb8"/>
    ${[48, 112].map(x => `<circle cx="${x}" cy="46" r="22" fill="#c7ccd2"/><circle cx="${x}" cy="46" r="16" fill="#2b2f35"/><circle cx="${x}" cy="46" r="11" fill="#4a5059"/>`).join("")}
    <rect x="72" y="28" width="16" height="10" rx="2" fill="#c7ccd2"/>${pins(66, 76, 4, 8)}`,
  rc522: `<rect x="12" y="8" width="96" height="84" rx="5" fill="#1f5fb8"/>
    <rect x="22" y="18" width="70" height="56" rx="10" fill="none" stroke="#d9a441" stroke-width="3"/>
    <rect x="30" y="26" width="54" height="40" rx="7" fill="none" stroke="#d9a441" stroke-width="2"/>${pins(24, 88, 8, 9)}
    <circle cx="132" cy="44" r="20" fill="#2f6fd6"/><circle cx="132" cy="44" r="8" fill="#1d4f9c"/><circle cx="132" cy="26" r="4" fill="none" stroke="#9aa3ad" stroke-width="2"/>`,
  keypad: `<rect x="30" y="4" width="100" height="78" rx="5" fill="#15171a"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${38 + (i % 4) * 22}" y="${10 + Math.floor(i / 4) * 18}" width="18" height="14" rx="2" fill="${i % 4 === 3 ? "#d7263d" : "#2f6fd6"}"/>`).join("")}
    <rect x="62" y="82" width="36" height="16" fill="#c9b2e6"/>`,
  servo: `<rect x="40" y="34" width="80" height="44" rx="4" fill="#2f6fd6"/><rect x="28" y="42" width="104" height="8" rx="2" fill="#2f6fd6"/>
    <circle cx="62" cy="34" r="12" fill="#e9ecef"/><rect x="30" y="29" width="64" height="10" rx="5" fill="#f8f9fa"/>
    <path d="M120 66 C140 66, 140 90, 156 90" stroke="#8b5a2b" stroke-width="3" fill="none"/>
    <path d="M120 70 C138 70, 138 94, 156 94" stroke="#d7263d" stroke-width="3" fill="none"/>
    <path d="M120 74 C136 74, 136 98, 156 98" stroke="#f08a24" stroke-width="3" fill="none"/>`,
  buzzer: `<circle cx="80" cy="46" r="34" fill="#16181b"/><circle cx="80" cy="46" r="6" fill="#3a3f46"/>
    <text x="104" y="26" font-size="14" fill="#e9ecef" font-family="monospace">+</text>
    <rect x="68" y="80" width="3" height="18" fill="#9aa3ad"/><rect x="89" y="80" width="3" height="14" fill="#9aa3ad"/>`,
  pir: `<rect x="22" y="40" width="116" height="52" rx="5" fill="#2e7d4f"/>
    <path d="M40 60 A40 40 0 0 1 120 60 Z" fill="#f1f3f5"/>
    <path d="M60 60 L70 26 M80 60 L80 20 M100 60 L90 26" stroke="#cfd4da" stroke-width="2"/>
    <circle cx="38" cy="80" r="7" fill="#f08a24"/><circle cx="122" cy="80" r="7" fill="#f08a24"/>`,
  joystick: `<rect x="34" y="14" width="92" height="72" rx="5" fill="#16181b"/><circle cx="80" cy="50" r="28" fill="#2b2f35"/>
    <circle cx="80" cy="50" r="18" fill="#3a3f46"/>${pins(128, 32, 1)}${pins(128, 44, 1)}${pins(128, 56, 1)}`,
  resistor: `<rect x="4" y="48" width="152" height="4" fill="#9aa3ad"/><rect x="46" y="38" width="68" height="24" rx="10" fill="#e2c799"/>
    <rect x="58" y="38" width="6" height="24" fill="#8b5a2b"/><rect x="72" y="38" width="6" height="24" fill="#16181b"/>
    <rect x="86" y="38" width="6" height="24" fill="#d7263d"/><rect x="100" y="38" width="5" height="24" fill="#c9a227"/>`,
  excavator: `<rect x="16" y="66" width="104" height="22" rx="11" fill="#2b2f35"/>
    ${[27, 49, 71, 93, 109].map(x => `<circle cx="${x}" cy="77" r="7" fill="#4a5059"/>`).join("")}
    <rect x="24" y="44" width="80" height="24" rx="3" fill="#2f6fd6"/><rect x="64" y="34" width="10" height="14" fill="#1d4f9c"/>
    <path d="M70 40 L112 12 L150 30" stroke="#2f6fd6" stroke-width="7" fill="none" stroke-linejoin="round"/>
    <path d="M150 30 L156 46 M150 30 L142 46" stroke="#c7ccd2" stroke-width="4"/><circle cx="34" cy="56" r="5" fill="#8a4fd6"/>`,
  l298n: `<rect x="18" y="12" width="124" height="80" rx="4" fill="#c7262f"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${52 + i * 8}" y="16" width="5" height="40" rx="1" fill="#16181b"/>`).join("")}
    <rect x="22" y="40" width="22" height="30" rx="2" fill="#2e9e4f"/><rect x="116" y="40" width="22" height="30" rx="2" fill="#2e9e4f"/>
    <rect x="58" y="70" width="44" height="18" rx="2" fill="#2e9e4f"/>${pins(56, 60, 6, 8)}`,
  hc05: `<rect x="26" y="18" width="108" height="56" rx="4" fill="#1f5fb8"/><rect x="40" y="24" width="80" height="44" rx="3" fill="#2e9e4f"/>
    <path d="M100 30 h12 v6 h-12 v6 h12 v6 h-12" stroke="#d9a441" stroke-width="2" fill="none"/>${pins(54, 74, 6, 9)}`,
  tcrt: `<rect x="20" y="30" width="120" height="40" rx="4" fill="#16181b"/><rect x="58" y="38" width="14" height="14" rx="2" fill="#2f6fd6"/>
    <circle cx="65" cy="45" r="3" fill="#e9ecef"/><rect x="118" y="36" width="10" height="14" rx="2" fill="#2b2f35"/>
    <rect x="128" y="50" width="10" height="14" rx="2" fill="#4a7fd6"/>${pins(24, 42, 1)}${pins(24, 54, 1)}${pins(34, 48, 1)}`,
  esp32cam: `<rect x="44" y="8" width="72" height="54" rx="4" fill="#16181b"/><circle cx="80" cy="30" r="15" fill="#2b2f35"/>
    <circle cx="80" cy="30" r="9" fill="#3d5a80"/><circle cx="76" cy="26" r="3" fill="#a9c7ef"/>
    <rect x="40" y="62" width="80" height="30" rx="4" fill="#1f5fb8"/><rect x="72" y="84" width="16" height="10" rx="2" fill="#b8bec6"/>`,
  battery: `<rect x="14" y="16" width="132" height="68" rx="6" fill="#1d2126"/>
    <rect x="22" y="24" width="96" height="22" rx="11" fill="#e88fb4"/><rect x="22" y="54" width="96" height="22" rx="11" fill="#e88fb4"/>
    <rect x="124" y="40" width="14" height="20" rx="2" fill="#3a3f46"/><rect x="128" y="43" width="6" height="7" fill="#e9ecef"/>
    <path d="M146 30 h10" stroke="#d7263d" stroke-width="3"/><path d="M146 70 h10" stroke="#16181b" stroke-width="3"/>`,
  charger: `<rect x="20" y="20" width="120" height="66" rx="8" fill="#2b2f35"/>
    <rect x="32" y="30" width="40" height="46" rx="6" fill="#16181b"/><rect x="88" y="30" width="40" height="46" rx="6" fill="#16181b"/>
    <circle cx="52" cy="16" r="4" fill="#2e9e4f"/><circle cx="108" cy="16" r="4" fill="#d7263d"/>`,
  laptop: `<rect x="30" y="16" width="100" height="62" rx="5" fill="#2b2f35"/><rect x="36" y="22" width="88" height="50" rx="2" fill="#0f5a49"/>
    <path d="M52 62 A28 28 0 0 1 108 62" fill="none" stroke="#a9dccb" stroke-width="2"/><path d="M64 62 A16 16 0 0 1 96 62" fill="none" stroke="#a9dccb" stroke-width="2"/>
    <circle cx="70" cy="46" r="3" fill="#ffb454"/><circle cx="92" cy="40" r="3" fill="#ffb454"/><rect x="14" y="78" width="132" height="8" rx="4" fill="#b8bec6"/>`,
  vl53: `<rect x="44" y="22" width="72" height="50" rx="5" fill="#6a3fb5"/><rect x="66" y="34" width="28" height="14" rx="2" fill="#16181b"/>
    <circle cx="74" cy="41" r="3" fill="#3a3f46"/><circle cx="86" cy="41" r="3" fill="#3a3f46"/><circle cx="52" cy="30" r="3" fill="#e9ecef"/><circle cx="108" cy="30" r="3" fill="#e9ecef"/>
    ${pins(58, 72, 6, 8)}<path d="M80 30 L80 6" stroke="#ff4d3d" stroke-width="2" stroke-dasharray="4 3"/>`,
  lidar: `<rect x="34" y="62" width="92" height="24" rx="5" fill="#2b2f35"/><ellipse cx="80" cy="62" rx="40" ry="10" fill="#3a3f46"/>
    <rect x="46" y="30" width="68" height="32" rx="8" fill="#16181b"/><ellipse cx="80" cy="30" rx="34" ry="8" fill="#2b2f35"/>
    <rect x="62" y="40" width="36" height="12" rx="3" fill="#7a1f1f"/><path d="M114 46 L154 30 M114 46 L154 62" stroke="#ff4d3d" stroke-width="2" stroke-dasharray="4 3"/>`,
  pi: `<rect x="18" y="18" width="124" height="68" rx="6" fill="#2e7d4f"/><rect x="26" y="22" width="76" height="8" rx="1" fill="#16181b"/>${pins(29, 21, 9, 8)}
    <rect x="52" y="42" width="26" height="26" rx="2" fill="#16181b"/><rect x="112" y="26" width="34" height="18" rx="2" fill="#c7ccd2"/><rect x="112" y="52" width="34" height="18" rx="2" fill="#c7ccd2"/>
    <rect x="26" y="78" width="16" height="10" rx="1" fill="#c7ccd2"/><circle cx="24" cy="24" r="0" /><rect x="88" y="46" width="16" height="16" rx="2" fill="#3a3f46"/>`,
  tape: `<circle cx="80" cy="50" r="36" fill="#16181b"/><circle cx="80" cy="50" r="18" fill="#e9ecef"/><circle cx="80" cy="50" r="18" fill="none" stroke="#9aa3ad"/>
    <path d="M114 62 L156 80 L152 90 L108 72 Z" fill="#16181b"/>`
};

function art(id, cls = "art") {
  return `<svg class="${cls}" viewBox="0 0 160 100" aria-hidden="true">${ART[id] || ""}</svg>`;
}

const HERO_ART = `<svg viewBox="0 0 320 220" class="hero-art" role="img" aria-label="Drawing of the finished rover: a tracked excavator with a claw, a camera and WiFi signals">
  <g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55">
    <path d="M60 46 a26 26 0 0 1 36 0"/><path d="M50 36 a40 40 0 0 1 56 0"/></g>
  <circle cx="78" cy="56" r="4" fill="currentColor" opacity=".7"/>
  <rect x="30" y="140" width="200" height="46" rx="23" fill="#2b2f35"/>
  ${[52, 92, 132, 172, 208].map(x => `<circle cx="${x}" cy="163" r="15" fill="#4a5059"/><circle cx="${x}" cy="163" r="6" fill="#2b2f35"/>`).join("")}
  <rect x="46" y="96" width="156" height="48" rx="6" fill="#2f6fd6"/>
  <rect x="56" y="104" width="44" height="30" rx="3" fill="#1d2126"/>
  ${Array.from({ length: 12 }, (_, i) => `<rect x="${60 + (i % 6) * 6.4}" y="${110 + Math.floor(i / 6) * 9}" width="4" height="4" fill="${[1, 4, 7, 8, 9, 10].includes(i) ? "#ff4d3d" : "#3a3f46"}"/>`).join("")}
  <rect x="110" y="104" width="22" height="14" rx="2" fill="#c7262f"/>
  <circle cx="212" cy="112" r="11" fill="#16181b"/><circle cx="212" cy="112" r="6" fill="#3d5a80"/>
  <path d="M150 104 L214 46 L286 82" stroke="#2f6fd6" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M286 82 L300 118 M286 82 L268 116" stroke="#c7ccd2" stroke-width="7" stroke-linecap="round"/>
  <rect x="270" y="118" width="26" height="20" rx="3" fill="#f2b134"/>
</svg>`;
