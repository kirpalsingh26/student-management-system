import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn, formatNumber } from '../../utils/cn';
import { easeOut, springSoft } from '../../utils/motion';

function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const end = Number(target) || 0;
    if (reduceMotion) {
      setValue(end);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, reduceMotion]);

  return value;
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  change,
  index = 0,
  accent = 'brand',
}) {
  const display = useCountUp(value);
  const accents = {
    brand:
      'bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-300',
    success:
      'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300',
    warning:
      'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300',
    muted:
      'bg-surface-muted text-text-secondary',
  };

  const ringAccents = {
    brand: 'group-hover:shadow-(--shadow-glow)',
    success:
      'group-hover:shadow-[0_0_0_1px_rgba(16,185,129,0.12),0_8px_24px_rgba(16,185,129,0.12)]',
    warning:
      'group-hover:shadow-[0_0_0_1px_rgba(245,158,11,0.12),0_8px_24px_rgba(245,158,11,0.12)]',
    muted: 'group-hover:shadow-(--shadow-md)',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: easeOut }}
      whileHover={{ y: -4 }}
      className={cn(
        'group rounded-xl border border-border bg-(--color-surface-elevated) p-5 shadow-(--shadow-sm) transition-shadow duration-300',
        ringAccents[accent]
      )}
    >
      <div className="flex items-start justify-between">
        <motion.div
          whileHover={{ rotate: -6, scale: 1.08 }}
          transition={springSoft}
          className={cn(
            'h-11 w-11 rounded-[12px] flex items-center justify-center',
            accents[accent]
          )}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
        {change !== undefined && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.07 }}
            className="text-xs font-medium px-2 py-1 rounded-full bg-surface-muted text-text-secondary"
          >
            {change}%
          </motion.span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-text tabular-nums">
        {formatNumber(display)}
      </p>
      <p className="mt-1 text-sm text-text-secondary">{label}</p>
    </motion.div>
  );
}
