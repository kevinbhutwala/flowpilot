import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'brand' | 'success' | 'warning' | 'danger' | 'outline' | 'neutral' | 'glow';
  size?: 'xs' | 'sm' | 'md';
  dot?: boolean;
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1.5 font-bold rounded-full border transition-colors select-none font-mono';

  const variants = {
    default: 'bg-slate-100 dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-white/10',
    neutral: 'bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10',
    brand: 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border-brand-500/20 shadow-2xs',
    success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    danger: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    outline: 'bg-transparent text-slate-700 dark:text-slate-300 border-slate-300 dark:border-white/20',
    glow: 'bg-brand-500/15 text-brand-600 dark:text-brand-300 border-brand-500/30 shadow-glow',
  };

  const dotColors = {
    default: 'bg-slate-400',
    neutral: 'bg-slate-400',
    brand: 'bg-brand-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    outline: 'bg-slate-400',
    glow: 'bg-brand-400 animate-pulse',
  };

  const sizes = {
    xs: 'text-[9px] px-1.5 py-0.2 uppercase tracking-wider',
    sm: 'text-[10px] px-2 py-0.5 uppercase tracking-wider',
    md: 'text-xs px-2.5 py-0.5',
  };

  return (
    <span className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />}
      {children}
    </span>
  );
}

