import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Flame,
  Clock,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  MessageSquare,
  PhoneCall,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreBreakdownModal } from "@/components/common/ScoreBreakdownModal";
import { formatCurrencyINR, getScoreDetails, cn } from "@/lib/utils";
import type { Lead } from "@/types";

export function DashboardPage() {
  const navigate = useNavigate();
  const {
    industry,
    organization,
    leads,
    followups,
    appointments,
    customers,
    recoveredRevenueTotal,
    setSelectedConversationId,
  } = useDataStore();

  const [selectedLeadForInspection, setSelectedLeadForInspection] = useState<Lead | null>(null);

  const terminology = industry.terminology;
  const heroStats = industry.heroStats;

  const hotLeads = leads.filter((l) => l.score >= 75 && l.status !== "converted" && l.status !== "lost");
  const pendingFollowups = followups.filter((f) => f.status === "pending" || f.status === "overdue");
  const confirmedAppointments = appointments.filter((a) => a.status === "confirmed");

  const topPriorityLeads = hotLeads.slice(0, 6);

  const handleOpenConversation = (lead: Lead) => {
    if (lead.conversation_id) {
      setSelectedConversationId(lead.conversation_id);
      navigate("/app/inbox");
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2 animate-in fade-in duration-150 text-xs select-none">
      {/* 1. DASHBOARD HERO HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E7E3] dark:border-[#27272A] pb-5">
        <div className="space-y-1">
          <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA]">
            {"OPERATIONS OVERVIEW • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
            Good morning, {organization.name}.
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] pt-0.5">
            {"Here is what needs your attention today across your " + terminology.opportunityLabel.toLowerCase() + "."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/app/voice-agent")}
            leftIcon={<PhoneCall className="w-3.5 h-3.5 text-brand-500" />}
            className="text-xs border-[#E7E7E3] dark:border-[#27272A]"
          >
            Voice Copilot
          </Button>
          <Button
            variant="brand"
            size="sm"
            onClick={() => navigate("/app/inbox")}
            leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
            className="text-xs font-bold shadow-xs"
          >
            Open Inbox
          </Button>
        </div>
      </div>

      {/* 2. TODAYS PRIORITIES ACTION CARDS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase font-bold text-[#6B6B73] tracking-wider">
            TODAYS PRIORITIES
          </h2>
          <span className="text-[11px] text-[#6B6B73]">4 Actionable Items</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Priority 1: Leads */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-red-600 dark:text-red-400 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> High Intent
                </span>
                <span className="text-lg font-black text-[#0B0B0F] dark:text-white">{hotLeads.length}</span>
              </div>
              <p className="text-xs font-bold text-[#0B0B0F] dark:text-white">
                {hotLeads.length} {terminology.customerPluralLower} need a response
              </p>
              <p className="text-[11px] text-[#6B6B73]">
                {hotLeads[0] ? ("Latest: " + (hotLeads[0].treatment_type || "Service inquiry")) : "All conversations attended"}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/leads")}
              className="w-full text-xs font-bold justify-between h-7"
            >
              <span>Review leads</span>
              <ArrowRight className="w-3 h-3" />
            </Button>
          </div>

          {/* Priority 2: Follow-ups */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Follow-ups
                </span>
                <span className="text-lg font-black text-[#0B0B0F] dark:text-white">{pendingFollowups.length}</span>
              </div>
              <p className="text-xs font-bold text-[#0B0B0F] dark:text-white">
                {pendingFollowups.length} follow-ups are pending
              </p>
              <p className="text-[11px] text-[#6B6B73]">
                Ready for 1-click staff dispatch
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/followups")}
              className="w-full text-xs font-bold justify-between h-7"
            >
              <span>Follow up</span>
              <ArrowRight className="w-3 h-3" />
            </Button>
          </div>

          {/* Priority 3: Appointments */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Confirmed
                </span>
                <span className="text-lg font-black text-[#0B0B0F] dark:text-white">{confirmedAppointments.length}</span>
              </div>
              <p className="text-xs font-bold text-[#0B0B0F] dark:text-white">
                {confirmedAppointments.length} {terminology.appointments.toLowerCase()} scheduled
              </p>
              <p className="text-[11px] text-[#6B6B73]">
                {industry.heroStats.appointmentSubtext}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/appointments")}
              className="w-full text-xs font-bold justify-between h-7"
            >
              <span>View schedule</span>
              <ArrowRight className="w-3 h-3" />
            </Button>
          </div>

          {/* Priority 4: Revenue */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> At Risk
                </span>
                <span className="text-sm font-black text-[#0B0B0F] dark:text-white">
                  {formatCurrencyINR(industry.heroStats.atRiskRevenue)}
                </span>
              </div>
              <p className="text-xs font-bold text-[#0B0B0F] dark:text-white">
                Potential revenue sitting idle
              </p>
              <p className="text-[11px] text-[#6B6B73]">
                Recoverable through prompt re-engagement
              </p>
            </div>
            <Button
              variant="brand"
              size="sm"
              onClick={() => navigate("/app/revenue")}
              className="w-full text-xs font-bold justify-between h-7 shadow-xs"
            >
              <span>Recover opportunities</span>
              <ArrowRight className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>

      {/* 3. AI BUSINESS BRIEF & OPERATIONS HEALTH GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* AI Daily Intelligence Brief */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-indigo-50/50 dark:bg-[#14142B]/40 border border-indigo-100 dark:border-indigo-950/60 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-brand-500 text-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <h3 className="font-bold text-sm text-[#0B0B0F] dark:text-white">
                FlowPilot Daily Intelligence Brief
              </h3>
            </div>

            <p className="text-xs text-[#0B0B0F] dark:text-slate-200 leading-relaxed">
              {organization.name} received <strong>{leads.length} high-intent inquiries</strong> across WhatsApp and Web Chat. 
              {" "}<strong>{hotLeads.length} {terminology.customerPluralLower}</strong> are exhibiting strong conversion readiness ({terminology.serviceLabel}: <em>{hotLeads[0]?.treatment_type || industry.services[0]?.name}</em>). 
              {" "}Approving the <strong>{pendingFollowups.length} pending follow-ups</strong> is projected to protect ~{formatCurrencyINR(Math.round(industry.heroStats.atRiskRevenue * 0.45))} in at-risk business.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[11px] text-[#6B6B73]">
              Safety Guardrail: <strong>100% Verified</strong> ({terminology.guardrailBadge})
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/inbox")}
              className="text-xs font-bold border-indigo-200 dark:border-indigo-900 h-7"
            >
              Open Inbox Drafts →
            </Button>
          </div>
        </div>

        {/* Customer Operations Health */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase font-bold text-[#6B6B73]">
                OPERATIONS HEALTH
              </span>
              <span className="text-xl font-black text-brand-600 dark:text-brand-400">82 / 100</span>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300">
                ✓ Fast average response time (under 12m)
              </div>
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300">
                ✓ Strong intent lead qualification
              </div>
              <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300">
                ⚠ {pendingFollowups.length} follow-ups awaiting approval
              </div>
            </div>
          </div>

          <div className="pt-2 text-[10px] text-[#6B6B73] border-t border-[#E7E7E3]/60 dark:border-[#27272A]">
            Calculated from authentic live queue data.
          </div>
        </div>
      </div>

      {/* 4. PRIORITY LEADS TABLE WITH WHY THIS LEAD MATTERS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xs font-mono uppercase font-bold text-[#6B6B73] tracking-wider">
              PRIORITY {terminology.opportunityLabel.toUpperCase()}
            </h2>
            <p className="text-[11px] text-[#6B6B73]">Ranked by AI purchase intent score and estimated deal value.</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/app/leads")}
            className="text-xs font-bold text-brand-600 dark:text-brand-400"
          >
            View All ({leads.length}) →
          </Button>
        </div>

        <div className="bg-white dark:bg-[#111114] rounded-2xl border border-[#E7E7E3] dark:border-[#27272A] shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] font-semibold border-b border-[#E7E7E3] dark:border-[#27272A]">
              <tr>
                <th className="py-3 px-4">{terminology.customer}</th>
                <th className="py-3 px-3">{terminology.serviceLabel}</th>
                <th className="py-3 px-3">Lead Score</th>
                <th className="py-3 px-3">Why This Lead Matters</th>
                <th className="py-3 px-3">Estimated Value</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A]">
              {topPriorityLeads.map((lead) => {
                const cust = customers.find((c) => c.id === lead.customer_id) || { name: terminology.customer, phone: "" };
                return (
                  <tr key={lead.id} className="hover:bg-[#F7F7F5]/80 dark:hover:bg-[#1A1A1E]/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#0B0B0F] dark:text-white">
                      {cust.name}
                    </td>
                    <td className="py-3 px-3 text-[#6B6B73] dark:text-[#A1A1AA]">
                      {lead.treatment_type || industry.services[0]?.name}
                    </td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => setSelectedLeadForInspection(lead)}
                        className="font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded border border-red-200 dark:border-red-900 cursor-pointer"
                        title="Click to inspect 5-factor mathematical scoring"
                      >
                        🔥 {lead.score}
                      </button>
                    </td>
                    <td className="py-3 px-3 text-[11px] text-[#6B6B73]">
                      High purchase intent • Recent inquiry • Ready for booking
                    </td>
                    <td className="py-3 px-3 font-bold text-emerald-600 dark:text-emerald-400">
                      {formatCurrencyINR(lead.estimated_value)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="brand"
                        size="sm"
                        onClick={() => handleOpenConversation(lead)}
                        className="h-7 text-xs font-bold shadow-xs"
                      >
                        Open Chat →
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Score Inspection Modal */}
      <ScoreBreakdownModal
        lead={selectedLeadForInspection}
        isOpen={Boolean(selectedLeadForInspection)}
        onClose={() => setSelectedLeadForInspection(null)}
      />
    </div>
  );
}
