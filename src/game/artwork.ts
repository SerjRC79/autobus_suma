import {
  PASSENGER_PALETTES,
  type DriverMood,
  type EnemyType,
  type HeroActionMode,
} from './config';

/**
 * Genera el SVG del conductor:
 * - Cabeza calva arriba con mechones rizados castaños a ambos lados
 * - Sonrisa amplia y cálida (o cara impaciente/celebrando según estado)
 * - Camisa azul marino estampada de flores bajo mono beige de manga corta
 */
export function getDriverSVG(mood: DriverMood = 'driving'): string {
  let eyebrows = `
        <path d="M56 54 Q63 50 70 54" stroke="#2c1810" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M90 54 Q97 50 104 54" stroke="#2c1810" stroke-width="4" stroke-linecap="round" fill="none"/>
    `;
  let eyes = `
        <circle cx="63" cy="63" r="4.5" fill="#1e1b18"/>
        <circle cx="64.5" cy="61.5" r="1.5" fill="#ffffff"/>
        <circle cx="97" cy="63" r="4.5" fill="#1e1b18"/>
        <circle cx="98.5" cy="61.5" r="1.5" fill="#ffffff"/>
    `;
  let mouth = `
        <path d="M64 81 Q80 96 96 81 Z" fill="#ffffff" stroke="#7c2d12" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M66 84 Q80 90 94 84" stroke="#cbd5e1" stroke-width="1.5" fill="none"/>
    `;

  let armsAndHands = `
        <!-- Brazos al volante -->
        <path d="M35 122 Q24 142 46 150" stroke="#d6c7b2" stroke-width="17" stroke-linecap="round" fill="none"/>
        <path d="M125 122 Q136 142 114 150" stroke="#d6c7b2" stroke-width="17" stroke-linecap="round" fill="none"/>
        <!-- Puños camisa floral -->
        <circle cx="46" cy="148" r="9" fill="#1e293b"/>
        <circle cx="45" cy="147" r="2.5" fill="#f472b6"/>
        <circle cx="114" cy="148" r="9" fill="#1e293b"/>
        <circle cx="115" cy="147" r="2.5" fill="#60a5fa"/>
        <!-- Manos en volante -->
        <circle cx="52" cy="150" r="8" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
        <circle cx="108" cy="150" r="8" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
        <!-- Volante -->
        <ellipse cx="80" cy="154" rx="34" ry="11" fill="none" stroke="#1e293b" stroke-width="7"/>
        <line x1="80" y1="154" x2="80" y2="178" stroke="#1e293b" stroke-width="7"/>
    `;

  if (mood === 'celebrating') {
    eyebrows = `
            <path d="M55 49 Q63 43 71 49" stroke="#2c1810" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M89 49 Q97 43 105 49" stroke="#2c1810" stroke-width="4" stroke-linecap="round" fill="none"/>
        `;
    mouth = `
            <path d="M61 79 Q80 103 99 79 Z" fill="#991b1b" stroke="#7c2d12" stroke-width="2.5"/>
            <path d="M65 80 Q80 86 95 80 L93 84 Q80 88 67 84 Z" fill="#ffffff"/>
            <path d="M71 91 Q80 98 89 91 Z" fill="#f87171"/>
        `;
    armsAndHands = `
            <!-- Brazos levantados celebrando -->
            <path d="M35 120 Q15 95 22 72" stroke="#d6c7b2" stroke-width="16" stroke-linecap="round" fill="none"/>
            <path d="M125 120 Q145 95 138 72" stroke="#d6c7b2" stroke-width="16" stroke-linecap="round" fill="none"/>
            <circle cx="22" cy="72" r="8" fill="#1e293b"/>
            <circle cx="138" cy="72" r="8" fill="#1e293b"/>
            <circle cx="21" cy="63" r="8.5" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
            <circle cx="139" cy="63" r="8.5" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
            <text x="12" y="42" font-size="18">⭐</text>
            <text x="132" y="42" font-size="18">🎉</text>
        `;
  } else if (mood === 'impatient') {
    eyebrows = `
            <path d="M55 52 L71 57" stroke="#2c1810" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M105 52 L89 57" stroke="#2c1810" stroke-width="4.5" stroke-linecap="round"/>
        `;
    eyes = `
            <circle cx="63" cy="64" r="4.5" fill="#1e1b18"/>
            <line x1="57" y1="60" x2="69" y2="61" stroke="#f5c6a5" stroke-width="4"/>
            <circle cx="97" cy="64" r="4.5" fill="#1e1b18"/>
            <line x1="91" y1="61" x2="103" y2="60" stroke="#f5c6a5" stroke-width="4"/>
        `;
    mouth = `
            <path d="M67 87 Q80 81 93 87" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        `;
    armsAndHands = `
            <!-- Brazos cruzados -->
            <rect x="30" y="128" width="100" height="22" rx="11" fill="#cbbba4" stroke="#8c7a62" stroke-width="2.5"/>
            <rect x="28" y="138" width="52" height="17" rx="8" fill="#1e293b"/>
            <circle cx="40" cy="145" r="3" fill="#f472b6"/>
            <circle cx="56" cy="148" r="3" fill="#60a5fa"/>
            <circle cx="68" cy="143" r="2.5" fill="#facc15"/>
            <rect x="80" y="138" width="52" height="17" rx="8" fill="#1e293b"/>
            <circle cx="95" cy="146" r="3" fill="#fb7185"/>
            <circle cx="112" cy="144" r="3" fill="#38bdf8"/>
            <circle cx="122" cy="149" r="2.5" fill="#fde047"/>
        `;
  }

  return `
        <svg viewBox="0 0 160 175" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M44 45 C24 32, 16 55, 28 70 C20 78, 30 92, 44 85 Z" fill="#3b2316" stroke="#24130a" stroke-width="2"/>
            <path d="M116 45 C136 32, 144 55, 132 70 C140 78, 130 92, 116 85 Z" fill="#3b2316" stroke="#24130a" stroke-width="2"/>
            <path d="M32 175 L36 122 C38 110, 52 104, 80 104 C108 104, 122 110, 124 122 L128 175 Z" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
            <path d="M62 104 L80 134 L98 104 Z" fill="#1e293b"/>
            <circle cx="74" cy="113" r="3" fill="#f472b6"/>
            <circle cx="85" cy="112" r="2.8" fill="#60a5fa"/>
            <circle cx="80" cy="121" r="3" fill="#facc15"/>
            <circle cx="76" cy="126" r="2" fill="#4ade80"/>
            <path d="M61 104 L74 132 L54 124 Z" fill="#e5d8c5" stroke="#8c7a62" stroke-width="2"/>
            <path d="M99 104 L86 132 L106 124 Z" fill="#e5d8c5" stroke="#8c7a62" stroke-width="2"/>
            <circle cx="96" cy="117" r="2.5" fill="#475569"/>
            <rect x="68" y="92" width="24" height="16" rx="6" fill="#eab693"/>
            <ellipse cx="42" cy="68" rx="6" ry="10" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
            <ellipse cx="118" cy="68" rx="6" ry="10" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
            <path d="M44 58 C44 22, 116 22, 116 58 C116 86, 102 101, 80 101 C58 101, 44 86, 44 58 Z" fill="#f5c6a5" stroke="#c28b68" stroke-width="2.5"/>
            <ellipse cx="74" cy="36" rx="14" ry="6" fill="#ffffff" opacity="0.35"/>
            ${eyebrows}
            ${eyes}
            <ellipse cx="54" cy="74" rx="6" ry="3.5" fill="#f87171" opacity="0.38"/>
            <ellipse cx="106" cy="74" rx="6" ry="3.5" fill="#f87171" opacity="0.38"/>
            <path d="M76 66 Q80 76 84 66" stroke="#c28b68" stroke-width="2.8" stroke-linecap="round" fill="none"/>
            ${mouth}
            ${armsAndHands}
        </svg>
    `;
}

