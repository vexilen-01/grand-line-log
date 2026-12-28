import React from 'react';

interface PaperProps {
  children: React.ReactNode;
  className?: string;
}

/** Parchment surface with a printed ink frame. */
export const Paper: React.FC<PaperProps> = ({ children, className = '' }) => (
  <div className={`parchment relative border-2 border-ink/90 ${className}`}>{children}</div>
);

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
}

/** Manga-poster section heading with a hand-drawn brush underline. */
export const SectionTitle: React.FC<SectionTitleProps> = ({ children, className = '' }) => (
  <div className={`relative inline-block pb-2 ${className}`}>
    <h2 className="relative z-10 font-display text-3xl leading-none tracking-wide text-ink sm:text-4xl">
      {children}
    </h2>
    <svg
      className="absolute -bottom-0.5 left-0 h-3 w-full"
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 8c30-5 62-6 96-4 28 1 60 2 100-3"
        stroke="#C1121F"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  </div>
);

interface StampProps {
  children: React.ReactNode;
  className?: string;
}

/** Red rubber-stamp tag. */
export const Stamp: React.FC<StampProps> = ({ children, className = '' }) => (
  <span
    className={`stamp inline-block font-mono text-[10px] uppercase leading-none px-2 py-1 ${className}`}
  >
    {children}
  </span>
);

interface FieldLabelProps {
  children: React.ReactNode;
  className?: string;
}

/** Small typewriter caption used above content fields. */
export const FieldLabel: React.FC<FieldLabelProps> = ({ children, className = '' }) => (
  <span
    className={`block font-mono text-[10px] uppercase tracking-[0.22em] text-crimson-dark sm:text-[11px] ${className}`}
  >
    {children}
  </span>
);

export default Paper;
