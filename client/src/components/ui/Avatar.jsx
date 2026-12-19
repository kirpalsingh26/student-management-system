import { cn } from '../../utils/cn';
import { getInitials } from '../../utils/cn';

export default function Avatar({
  src,
  name = '',
  size = 'md',
  className,
}) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-lg',
    xl: 'h-24 w-24 text-2xl',
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Avatar'}
        className={cn(
          'rounded-full object-cover ring-2 ring-border transition-transform duration-200 hover:scale-105',
          sizes[size],
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-semibold bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300 ring-2 ring-border transition-transform duration-200 hover:scale-105',
        sizes[size],
        className
      )}
      aria-label={name || 'Avatar'}
    >
      {getInitials(name) || '?'}
    </div>
  );
}