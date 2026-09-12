import { HTMLAttributes } from 'react';
import clsx from 'clsx';

export const Skeleton = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={clsx('animate-pulse rounded-3xl bg-slate-800/80', className)}
      {...props}
    />
  );
};
