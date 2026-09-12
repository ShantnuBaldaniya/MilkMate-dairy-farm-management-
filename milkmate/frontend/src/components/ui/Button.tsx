import { ButtonHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost' | 'secondary' | 'success';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center rounded-2xl border border-transparent px-4 py-2 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
          variant === 'default' && 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
          variant === 'ghost' && 'bg-white/5 text-slate-100 hover:bg-white/10 border-white/10',
          variant === 'secondary' && 'bg-slate-800 text-slate-100 hover:bg-slate-700',
          variant === 'success' && 'bg-emerald-400 text-slate-950 hover:bg-emerald-300',
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
