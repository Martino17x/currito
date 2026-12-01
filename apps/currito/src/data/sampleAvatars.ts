// Retratos SVG embebidos en Data URL (100% offline/client-side y aptos para impresión PDF)
// para que cada ejemplo de CV por rubro tenga su propia foto profesional a color.

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export const AVATAR_WOMAN_TECH = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280">
  <defs>
    <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ede9fe"/>
      <stop offset="100%" stop-color="#c4b5fd"/>
    </linearGradient>
  </defs>
  <rect width="240" height="280" fill="url(#bg1)"/>
  <circle cx="120" cy="112" r="68" fill="#2e1065"/>
  <path d="M40 280 C45 205, 195 205, 200 280 Z" fill="#6d28d9"/>
  <path d="M92 212 L120 248 L148 212 Z" fill="#f8fafc"/>
  <rect x="104" y="160" width="32" height="36" rx="12" fill="#f3c6a8"/>
  <ellipse cx="120" cy="118" rx="46" ry="54" fill="#f7d3ba"/>
  <path d="M72 112 C72 64, 168 64, 168 112 C154 84, 92 84, 72 112 Z" fill="#2e1065"/>
  <circle cx="103" cy="118" r="5" fill="#1e1b4b"/>
  <circle cx="137" cy="118" r="5" fill="#1e1b4b"/>
  <path d="M106 144 Q120 154 134 144" stroke="#be185d" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>
`);

export const AVATAR_MAN_ARCHITECT = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280">
  <defs>
    <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="100%" stop-color="#fde68a"/>
    </linearGradient>
  </defs>
  <rect width="240" height="280" fill="url(#bg2)"/>
  <path d="M34 280 C42 200, 198 200, 206 280 Z" fill="#1e293b"/>
  <path d="M95 208 L120 256 L145 208 Z" fill="#f8fafc"/>
  <rect x="103" y="160" width="34" height="38" rx="12" fill="#e6b89c"/>
  <ellipse cx="120" cy="116" rx="46" ry="54" fill="#eec4a7"/>
  <path d="M74 102 C74 54, 166 54, 166 102 C152 78, 88 78, 74 102 Z" fill="#334155"/>
  <rect x="86" y="108" width="28" height="20" rx="5" fill="none" stroke="#0f172a" stroke-width="3.5"/>
  <rect x="126" y="108" width="28" height="20" rx="5" fill="none" stroke="#0f172a" stroke-width="3.5"/>
  <line x1="114" y1="117" x2="126" y2="117" stroke="#0f172a" stroke-width="3.5"/>
  <circle cx="100" cy="118" r="4.5" fill="#0f172a"/>
  <circle cx="140" cy="118" r="4.5" fill="#0f172a"/>
  <path d="M106 146 Q120 153 134 146" stroke="#7c2d12" stroke-width="3.5" fill="none" stroke-linecap="round"/>
</svg>
`);

export const AVATAR_WOMAN_DOCTOR = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280">
  <defs>
    <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ccfbf1"/>
      <stop offset="100%" stop-color="#99f6e4"/>
    </linearGradient>
  </defs>
  <rect width="240" height="280" fill="url(#bg3)"/>
  <circle cx="120" cy="110" r="66" fill="#451a03"/>
  <path d="M36 280 C44 202, 196 202, 204 280 Z" fill="#ffffff"/>
  <path d="M88 208 L120 258 L152 208 Z" fill="#0d9488"/>
  <rect x="104" y="160" width="32" height="36" rx="12" fill="#f1c2a5"/>
  <ellipse cx="120" cy="118" rx="45" ry="53" fill="#f6cfb4"/>
  <path d="M74 110 C74 62, 166 62, 166 110 C148 82, 92 82, 74 110 Z" fill="#451a03"/>
  <circle cx="103" cy="118" r="5" fill="#1c1917"/>
  <circle cx="137" cy="118" r="5" fill="#1c1917"/>
  <path d="M107 144 Q120 153 133 144" stroke="#be123c" stroke-width="3.8" fill="none" stroke-linecap="round"/>
