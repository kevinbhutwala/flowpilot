import React from 'react';
import { cn } from '@/lib/utils';
import { ScrollReveal } from '@/components/common/ScrollReveal';

interface SectionHeadingProps {
  category?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  category,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <ScrollReveal animation="fade-up" className={cn('space-y-3', align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl', className)}>
      {category && (
        <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
          {category}
        </span>
      )}
      <h2 className="heading-section font-bold text-slate-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
