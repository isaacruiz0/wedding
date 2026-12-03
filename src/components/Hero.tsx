import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { couple } from '../data/content';
import { CURTAIN_DELAY, ease, fadeUp, stagger } from '../lib/motion';
import { useScrollTo } from '../lib/scroll';
import { Monogram } from './Monogram';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} className="hero" id="top">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__glow hero__glow--blue" />
        <div className="hero__glow hero__glow--olive" />
      </div>

      <motion.div
        className="hero__inner"
        style={{ y, opacity }}
        variants={stagger(0.18, CURTAIN_DELAY + 0.6)}
        initial="hidden"
        animate="visible"
      >
        <Monogram size={168} delay={CURTAIN_DELAY} className="hero__monogram" />

        <motion.p className="eyebrow" variants={fadeUp}>
          Together with their families
        </motion.p>

        <h1 className="hero__names">
          <motion.span variants={fadeUp}>{couple.first}</motion.span>
          <motion.span className="hero__amp" variants={fadeUp}>
            &amp;
          </motion.span>
          <motion.span variants={fadeUp}>{couple.second}</motion.span>
        </h1>

        <motion.p className="hero__meta" variants={fadeUp}>
          {couple.date}
        </motion.p>

        <motion.div className="hero__actions" variants={fadeUp}>
          <button className="btn btn--ghost" onClick={() => scrollTo('#story')}>
            Our Story
          </button>
          <button className="btn btn--solid" onClick={() => scrollTo('#rsvp')}>
            RSVP
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        className="scroll-cue"
        onClick={() => scrollTo('#story')}
        aria-label="Scroll to our story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: CURTAIN_DELAY + 2.2, duration: 1.2, ease }}
      >
        <span>Scroll</span>
        <span className="scroll-cue__line" />
      </motion.button>
    </section>
  );
}
