import React, { useCallback } from 'react';
import type { Connection } from '../../data/profile';
import { PROFILE_DATA } from '../../data/profile';
import { Paper, SectionTitle, Stamp } from '../ui/Paper';

export const SocialPanel: React.FC = () => {
  const renderIcon = useCallback((name?: string) => {
    if (!name) return null;
    const lower = name.toLowerCase();

    if (lower.includes('github')) {
      return (
        <svg className="h-4 w-4 fill-current text-paper-light sm:h-5 sm:w-5" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    }

    if (lower.includes('instagram')) {
      return (
        <svg
          className="h-4 w-4 fill-none stroke-current text-paper-light sm:h-5 sm:w-5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    }

    return (
      <svg
        className="h-4 w-4 fill-none stroke-current text-paper-light sm:h-5 sm:w-5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    );
  }, []);

  const socialList: Connection[] = PROFILE_DATA.socialmedia || [];

  return (
    <div className="max-w-2xl space-y-5">
      <SectionTitle>SOCIAL MEDIA</SectionTitle>

      <div className="grid gap-3 sm:gap-4">
        {socialList.map((conn) => {
          if (!conn) return null;

          return (
            <a
              key={conn.id || conn.name}
              href={conn.link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              data-interactive
              className="block transition-transform hover:-translate-y-0.5"
            >
              <Paper className="group space-y-1 p-3 shadow-ink-sm transition-colors hover:border-crimson sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span className="wax-seal flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10">
                      {renderIcon(conn.name)}
                    </span>
                    <h4 className="truncate font-display text-sm text-ink transition-colors group-hover:text-crimson-dark sm:text-base">
                      {conn.name}
                    </h4>
                  </div>
                  <Stamp className="shrink-0 rotate-0">{conn.status || 'LINKED'} &#9658;</Stamp>
                </div>

                {conn.category && (
                  <span className="block pl-11 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50 sm:pl-[52px]">
                    {conn.category}
                  </span>
                )}
                {conn.description && (
                  <p className="pl-11 text-[12px] leading-snug text-ink/75 sm:pl-[52px]">
                    {conn.description}
                  </p>
                )}
              </Paper>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default SocialPanel;
