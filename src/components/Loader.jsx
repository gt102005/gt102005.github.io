import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';

const bootMessages = [
  'Initializing full-stack environment...',
  'Loading 3+ automation frameworks...',
  'Syncing Burp Suite AppSec checks...',
  'Launching Gopal Tayade Portfolio...',
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setMsgIndex(Math.min(bootMessages.length - 1, Math.floor((pct / 100) * bootMessages.length)));

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        y: '-100%',
        opacity: 0.9,
        transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#07060d] text-white"
    >
      {/* Ambient violet & emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-violet-600/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute translate-x-28 translate-y-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-6 text-center">
        {/* Monogram Emblem */}
        <div className="relative mb-7 flex items-center justify-center">
          <span className="animate-pulse-ring absolute h-24 w-24 rounded-full border border-violet-400/50" />
          <motion.div
            initial={{ scale: 0.7, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            className="flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-400/40 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-amber-500 shadow-2xl shadow-violet-500/30"
          >
            <Terminal className="h-9 w-9 text-white" />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-2xl font-bold tracking-tight"
        >
          Gopal<span className="text-violet-400">.</span>dev
        </motion.p>

        {/* Animated Boot Status */}
        <div className="mt-3 h-5 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="font-mono text-xs text-violet-300"
            >
              &gt; {bootMessages[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 w-full">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>LOADING SYSTEM</span>
            <span className="text-amber-300">{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-7 font-mono text-[11px] text-slate-500 underline-offset-4 transition hover:text-violet-300 hover:underline"
        >
          Skip intro →
        </button>
      </div>
    </motion.div>
  );
}
