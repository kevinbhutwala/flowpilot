import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  variant?: 'default' | 'glass' | 'glow' | 'elevated';
}

export function Card({
  className,
  hoverable = false,
  variant = 'default',
  children,
  ...props
}: CardProps) {
  const variantStyles = {
    default:
      'bg-white dark:bg-[#0F0F16] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-white/[0.08] shadow-2xs',
    glass:
      'bg-white/80 dark:bg-[#0F0F16]/80 backdrop-blur-xl text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-white/[0.08] shadow-card',
    glow:
      'bg-white dark:bg-[#0F0F16] text-slate-900 dark:text-slate-100 border border-brand-500/30 dark:border-brand-500/20 shadow-glow',
    elevated:
      'bg-white dark:bg-[#12121B] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-white/[0.1] shadow-float',
  };

  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-200',
        variantStyles[variant],
        hoverable &&
          'hover:border-brand-500/40 dark:hover:border-brand-500/40 hover:shadow-card hover:-translate-y-0.5 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('p-5 pb-3 flex flex-col space-y-1.5', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight', className)} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-xs text-slate-500 dark:text-slate-400', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('p-5 pt-0', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('p-5 pt-0 flex items-center border-t border-slate-200 dark:border-white/[0.08] mt-4', className)} {...props}>
      {children}
    </div>
  );
}

