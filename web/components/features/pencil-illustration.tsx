export function PencilIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 700 120"
      className={className}
      role="img"
      aria-label="Eracil stylus: eraser cap, ferrule, hexagonal yellow body, wood taper, and graphite nib"
    >
      <defs>
        <linearGradient id="p-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD34D" />
          <stop offset="0.45" stopColor="#F5B800" />
          <stop offset="1" stopColor="#C99400" />
        </linearGradient>
        <linearGradient id="p-eraser" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F79AA0" />
          <stop offset="1" stopColor="#D96A72" />
        </linearGradient>
        <linearGradient id="p-ferrule" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8E8E8" />
          <stop offset="0.5" stopColor="#B8B8B8" />
          <stop offset="1" stopColor="#8A8A8A" />
        </linearGradient>
        <linearGradient id="p-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2DDB8" />
          <stop offset="1" stopColor="#D9BC8C" />
        </linearGradient>
      </defs>
      {/* eraser cap */}
      <rect x="10" y="32" width="48" height="56" rx="14" fill="url(#p-eraser)" />
      {/* ferrule */}
      <rect x="58" y="30" width="42" height="60" fill="url(#p-ferrule)" />
      <line x1="68" y1="30" x2="68" y2="90" stroke="#999" strokeWidth="2" />
      <line x1="81" y1="30" x2="81" y2="90" stroke="#999" strokeWidth="2" />
      <line x1="94" y1="30" x2="94" y2="90" stroke="#999" strokeWidth="2" />
      {/* hex body */}
      <rect x="100" y="30" width="440" height="60" fill="url(#p-body)" />
      <line x1="100" y1="50" x2="540" y2="50" stroke="#B58900" strokeWidth="1.5" opacity="0.6" />
      <line x1="100" y1="70" x2="540" y2="70" stroke="#B58900" strokeWidth="1.5" opacity="0.6" />
      <text
        x="320"
        y="66"
        textAnchor="middle"
        fontSize="15"
        letterSpacing="5"
        fill="#7A5C00"
        fontWeight="bold"
        fontFamily="var(--font-geist-mono), monospace"
      >
        ERACIL
      </text>
      {/* wood taper */}
      <polygon points="540,30 612,48 612,72 540,90" fill="url(#p-wood)" />
      {/* graphite nib */}
      <polygon points="612,48 645,60 612,72" fill="#3A3A3A" />
    </svg>
  );
}
