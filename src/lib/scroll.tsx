import Lenis from 'lenis';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

const NAV_OFFSET = 72;

const ScrollContext = createContext<Lenis | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const instance = new Lenis({ duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    let frame = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    setLenis(instance);

    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <ScrollContext.Provider value={lenis}>{children}</ScrollContext.Provider>;
}

type Target = string | number;

/** Smoothly scroll to a selector (e.g. "#rsvp") or a pixel offset. */
export function useScrollTo() {
  const lenis = useContext(ScrollContext);

  return useCallback(
    (target: Target, opts: { immediate?: boolean } = {}) => {
      if (lenis) {
        lenis.scrollTo(target, {
          offset: typeof target === 'number' ? 0 : -NAV_OFFSET,
          duration: 1.8,
          immediate: opts.immediate,
        });
        return;
      }
      const behavior = opts.immediate ? 'instant' : 'smooth';
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior });
      } else {
        const el = document.querySelector(target);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET, behavior });
      }
    },
    [lenis],
  );
}
