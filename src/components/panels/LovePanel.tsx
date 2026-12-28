import React from 'react';
import { PROFILE_DATA } from '../../data/profile';
import { SectionTitle, Stamp } from '../ui/Paper';

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

const WaxHeart: React.FC = () => (
  <div
    className="wax-seal flex h-16 w-16 shrink-0 items-center justify-center rounded-full sm:h-20 sm:w-20"
    aria-hidden="true"
  >
    <div className="flex h-[84%] w-[84%] items-center justify-center rounded-full border border-paper/40">
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-paper-light sm:h-9 sm:w-9" fill="currentColor">
        <path d={HEART_PATH} />
      </svg>
    </div>
  </div>
);

export const LovePanel: React.FC = () => {
  const letter = PROFILE_DATA.loveOfMyLife;

  return (
    <div className="max-w-2xl space-y-5">
      <SectionTitle>LOVE OF MY LIFE</SectionTitle>

      <div className="relative mx-auto w-full max-w-xl">
        {/* Sheet beneath, for a stacked-paper feel */}
        <div
          className="paper-sheet absolute inset-0 translate-x-2 translate-y-2 border-2 border-ink/40"
          aria-hidden="true"
        />

        <article className="paper-sheet relative -rotate-[0.4deg] border-2 border-ink px-5 py-6 shadow-ink-lg sm:px-9 sm:py-9">
          <span className="pointer-events-none absolute inset-2 border border-ink/20" aria-hidden="true" />

          {/* Fold crease */}
          <span
            className="pointer-events-none absolute inset-x-2 top-1/2 h-[3px] bg-gradient-to-b from-ink/10 to-transparent"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute inset-x-2 top-[calc(50%+3px)] h-px bg-paper-light/70"
            aria-hidden="true"
          />

          {/* Ink hearts in the margins */}
          <svg
            className="pointer-events-none absolute left-3 top-[28%] h-3 w-3 -rotate-12 text-crimson/25"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={HEART_PATH} />
          </svg>
          <svg
            className="pointer-events-none absolute right-4 top-[72%] h-2.5 w-2.5 rotate-12 text-crimson/20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={HEART_PATH} />
          </svg>
          <svg
            className="pointer-events-none absolute right-8 top-[16%] h-2 w-2 -rotate-6 text-crimson/15"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={HEART_PATH} />
          </svg>

          <header className="relative flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.36em] text-ink/45">
                By hand &middot; sealed
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-ink/35">
                Grand Line &middot; Log Entry &infin;
              </p>
            </div>
            <Stamp className="shrink-0 rotate-6">With love</Stamp>
          </header>

          <p className="relative mt-6 font-body text-2xl italic leading-none text-crimson-dark sm:text-3xl">
            {letter.addressedTo},
          </p>

          <div className="relative mt-4 space-y-3.5 font-body text-[15px] leading-relaxed text-ink/85 sm:text-base">
            {letter.letter.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <footer className="relative mt-7 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="font-body text-sm italic text-ink/55">{letter.signOff}</p>
              <p className="mt-0.5 font-poster text-2xl text-crimson-dark sm:text-3xl">
                {letter.signature}
              </p>
            </div>
            <div className="shrink-0 -rotate-[8deg] transition-transform duration-300 hover:rotate-0">
              <WaxHeart />
            </div>
          </footer>
        </article>
      </div>

      {letter.draft && (
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-2 border-dashed border-ink/30 bg-ink/[0.03] px-3 py-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-crimson-dark">
            Draft
          </span>
          <p className="font-mono text-[10px] leading-snug text-ink/60">
            Placeholder wording — edit <code>profile.ts &rarr; loveOfMyLife.letter</code>, then set{' '}
            <code>draft: false</code> to hide this note.
          </p>
        </div>
      )}
    </div>
  );
};

export default LovePanel;
