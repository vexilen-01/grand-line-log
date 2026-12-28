import React from 'react';
import type { Track } from '../../data/profile';
import { PROFILE_DATA } from '../../data/profile';
import { FieldLabel, Paper, SectionTitle } from '../ui/Paper';
import { JollyRoger } from '../ui/JollyRoger';

interface MusicPanelProps {
  currentTrack: Track;
  currentTrackIndex: number;
  totalTracks: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onSelectTrack: (index: number) => void;
}

const DialButton: React.FC<{
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  variant?: 'brass' | 'crimson';
  size?: 'sm' | 'lg';
}> = ({ onClick, label, children, variant = 'brass', size = 'sm' }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className={[
      'flex items-center justify-center rounded-full border-2 border-ink shadow-ink-sm transition-transform active:translate-y-0.5',
      variant === 'crimson' ? 'bg-crimson text-paper-light' : 'brass text-ink',
      size === 'lg' ? 'h-10 w-10 sm:h-11 sm:w-11' : 'h-7 w-7 sm:h-8 sm:w-8'
    ].join(' ')}
  >
    {children}
  </button>
);

export const MusicPanel: React.FC<MusicPanelProps> = ({
  currentTrack,
  currentTrackIndex,
  totalTracks,
  isPlaying,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  onSelectTrack
}) => (
  <div className="max-w-3xl space-y-6">
    <SectionTitle>MUSIC CORNER</SectionTitle>

    {/* TONE DIAL */}
    <div className="relative flex justify-center py-5 sm:py-6">
      <div className="relative w-full max-w-2xl">
        {/* Curled cord */}
        <svg
          className="pointer-events-none absolute -top-7 right-3 h-16 w-28 text-ink/55"
          viewBox="0 0 120 70"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 62C34 62 24 20 58 20s24 34 56 16"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        <div className="parchment relative flex -rotate-1 flex-wrap items-center gap-2.5 rounded-[1.5rem] border-2 border-ink p-3 shadow-ink transition-transform duration-300 hover:rotate-0 sm:gap-4 sm:p-4">
          {/* Brass speaker */}
          <div className="brass relative h-14 w-14 shrink-0 rounded-full border-2 border-ink sm:h-20 sm:w-20">
            <span className="speaker-grille pointer-events-none absolute inset-1 rounded-full opacity-40" aria-hidden="true" />
            <span className="pointer-events-none absolute inset-2.5 rounded-full border border-ink/30" aria-hidden="true" />
            <span className="absolute inset-0 flex items-center justify-center">
              <JollyRoger className="h-6 w-6 opacity-80 sm:h-8 sm:w-8" />
            </span>
          </div>

          {/* OLED screen */}
          <div className="relative min-w-0 flex-1 overflow-hidden rounded-md border-2 border-ink bg-ink px-2.5 py-2 shadow-[inset_0_0_14px_rgba(0,0,0,0.85)] sm:px-3">
            <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-straw/80 sm:text-[9px]">
              <span className="truncate">{currentTrack.preset ?? currentTrack.album}</span>
              <span className="shrink-0">
                [{currentTrackIndex + 1}/{totalTracks}]
              </span>
            </div>

            <p className="mt-0.5 truncate font-mono text-[12px] tracking-wide text-paper-light sm:text-sm">
              {currentTrack.title}
            </p>

            {currentTrack.mood && (
              <p className="truncate font-mono text-[8px] italic tracking-[0.08em] text-paper/45 sm:text-[9px]">
                {currentTrack.mood}
              </p>
            )}

            <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[9px] text-straw sm:text-[10px]">
              <span className="truncate">{currentTrack.artist}</span>
              <span className="shrink-0 font-bold">{isPlaying ? '\u25B6 PLAYING' : '\u275A\u275A PAUSED'}</span>
            </div>

            <span className="screen-glass pointer-events-none absolute inset-0" aria-hidden="true" />
            <span className="rule-lines pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />
          </div>

          {/* Controls */}
          <div className="flex w-full shrink-0 items-center justify-center gap-1.5 pt-1 sm:w-auto sm:flex-col sm:pt-0">
            <div className="flex items-center gap-1.5">
              <DialButton onClick={onPrevTrack} label="Previous track">
                <span className="text-[9px] font-bold sm:text-[10px]">&#9664;&#9664;</span>
              </DialButton>

              <DialButton
                onClick={onTogglePlay}
                label={isPlaying ? 'Pause' : 'Play'}
                variant="crimson"
                size="lg"
              >
                <span className="text-[10px] font-bold sm:text-xs">{isPlaying ? '\u275A\u275A' : '\u25B6'}</span>
              </DialButton>

              <DialButton onClick={onNextTrack} label="Next track">
                <span className="text-[9px] font-bold sm:text-[10px]">&#9654;&#9654;</span>
              </DialButton>
            </div>
          </div>
        </div>

        {/* Nameplate */}
        <div className="mx-auto mt-3 w-fit border border-ink/60 bg-paper-light px-3 py-0.5 font-mono text-[9px] uppercase tracking-[0.3em] text-ink/70 shadow-ink-sm">
          Tone Dial &middot; Model 001
        </div>

        {/* Preset dial positions */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
          {PROFILE_DATA.music.playlist.map((track, idx) => {
            const active = idx === currentTrackIndex;

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectTrack(idx)}
                aria-pressed={active}
                className={[
                  'border-2 border-ink px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors',
                  active
                    ? 'bg-ink text-straw shadow-[3px_3px_0_rgba(193,18,31,0.55)]'
                    : 'bg-paper-light text-ink/70 shadow-ink-sm hover:bg-straw hover:text-ink'
                ].join(' ')}
              >
                {track.preset ?? `TRACK ${idx + 1}`}
              </button>
            );
          })}
        </div>

        {/* CC BY attribution */}
        <details className="group mx-auto mt-2 max-w-lg text-center">
          <summary className="cursor-pointer list-none font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50 transition-colors hover:text-crimson-dark [&::-webkit-details-marker]:hidden">
            {PROFILE_DATA.music.credit.short}
          </summary>
          <p className="mt-1 text-[10px] leading-snug text-ink/60">
            {PROFILE_DATA.music.credit.full}
          </p>
        </details>
      </div>
    </div>

    {/* FAVORITE ARTISTS */}
    <Paper className="space-y-3 p-4 shadow-ink-sm sm:p-6">
      <FieldLabel>FAVORITE ARTISTS</FieldLabel>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3">
        {PROFILE_DATA.music.favorites.map((artist, idx) => (
          <div
            key={idx}
            className="group flex flex-col items-center gap-1.5 border border-ink/25 bg-ink/[0.04] p-2 text-center transition-colors hover:border-crimson"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-ink bg-paper-aged sm:h-16 sm:w-16">
              <span className="absolute inset-0 flex items-center justify-center font-display text-lg text-ink/40">
                {artist.name.charAt(0)}
              </span>
              <img
                src={artist.coverUrl}
                alt={artist.name}
                className="relative z-10 h-full w-full object-cover sepia-[0.2] contrast-[1.05]"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <span className="w-full truncate font-mono text-[10px] uppercase tracking-[0.08em] text-ink/80">
              {artist.name}
            </span>
          </div>
        ))}
      </div>
    </Paper>
  </div>
);

export default MusicPanel;
