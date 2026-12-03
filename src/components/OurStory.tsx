import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { story, storyPhoto } from '../data/content';
import { ease, fadeUp, stagger } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

export function OurStory() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section className="section story" id="story">
      <SectionHeading eyebrow="Chapter One" title="Our Story" />

      <div className="story__grid">
        <motion.div
          ref={photoRef}
          className="story__photo"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="story__photo-inner" style={{ y: photoY }}>
            <motion.div
              className="story__photo-zoom"
              variants={{ hidden: { scale: 1.2 }, visible: { scale: 1, transition: { duration: 2.2, ease } } }}
            >
              {storyPhoto ? (
                <img src={storyPhoto} alt="Isaac and Kaitlyn" />
              ) : (
                <div className="story__placeholder">
                  <span>I&amp;K</span>
                </div>
              )}
            </motion.div>
          </motion.div>
          {/* Sand-colored veil that lifts away to unveil the arch */}
          <motion.div
            className="story__photo-veil"
            style={{ originY: 0 }}
            variants={{ hidden: { scaleY: 1 }, visible: { scaleY: 0, transition: { duration: 1.6, ease } } }}
          />
        </motion.div>

        <ol className="story__chapters">
          {story.map((chapter) => (
            <motion.li
              key={chapter.title}
              className="story__chapter"
              variants={stagger(0.12)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              <motion.span className="story__year" variants={fadeUp}>
                {chapter.year}
              </motion.span>
              <motion.h3 variants={fadeUp}>{chapter.title}</motion.h3>
              <motion.p variants={fadeUp}>{chapter.body}</motion.p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
