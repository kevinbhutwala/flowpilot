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
        <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA]">
          {category}
        </span>
      )}
      <h2 className="heading-section font-bold text-[#0B0B0F] dark:text-[#F4F4F5]">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-[#6B6B73] dark:text-[#A1A1AA] leading-relaxed pt-1">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
