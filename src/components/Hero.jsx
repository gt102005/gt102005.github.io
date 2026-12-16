import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Sparkles, ShieldCheck, Code2 } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { WaveCanvas, WaveDivider } from './WaveEffects';

export default function Hero({ isDark, onNavigate }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleNav = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="bg-grid-pattern relative overflow-hidden pt-28 pb-6 sm:pt-36"
    >
      {/* Ambient gradient blobs */}
      <motion.div
        style={{ opacity: bgOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl dark:bg-violet-600/15"
      />
      <motion.div
        style={{ opacity: bgOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/5 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl dark:bg-emerald-500/10"
      />

      {/* Interactive animated sine wave ribbons */}
      <WaveCanvas isDark={isDark} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div style={{ y: textY }} className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profileData.availability}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <p className="mb-2 flex items-center gap-2 text-lg font-medium text-slate-600 sm:text-xl dark:text-slate-300">
                <span className="animate-wave-hand text-2xl sm:text-3xl" role="img" aria-label="Waving hand">
                  👋
                </span>
                <span>Hi there, I&apos;m</span>
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
                <span className="animate-gradient-text bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400 bg-clip-text text-transparent">
                  {profileData.name}
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 flex h-10 items-center gap-2.5 text-lg font-semibold text-slate-700 sm:text-2xl dark:text-slate-200"
            >
              <Sparkles className="h-5 w-5 shrink-0 text-amber-500" />
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                    className="block"
                  >
                    {profileData.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
            >
              {profileData.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => handleNav(e, '#projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:scale-[1.03] hover:shadow-violet-500/40"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-violet-500 hover:text-violet-600 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-amber-400 dark:hover:text-amber-300"
              >
                <Mail className="h-4 w-4" />
                Get In Touch
              </a>
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-violet-500" />
                {profileData.location}
              </span>
            </motion.div>
          </motion.div>

          {/* Floating Code/Identity Card with parallax */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            whileHover={{ rotateY: 4, rotateX: -3, scale: 1.02 }}
            className="animate-float-slow lg:col-span-4"
          >
            <div className="relative rounded-2xl border border-violet-500/25 bg-white/85 p-5 shadow-2xl shadow-violet-500/15 backdrop-blur-xl dark:bg-[#100e1c]/90">
              <div className="mb-4 flex items-center justify-between border-b border-violet-500/15 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  gopal_tayade.json
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
{`{
  "engineer": "Gopal Tayade",
  "degree": "B.E. CSE (9.28 CGPA)",
  "stack": [
    "Python", "Java", "JavaScript",
    "FastAPI", "Django", "React",
    "PostgreSQL", "Docker", "Playwright"
  ],
  "automation": "3+ Frameworks",
  "security": "Burp Suite (OWASP Top 10)",
  "leetcode": "300+ solved"
}`}
              </pre>

              <div className="mt-4 flex items-center justify-between border-t border-violet-500/15 pt-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  Burp &amp; OWASP Ready
                </span>
                <span className="inline-flex items-center gap-1 text-violet-600 dark:text-amber-300">
                  <Code2 className="h-4 w-4" />
                  Distinction
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {profileData.highlights.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="rounded-2xl border border-violet-500/20 bg-white/80 p-4 backdrop-blur transition hover:border-violet-400/70 hover:shadow-lg hover:shadow-violet-500/10 dark:bg-[#100e1c]/80"
            >
              <p className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-amber-300">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <WaveDivider className="mt-10" />
    </section>
  );
}
