/**
 * Lightweight SVG + CSS sculptural fallback rendered while 3D Suspense loads
 * or when WebGL is unavailable, disabled, or loses GPU context.
 */
export function SceneFallback({ label = 'Crimson Noir Sculptural Study' }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative flex h-full w-full items-center justify-center select-none"
    >
      {/* Controlled cherry-red studio halo */}
      <div
        aria-hidden="true"
        className="absolute h-64 w-64 rounded-full opacity-55 sm:h-80 sm:w-80"
        style={{
          background:
            'radial-gradient(circle at center, rgba(210, 4, 45, 0.28) 0%, rgba(144, 0, 31, 0.1) 46%, transparent 72%)',
        }}
      />

      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="relative z-10 h-[78%] w-[78%] max-h-[380px] max-w-[380px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cnRibbonA" x1="60" y1="60" x2="340" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3658" />
            <stop offset="45%" stopColor="#D2042D" />
            <stop offset="100%" stopColor="#4A0010" />
          </linearGradient>
          <linearGradient id="cnRibbonB" x1="340" y1="60" x2="60" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A1A1AA" />
            <stop offset="50%" stopColor="#292929" />
            <stop offset="100%" stopColor="#90001F" />
          </linearGradient>
        </defs>

        {/* Outer orbital ring */}
        <ellipse
          cx="200"
          cy="200"
          rx="156"
          ry="72"
          transform="rotate(-24 200 200)"
          stroke="#333333"
          strokeWidth="2.5"
        />

        {/* Intertwined cherry-red metallic ribbon */}
        <path
          d="M112 142 C158 68, 286 78, 304 168 C322 256, 212 328, 128 282 C54 242, 74 134, 174 114 C264 96, 318 198, 256 268 C202 328, 96 294, 96 208"
          stroke="url(#cnRibbonA)"
          strokeWidth="22"
          strokeLinecap="round"
        />

        {/* Secondary metallic contour */}
        <ellipse
          cx="200"
          cy="200"
          rx="130"
          ry="60"
          transform="rotate(34 200 200)"
          stroke="url(#cnRibbonB)"
          strokeWidth="2"
        />

        {/* Polished obsidian core */}
        <circle cx="200" cy="200" r="30" fill="#0B0B0B" stroke="#D2042D" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