/**
 * Genera el SVG del conductor de cuerpo entero para las escenas finales.
 */
export function getHeroActionSVG(mode: HeroActionMode = 'laser'): string {
  const headSVG = `
        <path d="M44 45 C24 32, 16 55, 28 70 C20 78, 30 92, 44 85 Z" fill="#3b2316" stroke="#24130a" stroke-width="2"/>
        <path d="M116 45 C136 32, 144 55, 132 70 C140 78, 130 92, 116 85 Z" fill="#3b2316" stroke="#24130a" stroke-width="2"/>
        <ellipse cx="42" cy="68" rx="6" ry="10" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
        <ellipse cx="118" cy="68" rx="6" ry="10" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
        <path d="M44 58 C44 22, 116 22, 116 58 C116 86, 102 101, 80 101 C58 101, 44 86, 44 58 Z" fill="#f5c6a5" stroke="#c28b68" stroke-width="2.5"/>
        <ellipse cx="74" cy="36" rx="14" ry="6" fill="#ffffff" opacity="0.35"/>
        <path d="M55 50 L71 54" stroke="#2c1810" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M105 50 L89 54" stroke="#2c1810" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="63" cy="63" r="4.5" fill="#1e1b18"/>
        <circle cx="97" cy="63" r="4.5" fill="#1e1b18"/>
        <path d="M76 66 Q80 76 84 66" stroke="#c28b68" stroke-width="2.8" stroke-linecap="round" fill="none"/>
        <path d="M64 81 Q80 96 96 81 Z" fill="#ffffff" stroke="#7c2d12" stroke-width="2.5"/>
    `;

  if (mode === 'karate') {
    return `
            <svg viewBox="0 0 180 230" width="100%" height="100%">
                <rect x="52" y="155" width="22" height="58" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
                <rect x="86" y="155" width="22" height="58" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
                <ellipse cx="63" cy="215" rx="14" ry="7" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
                <ellipse cx="99" cy="215" rx="14" ry="7" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
                <path d="M40 165 L45 106 L115 106 L120 165 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
                <path d="M64 106 L80 138 L96 106" fill="none" stroke="#64748b" stroke-width="3"/>
                <rect x="42" y="142" width="76" height="11" rx="3" fill="#0f172a"/>
                <path d="M75 150 L66 178 M85 150 L96 178" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
                <path d="M45 114 L22 130 L42 140" stroke="#ffffff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <circle cx="44" cy="140" r="9" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
                <path d="M115 114 L152 104" stroke="#ffffff" stroke-width="15" stroke-linecap="round" fill="none"/>
                <circle cx="156" cy="103" r="10" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
                ${headSVG}
                <rect x="44" y="42" width="72" height="8" rx="3" fill="#ef4444"/>
            </svg>
        `;
  }

  if (mode === 'chainsaw') {
    return `
            <svg viewBox="0 0 230 230" width="100%" height="100%">
                <rect x="52" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <rect x="86" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <rect x="48" y="206" width="28" height="14" rx="6" fill="#334155"/>
                <rect x="84" y="206" width="28" height="14" rx="6" fill="#334155"/>
                <path d="M40 165 L45 106 L115 106 L120 165 Z" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <path d="M64 106 L80 132 L96 106 Z" fill="#1e293b"/>
                <g style="animation: chainsawVibrate 0.1s infinite;">
                    <rect x="92" y="122" width="44" height="30" rx="8" fill="#f97316" stroke="#1e293b" stroke-width="3"/>
                    <path d="M98 122 L98 110 L124 110 L124 122" fill="none" stroke="#1e293b" stroke-width="5"/>
                    <rect x="136" y="130" width="78" height="14" rx="7" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
                    <line x1="140" y1="128" x2="210" y2="128" stroke="#0f172a" stroke-width="3" stroke-dasharray="4 4"/>
                    <line x1="140" y1="146" x2="210" y2="146" stroke="#0f172a" stroke-width="3" stroke-dasharray="4 4"/>
                </g>
                <path d="M46 116 L96 136" stroke="#d6c7b2" stroke-width="14" stroke-linecap="round"/>
                <circle cx="98" cy="136" r="8" fill="#f5c6a5"/>
                <path d="M114 116 L114 112" stroke="#d6c7b2" stroke-width="14" stroke-linecap="round"/>
                <circle cx="114" cy="112" r="8" fill="#f5c6a5"/>
                ${headSVG}
            </svg>
        `;
  }

  if (mode === 'hulk') {
    return `
            <svg viewBox="0 0 240 250" width="100%" height="100%">
                <rect x="64" y="160" width="38" height="44" rx="8" fill="#7e22ce" stroke="#3b0764" stroke-width="3"/>
                <path d="M64 198 L74 190 L84 202 L94 192 L102 200 L102 206 L64 206 Z" fill="#7e22ce"/>
                <rect x="122" y="160" width="38" height="44" rx="8" fill="#7e22ce" stroke="#3b0764" stroke-width="3"/>
                <path d="M122 198 L132 190 L142 202 L152 192 L160 200 L160 206 L122 206 Z" fill="#7e22ce"/>
                <rect x="68" y="202" width="30" height="32" rx="10" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
                <rect x="126" y="202" width="30" height="32" rx="10" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
                <rect x="64" y="146" width="96" height="24" rx="8" fill="#7e22ce" stroke="#3b0764" stroke-width="3"/>
                <path d="M46 92 C48 76, 176 76, 178 92 L162 150 L62 150 Z" fill="#22c55e" stroke="#14532d" stroke-width="3.5"/>
                <path d="M66 104 Q88 116 110 104" stroke="#15803d" stroke-width="3.5" fill="none"/>
                <path d="M114 104 Q136 116 158 104" stroke="#15803d" stroke-width="3.5" fill="none"/>
                <line x1="112" y1="92" x2="112" y2="144" stroke="#15803d" stroke-width="3"/>
                <line x1="92" y1="122" x2="132" y2="122" stroke="#15803d" stroke-width="3"/>
                <line x1="94" y1="135" x2="130" y2="135" stroke="#15803d" stroke-width="3"/>
                <path d="M48 96 C16 102, 10 138, 28 156" stroke="#22c55e" stroke-width="28" stroke-linecap="round" fill="none"/>
                <circle cx="30" cy="158" r="18" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
                <path d="M176 96 C208 102, 214 138, 196 156" stroke="#22c55e" stroke-width="28" stroke-linecap="round" fill="none"/>
                <circle cx="194" cy="158" r="18" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
                <g transform="translate(32, -8)">
                    <path d="M44 45 C24 32, 16 55, 28 70 C20 78, 30 92, 44 85 Z" fill="#14532d" stroke="#052e16" stroke-width="2"/>
                    <path d="M116 45 C136 32, 144 55, 132 70 C140 78, 130 92, 116 85 Z" fill="#14532d" stroke="#052e16" stroke-width="2"/>
                    <path d="M44 58 C44 22, 116 22, 116 58 C116 86, 102 101, 80 101 C58 101, 44 86, 44 58 Z" fill="#22c55e" stroke="#14532d" stroke-width="3"/>
                    <path d="M52 48 L74 58" stroke="#052e16" stroke-width="5.5" stroke-linecap="round"/>
                    <path d="M108 48 L86 58" stroke="#052e16" stroke-width="5.5" stroke-linecap="round"/>
                    <circle cx="63" cy="64" r="4.5" fill="#fef08a"/>
                    <circle cx="97" cy="64" r="4.5" fill="#fef08a"/>
                    <rect x="62" y="78" width="36" height="13" rx="4" fill="#ffffff" stroke="#052e16" stroke-width="2.5"/>
                    <line x1="62" y1="84.5" x2="98" y2="84.5" stroke="#052e16" stroke-width="2"/>
                    <line x1="71" y1="78" x2="71" y2="91" stroke="#052e16" stroke-width="1.5"/>
                    <line x1="80" y1="78" x2="80" y2="91" stroke="#052e16" stroke-width="1.5"/>
                    <line x1="89" y1="78" x2="89" y2="91" stroke="#052e16" stroke-width="1.5"/>
                </g>
            </svg>
        `;
  }

  if (mode === 'bazooka') {
    return `
            <svg viewBox="0 0 240 230" width="100%" height="100%">
                <rect x="52" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <rect x="86" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <rect x="48" y="206" width="28" height="14" rx="6" fill="#334155"/>
                <rect x="84" y="206" width="28" height="14" rx="6" fill="#334155"/>
                <path d="M40 165 L45 106 L115 106 L120 165 Z" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <path d="M64 106 L80 132 L96 106 Z" fill="#1e293b"/>
                ${headSVG}
                <!-- Bazooka verde militar sobre el hombro apuntando al platillo -->
                <g transform="rotate(-18 110 105)">
                    <rect x="55" y="88" width="145" height="28" rx="8" fill="#4d7c0f" stroke="#1a2e05" stroke-width="3.5"/>
                    <rect x="46" y="84" width="16" height="36" rx="5" fill="#365314" stroke="#1a2e05" stroke-width="3"/>
                    <rect x="192" y="83" width="18" height="38" rx="5" fill="#365314" stroke="#1a2e05" stroke-width="3"/>
                    <!-- Punta del cohete asomando -->
                    <path d="M210 90 L228 102 L210 114 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
                    <rect x="112" y="114" width="14" height="22" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="150" y="114" width="14" height="20" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
                </g>
                <!-- Brazos sujetando el bazooka -->
                <path d="M52 118 L108 118" stroke="#d6c7b2" stroke-width="14" stroke-linecap="round"/>
                <circle cx="112" cy="118" r="8" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
                <path d="M114 114 L148 104" stroke="#d6c7b2" stroke-width="14" stroke-linecap="round"/>
                <circle cx="150" cy="104" r="8" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
            </svg>
        `;
  }

  if (mode === 'hose') {
    return `
            <svg viewBox="0 0 230 230" width="100%" height="100%">
                <rect x="52" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <rect x="86" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <rect x="48" y="206" width="28" height="14" rx="6" fill="#334155"/>
                <rect x="84" y="206" width="28" height="14" rx="6" fill="#334155"/>
                <path d="M40 165 L45 106 L115 106 L120 165 Z" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
                <path d="M64 106 L80 132 L96 106 Z" fill="#1e293b"/>
                <!-- Manguera flexible entrando desde atrás -->
                <path d="M10 212 C32 212, 34 150, 82 140 L152 118" fill="none" stroke="#2563eb" stroke-width="14" stroke-linecap="round"/>
                <path d="M10 212 C32 212, 34 150, 82 140 L152 118" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 10"/>
                <!-- Boquilla de bombero -->
                <g transform="rotate(-18 156 116)">
                    <rect x="148" y="106" width="38" height="20" rx="6" fill="#facc15" stroke="#1e293b" stroke-width="3"/>
                    <path d="M186 104 L204 109 L204 123 L186 128 Z" fill="#ef4444" stroke="#1e293b" stroke-width="3"/>
                </g>
                <!-- Brazos sujetando la manguera -->
                <path d="M46 118 L112 132" stroke="#d6c7b2" stroke-width="14" stroke-linecap="round"/>
                <circle cx="114" cy="132" r="8" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
                <path d="M114 114 L154 116" stroke="#d6c7b2" stroke-width="14" stroke-linecap="round"/>
                <circle cx="156" cy="116" r="8" fill="#f5c6a5" stroke="#c28b68" stroke-width="2"/>
                ${headSVG}
            </svg>
        `;
  }

  if (mode === 'tank') {
    return `
            <svg viewBox="0 0 320 220" width="100%" height="100%">
                <!-- Conductor asomando feliz por la escotilla del tanque -->
                <g transform="translate(88, -6) scale(0.72)">
                    ${headSVG}
                    <!-- Casco de tanquista -->
                    <path d="M42 48 C44 16, 116 16, 118 48 Z" fill="#3f6212" stroke="#1a2e05" stroke-width="3.5"/>
                    <rect x="52" y="34" width="22" height="12" rx="5" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
                    <rect x="86" y="34" width="22" height="12" rx="5" fill="#bae6fd" stroke="#1e293b" stroke-width="2.5"/>
                    <line x1="74" y1="40" x2="86" y2="40" stroke="#1e293b" stroke-width="3"/>
                </g>
                <!-- Cañón del tanque -->
                <g transform="rotate(-6 190 92)">
                    <rect x="190" y="82" width="118" height="20" rx="6" fill="#4d7c0f" stroke="#1a2e05" stroke-width="4"/>
                    <rect x="294" y="77" width="20" height="30" rx="5" fill="#365314" stroke="#1a2e05" stroke-width="4"/>
                </g>
                <!-- Torreta del tanque -->
                <path d="M92 114 C94 74, 198 74, 206 114 Z" fill="#65a30d" stroke="#1a2e05" stroke-width="4.5"/>
                <circle cx="150" cy="96" r="10" fill="#facc15" stroke="#1a2e05" stroke-width="3"/>
                <!-- Casco principal blindado -->
                <path d="M32 148 L56 112 L238 112 L262 148 Z" fill="#4d7c0f" stroke="#1a2e05" stroke-width="4.5"/>
                <rect x="44" y="128" width="204" height="12" rx="6" fill="#84cc16" opacity="0.6"/>
                <!-- Orugas y ruedas del tanque -->
                <rect x="22" y="146" width="250" height="58" rx="29" fill="#1e293b" stroke="#0f172a" stroke-width="5"/>
                <circle cx="58" cy="175" r="18" fill="#64748b" stroke="#0f172a" stroke-width="4"/>
                <circle cx="104" cy="175" r="18" fill="#64748b" stroke="#0f172a" stroke-width="4"/>
                <circle cx="150" cy="175" r="18" fill="#64748b" stroke="#0f172a" stroke-width="4"/>
                <circle cx="196" cy="175" r="18" fill="#64748b" stroke="#0f172a" stroke-width="4"/>
                <circle cx="238" cy="175" r="18" fill="#64748b" stroke="#0f172a" stroke-width="4"/>
            </svg>
        `;
  }

  return `
        <svg viewBox="0 0 210 230" width="100%" height="100%">
            <rect x="52" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
            <rect x="86" y="155" width="22" height="58" rx="8" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
            <rect x="48" y="206" width="28" height="14" rx="6" fill="#334155"/>
            <rect x="84" y="206" width="28" height="14" rx="6" fill="#334155"/>
            <path d="M40 165 L45 106 L115 106 L120 165 Z" fill="#d6c7b2" stroke="#8c7a62" stroke-width="3"/>
            <path d="M64 106 L80 132 L96 106 Z" fill="#1e293b"/>
            <path d="M114 116 L152 116" stroke="#d6c7b2" stroke-width="15" stroke-linecap="round"/>
            <circle cx="152" cy="116" r="8" fill="#1e293b"/>
            <circle cx="156" cy="116" r="8" fill="#f5c6a5"/>
            <rect x="156" y="102" width="38" height="16" rx="6" fill="#38bdf8" stroke="#0f172a" stroke-width="3"/>
            <rect x="158" y="114" width="12" height="16" rx="4" fill="#0284c7" stroke="#0f172a" stroke-width="2.5"/>
            <circle cx="195" cy="110" r="6" fill="#facc15"/>
            ${headSVG}
        </svg>
    `;
}

