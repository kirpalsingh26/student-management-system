import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function LoadingSpinner({ className, size = 'md' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-[3px]',
  };

  return (
    <div className="relative inline-flex items-center justify-center" role="status" aria-label="Loading">
      <motion.div
        className={cn(
          'rounded-full border-brand-600/25',
          sizes[size],
          className
        )}
        aria-hidden
      />
      <motion.div
        className={cn(
          'absolute inset-0 rounded-full border-brand-600 border-r-transparent',
          sizes[size]
        )}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}
