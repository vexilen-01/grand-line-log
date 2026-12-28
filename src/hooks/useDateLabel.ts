import { useEffect, useState } from 'react';

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const;

/** Formats a date like the HUD log stamp: "09.14 / MON". */
export const formatDateLabel = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}.${day} / ${WEEKDAYS[date.getDay()]}`;
};

/**
 * Returns today's date label and refreshes it when the local day rolls over
 * at midnight (also re-checks when the tab becomes visible again).
 */
export const useDateLabel = (): string => {
  const [label, setLabel] = useState(() => formatDateLabel(new Date()));

  useEffect(() => {
    let timerId: number | undefined;

    const refresh = () => setLabel(formatDateLabel(new Date()));

    const scheduleMidnightRefresh = () => {
      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      // Small buffer so the timer never fires a few milliseconds before midnight.
      const delay = nextMidnight.getTime() - now.getTime() + 1000;

      timerId = window.setTimeout(() => {
        refresh();
        scheduleMidnightRefresh();
      }, delay);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') refresh();
    };

    refresh();
    scheduleMidnightRefresh();
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return label;
};

export default useDateLabel;
