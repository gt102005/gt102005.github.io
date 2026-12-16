import { useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

export default function RopePull({ isDark, onToggle }) {
  const dragY = useMotionValue(0);
  const [isPulling, setIsPulling] = useState(false);
  const [flash, setFlash] = useState(false);

  // Dynamically stretch the SVG cord height based on pull distance
  const cordHeight = useTransform(dragY, [0, 80], [56, 136]);

  const triggerPullFeedback = () => {
    setFlash(true);
    onToggle();
    setTimeout(() => setFlash(false), 450);
  };

  const handleClickPull = () => {
    // Realistic quick yank down and spring back
    animate(dragY, 44, {
      duration: 0.14,
      onComplete: () => {
        triggerPullFeedback();
        animate(dragY, 0, { type: 'spring', stiffness: 360, damping: 14 });
      },
    });
  };

  return (
    <div
      className="fixed top-14 right-4 z-40 flex flex-col items-center sm:right-8"
      title="Pull or click the cord to toggle Dark / Light theme"
    >
      {/* Subtle radial flash when switched */}
      {flash && (
        <motion.div
          initial={{ scale: 0.3, opacity: 0.85 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute top-14 h-16 w-16 rounded-full bg-amber-400/50 blur-xl"
        />
      )}

      {/* Anchor Ring */}
      <div className="h-2 w-5 rounded-b-full border border-t-0 border-violet-500/40 bg-slate-800/80 dark:bg-violet-950/90" />

      {/* Hanging swaying assembly */}
      <div className={`relative flex flex-col items-center ${isPulling ? '' : 'animate-rope-sway'}`}>
        {/* Dynamic braided cord */}
        <motion.div
          style={{ height: cordHeight }}
          className="w-[3px] rounded-full bg-gradient-to-b from-violet-500 via-fuchsia-400 to-amber-400 shadow-[0_0_8px_rgba(167,139,250,0.6)]"
        />

        {/* Draggable / Clickable Tassel Handle */}
        <motion.button
          type="button"
          aria-label="Pull cord to switch theme"
          drag="y"
          dragConstraints={{ top: 0, bottom: 72 }}
          dragElastic={0.18}
          style={{ y: 0 }}
          onDragStart={() => setIsPulling(true)}
          onDrag={(_, info) => {
            dragY.set(Math.max(0, info.offset.y));
          }}
          onDragEnd={(_, info) => {
            setIsPulling(false);
            if (info.offset.y > 26) {
              triggerPullFeedback();
            }
            animate(dragY, 0, { type: 'spring', stiffness: 380, damping: 14 });
          }}
          onClick={handleClickPull}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          className="group relative -mt-1 flex h-10 w-10 cursor-grab items-center justify-center rounded-full border-2 border-amber-400/80 bg-gradient-to-br from-violet-600 to-fuchsia-600 text-amber-200 shadow-lg shadow-violet-500/35 active:cursor-grabbing dark:from-amber-400 dark:to-orange-500 dark:text-slate-950"
        >
          <Lightbulb className="h-4 w-4 transition-transform group-hover:rotate-12" />
          <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-lg border border-violet-500/30 bg-slate-900/90 px-2.5 py-1 font-mono text-[10px] font-medium text-violet-200 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            {isDark ? 'Pull for Light' : 'Pull for Dark'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
