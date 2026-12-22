interface MonogramLogoProps {
  className?: string;
  strokeColor?: string;
  animated?: boolean;
}

export function MonogramLogo({
  className = 'w-9 h-9',
  strokeColor = '#C6A477',
  animated = false,
}: MonogramLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural Outer Frame inspired by floor plan */}
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeOpacity="0.55"
        style={
          animated
            ? {
                strokeDasharray: 208,
                strokeDashoffset: 208,
                animation: 'drawLine 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }
            : undefined
        }
      />
      {/* Subtle floor-plan notch lines */}
      <path
        d="M6 20H14M50 44H58M32 6V12M32 52V58"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      {/* Architectural Geometric V Monogram */}
      <path
        d="M18 17L32 47L46 17"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="square"
        style={
          animated
            ? {
                strokeDasharray: 90,
                strokeDashoffset: 90,
                animation: 'drawLine 0.8s 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }
            : undefined
        }
      />
      {/* Inner recessed plan line creating depth */}
      <path
        d="M23.5 17L32 35.5L40.5 17"
        stroke="#F5F1E8"
        strokeWidth="0.9"
        strokeOpacity="0.7"
        style={
          animated
            ? {
                strokeDasharray: 60,
                strokeDashoffset: 60,
                animation: 'drawLine 0.65s 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }
            : undefined
        }
      />
    </svg>
  );
}
