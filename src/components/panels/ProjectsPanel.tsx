import React, { useState } from 'react';
import { PROFILE_DATA, type Project } from '../../data/profile';
import { Paper, SectionTitle, Stamp } from '../ui/Paper';
import { SeaWaves } from '../ui/OceanBackdrop';

const BOUNTY_BASE = 150_000_000;
const OCEAN_FALLBACK = '/onepiece-ocean.mp4';

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, total }) => {
  const [oceanFailed, setOceanFailed] = useState(false);
  const bounty = (project.bounty ?? (index + 1) * BOUNTY_BASE).toLocaleString('en-US');
  const oceanUrl = project.oceanUrl ?? OCEAN_FALLBACK;

  return (
    <article className="space-y-4">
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

              {!oceanFailed && (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  src={oceanUrl}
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
                No. {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </p>
              <p className="font-display text-lg leading-tight text-ink sm:text-xl">
                {project.name}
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
            <Stamp>{project.status}</Stamp>
          </div>
        </div>
      </div>

      {/* DOSSIER */}
      <Paper className="mx-auto w-full max-w-[520px] space-y-3 p-4 shadow-ink-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-end gap-2">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-ink bg-paper-light px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink shadow-ink-sm transition-transform hover:-translate-y-0.5 hover:bg-straw active:translate-y-0"
            >
              SOURCE CODE &#8599;
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-ink bg-crimson px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-light shadow-ink-sm transition-transform hover:-translate-y-0.5 hover:bg-crimson-light active:translate-y-0"
            >
              LIVE SITE &#8599;
            </a>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-display text-lg leading-tight text-ink sm:text-xl">
              {project.name}
            </h3>
            <Stamp>{project.status}</Stamp>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="border border-ink/50 bg-ink/[0.05] px-2 py-0.5 font-mono text-[10px] text-ink/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </Paper>
    </article>
  );
};

export const ProjectsPanel: React.FC = () => {
  const projects = PROFILE_DATA.projects || [];

  if (projects.length === 0) return null;

  return (
    <div className="max-w-3xl space-y-8">
      <SectionTitle>PROJECTS &amp; MISSIONS</SectionTitle>

      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          total={projects.length}
        />
      ))}
    </div>
  );
};

export default ProjectsPanel;
