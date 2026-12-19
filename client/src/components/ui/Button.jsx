import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { springSoft } from '../../utils/motion';

const variants = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 shadow-sm hover:shadow-(--shadow-glow) dark:bg-brand-500 dark:hover:bg-brand-400',
  secondary:
    'bg-surface-muted text-text border border-border hover:bg-border',
  outline:
    'bg-transparent border border-border-strong text-text hover:bg-surface-muted',
  ghost:
    'bg-transparent text-text-secondary hover:bg-surface-muted hover:text-text',
  danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
};

const sizes = {
  sm: 'h-9 px-3 text-sm rounded-md',
  md: 'h-11 px-4 text-sm rounded-[12px]',
  lg: 'h-12 px-5 text-base rounded-[12px]',
  icon: 'h-10 w-10 rounded-[12px] p-0',
};

export default function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled || loading ? 1 : 1.025, y: disabled || loading ? 0 : -1 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      transition={springSoft}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin-slow rounded-full border-2 border-current border-r-transparent" />
      )}
      {children}
    </motion.button>
  );
}
