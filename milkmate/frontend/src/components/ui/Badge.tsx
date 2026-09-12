import { HTMLAttributes } from 'react';
import clsx from 'clsx';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'secondary';
}

export const Badge = ({ className, variant = 'default', ...props }: BadgeProps) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-100',
        variant === 'default' && 'bg-slate-700/80',
        variant === 'success' && 'bg-emerald-500/20 text-emerald-300',
        variant === 'secondary' && 'bg-slate-800/60 text-slate-200',
        variant === 'warning' && 'bg-amber-500/20 text-amber-300',
        variant === 'danger' && 'bg-rose-500/20 text-rose-300',
        className
      )}
      {...props}
    />
  );
};
