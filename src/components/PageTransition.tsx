import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { ease } from '../lib/motion';

/**
 * Two-layer curtain: on exit it rises from the bottom to cover the page,
 * on enter it lifts away to reveal the new one.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        className="curtain curtain--back"
        style={{ originY: 0 }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 1.1, delay: 0.25, ease } }}
        exit={{ scaleY: 0 }}
      />
      <motion.div
        className="curtain"
        style={{ originY: 0 }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 1, delay: 0.1, ease } }}
        exit={{ scaleY: 0 }}
      />
      <motion.div
        className="curtain"
        style={{ originY: 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.8, ease } }}
      />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.3 } }}
        exit={{ opacity: 0, y: -40, transition: { duration: 0.7, ease } }}
      >
        {children}
      </motion.main>
    </>
  );
}
