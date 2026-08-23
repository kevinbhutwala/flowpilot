import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Sparkles,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  Flame,
  Clock,
  TrendingUp,
  PhoneCall,
  Lock,
  Layers,
  Zap,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";

export function HelpPage() {
  const { industry, organization } = useDataStore();
  const terminology = industry.terminology;

  const scoringFactors = [
    {
      title: "1. Service & Procedure Intent (30 Pts)",
      desc: `Detects direct references to high-value treatments (${industry.services.map((s) => s.name).slice(0, 3).join(", ")}) in inbound client conversations.`,
      icon: Flame,
      color: "text-rose-500",
    },
    {
      title: `2. ${terminology.appointment} Booking Interest (25 Pts)`,
      desc: "Identifies requests for specific day/time slots (e.g. 'Saturday 2 PM', 'Tomorrow afternoon') to accelerate calendar scheduling.",
      icon: Clock,
      color: "text-amber-500",
    },
    {
      title: "3. Budget & Price Discovery (15 Pts)",
      desc: "Recognizes inquiries for package costs, quotes, payment milestones, or 0% EMI financing plans.",
      icon: TrendingUp,
      color: "text-emerald-500",
    },
    {
      title: "4. Recency & Velocity (10 Pts)",
      desc: "Scores conversations higher when interactions occur within recent 4-hour windows to capitalize on high client engagement.",
      icon: Zap,
      color: "text-blue-500",
    },
    {
      title: "5. Event Urgency & Time Sensitivity (10 Pts)",
      desc: "Detects urgency triggers (near-term events, pain/discomfort, wedding dates, deadlines) to prioritize immediate action.",
      icon: Sparkles,
      color: "text-purple-500",
    },
  ];

  const complianceProtocols = [
    {
      title: "Zero Clinical Diagnostic Guarantees",
      desc: "FlowPilot strictly avoids diagnosing conditions or prescribing medications over chat or phone, automatically redirecting clients to in-person consultations.",
    },
    {
      title: "Human-in-the-Loop Review Policy",
      desc: "Staff maintains 100% control over outbound follow-up dispatch. Every suggested AI response is transparently editable before delivery.",
    },
    {
      title: "Data Confidentiality & Privacy",
      desc: "All client contact details and conversation histories are encrypted at rest with strict multi-tenant isolation per organization.",
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200 text-xs pb-12">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-white/[0.08] pb-5">
        <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
          OPERATIONAL KNOWLEDGE BASE & AI COMPLIANCE
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
          FlowPilot Intelligence & Operational Manual
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Detailed guide on how FlowPilot scores leads, protects your business reputation, and accelerates {terminology.conversion.toLowerCase()} rates safely.
        </p>
      </div>

      {/* 1. Safety Guardrail Banner */}
      <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 space-y-3">
        <div className="flex items-center gap-2.5 text-emerald-900 dark:text-emerald-300 font-bold text-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>The FlowPilot {terminology.guardrailBadge} Standard</span>
        </div>
        <p className="text-emerald-900/90 dark:text-emerald-200/90 leading-relaxed text-xs">
          {industry.aiInstructions} FlowPilot operates under a strict ethical framework: no false promises, unsubstantiated surgical/business guarantees, or unauthorized financial commitments are ever generated on behalf of {organization.name}.
        </p>
      </div>

      {/* 2. Transparent 5-Factor Lead Scoring Formula */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] shadow-xs space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-900 dark:text-white">
              Multi-Factor AI Lead Scoring Engine (0 – 100 Scale)
            </h2>
            <Badge variant="brand" size="xs">ALGORITHM v2.4</Badge>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
            Every conversation is continuously evaluated across 5 weighted dimensions to prioritize high-ticket revenue opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {scoringFactors.map((factor, idx) => {
            const Icon = factor.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${factor.color}`} />
                  <span className="font-bold text-slate-900 dark:text-white text-xs">{factor.title}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                  {factor.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Safety, Compliance & Governance */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] shadow-xs space-y-4">
        <div>
          <h2 className="text-sm font-black text-slate-900 dark:text-white">
            Ethical Governance & Compliance Protocols
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
            Built-in guardrails designed to prevent common AI liabilities and maintain client trust.
          </p>
        </div>

        <div className="space-y-3">
          {complianceProtocols.map((cp, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
              <Lock className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 dark:text-white block text-xs">{cp.title}</strong>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                  {cp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Operational Best Practices Checklist */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] shadow-xs space-y-4">
        <h2 className="text-sm font-black text-slate-900 dark:text-white">
          Staff Operational Recommendations
        </h2>
        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Engage Hot Leads (Score ≥ 75) Within 15 Minutes</p>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                Responding promptly to high-intent leads increases booking conversion rates by more than 3.4x compared to delayed replies.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Review & Dispatch Scheduled Follow-ups Daily</p>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                Over 42% of revenue recoveries occur on the 2nd follow-up message when leads go quiet after receiving initial pricing.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Keep Knowledge Base Services Updated</p>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                Configure your active treatments and package rates in Settings to ensure all AI reply suggestions reflect accurate pricing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