export function getMartianUfoSVG(): string {
  return `
        <svg viewBox="0 0 260 150" width="100%" height="100%" style="animation: ufoHover 1.4s infinite ease-in-out;">
            <!-- Cúpula transparente con marcianito verde dentro -->
            <ellipse cx="130" cy="60" rx="54" ry="42" fill="#bae6fd" fill-opacity="0.55" stroke="#0284c7" stroke-width="4"/>
            <!-- Marcianito verde dentro de la cabina -->
            <line x1="116" y1="36" x2="108" y2="20" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="108" cy="20" r="4.5" fill="#facc15"/>
            <line x1="144" y1="36" x2="152" y2="20" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="152" cy="20" r="4.5" fill="#facc15"/>
            <ellipse cx="130" cy="52" rx="26" ry="20" fill="#4ade80" stroke="#15803d" stroke-width="3"/>
            <ellipse cx="120" cy="51" rx="6.5" ry="9" fill="#0f172a" transform="rotate(-12 120 51)"/>
            <circle cx="122" cy="48" r="2.2" fill="#ffffff"/>
            <ellipse cx="140" cy="51" rx="6.5" ry="9" fill="#0f172a" transform="rotate(12 140 51)"/>
            <circle cx="138" cy="48" r="2.2" fill="#ffffff"/>
            <path d="M121 63 Q130 69 139 63" stroke="#14532d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <rect x="114" y="69" width="32" height="16" rx="8" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
            <!-- Reflejo de la cúpula -->
            <path d="M92 48 Q102 28 122 26" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.65"/>
            <!-- Cuerpo metálico del platillo -->
            <ellipse cx="130" cy="86" rx="116" ry="28" fill="#94a3b8" stroke="#1e293b" stroke-width="4.5"/>
            <ellipse cx="130" cy="96" rx="74" ry="14" fill="#475569" stroke="#1e293b" stroke-width="3"/>
            <!-- Luces de colores -->
            <circle cx="52" cy="86" r="8" fill="#facc15"/>
            <circle cx="92" cy="92" r="8" fill="#4ade80"/>
            <circle cx="130" cy="94" r="8" fill="#ef4444"/>
            <circle cx="168" cy="92" r="8" fill="#38bdf8"/>
            <circle cx="208" cy="86" r="8" fill="#f472b6"/>
            <!-- Cañón láser inferior -->
            <rect x="122" y="106" width="16" height="18" rx="4" fill="#334155" stroke="#0f172a" stroke-width="3"/>
            <circle cx="130" cy="126" r="6" fill="#ef4444"/>
        </svg>
    `;
}

