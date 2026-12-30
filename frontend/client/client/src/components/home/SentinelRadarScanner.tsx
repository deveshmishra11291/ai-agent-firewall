import React from 'react';

const RADAR_AGENTS = [
  { angle: 0, src: '/images/radar/agent-1.png', delay: '0s', alt: 'Agent 1' },
  { angle: 60, src: '/images/radar/agent-2.png', delay: '0.4s', alt: 'Agent 2' },
  { angle: 120, src: '/images/radar/agent-3.png', delay: '0.8s', alt: 'Agent 3' },
  { angle: 180, src: '/images/radar/agent-4.png', delay: '1.2s', alt: 'Agent 4' },
  { angle: 240, src: '/images/radar/agent-5.png', delay: '1.6s', alt: 'Agent 5' },
  { angle: 300, src: '/images/radar/agent-6.png', delay: '2.0s', alt: 'Agent 6' },
];

export const SentinelRadarScanner: React.FC = () => {
  return (
    <div className="relative w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[520px] xl:max-w-[560px] aspect-square flex items-center justify-center select-none group contain-paint">
      {/* Background Blueprint Grid & Circuits */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 1200"
        aria-hidden="true"
      >
        <defs>
          <pattern id="g1" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40,0 H0 V40" fill="none" stroke="#D5E1EC" strokeWidth="1" />
          </pattern>
          <pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse">
            <path d="M200,0 H0 V200" fill="none" stroke="#C3D3E2" strokeWidth="1.5" />
          </pattern>
          <radialGradient id="fade" cx="600" cy="600" r="640" gradientUnits="userSpaceOnUse">
            <stop offset="0.3" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </radialGradient>
          <mask id="gm">
            <rect width="1200" height="1200" fill="url(#fade)" />
          </mask>
        </defs>
        <g mask="url(#gm)">
          <rect width="1200" height="1200" fill="url(#g1)" />
          <rect width="1200" height="1200" fill="url(#g2)" />
        </g>
        <g fill="none" stroke="#B9CCDD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0,180 H150 L210,120 H330" />
          <path d="M0,260 H90 L150,320 H240" />
          <path d="M1200,220 H1050 L990,160 H880" />
          <path d="M1200,300 H1110 L1050,360 H960" />
          <path d="M0,960 H140 L200,1020 H340" />
          <path d="M0,1040 H100 L160,980 H260" />
          <path d="M1200,940 H1060 L1000,1000 H870" />
          <path d="M1200,1030 H1100 L1040,970 H940" />
          <circle cx="600" cy="600" r="330" strokeDasharray="2 8" opacity="0.8" />
          <circle cx="600" cy="600" r="450" opacity="0.5" />
          <circle cx="600" cy="600" r="560" opacity="0.35" />
        </g>
        <g fill="#FFFFFF" stroke="#FF6A13" strokeWidth="2.5">
          <circle cx="330" cy="120" r="6" />
          <circle cx="240" cy="320" r="6" />
          <circle cx="880" cy="160" r="6" />
          <circle cx="960" cy="360" r="6" />
          <circle cx="340" cy="1020" r="6" />
          <circle cx="260" cy="980" r="6" />
          <circle cx="870" cy="1000" r="6" />
          <circle cx="940" cy="970" r="6" />
        </g>
      </svg>

      {/* Main Radar Scanning Aperture (GPU-composited CSS animations instead of SMIL relayouts / feGaussianBlur) */}
      <svg
        className="relative w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        viewBox="-340 -340 680 680"
        role="img"
        aria-label="ai-agent-firewall emblem: a camera-lens style eye with viewfinder corners inside a rotating ring of AI agent logos"
      >
        <defs>
          <radialGradient id="iris" cx="-12" cy="-12" r="72" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFA03A" />
            <stop offset="0.5" stopColor="#EC6E0C" />
            <stop offset="1" stopColor="#6E2A00" />
          </radialGradient>
          <linearGradient id="sweepFill" x1="215" y1="0" x2="130" y2="-170" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FF6A13" stopOpacity="0.38" />
            <stop offset="1" stopColor="#FF6A13" stopOpacity="0" />
          </linearGradient>
          <clipPath id="bc">
            <circle r="32" />
          </clipPath>
        </defs>

        {/* Viewfinder corners */}
        <g fill="none" stroke="#111111" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path transform="rotate(0)" d="M-300,-230 V-300 H-230" />
          <path transform="rotate(90)" d="M-300,-230 V-300 H-230" />
          <path transform="rotate(180)" d="M-300,-230 V-300 H-230" />
          <path transform="rotate(270)" d="M-300,-230 V-300 H-230" />
        </g>

        {/* Rotating outer ring & agent badges */}
        <g className="radar-spin-ccw">
          <circle r="215" fill="none" stroke="#FF6A13" strokeWidth="3" strokeDasharray="12 7" strokeLinecap="round" />
          <g transform="rotate(30)">
            <circle cx="0" cy="-215" r="7" fill="#FF6A13" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
          <g transform="rotate(150)">
            <circle cx="0" cy="-215" r="7" fill="#FF6A13" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
          <g transform="rotate(270)">
            <circle cx="0" cy="-215" r="7" fill="#FF6A13" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>

          {RADAR_AGENTS.map((agent) => (
            <g key={agent.angle} transform={`rotate(${agent.angle}) translate(0 -177.25)`}>
              <g transform={`rotate(${-agent.angle})`}>
                <g className="radar-spin-cw">
                  {/* GPU-composited ping ring */}
                  <circle
                    r="36"
                    fill="none"
                    stroke="#FF6A13"
                    strokeWidth="2.5"
                    className="radar-ping"
                    style={{ animationDelay: agent.delay }}
                  />
                  {/* Main white badge */}
                  <circle r="36" fill="#FFFFFF" stroke="#FF6A13" strokeWidth="3.5" />
                  {/* Agent Logo */}
                  <image
                    href={agent.src}
                    x="-32"
                    y="-32"
                    width="64"
                    height="64"
                    clipPath="url(#bc)"
                    preserveAspectRatio="xMidYMid slice"
                    className="radar-logo-pulse"
                    style={{ animationDelay: agent.delay }}
                  />
                </g>
              </g>
            </g>
          ))}
        </g>

        {/* Rotating sweep beam (soft under-stroke replaces expensive feGaussianBlur) */}
        <g className="radar-sweep">
          <path d="M0,0 L217,0 A217,217 0 0 0 153.5,-153.5 Z" fill="url(#sweepFill)" />
          <path d="M0,0 L217,0" stroke="#FF6A13" strokeOpacity="0.28" strokeWidth="8" strokeLinecap="round" />
          <path d="M0,0 L217,0" stroke="#FF6A13" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="217" cy="0" r="5" fill="#FFFFFF" stroke="#FF6A13" strokeWidth="3" />
        </g>

        {/* Center Aperture Eye Emblem */}
        <g transform="scale(0.56)">
          <g fill="none" stroke="#111111" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-196,-194 H-83 M-196,-194 V-83" />
            <path d="M197,197 H84 M197,197 V86" />
          </g>
          <g fill="none" stroke="#FF7A1A" strokeWidth="8" strokeLinecap="round">
            <path d="M-105.9,-135.5 A172,172 0 0 1 41.6,-166.9" />
            <path d="M103.5,-137.4 A172,172 0 0 1 169.4,-29.9" />
            <path d="M158.3,67.2 A172,172 0 0 1 53.2,163.6" />
            <path d="M21.0,170.7 A172,172 0 0 1 -110.6,131.8" />
            <path d="M-161.6,58.8 A172,172 0 0 1 -151.9,-80.7" />
          </g>
          <circle cx="121.6" cy="-121.6" r="9" fill="#FF7A1A" stroke="none" />
          <circle cx="-110.6" cy="131.8" r="11" fill="#FF7A1A" stroke="none" />
          <circle r="148" fill="#121212" stroke="#FF7A1A" strokeWidth="3" />
          <circle r="120" fill="none" stroke="#7A4A2A" strokeWidth="2.5" />
          <circle r="82" fill="#161616" stroke="#FF7A1A" strokeWidth="9" />
          <circle r="62" fill="url(#iris)" />
          <circle cx="-1" cy="2" r="22" fill="#0B0B0B" />
          <circle cx="-17" cy="-19" r="8" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
};
