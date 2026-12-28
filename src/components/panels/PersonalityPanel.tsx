import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE_DATA } from '../../data/profile';
import { Paper, SectionTitle } from '../ui/Paper';

export const PersonalityPanel: React.FC = () => (
  <div className="max-w-2xl space-y-5">
    <SectionTitle>Personality Meters</SectionTitle>

    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {PROFILE_DATA.stats.map((stat) => (
        <Paper key={stat.label} className="relative overflow-hidden p-3 shadow-ink-sm sm:p-4">
          <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
            <span className="font-bold uppercase tracking-[0.12em] text-ink">{stat.label}</span>
            <span className="text-crimson-dark">
              {stat.value} / {stat.max}
            </span>
          </div>

          <div className="relative mt-2 h-3 overflow-hidden border border-ink/60 bg-ink/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(stat.value / stat.max) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative h-full bg-gradient-to-r from-crimson-dark via-crimson to-straw"
            >
              <span className="absolute inset-0 halftone-light opacity-40" aria-hidden="true" />
            </motion.div>
          </div>
        </Paper>
      ))}
    </div>
  </div>
);

export default PersonalityPanel;
