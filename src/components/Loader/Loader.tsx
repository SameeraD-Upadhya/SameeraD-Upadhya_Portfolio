import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PROFILE } from '../../data/profile';

export function Loader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 12;
      });
    }, 45);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 850);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090B10]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-3"
            >
              <span className="h-2 w-2 rounded-full bg-[#EF505B]" />
              <span className="font-display text-3xl font-bold tracking-[0.2em] text-[#F3F5F8]">
                {PROFILE.initials}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            </motion.div>

            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[#151B26]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#3B82F6] to-[#EF505B]"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(100, progress)}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#64748B]">
              Initializing Experience
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
