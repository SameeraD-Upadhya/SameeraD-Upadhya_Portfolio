import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type CursorVariant = 'default' | 'pointer' | 'project';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || reducedMotion) {
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="project"]')) {
        setVariant('project');
      } else if (target.closest('a, button, [role="button"], input, textarea, select')) {
        setVariant('pointer');
      } else {
        setVariant('default');
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [reducedMotion, mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Central dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: variant === 'project' ? 0 : variant === 'pointer' ? 0.6 : 1,
          backgroundColor: variant === 'pointer' ? '#EF505B' : '#3B82F6',
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full"
      />

      {/* Trailing ring / project badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: variant === 'project' ? 112 : variant === 'pointer' ? 44 : 32,
          height: variant === 'project' ? 36 : variant === 'pointer' ? 44 : 32,
          borderColor:
            variant === 'project'
              ? 'rgba(59, 130, 246, 0.9)'
              : variant === 'pointer'
                ? 'rgba(239, 80, 91, 0.7)'
                : 'rgba(160, 169, 183, 0.45)',
          backgroundColor:
            variant === 'project' ? 'rgba(9, 11, 16, 0.92)' : 'rgba(59, 130, 246, 0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-xs"
      >
        {variant === 'project' && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#F3F5F8]">
            VIEW PROJECT
          </span>
        )}
      </motion.div>
    </div>
  );
}
