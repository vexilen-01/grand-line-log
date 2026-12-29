import React, { useState } from 'react';
import { PROFILE_DATA } from '../../data/profile';
import { Paper, SectionTitle, Stamp } from '../ui/Paper';
import { SeaWaves } from '../ui/OceanBackdrop';

const BOUNTY_BASE = 150_000_000;

interface NavButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ onClick, children, label }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="border-2 border-ink bg-paper-light px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink shadow-ink-sm transition-transform hover:-translate-y-0.5 hover:bg-straw active:translate-y-0"
  >
    {children}
  </button>
);

export const ProjectsPanel: React.FC = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [oceanFailed, setOceanFailed] = useState(false);
  const projects = PROFILE_DATA.projects || [];
  const currentProj = projects[activeProjectIndex] || projects[0];

  if (!currentProj) return null;

  const bounty = (currentProj.bounty ?? (activeProjectIndex + 1) * BOUNTY_BASE).toLocaleString('en-US');
  const goPrev = () => setActiveProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  const goNext = () => setActiveProjectIndex((prev) => (prev + 1) % projects.length);

  return (
    <div className="max-w-3xl space-y-5">
      <SectionTitle>PROJECTS &amp; MISSIONS</SectionTitle>

      {/* WANTED POSTER */}
      <div className="relative mx-auto my-4 w-full max-w-[520px] sm:my-5">
        {/* Sheet beneath, for a stacked-paper feel */}
        <div
          className="parchment absolute inset-0 translate-x-2 translate-y-2 border-2 border-ink/40"
          aria-hidden="true"
        />

        <div className="parchment relative -rotate-1 border-[3px] border-ink px-4 py-4 shadow-ink-lg sm:px-6">
          <span className="pointer-events-none absolute inset-1.5 border border-ink/40" aria-hidden="true" />

          <div className="relative text-center">
            <p className="font-mono text-[8px] uppercase tracking-[0.45em] text-ink/60 sm:text-[9px]">
              By order of the Grand Line
            </p>
            <h3 className="font-poster text-4xl leading-none tracking-[0.08em] text-ink sm:text-5xl">
              WANTED
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-[0.42em] text-crimson-dark sm:text-[10px]">
              Dead or alive
            </p>
          </div>

          {/* Portrait window — open sea */}
          <div className="relative mt-3 border-2 border-ink bg-ink p-1">
            <div className="relative aspect-[16/9] overflow-hidden bg-sea-900">
              <SeaWaves />

              {currentProj.oceanUrl && !oceanFailed && (
                <video
                  key={currentProj.oceanUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  src={currentProj.oceanUrl}
                  onError={() => setOceanFailed(true)}
                  aria-label="Ocean view on the Grand Line"
                  className="relative h-full w-full object-cover contrast-[1.05] sepia-[0.22]"
                />
              )}

              <span
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(231,179,60,0.22),rgba(20,16,12,0.35))]"
                aria-hidden="true"
              />
              <span className="pointer-events-none absolute inset-0 grain-overlay opacity-50" aria-hidden="true" />
            </div>

            <p className="mt-1 text-center font-mono text-[8px] uppercase tracking-[0.28em] text-paper/70">
              Grand Line &middot; Sea of the New World
            </p>
          </div>

          <div className="relative mt-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-ink/60">
                No. {String(activeProjectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </p>
              <p className="font-display text-lg leading-tight text-ink sm:text-xl">
                {currentProj.name}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-ink/60">Bounty</p>
              <p className="font-poster text-2xl leading-none text-crimson-dark sm:text-3xl">
                &#3647; {bounty}
              </p>
            </div>
          </div>

          <div className="absolute -right-3 -top-3 rotate-12">
            <Stamp>{currentProj.status}</Stamp>
          </div>
        </div>
      </div>

      {/* DOSSIER */}
      <Paper className="space-y-3 p-4 shadow-ink-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <NavButton onClick={goPrev} label="Previous project">
              &#9668; PREV
            </NavButton>
            <span className="font-mono text-[10px] text-ink/70">
              [{activeProjectIndex + 1}/{projects.length}]
            </span>
            <NavButton onClick={goNext} label="Next project">
              NEXT &#9658;
            </NavButton>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {currentProj.videoUrl && (
              <a
                href={currentProj.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-ink bg-paper-light px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink shadow-ink-sm transition-transform hover:-translate-y-0.5 hover:bg-straw active:translate-y-0"
              >
                VIEW DEMO &#9654;
              </a>
            )}

            {currentProj.link && (
              <a
                href={currentProj.link}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  'border-2 border-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] shadow-ink-sm transition-transform hover:-translate-y-0.5 active:translate-y-0',
                  currentProj.demoUrl
                    ? 'bg-paper-light text-ink hover:bg-straw'
                    : 'bg-crimson text-paper-light hover:bg-crimson-light'
                ].join(' ')}
              >
                {currentProj.demoUrl ? 'SOURCE CODE' : 'VIEW PROJECT'} &#8599;
              </a>
            )}

            {currentProj.demoUrl && (
              <a
                href={currentProj.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-ink bg-crimson px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-light shadow-ink-sm transition-transform hover:-translate-y-0.5 hover:bg-crimson-light active:translate-y-0"
              >
                LIVE SITE &#8599;
              </a>
            )}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-display text-lg leading-tight text-ink sm:text-xl">
              {currentProj.name}
            </h3>
            <Stamp>{currentProj.status}</Stamp>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">{currentProj.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {currentProj.techStack.map((tech) => (
            <span
              key={tech}
              className="border border-ink/50 bg-ink/[0.05] px-2 py-0.5 font-mono text-[10px] text-ink/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </Paper>
    </div>
  );
};

export default ProjectsPanel;
