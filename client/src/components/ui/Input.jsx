import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const Input = forwardRef(function Input(
  { label, error, className, id, required, hint, ...props },
  ref
) {
  const inputId = id || props.name;

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text"
        >
          {label}
          {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={cn(
          'w-full h-11 px-3.5 rounded-[12px] bg-(--color-surface) border text-sm text-text placeholder:text-text-muted transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 focus:shadow-(--shadow-glow)',
          error
            ? 'border-red-500 focus:ring-red-500/30 focus:border-red-500'
            : 'border-border-strong',
          className
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {hint && !error && (
        <p className="text-xs text-text-muted">{hint}</p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;