import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { EASE_EDITORIAL } from '../lib/motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#29392D] origin-left z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 24,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
    className={className}
  >
    {children}
  </motion.div>
);

export const MaskedReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.div
      initial={{ y: '100%', opacity: 0 }}
      whileInView={{ y: '0%', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  </div>
);

export const OrganicOliveShape: React.FC<{
  className?: string;
  variant?: 'leaf' | 'arch' | 'orb';
}> = ({ className = '', variant = 'leaf' }) => {
  const shouldReduceMotion = useReducedMotion();

  if (variant === 'arch') {
    return (
      <motion.svg
        viewBox="0 0 420 420"
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 1.5, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M64 360 C40 240, 72 95, 205 64 C325 36, 385 155, 360 285 C338 385, 130 400, 64 360 Z"
          fill="#798568"
          fillOpacity="0.14"
        />
        <path
          d="M98 335 C78 232, 110 120, 214 96 C305 76, 355 170, 332 274 C312 356, 152 368, 98 335 Z"
          fill="none"
          stroke="#798568"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      </motion.svg>
    );
  }

  if (variant === 'orb') {
    return (
      <motion.svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.04, 1], rotate: [0, -3, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className={`pointer-events-none select-none ${className}`}
      >
        <circle cx="180" cy="180" r="145" fill="#A5AE98" fillOpacity="0.16" />
        <circle
          cx="180"
          cy="180"
          r="116"
          fill="none"
          stroke="#798568"
          strokeOpacity="0.28"
          strokeDasharray="5 7"
          strokeWidth="1.2"
        />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 460 460"
      aria-hidden="true"
      animate={shouldReduceMotion ? undefined : { y: [0, 12, 0], rotate: [0, -2, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M84 128 C148 36, 304 28, 384 122 C450 200, 412 342, 308 398 C196 456, 56 392, 42 274 C32 204, 48 180, 84 128 Z"
        fill="#798568"
        fillOpacity="0.13"
      />
      <ellipse
        cx="230"
        cy="228"
        rx="148"
        ry="184"
        transform="rotate(-18 230 228)"
        fill="none"
        stroke="#29392D"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
    </motion.svg>
  );
};
