import { HTMLAttributes } from 'react';
import clsx from 'clsx';

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={clsx('glass-card p-5 rounded-[2rem] border-white/10 shadow-glass', className)}
      {...props}
    />
  );
};
