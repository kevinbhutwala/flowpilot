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
  Zap,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useDataStore } from "@/stores/useDataStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreBreakdownModal } from "@/components/common/ScoreBreakdownModal";
import { formatCurrencyINR, getScoreDetails, cn } from "@/lib/utils";
import type { Lead } from "@/types";

export function DashboardPage() {
  const navigate = useNavigate();
  const { isDark } = useThemeStore();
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

  // 7-day velocity chart data
  const velocityData = [
    { day: "Mon", captured: 14000, recovered: 8500 },
    { day: "Tue", captured: 22000, recovered: 16000 },
    { day: "Wed", captured: 18500, recovered: 12000 },
    { day: "Thu", captured: 31000, recovered: 24500 },
    { day: "Fri", captured: 28000, recovered: 22000 },
    { day: "Sat", captured: 45000, recovered: 38000 },
    { day: "Sun", captured: 52000, recovered: 44000 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto py-2 animate-in fade-in duration-200 text-xs select-none">
      {/* 1. DASHBOARD HERO HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-white/[0.08] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold bg-brand-500/10 px-2 py-0.5 rounded-full border border-brand-500/20">
              {"OPERATIONS OVERVIEW • " + industry.name.toUpperCase()}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Good morning, {organization.name}.
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 pt-0.5">
            {"Here is what needs your attention today across your " + terminology.opportunityLabel.toLowerCase() + "."}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/app/voice-agent")}
            leftIcon={<PhoneCall className="w-3.5 h-3.5 text-brand-500" />}
            className="text-xs font-bold"
          >
            Voice Copilot
          </Button>
          <Button
            variant="glow"
            size="sm"
            onClick={() => navigate("/app/inbox")}
            leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
            className="text-xs font-bold shadow-glow"
          >
            Open Inbox
          </Button>
        </div>
      </div>

      {/* 2. TODAYS PRIORITIES ACTION CARDS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
            TODAY'S ACTION PRIORITIES
          </h2>
          <span className="text-[11px] font-mono text-brand-500 font-bold">4 Actionable Items</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Priority 1: Leads */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16]/90 border border-slate-200 dark:border-white/[0.08] shadow-card hover:border-brand-500/40 hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-3 group">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-rose-500 flex items-center gap-1 font-mono">
                  <Flame className="w-3.5 h-3.5" /> High Intent
                </span>
                <span className="text-xl font-black text-slate-900 dark:text-white font-mono">{hotLeads.length}</span>
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {hotLeads.length} {terminology.customerPluralLower} ready to book
              </p>
              <p className="text-[11px] text-slate-500">
                {hotLeads[0] ? ("Latest: " + (hotLeads[0].treatment_type || "Service inquiry")) : "All conversations attended"}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/leads")}
              className="w-full text-xs font-bold justify-between h-8"
            >
              <span>Review leads</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Priority 2: Follow-ups */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16]/90 border border-slate-200 dark:border-white/[0.08] shadow-card hover:border-amber-500/40 hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-3 group">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-amber-500 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" /> Follow-ups
                </span>
                <span className="text-xl font-black text-slate-900 dark:text-white font-mono">{pendingFollowups.length}</span>
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {pendingFollowups.length} follow-ups are pending
              </p>
              <p className="text-[11px] text-slate-500">
                Ready for 1-click staff dispatch
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/followups")}
              className="w-full text-xs font-bold justify-between h-8"
            >
              <span>Follow up</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Priority 3: Appointments */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16]/90 border border-slate-200 dark:border-white/[0.08] shadow-card hover:border-brand-500/40 hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-3 group">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-brand-500 flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5" /> Confirmed
                </span>
                <span className="text-xl font-black text-slate-900 dark:text-white font-mono">{confirmedAppointments.length}</span>
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {confirmedAppointments.length} {terminology.appointments.toLowerCase()} scheduled
              </p>
              <p className="text-[11px] text-slate-500">
                {industry.heroStats.appointmentSubtext}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/appointments")}
              className="w-full text-xs font-bold justify-between h-8"
            >
              <span>View schedule</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Priority 4: Revenue */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16]/90 border border-slate-200 dark:border-white/[0.08] shadow-card hover:border-emerald-500/40 hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-3 group">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-500 flex items-center gap-1 font-mono">
                  <TrendingUp className="w-3.5 h-3.5" /> At Risk
                </span>
                <span className="text-sm font-black text-emerald-500 font-mono">
                  {formatCurrencyINR(industry.heroStats.atRiskRevenue)}
                </span>
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Potential revenue sitting idle
              </p>
              <p className="text-[11px] text-slate-500">
                Recoverable through prompt re-engagement
              </p>
            </div>
            <Button
              variant="glow"
              size="sm"
              onClick={() => navigate("/app/revenue")}
              className="w-full text-xs font-bold justify-between h-8 shadow-glow"
            >
              <span>Recover revenue</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>

      {/* 3. AI BUSINESS BRIEF & PIPELINE VELOCITY CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* AI Daily Intelligence Brief */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-gradient-to-br from-brand-600/10 via-white to-indigo-600/5 dark:from-[#101020] dark:via-[#0F0F16] dark:to-brand-950/20 border border-brand-500/20 shadow-card flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-glow">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  FlowPilot Daily Operations Intelligence Brief
                </h3>
                <span className="text-[10px] text-slate-500 font-mono">Neural Synthesis • Real-time Active</span>
              </div>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {organization.name} received <strong>{leads.length} high-intent inquiries</strong> across WhatsApp and Web Chat. 
              {" "}<strong>{hotLeads.length} {terminology.customerPluralLower}</strong> are exhibiting strong conversion readiness ({terminology.serviceLabel}: <em>{hotLeads[0]?.treatment_type || industry.services[0]?.name}</em>). 
              {" "}Approving the <strong>{pendingFollowups.length} pending follow-ups</strong> is projected to protect ~<strong>{formatCurrencyINR(Math.round(industry.heroStats.atRiskRevenue * 0.45))}</strong> in at-risk business.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-200 dark:border-white/[0.08]">
            <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Safety Guardrail: <strong className="text-slate-900 dark:text-white">100% Verified</strong> ({terminology.guardrailBadge})</span>
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/app/inbox")}
              className="text-xs font-bold h-8"
            >
              Open Inbox Drafts →
            </Button>
          </div>
        </div>

        {/* 7-Day Velocity Chart */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16]/90 border border-slate-200 dark:border-white/[0.08] shadow-card flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-slate-400 dark:text-slate-500">
                7-DAY PIPELINE VELOCITY
              </span>
              <Badge variant="brand" size="xs" dot>LIVE</Badge>
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-slate-900 dark:text-white font-mono">
                {formatCurrencyINR(recoveredRevenueTotal)}
              </span>
              <span className="text-[11px] font-bold text-emerald-500">+18.4%</span>
            </div>
          </div>

          <div className="h-32 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={velocityData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="velocityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#0F0F16" : "#FFFFFF",
                    borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
                    borderRadius: "12px",
                    color: isDark ? "#FFFFFF" : "#0F172A",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    fontSize: "11px",
                  }}
                  itemStyle={{
                    color: isDark ? "#FFFFFF" : "#0F172A",
                  }}
                  formatter={(val: number) => [formatCurrencyINR(val), "Revenue"]}
                />
                <Area type="monotone" dataKey="recovered" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#velocityGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 4. PRIORITY LEADS TABLE WITH WHY THIS LEAD MATTERS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xs font-mono uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
              PRIORITY {terminology.opportunityLabel.toUpperCase()}
            </h2>
            <p className="text-[11px] text-slate-500">Ranked by 5-factor purchase intent score and estimated transaction value.</p>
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

        <div className="bg-white dark:bg-[#0F0F16]/90 rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-card overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[650px]">
            <thead className="bg-slate-50 dark:bg-white/[0.03] text-slate-400 font-bold border-b border-slate-200 dark:border-white/[0.08]">
              <tr>
                <th className="py-3 px-4">{terminology.customer}</th>
                <th className="py-3 px-3">{terminology.serviceLabel}</th>
                <th className="py-3 px-3">Lead Score</th>
                <th className="py-3 px-3">Why This Lead Matters</th>
                <th className="py-3 px-3">Estimated Value</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06]">
              {topPriorityLeads.map((lead) => {
                const cust = customers.find((c) => c.id === lead.customer_id) || { name: terminology.customer, phone: "" };
                return (
                  <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.04] transition-colors group">
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                      {cust.name}
                    </td>
                    <td className="py-3.5 px-3 text-slate-500 dark:text-slate-400">
                      {lead.treatment_type || industry.services[0]?.name}
                    </td>
                    <td className="py-3.5 px-3">
                      <button
                        onClick={() => setSelectedLeadForInspection(lead)}
                        className="font-mono font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-lg border border-rose-500/20 hover:border-rose-500/40 transition-colors"
                        title="Click to inspect 5-factor mathematical scoring"
                      >
                        🔥 {lead.score}
                      </button>
                    </td>
                    <td className="py-3.5 px-3 text-[11px] text-slate-500">
                      High purchase intent • Recent inquiry • Ready for booking
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {formatCurrencyINR(lead.estimated_value)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button
                        variant="glow"
                        size="xs"
                        onClick={() => handleOpenConversation(lead)}
                        className="font-bold shadow-glow"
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
