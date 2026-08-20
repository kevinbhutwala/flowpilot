import React from 'react';
import {
  Sparkles,
  TrendingUp,
  Clock,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrencyINR, getScoreDetails } from '@/lib/utils';
import type { Lead } from '@/types';

interface ScoreBreakdownModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ScoreBreakdownModal({ lead, isOpen, onClose }: ScoreBreakdownModalProps) {
  if (!lead) return null;

  const scoreDetails = getScoreDetails(lead.score);
  const breakdown = lead.score_breakdown || {
    intentScore: 28,
    appointmentInterest: 24,
    budgetMentioned: 15,
    recentEngagement: 10,
    urgencyScore: 10,
    total: lead.score,
    reasons: [
      'High procedural inquiry intent',
      'Requested specific slot timing',
      'Engaged within last 4 hours',
    ],
  };

  const factors = [
    {
      label: 'Treatment & Keyword Intent',
      points: breakdown.intentScore,
      max: 30,
      description: 'Matches high-value procedures (e.g. root canal, laser whitening, aligners)',
      icon: Zap,
    },
    {
      label: 'Appointment & Slot Interest',
      points: breakdown.appointmentInterest,
      max: 25,
      description: 'Direct inquiry for booking a chair slot or weekend consultation',
      icon: Calendar,
    },
    {
      label: 'Budget & Package Alignment',
      points: breakdown.budgetMentioned,
      max: 15,
      description: 'Pricing discovery, EMI inquiries, or premium package questions',
      icon: TrendingUp,
    },
    {
      label: 'Recent Engagement & Latency',
      points: breakdown.recentEngagement,
      max: 10,
      description: 'Rapid responses and active conversational momentum',
      icon: Clock,
    },
    {
      label: 'Clinical Urgency & Symptoms',
      points: breakdown.urgencyScore,
      max: 10,
      description: 'Acute toothache, broken crown, wedding dates, or time constraints',
      icon: AlertCircle,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Lead Valuation & Intent Breakdown"
      description="Detailed analysis of intent signals, patient urgency, and procedure valuations."
      footer={
        <Button variant="brand" size="sm" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="space-y-6 text-xs">
        {/* Top Summary Banner */}
        <div className="p-4 rounded-2xl bg-[#0B0B0F] dark:bg-[#1A1A1E] text-white flex items-center justify-between">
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
                <p className="text-[11px] text-[#A1A1AA]">
                  Priority patient inquiry with high conversion likelihood.
                </p>
              </div>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-[#A1A1AA] uppercase tracking-wider block font-semibold">
              Est. Procedure Value
            </span>
            <span className="text-lg font-bold text-emerald-400">
              {formatCurrencyINR(lead.estimated_value)}
            </span>
          </div>
        </div>

        {/* 5 Factors Breakdown */}
        <div className="space-y-3">
          <h4 className="font-bold text-[#0B0B0F] dark:text-white uppercase tracking-wider text-[11px]">
            Scoring Factors & Weights
          </h4>

          <div className="space-y-2.5">
            {factors.map((f, i) => {
              const Icon = f.icon;
              const percent = Math.min(100, Math.round((f.points / f.max) * 100));

              return (
                <div key={i} className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-[#0B0B0F] dark:text-white">{f.label}</span>
                    </div>
                    <span className="font-bold text-brand-600 dark:text-brand-400">
                      +{f.points} <span className="text-[#6B6B73] font-normal">/ {f.max} pts</span>
                    </span>
                  </div>

                  <p className="text-[11px] text-[#6B6B73] dark:text-[#A1A1AA]">{f.description}</p>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-brand-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Extracted Reasons */}
        {breakdown.reasons && breakdown.reasons.length > 0 && (
          <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-[#14142B] border border-indigo-200 dark:border-indigo-900 space-y-2">
            <h4 className="font-bold text-brand-950 dark:text-brand-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
              <span>Detected Intent Signals</span>
            </h4>
            <ul className="space-y-1 text-[11px] text-brand-900 dark:text-brand-300">
              {breakdown.reasons.map((r, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Ethical Safety Notice */}
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 flex items-start gap-2 text-[11px]">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Medical Ethics Guardrail:</span>
            <span className="ml-1">
              Lead scoring evaluates conversational purchase intent and booking urgency. All clinical advice requires in-person examination by the licensed doctor.
            </span>
          </div>
        </div>
      </div>
    </Modal>
  );
}
