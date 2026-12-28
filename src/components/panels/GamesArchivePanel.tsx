import React from 'react';
import { PROFILE_DATA } from '../../data/profile';
import { Paper, SectionTitle, Stamp } from '../ui/Paper';

export const GamesArchivePanel: React.FC = () => {
  const gamesList = PROFILE_DATA.games || [];

  return (
    <div className="max-w-2xl space-y-5">
      <SectionTitle>GAME ARCHIVE</SectionTitle>

      {gamesList.length === 0 ? (
        <Paper className="p-4 font-mono text-xs text-ink/70 shadow-ink-sm">
          NO DATA FOUND IN ARCHIVE.
        </Paper>
      ) : (
        <div className="grid gap-3 sm:gap-4">
          {gamesList.map((game) => (
            <Paper
              key={game.id}
              className="flex items-center gap-3 p-3 shadow-ink-sm transition-colors hover:border-crimson sm:gap-4 sm:p-4"
            >
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border-2 border-ink bg-paper-aged sm:h-16 sm:w-16">
                <span className="absolute font-display text-xl italic text-ink/40">
                  {game.title.charAt(0)}
                </span>
                {game.iconUrl && (
                  <img
                    src={game.iconUrl}
                    alt={game.title}
                    className="relative z-10 h-full w-full object-cover sepia-[0.25] contrast-[1.05]"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                )}
                <span className="pointer-events-none absolute inset-0 border border-paper/30" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base leading-tight text-ink sm:text-lg">
                    {game.title}
                  </h3>
                  <Stamp className="rotate-0">{game.rating}</Stamp>
                </div>
                <div className="flex flex-wrap gap-x-3 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/60">
                  <span>GENRE: {game.genre}</span>
                  <span>PLATFORM: {game.platform}</span>
                </div>
                <p className="text-[12px] italic leading-snug text-ink/70">{game.personalNote}</p>
              </div>
            </Paper>
          ))}
        </div>
      )}
    </div>
  );
};

export default GamesArchivePanel;
