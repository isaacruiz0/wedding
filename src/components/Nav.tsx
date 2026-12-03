import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ease } from '../lib/motion';
import { useScrollTo } from '../lib/scroll';

const links = [
  { id: 'story', label: 'Our Story' },
  { id: 'schedule', label: 'The Day' },
  { id: 'rsvp', label: 'RSVP' },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const scrollTo = useScrollTo();

  // Tuck away while scrolling down, return on scroll up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
    setScrolled(y > 40);
  });

  const goTo = (id: string) => {
    if (location.pathname === '/') scrollTo(`#${id}`);
    else navigate('/', { state: { scrollTo: id } });
  };

  const goHome = () => {
    if (location.pathname === '/') scrollTo(0);
    else navigate('/');
  };

  return (
    <motion.div
      className="nav-wrap"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.6, ease }}
    >
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease }}
      >
        <button className="nav__brand" onClick={goHome} aria-label="Back to top">
          I<span>&amp;</span>K
        </button>
        <nav aria-label="Main">
          <ul className="nav__links">
            {links.map((link) => (
              <li key={link.id}>
                <button className="nav__link" onClick={() => goTo(link.id)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </motion.header>
    </motion.div>
  );
}
