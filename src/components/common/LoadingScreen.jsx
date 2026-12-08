import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function LoadingScreen() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setVisible(false), 750);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg text-ink"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-borderc bg-surface shadow-glow">
              <span className="font-display text-2xl font-bold text-accent">S</span>
              <span className="absolute inset-0 rounded-2xl border-2 border-accent/40 animate-ping" />
            </div>
            <div className="text-center">
              <p className="font-display text-sm tracking-[0.25em] uppercase text-muted">
                {portfolioData.personal.name}
              </p>
            </div>
            <div className="h-1 w-36 overflow-hidden rounded-full bg-elevated">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="h-full w-full rounded-full bg-gradient-to-r from-accent to-accent2"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
