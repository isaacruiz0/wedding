import type { Variants } from 'framer-motion';

// A slow, soft ease-out used everywhere for the calm "spa" feel
export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Time for the page curtain to lift before content animates in
export const CURTAIN_DELAY = 0.75;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease } },
};

export const stagger = (staggerChildren = 0.14, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});
