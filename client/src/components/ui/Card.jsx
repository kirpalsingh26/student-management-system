import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { springSoft } from '../../utils/motion';

export default function Card({ children, className, hover = false, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -3 } : undefined}
      transition={springSoft}
      className={cn(
        'rounded-xl border border-border bg-(--color-surface-elevated) shadow-(--shadow-sm) transition-shadow duration-300',
        hover && 'hover:shadow-(--shadow-md)',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({ children, className }) {
  return (
    <div className={cn('px-5 pt-5 pb-3', className)}>{children}</div>
  );
}

export function CardContent({ children, className }) {
  return <div className={cn('px-5 pb-5', className)}>{children}</div>;
}

export function CardTitle({ children, className }) {
  return (
    <h3
      className={cn(
        'text-base font-semibold text-text',
        className
      )}
    >
      {children}
    </h3>
  );
}
