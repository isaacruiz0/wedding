import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Monogram } from '../components/Monogram';
import { couple } from '../data/content';
import { CURTAIN_DELAY, fadeUp, stagger } from '../lib/motion';

export function ThankYou() {
  const navigate = useNavigate();
  const state = useLocation().state as { name?: string; attending?: boolean } | null;
  const firstName = state?.name?.split(' ')[0];

  const message =
    state?.attending === false
      ? 'We’ll miss you dearly, and we’re so grateful you let us know. You’ll be in our hearts on the day.'
      : `Your RSVP has been received. We can’t wait to celebrate with you on ${couple.date}.`;

  return (
    <section className="thanks">
      <motion.div
        className="thanks__inner"
        variants={stagger(0.18, CURTAIN_DELAY + 0.4)}
        initial="hidden"
        animate="visible"
      >
        <Monogram size={120} delay={CURTAIN_DELAY} />
        <motion.h1 className="thanks__title" variants={fadeUp}>
          Thank you{firstName ? `, ${firstName}` : ''}
        </motion.h1>
        <motion.p className="thanks__message" variants={fadeUp}>
          {message}
        </motion.p>
        <motion.p className="thanks__sign" variants={fadeUp}>
          With love, {couple.first} &amp; {couple.second}
        </motion.p>
        <motion.div variants={fadeUp}>
          <button className="btn btn--ghost" onClick={() => navigate('/')}>
            Back to home
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
