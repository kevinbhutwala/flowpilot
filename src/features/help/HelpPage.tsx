import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Sparkles, BookOpen, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MEDICAL_SAFETY_SYSTEM_PROMPT } from '@/constants';

export function HelpPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200 text-xs">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
          Help, Ethics & Medical Safety Guide
        </h1>
        <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
          Understanding how FlowPilot safeguards your clinic reputation while maximizing appointment conversions.
        </p>
      </div>

      {/* Safety Guardrail Banner */}
      <Card className="p-6 bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 space-y-3">
        <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-bold text-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>The FlowPilot Dental Medical Safety Mandate</span>
        </div>
        <p className="text-emerald-800 dark:text-emerald-300 leading-relaxed">
          FlowPilot is engineered specifically to prevent algorithmic malpractice liabilities. The AI will never diagnose tooth conditions, prescribe medications, or promise medical cures. It strictly functions as an operations copilot that encourages in-person clinical consultations and digital X-rays.
        </p>
      </Card>

      {/* System Rules */}
      <Card className="p-6 space-y-4 shadow-xs">
        <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">Active AI Safety System Prompt</h3>
        <pre className="bg-[#0B0B0F] text-slate-200 p-4 rounded-xl font-mono text-[11px] whitespace-pre-wrap leading-relaxed border border-[#27272A]">
          {MEDICAL_SAFETY_SYSTEM_PROMPT.trim()}
        </pre>
      </Card>

      {/* FAQ Guide */}
      <Card className="p-6 space-y-4 shadow-xs">
        <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">Operational Best Practices for Clinic Staff</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#0B0B0F] dark:text-white">Always Review AI Follow-ups Before Dispatch</p>
              <p className="text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
                While FlowPilot drafts responses based on your clinic preferences, your reception team retains full approval control.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#0B0B0F] dark:text-white">Prioritize Hot Leads (Score &ge;80)</p>
              <p className="text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
                Hot leads represent high-intent patients ready to book high-ticket procedures (e.g. Aligners, Implants, Veneers). Contacting them within 15 minutes yields a 70%+ conversion rate.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
