import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  X,
  Flame,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDataStore } from "@/stores/useDataStore";

export function DemoWalkthroughTour() {
  const navigate = useNavigate();
  const { industry, organization } = useDataStore();
  const terminology = industry.terminology;

  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<number>(1);

  const steps = [
    {
      step: 1,
      tag: "01 • PRIORITIZE",
      title: `Explore ${terminology.customer} Intelligence`,
      description: "See how incoming inquiries are automatically evaluated with explainable purchase intent scores.",
      actionText: "View Leads Pipeline →",
      actionUrl: "/app/leads",
    },
    {
      step: 2,
      tag: "02 • ASSISTED COPILOT",
      title: "Review AI-Drafted Replies",
      description: "Inspect contextual, guardrail-verified response recommendations that staff can edit or send in 1 click.",
      actionText: "Open AI Inbox →",
      actionUrl: "/app/inbox",
    },
    {
      step: 3,
      tag: "03 • REVENUE RESCUE",
      title: "Recover Silent Drop-Offs",
      description: "Prevent high-value inquiries from quietly disappearing with automated staff follow-up queues.",
      actionText: "View Revenue Recovery →",
      actionUrl: "/app/revenue",
    },
  ];

  const activeStep = steps.find((s) => s.step === currentStep) || steps[0];

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 max-w-sm w-full bg-white dark:bg-[#0F0F16] rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-xl p-4 animate-in slide-in-from-bottom-5 duration-200 select-none">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-brand-500 text-white flex items-center justify-center shadow-xs">
            <Sparkles className="w-3 h-3" />
          </div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            DEMO GUIDE ({currentStep}/3)
          </span>
        </div>

        <button
          onClick={() => setIsVisible(false)}
          className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
          title="Dismiss guide"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="py-3 space-y-1.5 text-xs">
        <span className="text-[10px] font-mono uppercase font-bold text-brand-600 dark:text-brand-400">
          {activeStep.tag}
        </span>
        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{activeStep.title}</h4>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          {activeStep.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/[0.08]">
        <button
          onClick={() => setCurrentStep((prev) => (prev > 1 ? prev - 1 : 3))}
          className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium"
        >
          Previous
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="brand"
            size="sm"
            onClick={() => {
              navigate(activeStep.actionUrl);
              if (currentStep < 3) {
                setCurrentStep(currentStep + 1);
              } else {
                setIsVisible(false);
              }
            }}
            className="h-7 text-xs font-bold shadow-xs px-3"
          >
            {activeStep.actionText}
          </Button>
        </div>
      </div>
    </div>
  );
}
