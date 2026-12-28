import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

/** Compass-style pointer built as a log pose needle. */
export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const isTouch = useMemo(
    () =>
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0),
    []
  );

  useEffect(() => {
    if (isTouch) return;

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('[data-interactive]'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      <motion.div
        className="fixed left-0 top-0"
        animate={{
          x: mousePosition.x - 18,
          y: mousePosition.y - 18,
          scale: isHovered ? 1.32 : 1,
          rotate: isHovered ? 45 : 0
        }}
        transition={{ type: 'spring', damping: 26, stiffness: 380, mass: 0.25 }}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          className={isHovered ? 'text-straw-light' : 'text-straw'}
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="rgba(11,10,8,0.55)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="18"
            cy="18"
            r="10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="2 3"
            opacity="0.7"
          />
          {[0, 90, 180, 270].map((angle) => (
            <line
              key={angle}
              x1="18"
              y1="4.4"
              x2="18"
              y2="7.4"
              stroke="currentColor"
              strokeWidth="1.4"
              transform={`rotate(${angle} 18 18)`}
            />
          ))}
          <g
            className="animate-needle"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <path d="M18 8.5l2.6 9.5-2.6 9.5-2.6-9.5z" fill="#C1121F" />
            <path d="M18 8.5l2.6 9.5h-5.2z" fill="#F7EEDB" opacity="0.85" />
          </g>
          <circle cx="18" cy="18" r="1.8" fill="#F7EEDB" />
        </svg>
      </motion.div>

      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-crimson"
        animate={{ x: mousePosition.x - 3, y: mousePosition.y - 3 }}
        transition={{ type: 'spring', damping: 40, stiffness: 900, mass: 0.1 }}
      />
    </div>
  );
};

export default CustomCursor;
