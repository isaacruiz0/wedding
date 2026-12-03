import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ease } from '../lib/motion';

interface Props {
  size?: number;
  delay?: number;
  className?: string;
}

/**
 * Interlocking I + K in Pinyon Script, framed by two hairline rings.
 * The letters are drawn stroke-first, then filled in.
 */
export function Monogram({ size = 200, delay = 0, className }: Props) {
  // Wait for the script font so the stroke animation traces the right glyphs
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true));
  }, []);

  const draw = (d: number) => ({
    hidden: { strokeDashoffset: 1, opacity: 0 },
    visible: { strokeDashoffset: 0, opacity: 1, transition: { duration: 2, delay: delay + d, ease } },
  });

  const letter = (d: number) => ({
    hidden: { strokeDashoffset: 700, fillOpacity: 0 },
    visible: {
      strokeDashoffset: 0,
      fillOpacity: 1,
      transition: {
        strokeDashoffset: { duration: 2.4, delay: delay + d, ease },
        fillOpacity: { duration: 1.2, delay: delay + d + 1.4, ease },
      },
    },
  });

  return (
    <motion.svg
      className={`monogram ${className ?? ''}`}
      width={size}
      height={size}
      viewBox="0 0 240 240"
      role="img"
      aria-label="Isaac and Kaitlyn monogram"
      initial="hidden"
      animate={fontsReady ? 'visible' : 'hidden'}
    >
      <motion.circle cx="120" cy="120" r="112" className="monogram__ring" pathLength={1} variants={draw(0)} />
      <motion.circle
        cx="120"
        cy="120"
        r="104"
        className="monogram__ring monogram__ring--thin"
        pathLength={1}
        variants={draw(0.25)}
      />
      <motion.circle cx="120" cy="8" r="2.5" className="monogram__dot" variants={draw(1.4)} />
      <motion.circle cx="120" cy="232" r="2.5" className="monogram__dot" variants={draw(1.4)} />

      <motion.text
        x="90"
        y="150"
        textAnchor="middle"
        className="monogram__letter monogram__letter--i"
        style={{ strokeDasharray: 700 }}
        variants={letter(0.4)}
      >
        I
      </motion.text>
      <motion.text
        x="124"
        y="160"
        textAnchor="middle"
        className="monogram__letter monogram__letter--k"
        style={{ strokeDasharray: 700 }}
        variants={letter(0.8)}
      >
        K
      </motion.text>
    </motion.svg>
  );
}
