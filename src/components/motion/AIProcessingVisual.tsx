import React, { useState, useEffect } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: string;
  label: string;
}

const STEPS: Step[] = [
  { id: 'intent', label: 'Intent detected (Teeth Whitening)' },
  { id: 'score', label: 'Lead scored (🔥 87 High Intent)' },
  { id: 'extract', label: 'Patient details & urgency extracted' },
  { id: 'action', label: 'Clinical follow-up draft recommended' },
];

export function AIProcessingVisual({
  className = '',
  autoPlay = true,
}: {
  className?: string;
  autoPlay?: boolean;
}) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev < STEPS.length) {
          setCompletedSteps((c) => [...c, STEPS[prev].id]);
          return prev + 1;
        } else {
          setIsDone(true);
          return prev;
        }
      });
    }, 600);

    return () => clearInterval(interval);
  }, [autoPlay]);

  return (
    <div
      className={cn(
        'p-5 rounded-2xl bg-slate-900 dark:bg-[#0F0F16] text-white border border-slate-800 dark:border-white/[0.08] shadow-xl text-xs space-y-3',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-800 dark:border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {isDone ? 'ANALYSIS COMPLETE' : 'ANALYZING CONVERSATION'}
          </span>
        </div>
        <span className="font-mono text-[10px] text-brand-400">
          {Math.min(completedSteps.length, 4)} / 4 CHECKS
        </span>
      </div>

      <div className="space-y-2 pt-1">
        {STEPS.map((step, idx) => {
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = activeStepIndex === idx;

          return (
            <div
              key={step.id}
              style={{
                transitionDuration: '300ms',
              }}
              className={cn(
                'flex items-center gap-2.5 transition-all text-[11px]',
                isCompleted
                  ? 'text-emerald-400'
                  : isCurrent
                  ? 'text-white font-medium'
                  : 'text-slate-500'
              )}
            >
              <div
                className={cn(
                  'w-4 h-4 rounded-full flex items-center justify-center text-[9px] border transition-colors shrink-0',
                  isCompleted
                    ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-400'
                    : isCurrent
                    ? 'border-brand-500 text-brand-400 animate-spin'
                    : 'border-slate-700 dark:border-white/10 text-transparent'
                )}
              >
                {isCompleted ? <Check className="w-2.5 h-2.5" /> : '•'}
              </div>
              <span className="truncate">{step.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
