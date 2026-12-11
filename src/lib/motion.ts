import type { Variants } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const clipRevealUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    clipPath: 'inset(0 0 100% 0)',
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: {
      duration: 0.75,
      ease: EASE_EDITORIAL,
    },
  },
};

export const fadeUpEditorial: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE_EDITORIAL,
    },
  },
};

export const imageMaskReveal: Variants = {
  hidden: {
    clipPath: 'inset(6% 0% 6% 0%)',
    opacity: 0.4,
    scale: 1.04,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: EASE_EDITORIAL,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const drawerSlideRight: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.42, ease: EASE_EDITORIAL },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.3, ease: EASE_EDITORIAL },
  },
};

export const drawerSlideLeft: Variants = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: { duration: 0.42, ease: EASE_EDITORIAL },
  },
  exit: {
    x: '-100%',
    transition: { duration: 0.3, ease: EASE_EDITORIAL },
  },
};
