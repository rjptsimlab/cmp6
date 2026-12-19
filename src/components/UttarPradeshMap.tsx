interface UttarPradeshMapProps {
  className?: string;
  tone?: 'light' | 'dark';
}

/**
 * Restrained architectural cartography of Uttar Pradesh with subtle coordinate
 * registration lines and a quiet Lucknow regional marker.
 */
export function UttarPradeshMap({ className = 'w-full', tone = 'light' }: UttarPradeshMapProps) {
  const strokeColor = tone === 'dark' ? '#D9CBB9' : '#252B3A';
  const fillColor = tone === 'dark' ? 'rgba(217, 203, 185, 0.08)' : 'rgba(217, 203, 185, 0.24)';
  const gridColor = tone === 'dark' ? 'rgba(247, 244, 238, 0.08)' : 'rgba(37, 43, 58, 0.08)';
  const labelColor = tone === 'dark' ? '#D9CBB9' : '#5D5C5A';
  const markerRing = tone === 'dark' ? '#B87955' : '#B87955';

  return (
    <figure className={`m-0 ${className}`}>
      <svg
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Abstract architectural map outline of Uttar Pradesh, India, highlighting the regional origin in Lucknow"
      >
        {/* Architectural registration grid */}
        <line x1="20" y1="60" x2="440" y2="60" stroke={gridColor} strokeWidth="0.75" />
        <line x1="20" y1="140" x2="440" y2="140" stroke={gridColor} strokeWidth="0.75" />
        <line x1="20" y1="220" x2="440" y2="220" stroke={gridColor} strokeWidth="0.75" />
        <line x1="20" y1="300" x2="440" y2="300" stroke={gridColor} strokeWidth="0.75" />
        <line x1="90" y1="20" x2="90" y2="340" stroke={gridColor} strokeWidth="0.75" />
        <line x1="190" y1="20" x2="190" y2="340" stroke={gridColor} strokeWidth="0.75" />
        <line x1="290" y1="20" x2="290" y2="340" stroke={gridColor} strokeWidth="0.75" />
        <line x1="390" y1="20" x2="390" y2="340" stroke={gridColor} strokeWidth="0.75" />

        {/* Subtle geometric silhouette of Uttar Pradesh */}
        <path
          d="M114 34 L132 42 L144 58 L160 60 L176 74 L188 86 L206 94 L224 102 L242 114 L268 122 L292 128 L314 136 L336 144 L356 152 L374 166 L388 182 L404 188 L412 204 L402 220 L386 226 L378 242 L392 260 L384 282 L364 294 L352 276 L334 268 L314 274 L298 264 L276 266 L260 278 L238 274 L222 258 L204 268 L186 278 L174 296 L158 312 L144 300 L146 278 L134 262 L116 254 L106 236 L116 222 L100 206 L82 198 L66 184 L58 166 L68 148 L80 130 L88 106 L94 82 L100 58 Z"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />

        {/* Fine diagonal connection line from Lucknow to wider digital axis */}
        <line x1="256" y1="184" x2="112" y2="122" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.9" strokeDasharray="3 4" />
        <line x1="256" y1="184" x2="366" y2="210" stroke={strokeColor} strokeOpacity="0.22" strokeWidth="0.9" strokeDasharray="3 4" />
        <line x1="256" y1="184" x2="328" y2="148" stroke={strokeColor} strokeOpacity="0.18" strokeWidth="0.9" strokeDasharray="3 4" />

        {/* Subtle regional reference point — Lucknow */}
        <circle cx="256" cy="184" r="14" stroke={markerRing} strokeWidth="0.9" strokeOpacity="0.55" />
        <circle cx="256" cy="184" r="4.5" fill={markerRing} />

        {/* Clean architectural labels */}
        <line x1="270" y1="184" x2="310" y2="184" stroke={markerRing} strokeWidth="0.9" />
        <text
          x="316"
          y="181"
          fill={tone === 'dark' ? '#F7F4EE' : '#252B3A'}
          fontSize="11"
          fontWeight="600"
          fontFamily="Manrope, sans-serif"
          letterSpacing="0.02em"
        >
          Lucknow
        </text>
        <text
          x="316"
          y="196"
          fill={labelColor}
          fontSize="9.5"
          fontFamily="Manrope, sans-serif"
          letterSpacing="0.02em"
        >
          26.85° N, 80.95° E
        </text>

        {/* Quiet caption inside grid corner */}
        <text
          x="24"
          y="334"
          fill={labelColor}
          fontSize="9.5"
          fontFamily="Manrope, sans-serif"
          letterSpacing="0.04em"
        >
          Uttar Pradesh · India
        </text>
      </svg>
    </figure>
  );
}
