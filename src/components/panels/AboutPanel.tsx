import React from 'react';
import { PROFILE_DATA } from '../../data/profile';
import { FieldLabel, Paper, SectionTitle } from '../ui/Paper';

interface InfoCardProps {
  label: string;
  children: React.ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({ label, children }) => (
  <Paper className="relative overflow-hidden p-4 shadow-ink-sm">
    <span className="absolute inset-y-0 left-0 w-1.5 bg-crimson" aria-hidden="true" />
    <span className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rotate-12 halftone opacity-20" aria-hidden="true" />
    <FieldLabel className="pl-2">{label}</FieldLabel>
    <div className="space-y-1 pl-2 pt-1">{children}</div>
  </Paper>
);

export const AboutPanel: React.FC = () => (
  <div className="max-w-2xl space-y-5">
    <SectionTitle>ABOUT ME</SectionTitle>

    <div className="space-y-3">
      <InfoCard label="NAME & ROLE">
        <p className="font-display text-xl leading-tight text-ink sm:text-2xl">
          {PROFILE_DATA.profile.name}
        </p>
        <p className="font-mono text-[11px] text-ink/70">{PROFILE_DATA.profile.role}</p>
      </InfoCard>

      <InfoCard label="EDUCATION / STUDYING">
        <p className="text-sm text-ink sm:text-base">{PROFILE_DATA.profile.studying}</p>
      </InfoCard>

      <InfoCard label="PERSONALITY PARAMETERS">
        <p className="font-mono text-[11px] tracking-[0.12em] text-ink sm:text-xs">
          {PROFILE_DATA.profile.personality}
        </p>
      </InfoCard>

      <InfoCard label="BIOGRAPHY">
        <p className="text-sm leading-relaxed text-ink/80 sm:text-base">
          {PROFILE_DATA.profile.bio}
        </p>
      </InfoCard>
    </div>
  </div>
);

export default AboutPanel;