export function getEnemySVG(type: EnemyType): string {
  if (type === 'troll') {
    return `
            <svg viewBox="0 0 260 320" width="100%" height="100%">
                <!-- Garrote gigante de madera -->
                <g transform="rotate(-18 52 150)">
                    <path d="M30 58 C18 76, 22 140, 38 185 L58 185 C68 140, 72 78, 56 56 Z" fill="#92400e" stroke="#451a03" stroke-width="5"/>
                    <circle cx="38" cy="88" r="6" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
                    <circle cx="52" cy="118" r="6" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
                </g>
                <!-- Piernas enormes -->
                <rect x="78" y="226" width="44" height="72" rx="14" fill="#6b8e6b" stroke="#2f4f2f" stroke-width="5"/>
                <rect x="140" y="226" width="44" height="72" rx="14" fill="#6b8e6b" stroke="#2f4f2f" stroke-width="5"/>
                <ellipse cx="96" cy="302" rx="28" ry="12" fill="#527352" stroke="#2f4f2f" stroke-width="4"/>
                <ellipse cx="162" cy="302" rx="28" ry="12" fill="#527352" stroke="#2f4f2f" stroke-width="4"/>
                <!-- Taparrabos de piel -->
                <path d="M72 204 L190 204 L196 246 L160 234 L132 248 L104 234 L66 246 Z" fill="#78350f" stroke="#451a03" stroke-width="4.5"/>
                <!-- Torso descomunal -->
                <path d="M56 116 C60 80, 202 80, 206 116 L192 212 L70 212 Z" fill="#7ba17b" stroke="#2f4f2f" stroke-width="5"/>
                <ellipse cx="131" cy="166" rx="44" ry="30" fill="#94b894" opacity="0.65"/>
                <!-- Brazos gruesos -->
                <path d="M62 126 C26 142, 24 180, 48 196" stroke="#7ba17b" stroke-width="32" stroke-linecap="round" fill="none"/>
                <circle cx="48" cy="196" r="20" fill="#6b8e6b" stroke="#2f4f2f" stroke-width="4"/>
                <path d="M200 126 C234 142, 236 184, 212 202" stroke="#7ba17b" stroke-width="32" stroke-linecap="round" fill="none"/>
                <circle cx="212" cy="202" r="20" fill="#6b8e6b" stroke="#2f4f2f" stroke-width="4"/>
                <!-- Cabeza gruñona de trol -->
                <ellipse cx="78" cy="72" rx="14" ry="10" fill="#6b8e6b" stroke="#2f4f2f" stroke-width="3.5"/>
                <ellipse cx="184" cy="72" rx="14" ry="10" fill="#6b8e6b" stroke="#2f4f2f" stroke-width="3.5"/>
                <path d="M84 56 C84 18, 178 18, 178 56 C178 96, 160 112, 131 112 C102 112, 84 96, 84 56 Z" fill="#7ba17b" stroke="#2f4f2f" stroke-width="4.5"/>
                <!-- Pelo alborotado -->
                <path d="M84 44 L96 14 L116 32 L134 10 L152 32 L170 16 L178 44 Z" fill="#3f2e21" stroke="#1e140c" stroke-width="3"/>
                <!-- Cejas furiosas -->
                <path d="M98 54 L124 62" stroke="#1e140c" stroke-width="6" stroke-linecap="round"/>
                <path d="M164 54 L138 62" stroke="#1e140c" stroke-width="6" stroke-linecap="round"/>
                <!-- Ojos amarillos -->
                <circle cx="112" cy="68" r="7" fill="#fef08a" stroke="#1e140c" stroke-width="2.5"/>
                <circle cx="112" cy="68" r="3" fill="#0f172a"/>
                <circle cx="150" cy="68" r="7" fill="#fef08a" stroke="#1e140c" stroke-width="2.5"/>
                <circle cx="150" cy="68" r="3" fill="#0f172a"/>
                <!-- Nariz grande y colmillos -->
                <ellipse cx="131" cy="78" rx="12" ry="8" fill="#527352" stroke="#2f4f2f" stroke-width="2.5"/>
                <path d="M104 94 Q131 86 158 94" stroke="#1e140c" stroke-width="4.5" fill="none" stroke-linecap="round"/>
                <path d="M110 94 L115 80 L121 92 Z" fill="#ffffff" stroke="#1e140c" stroke-width="2"/>
                <path d="M152 94 L147 80 L141 92 Z" fill="#ffffff" stroke="#1e140c" stroke-width="2"/>
            </svg>
        `;
  }

  if (type === 'alien') {
    return `
            <svg viewBox="0 0 120 180" width="100%" height="100%">
                <line x1="45" y1="30" x2="32" y2="10" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
                <circle cx="32" cy="10" r="6" fill="#facc15"/>
                <line x1="75" y1="30" x2="88" y2="10" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
                <circle cx="88" cy="10" r="6" fill="#facc15"/>
                <ellipse cx="60" cy="52" rx="34" ry="28" fill="#4ade80" stroke="#15803d" stroke-width="3"/>
                <ellipse cx="46" cy="52" rx="9" ry="13" fill="#0f172a" transform="rotate(-15 46 52)"/>
                <circle cx="48" cy="48" r="3" fill="#ffffff"/>
                <ellipse cx="74" cy="52" rx="9" ry="13" fill="#0f172a" transform="rotate(15 74 52)"/>
                <circle cx="72" cy="48" r="3" fill="#ffffff"/>
                <path d="M50 68 Q60 63 70 68" stroke="#15803d" stroke-width="3" fill="none"/>
                <rect x="42" y="80" width="36" height="54" rx="14" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
                <rect x="46" y="132" width="10" height="38" rx="5" fill="#16a34a"/>
                <rect x="64" y="132" width="10" height="38" rx="5" fill="#16a34a"/>
            </svg>
        `;
  }

  if (type === 'ninja') {
    return `
            <svg viewBox="0 0 120 180" width="100%" height="100%">
                <circle cx="60" cy="48" r="28" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
                <rect x="38" y="38" width="44" height="14" rx="6" fill="#fde68a"/>
                <path d="M42 42 L56 46 M78 42 L64 46" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="49" cy="46" r="3" fill="#0f172a"/>
                <circle cx="71" cy="46" r="3" fill="#0f172a"/>
                <rect x="33" y="28" width="54" height="7" rx="3" fill="#ef4444"/>
                <rect x="38" y="76" width="44" height="60" rx="12" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
                <rect x="38" y="112" width="44" height="8" fill="#ef4444"/>
                <rect x="42" y="134" width="14" height="40" rx="6" fill="#0f172a"/>
                <rect x="64" y="134" width="14" height="40" rx="6" fill="#0f172a"/>
                <line x1="20" y1="115" x2="85" y2="65" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
            </svg>
        `;
  }

  return `
        <svg viewBox="0 0 120 180" width="100%" height="100%" style="animation: zombieShamble 0.6s infinite ease-in-out;">
            <rect x="35" y="24" width="50" height="52" rx="16" fill="#84cc16" stroke="#3f6212" stroke-width="3"/>
            <circle cx="47" cy="46" r="7" fill="#fef08a" stroke="#3f6212" stroke-width="2"/>
            <circle cx="47" cy="46" r="2.5" fill="#0f172a"/>
            <circle cx="73" cy="46" r="9" fill="#fef08a" stroke="#3f6212" stroke-width="2"/>
            <circle cx="73" cy="46" r="3" fill="#0f172a"/>
            <path d="M46 64 Q60 58 74 64" stroke="#3f6212" stroke-width="3" fill="none"/>
            <rect x="38" y="76" width="44" height="62" rx="10" fill="#6366f1" stroke="#312e81" stroke-width="3"/>
            <path d="M42 92 L12 88" stroke="#84cc16" stroke-width="11" stroke-linecap="round"/>
            <path d="M78 96 L18 102" stroke="#84cc16" stroke-width="11" stroke-linecap="round"/>
            <rect x="42" y="136" width="14" height="38" rx="6" fill="#334155"/>
            <rect x="64" y="136" width="14" height="38" rx="6" fill="#334155"/>
        </svg>
    `;
}

