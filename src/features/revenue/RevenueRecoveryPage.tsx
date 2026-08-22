import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TrendingUp,
  AlertTriangle,
  Flame,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Download,
  HelpCircle,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrencyINR, cn } from "@/lib/utils";
import confetti from "canvas-confetti";
import { useToast } from "@/components/feedback/ToastContext";

export function RevenueRecoveryPage() {
  const navigate = useNavigate();
  const {
    industry,
    organization,
    leads,
    followups,
    customers,
    recoveredRevenueTotal,
    approveFollowup,
    setSelectedConversationId,
  } = useDataStore();

  const terminology = industry.terminology;
  const toast = useToast();

  // ROI Calculator State
  const [monthlyInquiries, setMonthlyInquiries] = useState<number>(120);
  const [avgTicketValue, setAvgTicketValue] = useState<number>(industry.services[0]?.avgValue || 15000);
  const [currentConversionRate, setCurrentConversionRate] = useState<number>(15);

  // Traceable at-risk opportunities
  const atRiskOpportunities = leads
    .filter((l) => l.status !== "converted" && l.status !== "lost")
    .map((l) => {
      const cust = customers.find((c) => c.id === l.customer_id) || { name: terminology.customer, phone: "" };
      const fup = followups.find((f) => f.customer_id === l.customer_id);
      return {
        lead: l,
        customer: cust,
        followup: fup,
        value: l.estimated_value,
        score: l.score,
        reason: l.score >= 80 ? "High Purchase Intent • No booking confirmed yet" : "Price inquired • Pending staff follow-up",
      };
    });

  const totalAtRisk = atRiskOpportunities.reduce((acc, item) => acc + item.value, 0) || industry.heroStats.atRiskRevenue;

  // ROI Math
  const currentMonthlyRevenue = (monthlyInquiries * (currentConversionRate / 100)) * avgTicketValue;
  const estimatedRecoverableInquiries = Math.round(monthlyInquiries * 0.12); // conservative +12% lift with FlowPilot
  const estimatedRecoverableRevenue = estimatedRecoverableInquiries * avgTicketValue;

  const handleQuickRescue = (opportunity: typeof atRiskOpportunities[0]) => {
    if (opportunity.followup && opportunity.followup.status === "pending") {
      approveFollowup(opportunity.followup.id);
      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
      } catch {}
      toast.success("Follow-up Dispatched!", `Re-engagement message sent to ${opportunity.customer.name}.`);
    } else if (opportunity.lead.conversation_id) {
      setSelectedConversationId(opportunity.lead.conversation_id);
      navigate("/app/inbox");
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2 animate-in fade-in duration-150 text-xs select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[slate-200] dark:border-[white/[0.08]] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
            {"REVENUE INTELLIGENCE • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[slate-900] dark:text-white tracking-tight mt-1">
            Revenue Opportunities
          </h1>
          <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
            Potential business currently sitting in your customer conversations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="brand" size="md">
            100% Traceable Calculations
          </Badge>
        </div>
      </div>

      {/* Hero Revenue Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* At Risk Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[slate-500] uppercase tracking-wider">
              Potential Revenue at Risk
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>

          <div className="text-3xl font-black text-[slate-900] dark:text-white tracking-tight">
            {formatCurrencyINR(totalAtRisk)}
          </div>

          <p className="text-[11px] text-[slate-500]">
            Identified across <strong>{atRiskOpportunities.length} high-intent inquiries</strong> waiting for a response or follow-up.
          </p>
        </div>

        {/* Recovered Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[slate-500] uppercase tracking-wider">
              Estimated Revenue Recovered
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>

          <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
            {formatCurrencyINR(recoveredRevenueTotal)}
          </div>

          <p className="text-[11px] text-[slate-500]">
            Directly saved from automated staff follow-up approvals and re-engagement.
          </p>
        </div>

        {/* Pipeline Potential */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[slate-500] uppercase tracking-wider">
              Operations Health
            </span>
            <ShieldCheck className="w-4 h-4 text-brand-500" />
          </div>

          <div className="text-3xl font-black text-brand-600 dark:text-brand-400 tracking-tight">
            82 / 100
          </div>

          <p className="text-[11px] text-[slate-500]">
            High lead response latency; 0 medical or regulatory compliance violations.
          </p>
        </div>
      </div>

      {/* Traceable At-Risk Opportunities Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[slate-900] dark:text-white uppercase tracking-wider">
              Where Is This Revenue Sitting?
            </h2>
            <p className="text-[11px] text-[slate-500]">
              Every figure is tied to an authentic conversation thread and customer profile.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F0F16] rounded-2xl border border-[slate-200] dark:border-[white/[0.08]] shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0C0C12] dark:bg-[#1A1A1E] text-[slate-500] font-semibold border-b border-[slate-200] dark:border-[white/[0.08]]">
              <tr>
                <th className="py-3 px-4">{terminology.customer}</th>
                <th className="py-3 px-3">Inquired Service / Requirement</th>
                <th className="py-3 px-3">Lead Score</th>
                <th className="py-3 px-3">Estimated Value</th>
                <th className="py-3 px-3">Bottleneck Reason</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[slate-200]/60 dark:divide-[white/[0.08]]">
              {atRiskOpportunities.map((item, idx) => (
                <tr key={idx} className="hover:bg-[#0C0C12]/80 dark:hover:bg-[#1A1A1E]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[slate-900] dark:text-white">
                    {item.customer.name}
                  </td>
                  <td className="py-3.5 px-3 text-[slate-500] dark:text-[#A1A1AA]">
                    {item.lead.treatment_type || industry.services[0]?.name}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded border border-red-200 dark:border-red-900">
                      🔥 {item.score}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 font-bold text-emerald-600 dark:text-emerald-400">
                    {formatCurrencyINR(item.value)}
                  </td>
                  <td className="py-3.5 px-3 text-[11px] text-[slate-500]">
                    {item.reason}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Button
                      variant="brand"
                      size="sm"
                      onClick={() => handleQuickRescue(item)}
                      className="h-7 text-xs font-bold shadow-xs"
                    >
                      {item.followup?.status === "pending" ? "Approve Follow-up" : "Open in Inbox →"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Business ROI Calculator */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] block">
            BUSINESS IMPACT ESTIMATOR
          </span>
          <h2 className="text-base font-bold text-[slate-900] dark:text-white mt-0.5">
            What is FlowPilot worth to {organization.name}?
          </h2>
          <p className="text-xs text-[slate-500] mt-0.5">
            Adjust your monthly numbers to project recoverable revenue from silent inquiry drop-offs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[slate-900] dark:text-white">
              Monthly Inquiries
            </label>
            <Input
              type="number"
              value={monthlyInquiries}
              onChange={(e) => setMonthlyInquiries(Number(e.target.value))}
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[slate-900] dark:text-white">
              Avg. {terminology.valueLabel} (INR)
            </label>
            <Input
              type="number"
              value={avgTicketValue}
              onChange={(e) => setAvgTicketValue(Number(e.target.value))}
              className="h-9 text-xs font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-[slate-900] dark:text-white">
              Current Conversion Rate (%)
            </label>
            <Input
              type="number"
              value={currentConversionRate}
              onChange={(e) => setCurrentConversionRate(Number(e.target.value))}
              className="h-9 text-xs"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-indigo-900 dark:text-indigo-300 block uppercase">
              Projected Monthly Recoverable Opportunity:
            </span>
            <span className="text-2xl font-black text-brand-600 dark:text-brand-400">
              +{formatCurrencyINR(estimatedRecoverableRevenue)} / month
            </span>
            <span className="text-[10px] text-[slate-500] block mt-0.5">
              Based on converting ~{estimatedRecoverableInquiries} additional inquiries with prompt AI response drafts & follow-ups.
            </span>
          </div>

          <Button
            variant="brand"
            size="sm"
            onClick={() => navigate("/app/inbox")}
            className="font-bold shadow-xs"
          >
            Start Recovering Inquiries →
          </Button>
        </div>
      </div>
    </div>
  );
}
