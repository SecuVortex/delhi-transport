import React from 'react';

/**
 * MetroTransit Yellow Bus Brand Mark
 * Crisp DTC-inspired geometric bus emblem aligned to the 4px/8px grid.
 * - Static & razor-sharp by default in persistent UI chrome (Header / Sidebar)
 * - Supports bounded `animated={true}` mode for AppLoader splash screen
 * - Respects `prefers-reduced-motion: reduce`
 */
export function RunningBusLogo({ size = 24, animated = false, className = '' }) {
  const height = size;
  const width = typeof size === 'number' ? Math.round(size * 1.375) : size;

  return (
    <div
      className={`running-bus-wrapper ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 0,
        verticalAlign: 'middle',
        flexShrink: 0,
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        overflow: 'hidden'
      }}
      aria-label="MetroTransit Yellow Bus Logo"
      role="img"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 44 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', overflow: 'hidden' }}
      >
        <defs>
          <clipPath id="bus-road-clip">
            <rect x="2" y="28" width="40" height="4" />
          </clipPath>
          <style>{`
            @keyframes busCruiseBounce {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-0.8px); }
            }
            @keyframes roadTrackSlide {
              0% { transform: translateX(0); }
              100% { transform: translateX(-14px); }
            }

            .bus-cruise-body {
              animation: ${animated ? 'busCruiseBounce 0.5s ease-in-out infinite' : 'none'};
              transform-origin: center bottom;
            }
            .bus-cruise-road {
              animation: ${animated ? 'roadTrackSlide 0.45s linear infinite' : 'none'};
            }

            @media (prefers-reduced-motion: reduce) {
              .bus-cruise-body,
              .bus-cruise-road {
                animation: none !important;
              }
            }
          `}</style>
        </defs>

        {/* Bounded road speed track (only shown when animated on splash loader) */}
        {animated && (
          <g clipPath="url(#bus-road-clip)">
            <g className="bus-cruise-road" opacity="0.4">
              <line x1="2" y1="30" x2="10" y2="30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="16" y1="30" x2="24" y2="30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="30" y1="30" x2="38" y2="30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="44" y1="30" x2="52" y2="30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* Crisp Bus Silhouette */}
        <g className="bus-cruise-body">
          {/* Main Bus Chassis */}
          <rect x="2" y="4" width="40" height="19" rx="4.5" fill="#FACC15" />

          {/* Upper Roof Band */}
          <path d="M2 8.5C2 6.01472 4.01472 4 6.5 4H37.5C39.9853 4 42 6.01472 42 8.5V9.5H2V8.5Z" fill="#CA8A04" />

          {/* Lower Accent Stripe */}
          <rect x="2" y="19.5" width="40" height="2.2" fill="#EAB308" />

          {/* Panoramic Passenger Windows & Front Windshield */}
          <rect x="5.5" y="10.5" width="6.5" height="6.5" rx="1.4" fill="#18181B" />
          <rect x="14" y="10.5" width="6.5" height="6.5" rx="1.4" fill="#18181B" />
          <rect x="22.5" y="10.5" width="6.5" height="6.5" rx="1.4" fill="#18181B" />
          <path d="M31 10.5H38C39.3807 10.5 40.5 11.6193 40.5 13V17H31V10.5Z" fill="#18181B" />

          {/* Route Header Visor */}
          <rect x="31" y="5.8" width="7" height="1.8" rx="0.8" fill="#18181B" />

          {/* Headlight & Taillight */}
          <circle cx="40" cy="18.6" r="1.4" fill="#FEF9C3" />
          <rect x="2" y="17.2" width="1.6" height="2.8" rx="0.6" fill="#EF4444" />

          {/* Wheel Arches */}
          <path d="M7.5 23C7.5 20.5147 9.51472 18.5 12 18.5C14.4853 18.5 16.5 20.5147 16.5 23H7.5Z" fill="#CA8A04" />
          <path d="M27.5 23C27.5 20.5147 29.5147 18.5 32 18.5C34.4853 18.5 36.5 20.5147 36.5 23H27.5Z" fill="#CA8A04" />

          {/* Clean Dual Wheels (sharp hub contrast at small & large scales) */}
          <circle cx="12" cy="23.5" r="4" fill="#18181B" />
          <circle cx="12" cy="23.5" r="1.7" fill="#E4E4E7" />

          <circle cx="32" cy="23.5" r="4" fill="#18181B" />
          <circle cx="32" cy="23.5" r="1.7" fill="#E4E4E7" />
        </g>
      </svg>
    </div>
  );
}
