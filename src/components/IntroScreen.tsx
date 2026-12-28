import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { OceanBackdrop } from './ui/OceanBackdrop';
import { JollyRoger } from './ui/JollyRoger';

interface IntroScreenProps {
  onStart: () => void;
  /** Retained for API compatibility — the intro now paints its own ocean. */
  videoSrc?: string;
}

const RIBBONS = [
  {
    label: 'PRESS',
    surface: 'parchment text-ink',
    rotate: '-2deg',
    offset: 'ml-0',
    delay: 0.15
  },
  {
    label: 'ANY',
    surface: 'parchment-crimson text-paper-light',
    rotate: '1.2deg',
    offset: 'ml-6 sm:ml-10',
    delay: 0.28
  },
  {
    label: 'BUTTON',
    surface: 'parchment text-ink',
    rotate: '-1deg',
    offset: 'ml-12 sm:ml-20',
    delay: 0.41
  }
];

export const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'Escape'].includes(event.key)) return;
      onStart();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStart]);

  return (
    <div
      onClick={onStart}
      role="button"
      tabIndex={0}
      aria-label="Enter the Grand Line Log"
      className="relative flex h-screen w-full cursor-pointer select-none flex-col justify-between overflow-hidden p-5 sm:p-10"
    >
      <OceanBackdrop variant="intro" />

      {/* Paper grain over the whole scene */}
      <div className="grain-overlay pointer-events-none absolute inset-0 z-10" />

      {/* Ink burst in the lower-left corner */}
      <div className="speed-burst pointer-events-none absolute -left-28 bottom-0 z-10 h-80 w-80 opacity-25" />

      {/* Vertical katakana accent */}
      <span className="pointer-events-none absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 font-jp text-xs font-bold tracking-[0.36em] text-paper/30 [writing-mode:vertical-rl] sm:block">
        大海賊時代
      </span>

      {/* Oversized watermark */}
      <JollyRoger className="pointer-events-none absolute right-[15%] top-1/2 z-0 hidden h-[42vh] w-[42vh] -translate-y-1/2 opacity-[0.05] lg:block" />

      {/* ---------- TOP BAR ---------- */}
      <header className="relative z-20 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <JollyRoger className="h-9 w-9 drop-shadow-[2px_2px_0_rgba(0,0,0,0.45)] sm:h-11 sm:w-11" />
          <div>
            <p className="font-poster text-2xl leading-none tracking-wide text-paper-light drop-shadow-[2px_2px_0_rgba(11,10,8,0.7)] sm:text-3xl">
              RAYAAN
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.32em] text-straw sm:text-[10px]">
              Grand Line Log
            </p>
          </div>
        </div>

        <div className="hidden -skew-x-12 items-center gap-1.5 sm:flex" aria-hidden="true">
          <span className="h-1.5 w-16 bg-straw" />
          <span className="h-1.5 w-5 bg-paper" />
          <span className="h-1.5 w-2 bg-crimson" />
        </div>
      </header>

      {/* ---------- MAIN CALL TO ACTION ---------- */}
      <div className="relative z-20 my-auto max-w-2xl">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-straw">Log Entry 001</span>
          <span className="h-px w-24 bg-paper/40 sm:w-40" />
        </div>

        <div className="flex flex-col items-start">
          {RIBBONS.map((ribbon) => (
            <motion.div
              key={ribbon.label}
              initial={{ opacity: 0, x: -40, rotate: ribbon.rotate }}
              animate={{ opacity: 1, x: 0, rotate: ribbon.rotate }}
              transition={{ delay: ribbon.delay, duration: 0.45, ease: 'easeOut' }}
              className={`relative ${ribbon.offset}`}
            >
              <div
                className={`${ribbon.surface} relative border-2 border-ink px-7 py-1.5 shadow-ink sm:px-10 sm:py-2`}
              >
                <span className="absolute inset-y-0 left-0 w-2 bg-ink/80" aria-hidden="true" />
                <h1 className="relative z-10 pl-2 font-display text-5xl leading-[0.95] tracking-wide drop-shadow-[2px_2px_0_rgba(20,16,12,0.25)] sm:text-7xl lg:text-8xl">
                  {ribbon.label}
                </h1>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-8 ml-1 flex items-start gap-3"
        >
          <span className="relative mt-1 flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-straw/70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-straw" />
          </span>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-paper/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:text-xs">
            [ CLICK ANYWHERE OR PRESS ANY KEY TO PROCEED ]
          </p>
        </motion.div>

        {/* Wax seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: -12 }}
          transition={{ delay: 0.85, duration: 0.4, ease: 'easeOut' }}
          className="wax-seal absolute left-[22rem] top-[6.5rem] hidden h-24 w-24 items-center justify-center rounded-full lg:flex"
          aria-hidden="true"
        >
          <div className="flex h-[86%] w-[86%] items-center justify-center rounded-full border border-paper/40">
            <JollyRoger className="h-12 w-12" />
          </div>
        </motion.div>
      </div>

      {/* ---------- FOOTER ---------- */}
      <footer className="relative z-20 flex items-end justify-between border-t border-paper/25 pt-4">
        <div className="space-y-0.5 font-mono text-[9px] uppercase tracking-[0.24em] text-paper/70 sm:text-[10px]">
          <p className="font-bold text-paper-light">Fan-made personal interface</p>
          <p>Set sail 2026</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60 sm:inline">
            Log Pose · Grand Line
          </span>
          <div className="flex items-center gap-1.5 -skew-x-12 opacity-90" aria-hidden="true">
            <span className="h-8 w-2 bg-paper" />
            <span className="h-8 w-1 bg-straw" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IntroScreen;
