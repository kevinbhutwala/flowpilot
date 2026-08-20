import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

interface RevealTextProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  className?: string;
  delay?: number;
  wordDelay?: number;
  highlightWords?: string[];
  highlightClass?: string;
}

export function RevealText({
  children,
  as: Component = 'h2',
  className = '',
  delay = 0,
  wordDelay = 35,
  highlightWords = [],
  highlightClass = 'text-brand-500',
}: RevealTextProps) {
  const { ref, isVisible } = useScrollReveal<HTMLHeadingElement>({ threshold: 0.15 });

  const words = children.split(' ');

  return (
    <Component
      ref={ref as any}
      className={cn('inline-block tracking-tight', className)}
    >
      {words.map((word, index) => {
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase() === word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
        );

        return (
          <span
            key={index}
            className="inline-block overflow-hidden align-top mr-[0.28em] last:mr-0"
          >
            <span
              style={{
                transitionDuration: '650ms',
                transitionDelay: `${delay + index * wordDelay}ms`,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={cn(
                'inline-block transition-all will-change-transform',
                isVisible
                  ? 'opacity-100 translate-y-0 filter-none'
                  : 'opacity-0 translate-y-[110%] blur-[2px]',
                isHighlighted && highlightClass
              )}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Component>
  );
}
