import React from 'react';

interface WaveLayerProps {
  fill: string;
  opacity: number;
  className: string;
  delay?: string;
}

const WaveLayer: React.FC<WaveLayerProps> = ({ fill, opacity, className, delay }) => (
  <div
    className={`absolute bottom-0 left-0 w-[200%] ${className}`}
    style={delay ? { animationDelay: delay } : undefined}
  >
    <svg viewBox="0 0 2880 320" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
      <path
        d="M0,180 Q180,122 360,180 T720,180 T1080,180 T1440,180 T1800,180 T2160,180 T2520,180 T2880,180 V320 H0 Z"
        fill={fill}
        opacity={opacity}
      />
      <path
        d="M0,180 Q180,122 360,180 T720,180 T1080,180 T1440,180 T1800,180 T2160,180 T2520,180 T2880,180"
        fill="none"
        stroke="#F7EEDB"
        strokeWidth="2"
        opacity={opacity * 0.55}
      />
    </svg>
  </div>
);

interface OceanBackdropProps {
  variant?: 'intro' | 'main';
}

/**
 * Animated sea + sky, built entirely from gradients and SVG so no
 * video or external artwork is required.
 */
export const OceanBackdrop: React.FC<OceanBackdropProps> = ({ variant = 'main' }) => {
  const isIntro = variant === 'intro';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Sky */}
      <div
        className="absolute inset-0"
        style={{
          background: isIntro
            ? 'linear-gradient(180deg, #0B2545 0%, #134074 38%, #1B6CA8 62%, #071A2F 100%)'
            : 'linear-gradient(180deg, #071A2F 0%, #0B2545 46%, #134074 74%, #071A2F 100%)'
        }}
      />

      {/* Low sun */}
      <div
        className="absolute -right-28 top-[4%] h-[30rem] w-[30rem] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(245,211,90,0.32) 0%, rgba(231,179,60,0.13) 40%, rgba(231,179,60,0) 68%)'
        }}
      />

      {/* Clouds */}
      <div className="absolute top-[13%] animate-cloud" style={{ animationDuration: '120s' }}>
        <div className="relative h-10 w-48 opacity-40">
          <div className="absolute inset-x-0 bottom-0 h-5 rounded-full bg-paper/30 blur-[1px]" />
          <div className="absolute left-8 top-0 h-11 w-28 rounded-full bg-paper/25 blur-[1px]" />
          <div className="absolute right-2 top-3 h-8 w-20 rounded-full bg-paper/20 blur-[1px]" />
        </div>
      </div>
      <div
        className="absolute top-[26%] animate-cloud opacity-70"
        style={{ animationDuration: '170s', animationDelay: '-60s' }}
      >
        <div className="relative h-8 w-36 opacity-30">
          <div className="absolute inset-x-0 bottom-0 h-4 rounded-full bg-paper/30 blur-[1px]" />
          <div className="absolute left-6 top-0 h-9 w-20 rounded-full bg-paper/25 blur-[1px]" />
        </div>
      </div>

      {/* Gulls */}
      <svg
        className="absolute left-[18%] top-[30%] h-5 w-8 animate-gull text-paper/50"
        viewBox="0 0 32 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M1 8c4-5 7-5 10 0 3-5 6-5 10 0" />
      </svg>
      <svg
        className="absolute left-[62%] top-[22%] h-4 w-7 animate-gull text-paper/40"
        style={{ animationDelay: '-3s', animationDuration: '11s' }}
        viewBox="0 0 32 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M1 8c4-5 7-5 10 0 3-5 6-5 10 0" />
      </svg>

      {/* Floating ink motes */}
      <span className="absolute left-[12%] top-[38%] h-2 w-2 rotate-12 bg-paper/40 animate-ink-float" />
      <span
        className="absolute left-[74%] top-[56%] h-1.5 w-4 -rotate-12 bg-straw/40 animate-ink-float"
        style={{ animationDelay: '-2.5s' }}
      />
      <span
        className="absolute left-[46%] top-[18%] h-1 w-3 rotate-45 bg-paper/30 animate-ink-float"
        style={{ animationDelay: '-5s' }}
      />

      {/* Waves */}
      <div className="absolute inset-x-0 bottom-0 h-[46%] sm:h-[42%]">
        <WaveLayer fill="#134074" opacity={0.85} className="h-full animate-wave-slow" />
        <WaveLayer fill="#1B6CA8" opacity={0.6} className="h-[74%] animate-wave-mid" delay="-4s" />
        <WaveLayer fill="#0B2545" opacity={0.95} className="h-[52%] animate-wave-fast" />
      </div>
    </div>
  );
};

/**
 * Compact sea scene used as the wanted-poster portrait. Renders behind the
 * ocean clip so the frame never falls back to a black rectangle.
 */
export const SeaWaves: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #0B2545 0%, #134074 34%, #1B6CA8 68%, #071A2F 100%)'
      }}
    />

    {/* Low sun glare */}
    <div
      className="absolute -right-8 -top-8 h-32 w-32 rounded-full"
      style={{
        background:
          'radial-gradient(circle, rgba(245,211,90,0.55) 0%, rgba(231,179,60,0.16) 42%, rgba(231,179,60,0) 70%)'
      }}
    />

    {/* Horizon line */}
    <div className="absolute inset-x-0 top-[54%] h-px bg-paper/25" />

    {/* Clouds */}
    <div className="absolute left-[12%] top-[16%] h-3 w-20 rounded-full bg-paper/20 blur-[1px]" />
    <div className="absolute left-[46%] top-[9%] h-2.5 w-14 rounded-full bg-paper/15 blur-[1px]" />

    {/* Gulls */}
    <svg
      className="absolute left-[62%] top-[24%] h-3 w-5 animate-gull text-paper/60"
      viewBox="0 0 32 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M1 8c4-5 7-5 10 0 3-5 6-5 10 0" />
    </svg>

    <div className="absolute inset-x-0 bottom-0 h-[58%]">
      <WaveLayer fill="#134074" opacity={0.9} className="h-full animate-wave-slow" />
      <WaveLayer fill="#1B6CA8" opacity={0.65} className="h-[72%] animate-wave-mid" delay="-3s" />
      <WaveLayer fill="#0B2545" opacity={0.95} className="h-[46%] animate-wave-fast" />
    </div>
  </div>
);

export default OceanBackdrop;
