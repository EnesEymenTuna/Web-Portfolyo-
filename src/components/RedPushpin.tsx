export function RedPushpin() {
  return (
    <svg
      width="56"
      height="58"
      viewBox="0 0 56 58"
      fill="none"
      className="pointer-events-none select-none overflow-visible"
      aria-hidden="true"
    >
      <defs>
        {/* Metallic steel needle gradient */}
        <linearGradient id="pin-needle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="45%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        {/* 3D red plastic barrel shading */}
        <linearGradient id="pin-red-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="38%" stopColor="#DC2626" />
          <stop offset="82%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>

        {/* 3D glossy top cap radial gradient */}
        <radialGradient id="pin-red-cap" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FCA5A5" />
          <stop offset="32%" stopColor="#EF4444" />
          <stop offset="75%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>

        {/* Rim / collar gradient */}
        <linearGradient id="pin-red-collar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="55%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>
      </defs>

      {/* Soft angled cast shadow falling on the paper to the bottom-right */}
      <path
        d="M21 48L46 39C50.5 37.5 52.5 34.5 50 32.2C47.8 30.2 43.2 31.2 39.5 33.4L20.5 46.8Z"
        fill="#0F172A"
        opacity="0.22"
      />
      <ellipse cx="20.5" cy="48.5" rx="3.4" ry="1.8" fill="#0F172A" opacity="0.32" />

      {/* Tiny dark pinhole where steel needle pierces the paper */}
      <circle cx="20.2" cy="48" r="1.8" fill="#1E232A" opacity="0.72" />

      {/* 3D side-angled pushpin assembly tilted ~46deg clockwise */}
      <g transform="translate(20.2 47.6) rotate(46)">
        {/* Steel needle entering the paper */}
        <path
          d="M-1.15 -14L1.15 -14L0.45 -0.4C0.35 0.3 -0.35 0.3 -0.45 -0.4Z"
          fill="url(#pin-needle)"
          stroke="#475569"
          strokeWidth="0.45"
        />

        {/* Lower circular red flange / collar (viewed from the side-angle) */}
        <ellipse
          cx="0"
          cy="-14.5"
          rx="9.5"
          ry="4.2"
          fill="url(#pin-red-collar)"
          stroke="#7F1D1D"
          strokeWidth="0.7"
        />
        {/* Subtle highlight along collar edge */}
        <path
          d="M-7.2 -15.5C-4.5 -17.3 1.5 -17.6 5.8 -16.1"
          stroke="#FCA5A5"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Tapered cylindrical plastic stem / waist */}
        <path
          d="M-5.2 -15.6C-4.2 -21 -4.4 -26.5 -6.2 -31.5L6.2 -31.5C4.4 -26.5 4.2 -21 5.2 -15.6C2.2 -14.2 -2.2 -14.2 -5.2 -15.6Z"
          fill="url(#pin-red-body)"
          stroke="#7F1D1D"
          strokeWidth="0.65"
        />
        {/* Glossy vertical sheen on plastic stem */}
        <path
          d="M-2.8 -16.8C-2.2 -21.2 -2.3 -25.8 -3.3 -30"
          stroke="#FEE2E2"
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Top 3D domed red head */}
        <path
          d="M-10.5 -32C-10.5 -35.8 -5.8 -38.5 0 -38.5C5.8 -38.5 10.5 -35.8 10.5 -32C10.5 -28.6 5.8 -26.4 0 -26.4C-5.8 -26.4 -10.5 -28.6 -10.5 -32Z"
          fill="url(#pin-red-cap)"
          stroke="#7F1D1D"
          strokeWidth="0.75"
        />
        {/* Upper rim lip for clear 3D side perspective */}
        <ellipse
          cx="0"
          cy="-33.2"
          rx="10"
          ry="4.2"
          fill="url(#pin-red-cap)"
          stroke="#991B1B"
          strokeWidth="0.6"
        />
        {/* Specular glossy light reflection on top dome */}
        <ellipse
          cx="-3.4"
          cy="-34.4"
          rx="3.4"
          ry="1.35"
          transform="rotate(-12 -3.4 -34.4)"
          fill="#FFFFFF"
          opacity="0.58"
        />
      </g>
    </svg>
  );
}
