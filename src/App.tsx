import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IntroScreen } from './components/IntroScreen';
import { MainInterface } from './components/MainInterface';
import { CustomCursor } from './components/CustomCursor';

export const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <div className="h-screen w-full select-none overflow-hidden bg-sea-900 font-body">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(3px)' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="h-full w-full"
          >
            <IntroScreen onStart={() => setHasEntered(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="interface"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full w-full"
          >
            <MainInterface />

            {/* Page-turn wipe */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: ['-100%', '0%', '105%'] }}
              transition={{ duration: 0.85, times: [0, 0.45, 1], ease: 'easeInOut' }}
              className="parchment pointer-events-none fixed inset-0 z-[70]"
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