</svg>
`);

export const AVATAR_MAN_FINANCE = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280">
  <defs>
    <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dbeafe"/>
      <stop offset="100%" stop-color="#93c5fd"/>
    </linearGradient>
  </defs>
  <rect width="240" height="280" fill="url(#bg4)"/>
  <path d="M34 280 C42 200, 198 200, 206 280 Z" fill="#0f172a"/>
  <path d="M98 206 L120 264 L142 206 Z" fill="#ffffff"/>
  <path d="M116 214 L124 214 L126 262 L114 262 Z" fill="#1d4ed8"/>
  <rect x="103" y="160" width="34" height="38" rx="12" fill="#e2b496"/>
  <ellipse cx="120" cy="116" rx="46" ry="54" fill="#ecc1a4"/>
  <path d="M74 98 C74 52, 166 52, 166 98 C148 76, 92 76, 74 98 Z" fill="#1c1917"/>
  <circle cx="102" cy="118" r="5" fill="#0f172a"/>
  <circle cx="138" cy="118" r="5" fill="#0f172a"/>
  <path d="M106 145 Q120 152 134 145" stroke="#7c2d12" stroke-width="3.5" fill="none" stroke-linecap="round"/>
</svg>
`);

export const AVATAR_WOMAN_ADMIN = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280">
  <defs>
    <linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fce7f3"/>
      <stop offset="100%" stop-color="#f9a8d4"/>
    </linearGradient>
  </defs>
  <rect width="240" height="280" fill="url(#bg5)"/>
  <circle cx="120" cy="114" r="68" fill="#78350f"/>
  <path d="M40 280 C45 205, 195 205, 200 280 Z" fill="#be185d"/>
  <path d="M94 212 L120 246 L146 212 Z" fill="#fdf2f8"/>
  <rect x="104" y="160" width="32" height="36" rx="12" fill="#f3c6a8"/>
  <ellipse cx="120" cy="118" rx="45" ry="53" fill="#f7d3ba"/>
  <path d="M74 112 C74 62, 166 62, 166 112 C150 84, 90 84, 74 112 Z" fill="#78350f"/>
  <circle cx="103" cy="118" r="5" fill="#1c1917"/>
  <circle cx="137" cy="118" r="5" fill="#1c1917"/>
  <path d="M106 144 Q120 154 134 144" stroke="#db2777" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>
`);

export const AVATAR_WOMAN_ACADEMIC = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280">
  <defs>
    <linearGradient id="bg6" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
  </defs>
  <rect width="240" height="280" fill="url(#bg6)"/>
  <circle cx="120" cy="112" r="66" fill="#3f2314"/>
  <path d="M38 280 C45 204, 195 204, 202 280 Z" fill="#1e293b"/>
  <rect x="104" y="160" width="32" height="36" rx="12" fill="#f0c4a8"/>
  <ellipse cx="120" cy="118" rx="45" ry="53" fill="#f6cfb4"/>
  <path d="M74 110 C74 62, 166 62, 166 110 C150 82, 90 82, 74 110 Z" fill="#3f2314"/>
  <circle cx="102" cy="118" r="14" fill="none" stroke="#475569" stroke-width="3"/>
  <circle cx="138" cy="118" r="14" fill="none" stroke="#475569" stroke-width="3"/>
  <line x1="116" y1="118" x2="124" y2="118" stroke="#475569" stroke-width="3"/>
  <circle cx="102" cy="118" r="4.5" fill="#0f172a"/>
  <circle cx="138" cy="118" r="4.5" fill="#0f172a"/>
  <path d="M107 145 Q120 153 133 145" stroke="#9f1239" stroke-width="3.5" fill="none" stroke-linecap="round"/>
</svg>
`);
