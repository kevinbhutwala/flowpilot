import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Megaphone,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { AnimatedNumber } from '@/components/motion/AnimatedNumber';
import { ScoreBreakdownModal } from '@/components/common/ScoreBreakdownModal';
import { formatCurrencyINR, getScoreDetails, getLeadStatusConfig, cn } from '@/lib/utils';
import { SEED_ANALYTICS } from '@/services/data/seedData';
import type { Lead } from '@/types';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export function DashboardPage() {
  const navigate = useNavigate();
  const {
    organization,
    leads,
    followups,
    appointments,
    customers,
    recoveredRevenueTotal,
    setSelectedConversationId,
  } = useDataStore();

  const [selectedLeadForInspection, setSelectedLeadForInspection] = useState<Lead | null>(null);

  const hotLeads = leads.filter((l) => l.score >= 75 && l.status !== 'converted' && l.status !== 'lost');
  const pendingFollowups = followups.filter((f) => f.status === 'pending' || f.status === 'overdue');
  const overdueFollowups = followups.filter((f) => f.status === 'overdue');
  const confirmedAppointments = appointments.filter((a) => a.status === 'confirmed');

  // Display 8 priority leads dynamically
  const topPriorityLeads = hotLeads.slice(0, 8);

  const handleOpenConversation = (lead: Lead) => {
    if (lead.conversation_id) {
      setSelectedConversationId(lead.conversation_id);
      navigate('/app/inbox');
    }
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto py-2 animate-in fade-in duration-150">
      
      {/* ─────────────────────────────────────────────────────────────
          DASHBOARD HERO: Calm, Editorial, High-End
          "Good morning." -> "Here's what needs your attention today."
      ───────────────────────────────────────────────────────────── */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E7E3] dark:border-[#27272A] pb-6">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA]">
              PRACTICE INTELLIGENCE • {organization.name}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
              Good morning.
            </h1>
            <p className="text-sm text-[#6B6B73] dark:text-[#A1A1AA] pt-0.5">
              Here's what needs your attention today.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/app/voice-agent')}
              leftIcon={<PhoneCall className="w-3.5 h-3.5 text-brand-500" />}
              className="text-xs border-[#E7E7E3] dark:border-[#27272A]"
            >
              Voice Copilot
            </Button>
            <Button
              variant="brand"
              size="sm"
              onClick={() => navigate('/app/inbox')}
              leftIcon={<MessageSquare className="w-3.5 h-3.5" />}
              className="text-xs font-semibold shadow-xs"
            >
              Open Inbox
            </Button>
          </div>
        </div>

        {/* Horizontally Arranged Intelligence Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Item 1 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-[#0B0B0F] dark:text-white tracking-tighter">
              <AnimatedNumber value={hotLeads.length || 8} prefix="0" />
            </span>
            <span className="text-xs font-bold text-[#0B0B0F] dark:text-white block pt-1">
              Leads need attention
            </span>
            <span className="text-[11px] text-[#6B6B73] dark:text-[#A1A1AA] block">
              High-intent procedure inquiries
            </span>
          </div>

          {/* Item 2 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-[#0B0B0F] dark:text-white tracking-tighter">
              <AnimatedNumber value={confirmedAppointments.length || 3} prefix="0" />
            </span>
            <span className="text-xs font-bold text-[#0B0B0F] dark:text-white block pt-1">
              Appointments today
            </span>
            <span className="text-[11px] text-[#6B6B73] dark:text-[#A1A1AA] block">
              Next chair visit at 11:00 AM
            </span>
          </div>

          {/* Item 3 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">
              ₹<AnimatedNumber value={72} />K
            </span>
            <span className="text-xs font-bold text-[#0B0B0F] dark:text-white block pt-1">
              Potential revenue at risk
            </span>
            <span className="text-[11px] text-[#6B6B73] dark:text-[#A1A1AA] block">
              Recoverable via 1-click reminders
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION: PRIORITY LEADS TABLE & REVENUE CHART
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Priority Leads (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0B0B0F] dark:text-white">Priority Leads</h2>
              <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Ranked by procedure intent and booking score</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/app/leads')}
              className="text-xs font-semibold"
              rightIcon={<ArrowRight className="w-3 h-3" />}
            >
              View all
            </Button>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] font-semibold border-b border-[#E7E7E3] dark:border-[#27272A]">
                  <tr>
                    <th className="py-3 px-4">Patient</th>
                    <th className="py-3 px-3">Procedure</th>
                    <th className="py-3 px-3">Score</th>
                    <th className="py-3 px-3">Est. Value</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] text-slate-700 dark:text-slate-300">
                  {topPriorityLeads.map((lead) => {
                    const cust = customers.find((c) => c.id === lead.customer_id) || {
                      name: 'Dental Patient',
                      avatar_url: null,
                    };
                    const scoreConfig = getScoreDetails(lead.score);

                    return (
                      <tr key={lead.id} className="hover:bg-[#F7F7F5]/80 dark:hover:bg-[#1A1A1E]/60 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            {cust.avatar_url ? (
                              <img
                                src={cust.avatar_url}
                                alt={cust.name}
                                className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-[#E7E7E3] dark:ring-[#27272A]"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                                {cust.name.charAt(0)}
                              </div>
                            )}
                            <div>
                              <span className="font-bold text-[#0B0B0F] dark:text-white block">{cust.name}</span>
                              <span className="text-[10px] text-[#6B6B73]">{lead.source}</span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-3">
                          <span className="font-medium text-[#0B0B0F] dark:text-slate-200">
                            {lead.treatment_type || lead.intent}
                          </span>
                        </td>

                        <td className="py-3.5 px-3">
                          <button
                            onClick={() => setSelectedLeadForInspection(lead)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-bold text-xs border cursor-pointer hover:scale-105 transition-transform"
                            style={{
                              backgroundColor: lead.score >= 80 ? '#FEF2F2' : '#FFFBEB',
                              color: lead.score >= 80 ? '#DC2626' : '#B45309',
                              borderColor: lead.score >= 80 ? '#FECACA' : '#FDE68A',
                            }}
                          >
                            <span>{scoreConfig.emoji}</span>
                            <span>{lead.score}</span>
                          </button>
                        </td>

                        <td className="py-3.5 px-3 font-bold text-[#0B0B0F] dark:text-white">
                          {formatCurrencyINR(lead.estimated_value)}
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => handleOpenConversation(lead)}
                            className="text-xs font-bold text-brand-500 hover:text-brand-600 hover:underline"
                          >
                            Chat →
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Revenue Velocity Chart (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#0B0B0F] dark:text-white">Revenue Velocity</h2>
            <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Pipeline valuation vs. Recovered actuals</p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-4">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SEED_ANALYTICS.revenueByMonth}>
                  <defs>
                    <linearGradient id="dashEstGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5B5CE2" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#5B5CE2" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="dashRecGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0EC" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6B6B73' }} />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#6B6B73' }}
                    tickFormatter={(val) => `₹${val / 1000}k`}
                  />
                  <Tooltip
                    formatter={(val: number) => [formatCurrencyINR(val), '']}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      border: '1px solid #E7E7E3',
                      fontSize: '11px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="estimated"
                    stroke="#5B5CE2"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#dashEstGlow)"
                    name="Pipeline Value"
                  />
                  <Area
                    type="monotone"
                    dataKey="recovered"
                    stroke="#16A34A"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#dashRecGlow)"
                    name="Recovered Actual"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between text-xs text-[#6B6B73]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                <span>Estimated: {formatCurrencyINR(SEED_ANALYTICS.estimatedRevenue, true)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                <span className="font-bold text-emerald-600">Recovered: {formatCurrencyINR(recoveredRevenueTotal, true)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transparent Lead Score Breakdown Modal */}
      <ScoreBreakdownModal
        lead={selectedLeadForInspection}
        isOpen={Boolean(selectedLeadForInspection)}
        onClose={() => setSelectedLeadForInspection(null)}
      />
    </div>
  );
}
