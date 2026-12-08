import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PROFILE } from '../../data/profile';

const SESSION_KEY = 'sd_portfolio_loaded';

function shouldShowLoader(reducedMotion: boolean): boolean {
  if (reducedMotion) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export function Loader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => shouldShowLoader(reducedMotion));
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : Math.min(100, prev + 25)));
    }, 65);

    const timer = setTimeout(() => {
      setProgress(100);
      setVisible(false);
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }, 360);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090B10]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#EF505B]" />
              <span className="font-display text-3xl font-bold tracking-[0.2em] text-[#F3F5F8]">
                {PROFILE.initials}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            </div>

            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#151B26]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#3B82F6] to-[#EF505B]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
