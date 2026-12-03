import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Nav } from './components/Nav';
import { PageTransition } from './components/PageTransition';
import { useScrollTo } from './lib/scroll';
import { Home } from './pages/Home';
import { ThankYou } from './pages/ThankYou';

export default function App() {
  const location = useLocation();
  const scrollTo = useScrollTo();

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => scrollTo(0, { immediate: true })}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/thank-you" element={<PageTransition><ThankYou /></PageTransition>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  );
}
