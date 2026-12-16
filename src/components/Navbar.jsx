import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sun, Moon, Terminal, Github, Linkedin } from 'lucide-react';

const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, toggleTheme, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollMid = window.scrollY + window.innerHeight * 0.32;
      let current = 'top';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollMid) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-violet-500/15 bg-white/80 backdrop-blur-xl dark:border-violet-400/15 dark:bg-[#07060d]/85 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400"
      />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-amber-500 text-white shadow-md shadow-violet-500/25 transition-transform duration-300 group-hover:rotate-6">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-display">
            Gopal<span className="text-violet-500">.</span>dev
          </span>
        </a>

        {/* Clean Active-Pill Desktop Nav */}
        <div className="hidden items-center gap-1 rounded-2xl border border-violet-500/15 bg-white/60 p-1 backdrop-blur-md md:flex dark:bg-slate-900/50">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-sm shadow-violet-500/25"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/gt102005"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden rounded-lg p-2 text-slate-600 transition-colors hover:bg-violet-500/10 hover:text-violet-600 sm:inline-flex dark:text-slate-300 dark:hover:text-violet-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/gt102005"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden rounded-lg p-2 text-slate-600 transition-colors hover:bg-violet-500/10 hover:text-violet-600 sm:inline-flex dark:text-slate-300 dark:hover:text-violet-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="rounded-xl border border-violet-500/20 bg-white/70 p-2 text-slate-700 transition hover:border-violet-500 hover:text-violet-600 dark:border-violet-400/20 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-amber-300"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="rounded-xl border border-violet-500/20 p-2 text-slate-700 md:hidden dark:text-slate-200"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-violet-500/15 bg-white/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden dark:bg-[#07060d]/95"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-violet-500/15 text-violet-600 dark:text-amber-300'
                    : 'text-slate-700 hover:bg-violet-500/10 dark:text-slate-200'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