export function getPassengerSVG(
  paletteIndex: number,
  isFullBody = false
): string {
  const p = PASSENGER_PALETTES[paletteIndex % PASSENGER_PALETTES.length];
  const viewBox = isFullBody ? '0 0 80 130' : '0 0 80 86';

  let hairExtra = '';
  if (p.style === 'pigtails') {
    hairExtra = `<circle cx="18" cy="34" r="9" fill="${p.hair}"/><circle cx="62" cy="34" r="9" fill="${p.hair}"/>`;
  } else if (p.style === 'spiky') {
    hairExtra = `<path d="M24 24 L30 10 L40 20 L48 8 L56 22" fill="${p.hair}"/>`;
  } else if (p.style === 'cap') {
    hairExtra = `<path d="M22 26 Q40 10 58 26 Z" fill="#ef4444"/><rect x="40" y="23" width="24" height="5" rx="2" fill="#dc2626"/>`;
  } else if (p.style === 'curly') {
    hairExtra = `<circle cx="24" cy="24" r="8" fill="${p.hair}"/><circle cx="40" cy="18" r="9" fill="${p.hair}"/><circle cx="56" cy="24" r="8" fill="${p.hair}"/>`;
  }

  const glasses =
    p.style === 'glasses'
      ? `<circle cx="33" cy="36" r="6" fill="none" stroke="#1e293b" stroke-width="2"/><circle cx="47" cy="36" r="6" fill="none" stroke="#1e293b" stroke-width="2"/><line x1="39" y1="36" x2="41" y2="36" stroke="#1e293b" stroke-width="2"/>`
      : '';

  const legs = isFullBody
    ? `<rect x="26" y="84" width="10" height="36" rx="5" fill="#1e3a8a"/><rect x="44" y="84" width="10" height="36" rx="5" fill="#1e3a8a"/><rect x="23" y="116" width="15" height="9" rx="4" fill="#334155"/><rect x="42" y="116" width="15" height="9" rx="4" fill="#334155"/>`
    : '';

  return `
        <svg viewBox="${viewBox}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            ${legs}
            <path d="M18 86 L22 60 C24 54, 56 54, 58 60 L62 86 Z" fill="${p.shirt}" stroke="#1e293b" stroke-width="2.5"/>
            ${hairExtra}
            <circle cx="40" cy="36" r="19" fill="${p.skin}" stroke="#1e293b" stroke-width="2.5"/>
            <path d="M21 32 C22 16, 58 16, 59 32 C52 24, 28 24, 21 32 Z" fill="${p.hair}"/>
            <circle cx="33" cy="36" r="2.6" fill="#1e293b"/>
            <circle cx="47" cy="36" r="2.6" fill="#1e293b"/>
            ${glasses}
            <path d="M33 44 Q40 51 47 44" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        </svg>
    `;
}
