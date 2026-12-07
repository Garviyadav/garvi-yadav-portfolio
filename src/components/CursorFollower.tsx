import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const canUseCursorFollower = () => {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
};

/**
 * Minimal editorial cursor follower for desktop fine-pointer devices.
 * Tracks cursor coordinates via springs and adapts to interactive targets.
 */
export const CursorFollower: React.FC = () => {
  const [enabled] = useState(canUseCursorFollower);
  const [visible, setVisible] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<'default' | 'pointer' | 'laptop'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.5 });

  const dotX = useSpring(mouseX, { stiffness: 750, damping: 38 });
  const dotY = useSpring(mouseY, { stiffness: 750, damping: 38 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="laptop"]')) {
        setCursorVariant('laptop');
      } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setCursorVariant('pointer');
      } else {
        setCursorVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const ringSize = cursorVariant === 'laptop' ? 54 : cursorVariant === 'pointer' ? 40 : 28;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      {/* Trailing editorial ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorVariant === 'pointer' ? 1.1 : 1,
          borderColor:
            cursorVariant === 'laptop'
              ? 'rgba(41, 57, 45, 0.85)'
              : cursorVariant === 'pointer'
                ? 'rgba(121, 133, 104, 0.9)'
                : 'rgba(41, 57, 45, 0.4)',
          backgroundColor:
            cursorVariant === 'laptop'
              ? 'rgba(41, 57, 45, 0.12)'
              : cursorVariant === 'pointer'
                ? 'rgba(121, 133, 104, 0.08)'
                : 'transparent',
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center backdrop-blur-[1px]"
      >
        {cursorVariant === 'laptop' && (
          <span className="font-mono-tech text-[8px] uppercase tracking-widest text-[#29392D] font-semibold">
            VIEW
          </span>
        )}
      </motion.div>

      {/* Precision center dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorVariant === 'laptop' ? 0 : cursorVariant === 'pointer' ? 0.65 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#29392D]"
      />
    </div>
  );
};
