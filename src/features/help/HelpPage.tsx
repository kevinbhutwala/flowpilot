import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Sparkles, BookOpen, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";

export function HelpPage() {
  const { industry } = useDataStore();
  const terminology = industry.terminology;

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200 text-xs">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[slate-900] dark:text-white tracking-tight">
          Compliance, Safety & Operational Best Practices
        </h1>
        <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-1">
          Understanding how FlowPilot safeguards your business reputation while maximizing {terminology.conversions.toLowerCase()}.
        </p>
      </div>

      {/* Safety Guardrail Banner */}
      <Card className="p-6 bg-emerald-50/60 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 space-y-3">
        <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-bold text-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>The FlowPilot {terminology.guardrailBadge} Mandate</span>
        </div>
        <p className="text-emerald-800 dark:text-emerald-300 leading-relaxed">
          {industry.aiInstructions} FlowPilot operates with strict ethical rules ensuring no false claims, unsubstantiated guarantees, or unauthorized commitments are made on your behalf.
        </p>
      </Card>

      {/* Best Practices */}
      <Card className="p-6 space-y-4 shadow-xs">
        <h3 className="text-sm font-bold text-[slate-900] dark:text-white">Operational Best Practices</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[slate-900] dark:text-white">Always Review AI Follow-ups Before Dispatch</p>
              <p className="text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
                While FlowPilot drafts responses based on your business preferences, your team retains full 1-click approval control.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[slate-900] dark:text-white">Prioritize Hot {terminology.customers} (Score ≥80)</p>
              <p className="text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
                Hot {terminology.customerPluralLower} represent verified purchase intent. Contacting them within 15 minutes yields a 70%+ {terminology.conversion.toLowerCase()} rate.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
