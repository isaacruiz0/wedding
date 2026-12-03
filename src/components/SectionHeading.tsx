import { motion } from 'framer-motion';
import { ease, fadeUp, stagger } from '../lib/motion';

interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, subtitle }: Props) {
  return (
    <motion.header
      className="section-heading"
      variants={stagger(0.15)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
    >
      <motion.p className="eyebrow" variants={fadeUp}>
        {eyebrow}
      </motion.p>
      <motion.h2 className="section-heading__title" variants={fadeUp}>
        {title}
      </motion.h2>
      <Ornament />
      {subtitle && (
        <motion.p className="section-heading__subtitle" variants={fadeUp}>
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  );
}

export function Ornament() {
  const line = {
    hidden: { strokeDashoffset: 1 },
    visible: { strokeDashoffset: 0, transition: { duration: 1.4, ease } },
  };
  return (
    <motion.svg className="ornament" viewBox="0 0 160 16" aria-hidden="true" variants={stagger(0)}>
      <motion.path d="M4 8 H66" pathLength={1} variants={line} />
      <motion.path d="M156 8 H94" pathLength={1} variants={line} />
      <motion.path
        d="M80 1 L87 8 L80 15 L73 8 Z"
        className="ornament__diamond"
        variants={{
          hidden: { scale: 0, rotate: -45, opacity: 0 },
          visible: { scale: 1, rotate: 0, opacity: 1, transition: { duration: 0.9, delay: 0.6, ease } },
        }}
        style={{ originX: '80px', originY: '8px' }}
      />
    </motion.svg>
  );
}
