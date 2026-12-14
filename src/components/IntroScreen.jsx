import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { translations } from '../utils/translations.js';

export function IntroScreen({ lang, onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations[lang].home;

  useEffect(() => {
    const timeout = window.setTimeout(onComplete, shouldReduceMotion ? 500 : 2100);
    return () => window.clearTimeout(timeout);
  }, [onComplete, shouldReduceMotion]);

  return (
    <motion.div
      role="status"
      aria-label={t.loadingLabel}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.15 }}
        animate={shouldReduceMotion
          ? { opacity: 1, scale: 1 }
          : { opacity: [0, 1, 1], scale: [0.15, 1.12, 1] }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="[filter:drop-shadow(0_0_18px_rgba(34,211,238,0.8))]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="h-24 w-24 overflow-visible sm:h-28 sm:w-28"
        >
          <motion.circle
            cx="50"
            cy="50"
            r="36"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="14"
            className="blur-[6px]"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.75, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.28, ease: 'easeOut' }}
          />
          <motion.circle
            cx="50"
            cy="50"
            r="36"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="6"
            className="drop-shadow-[0_0_18px_rgba(34,211,238,1)]"
            initial={shouldReduceMotion ? false : { opacity: 0.15 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.35, ease: 'easeOut' }}
          />
          <motion.circle
            cx="50"
            cy="50"
            r="36"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="16 210"
            initial={{ strokeDashoffset: 0, opacity: shouldReduceMotion ? 1 : 0 }}
            animate={shouldReduceMotion ? undefined : { strokeDashoffset: -226, opacity: 1 }}
            transition={shouldReduceMotion ? undefined : { strokeDashoffset: { duration: 2.2, delay: 0.85, ease: 'linear', repeat: Infinity }, opacity: { duration: 0.3, delay: 0.85 } }}
            className="drop-shadow-[0_0_9px_rgba(255,255,255,0.95)]"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
