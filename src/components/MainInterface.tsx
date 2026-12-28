import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE_DATA, type Track } from '../data/profile';
import { OceanBackdrop } from './ui/OceanBackdrop';
import { JollyRoger } from './ui/JollyRoger';
import { useDateLabel } from '../hooks/useDateLabel';
import { AboutPanel } from './panels/AboutPanel';
import { PersonalityPanel } from './panels/PersonalityPanel';
import { ProjectsPanel } from './panels/ProjectsPanel';
import { GamesArchivePanel } from './panels/GamesArchivePanel';
import { MusicPanel } from './panels/MusicPanel';
import { MilestonesPanel } from './panels/MilestonesPanel';
import { SocialPanel } from './panels/SocialPanel';
import { LovePanel } from './panels/LovePanel';

const NAV_ITEMS = [
  'ABOUT ME',
  'PERSONALITY',
  'PROJECTS',
  'GAME ARCHIVE',
  'MUSIC',
  'MILESTONES',
  'SOCIAL MEDIA',
  'MY LOVE'
];

interface MainInterfaceProps {
  mediaUrls?: {
    videoUrl?: string;
    audioUrl?: string;
  };
}

export const MainInterface: React.FC<MainInterfaceProps> = ({ mediaUrls }) => {
  const [activeTab, setActiveTab] = useState('ABOUT ME');
  const dateLabel = useDateLabel();
  // Music starts paused; the Tone Dial is opt-in.
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);

  const playlist: Track[] = PROFILE_DATA.music?.playlist || [
    {
      id: 'm1',
      preset: 'CALM SEAS',
      title: 'Seven Seas',
      artist: 'Alexander Nakarada',
      album: 'Grand Line Tone Dial',
      coverUrl: '/favicon.svg',
      audioUrl: '/audio/sea-calm.mp3'
    }
  ];

  const currentTrack = playlist[currentTrackIndex] || playlist[0];
  const activeAudioSrc =
    currentTrackIndex === 0 && mediaUrls?.audioUrl ? mediaUrls.audioUrl : currentTrack.audioUrl;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.08;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn('Playback interrupted or blocked:', err);
          setIsPlaying(false);
        });
      }
    }
  }, [activeAudioSrc, isPlaying]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.08;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.error('Autoplay blocked by browser:', err);
            setIsPlaying(false);
          });
      }
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % playlist.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex - 1 + playlist.length) % playlist.length);
  };

  return (
    <div className="relative flex h-screen w-full select-none flex-col overflow-hidden bg-sea-900 font-body text-ink">
      {/* PERSISTENT AUDIO */}
      <audio ref={audioRef} src={activeAudioSrc} loop preload="metadata" />

      <OceanBackdrop variant="main" />
      <div className="grain-overlay pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      {/* WATERMARK */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <span className="-rotate-6 whitespace-nowrap font-display text-[15vw] leading-none tracking-tight text-paper/[0.07]">
          {activeTab}
        </span>
      </div>

      {/* HUD */}
      <header className="torn-bottom relative z-40 bg-ink/95 px-4 pb-3.5 pt-2.5 shadow-[0_4px_0_rgba(0,0,0,0.35)] sm:px-8 sm:pb-4 sm:pt-3">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <JollyRoger className="h-7 w-7 sm:h-8 sm:w-8" />
            <div className="leading-none">
              <p className="font-poster text-lg tracking-wide text-paper-light sm:text-xl">
                GRAND LINE LOG
              </p>
              <p className="mt-0.5 hidden font-mono text-[8px] uppercase tracking-[0.3em] text-straw/80 sm:block">
                Straw Hat Records
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60 sm:gap-6 sm:text-xs">
            <div className="flex items-center gap-1.5">
              <span>LVL</span>
              <span className="border border-straw/50 bg-straw/10 px-1.5 py-0.5 font-bold text-straw">
                {PROFILE_DATA.system.level}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>DATE</span>
              <span className="text-paper-light">{dateLabel}</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <div className="relative z-30 flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        {/* CHAPTER TABS */}
        <nav className="no-scrollbar relative z-30 flex w-full shrink-0 items-center gap-2 overflow-x-auto px-3 py-3 lg:w-[36%] lg:flex-col lg:items-stretch lg:justify-center lg:gap-2 lg:overflow-visible lg:px-8 lg:py-4 xl:w-[32%]">
          {NAV_ITEMS.map((item, index) => {
            const isActive = activeTab === item;

            return (
              <div key={item} className="relative shrink-0">
                {isActive && (
                  <span
                    className="speed-burst pointer-events-none absolute -inset-3 opacity-30"
                    aria-hidden="true"
                  />
                )}

                <motion.button
                  type="button"
                  onClick={() => setActiveTab(item)}
                  data-interactive
                  aria-current={isActive ? 'page' : undefined}
                  initial={false}
                  animate={{
                    rotate: isActive ? -0.8 : index % 2 === 0 ? -1.4 : 1.4,
                    x: isActive ? 6 : 0
                  }}
                  whileHover={{ x: isActive ? 12 : 8 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                  className={[
                    'relative z-10 block w-full whitespace-nowrap border-2 border-ink px-3 py-1.5 text-left transition-colors lg:px-4 lg:py-2',
                    isActive
                      ? 'bg-ink text-paper-light shadow-[5px_5px_0_rgba(193,18,31,0.55)]'
                      : 'parchment text-ink shadow-ink-sm hover:bg-paper-light'
                  ].join(' ')}
                >
                  <span className="flex items-baseline gap-2">
                    <span
                      className={`font-mono text-[8px] tracking-[0.1em] ${
                        isActive ? 'text-straw' : 'text-ink/40'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-base leading-none tracking-wide sm:text-lg lg:text-2xl xl:text-[1.7rem]">
                      {item}
                    </span>
                  </span>

                  {isActive && (
                    <span
                      className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-2 border-ink bg-crimson"
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              </div>
            );
          })}
        </nav>

        {/* PAPER SHEET */}
        <main className="scroll-paper relative z-20 min-h-0 flex-1 overflow-y-auto p-3 sm:p-5 lg:p-6">
          <div className="mx-auto min-h-full w-full max-w-4xl">
            <div className="paper-sheet relative min-h-full border-2 border-ink p-4 shadow-ink-lg sm:p-6 lg:p-8">
              <span
                className="pointer-events-none absolute inset-1.5 border border-ink/25"
                aria-hidden="true"
              />

              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="pb-4"
                  >
                    {activeTab === 'ABOUT ME' && <AboutPanel />}
                    {activeTab === 'PERSONALITY' && <PersonalityPanel />}
                    {activeTab === 'PROJECTS' && <ProjectsPanel />}
                    {activeTab === 'GAME ARCHIVE' && <GamesArchivePanel />}
                    {activeTab === 'MUSIC' && (
                      <MusicPanel
                        currentTrack={currentTrack}
                        currentTrackIndex={currentTrackIndex}
                        totalTracks={playlist.length}
                        isPlaying={isPlaying}
                        onTogglePlay={toggleAudio}
                        onNextTrack={nextTrack}
                        onPrevTrack={prevTrack}
                        onSelectTrack={setCurrentTrackIndex}
                      />
                    )}
                    {activeTab === 'MILESTONES' && <MilestonesPanel />}
                    {activeTab === 'SOCIAL MEDIA' && <SocialPanel />}
                    {activeTab === 'MY LOVE' && <LovePanel />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainInterface;
