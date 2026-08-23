import React from "react";
import {
  Sparkles,
  TrendingUp,
  Clock,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDataStore } from "@/stores/useDataStore";
import { formatCurrencyINR, getScoreDetails } from "@/lib/utils";
import type { Lead } from "@/types";

interface ScoreBreakdownModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ScoreBreakdownModal({ lead, isOpen, onClose }: ScoreBreakdownModalProps) {
  if (!lead) return null;

  const { industry } = useDataStore();
  const terminology = industry.terminology;

  const scoreDetails = getScoreDetails(lead.score);
  const breakdown = lead.score_breakdown || {
    intentScore: 28,
    appointmentInterest: 24,
    budgetMentioned: 15,
    recentEngagement: 10,
    urgencyScore: 10,
    total: lead.score,
    reasons: [
      `High ${terminology.serviceLabel.toLowerCase()} inquiry intent`,
      `Requested specific ${terminology.appointment.toLowerCase()} slot`,
      "Engaged within last 4 hours",
    ],
  };

  const factors = [
    {
      label: `${terminology.serviceLabel} & Keyword Intent`,
      points: breakdown.intentScore,
      max: 30,
      description: `Matches high-value ${terminology.servicesLabel.toLowerCase()} keywords`,
      icon: Zap,
    },
    {
      label: `${terminology.appointment} Readiness`,
      points: breakdown.appointmentInterest,
      max: 25,
      description: `Direct inquiry for ${terminology.appointmentAction.toLowerCase()} or weekend availability`,
      icon: Calendar,
    },
    {
      label: "Budget & Pricing Alignment",
      points: breakdown.budgetMentioned,
      max: 15,
      description: "Pricing discovery, package scope, or payment preferences mentioned",
      icon: TrendingUp,
    },
    {
      label: "Engagement Recency",
      points: breakdown.recentEngagement,
      max: 10,
      description: "Rapid responses and active conversational momentum",
      icon: Clock,
    },
    {
      label: "Urgency & Timing Constraints",
      points: breakdown.urgencyScore,
      max: 10,
      description: "Immediate event dates, deadlines, or near-term requirements",
      icon: AlertCircle,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Lead Valuation & Intent Breakdown"
      description={`Detailed algorithmic analysis for ${industry.name}.`}
      footer={
        <Button variant="brand" size="sm" onClick={onClose} className="text-xs font-bold">
          Done
        </Button>
      }
    >
      <div className="space-y-6 text-xs">
        {/* Top Summary Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 dark:from-[#1A1A1E] dark:to-[#252530] text-white flex items-center justify-between shadow-card">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{scoreDetails.emoji}</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold tracking-tight">{lead.score}/100</span>
                  <Badge variant="danger" size="sm">
                    {scoreDetails.label.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-[11px] text-white/80 mt-0.5">
                  Est. {terminology.valueLabel}: <strong>{formatCurrencyINR(lead.estimated_value)}</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-mono text-white/70 block">Conversion Odds</span>
            <span className="text-sm font-bold text-emerald-300">{lead.probability}%</span>
          </div>
        </div>

        {/* 5 Factors Breakdown List */}
        <div className="space-y-3">
          <span className="font-bold text-xs text-slate-900 dark:text-white block">
            Multi-Factor Evaluation Weights
          </span>
          {factors.map((f, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <f.icon className="w-4 h-4 text-brand-500" />
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{f.label}</span>
                </div>
                <span className="font-mono font-bold text-xs text-slate-900 dark:text-white">
                  {f.points} / {f.max} pts
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{f.description}</p>
              <div className="w-full bg-slate-200 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-brand-500 h-full rounded-full transition-all"
                  style={{ width: `${(f.points / f.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
