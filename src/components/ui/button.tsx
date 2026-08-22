import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'brand' | 'glow' | 'glass';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none';

    const variants = {
      primary: 'bg-brand-600 text-white hover:bg-brand-500 shadow-2xs hover:shadow-glow border border-brand-500/30',
      brand: 'bg-brand-600 text-white hover:bg-brand-500 shadow-2xs hover:shadow-glow border border-brand-500/30',
      glow: 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white hover:from-brand-500 hover:to-indigo-500 shadow-glow hover:shadow-glowEmerald border border-white/20',
      glass: 'bg-white/10 dark:bg-white/[0.08] backdrop-blur-md text-slate-800 dark:text-white border border-slate-200/60 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/15',
      secondary: 'bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/[0.1] border border-slate-200 dark:border-white/[0.08]',
      outline: 'border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-black/20 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 shadow-2xs',
      ghost: 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-slate-900 dark:hover:text-white',
      danger: 'bg-rose-600 text-white hover:bg-rose-500 shadow-2xs hover:shadow-glowRose border border-rose-500/30',
      success: 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-2xs hover:shadow-glowEmerald border border-emerald-500/30',
    };

    const sizes = {
      xs: 'h-7 px-2.5 text-[11px] rounded-lg gap-1',
      sm: 'h-8 px-3 text-xs rounded-xl gap-1.5',
      md: 'h-9 px-4 text-xs font-bold rounded-xl gap-2',
      lg: 'h-11 px-6 text-sm font-bold rounded-xl gap-2.5',
      icon: 'h-9 w-9 p-0 rounded-xl',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
        {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

