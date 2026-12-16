import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import RopePull from './components/RopePull';
import ScrollTopButton from './components/ScrollTopButton';
import Hero from './components/Hero';
import AboutProfiles from './components/AboutProfiles';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href) => {
    const target = href === '#top' ? 0 : document.querySelector(href);
    if (lenisRef.current && target !== null) {
      lenisRef.current.scrollTo(target, {
        offset: href === '#top' ? 0 : -64,
        duration: 1.05,
      });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Navbar isDark={isDark} toggleTheme={toggleTheme} onNavigate={handleNavigate} />
      <RopePull isDark={isDark} onToggle={toggleTheme} />
      <ScrollTopButton onNavigate={handleNavigate} />

      <main>
        <Hero isDark={isDark} onNavigate={handleNavigate} />
        <AboutProfiles />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact onNavigate={handleNavigate} />
    </div>
  );
}
