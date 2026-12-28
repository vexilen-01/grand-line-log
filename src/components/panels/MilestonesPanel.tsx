import React from 'react';
import { PROFILE_DATA } from '../../data/profile';
import { SectionTitle } from '../ui/Paper';

export const MilestonesPanel: React.FC = () => (
  <div className="max-w-2xl space-y-5">
    <SectionTitle>MILESTONES</SectionTitle>

    <ol className="relative space-y-5">
      <span
        className="absolute bottom-2 left-[7px] top-2 border-l-2 border-dashed border-ink/35"
        aria-hidden="true"
      />

      {PROFILE_DATA.timeline.map((item, idx) => (
        <li key={idx} className="relative pl-7">
          <span
            className="absolute left-0 top-1.5 flex h-4 w-4 rotate-45 items-center justify-center border-2 border-ink bg-straw shadow-ink-sm"
            aria-hidden="true"
          >
            <span className="h-1 w-1 bg-ink" />
          </span>

          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-crimson-dark">
              {item.year}
            </span>
            <span className="h-px flex-1 bg-ink/20" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/50">
              {item.category}
            </span>
          </div>

          <h4 className="mt-0.5 font-display text-base leading-tight text-ink sm:text-lg">
            {item.title}
          </h4>
          <p className="text-sm leading-snug text-ink/70">{item.description}</p>
        </li>
      ))}
    </ol>
  </div>
);

export default MilestonesPanel;
