import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { OurStory } from '../components/OurStory';
import { RsvpForm } from '../components/RsvpForm';
import { Timeline } from '../components/Timeline';
import { useScrollTo } from '../lib/scroll';

export function Home() {
  const location = useLocation();
  const scrollTo = useScrollTo();
  const target = (location.state as { scrollTo?: string } | null)?.scrollTo;

  // Arriving from another page via a nav link: scroll once the curtain lifts
  useEffect(() => {
    if (!target) return;
    const id = setTimeout(() => scrollTo(`#${target}`), 900);
    window.history.replaceState({}, '');
    return () => clearTimeout(id);
  }, [target, scrollTo]);

  return (
    <>
      <Hero />
      <OurStory />
      <Timeline />
      <RsvpForm />
      <Footer />
    </>
  );
}
