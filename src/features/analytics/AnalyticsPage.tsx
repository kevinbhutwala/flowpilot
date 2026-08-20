import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  TrendingUp,
  ShieldAlert,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Users,
  Calendar,
  Sparkles,
  ArrowRight,
  Download,
  Info,
  DollarSign,
  Send,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/feedback/ToastContext';
import { formatCurrencyINR, cn } from '@/lib/utils';
import { SEED_ANALYTICS, SEED_REVENUE_OPPORTUNITIES } from '@/services/data/seedData';
import type { RevenueOpportunity } from '@/types';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

export function AnalyticsPage() {
  const navigate = useNavigate();
  const { recoveredRevenueTotal, customers, conversations, sendMessage, setSelectedConversationId } = useDataStore();
  const { isDark } = useThemeStore();
  const toast = useToast();

  const [dateRange, setDateRange] = useState<'30d' | '90d' | 'year'>('30d');
  const [selectedOpportunity, setSelectedOpportunity] = useState<RevenueOpportunity | null>(null);

  const handleExportReport = () => {
    toast.success('Executive Report Exported', 'Downloaded clinic revenue & conversion summary.');
  };

  const handleExecuteRecommendedAction = () => {
    if (!selectedOpportunity) return;
    const targetCust = customers.find((c) => c.name === selectedOpportunity.customer_name) || customers[0];
    const targetConv = conversations.find((c) => c.customer_id === targetCust.id) || conversations[0];

    const recoveryText = `Hi ${targetCust.name.split(' ')[0]}, Dr. Mehta has reserved priority slots for your ${selectedOpportunity.treatment_type} this weekend. Would you like to confirm a 45-min chair visit?`;

    if (targetConv) {
      sendMessage(targetConv.id, recoveryText, 'staff');
      setSelectedConversationId(targetConv.id);
    }

    toast.success(
      'Recovery Message Dispatched!',
      `Sent clinical follow-up to ${targetCust.name} for ${formatCurrencyINR(selectedOpportunity.estimated_value)} procedure.`
    );
    setSelectedOpportunity(null);
    navigate('/app/inbox');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
              Revenue & Conversion Analytics
            </h1>
            <Badge variant="brand" size="sm">
              Live BI
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
            Quantify clinic pipeline performance, inquiry conversion bottlenecks, and recovered treatment revenue.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Date Range Selector */}
          <div className="flex items-center gap-1 bg-[#F7F7F5] dark:bg-[#1A1A1E] p-1 rounded-xl border border-[#E7E7E3] dark:border-[#27272A] text-xs">
            {(['30d', '90d', 'year'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setDateRange(r)}
                className={cn(
                  'px-3 py-1 font-semibold rounded-lg transition-all',
                  dateRange === r
                    ? 'bg-white dark:bg-[#111114] text-[#0B0B0F] dark:text-white shadow-2xs font-bold'
                    : 'text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white'
                )}
              >
                {r === '30d' ? 'Last 30 Days' : r === '90d' ? 'Last 90 Days' : 'This Year'}
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportReport}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            className="h-8 text-xs font-semibold border-[#E7E7E3] dark:border-[#27272A]"
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* Top 4 Impact KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Recovered Revenue */}
        <Card className="p-5 hover:border-emerald-300 transition-all shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#6B6B73] dark:text-[#A1A1AA] uppercase tracking-wider">
              Recovered Revenue
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center shadow-xs">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {formatCurrencyINR(recoveredRevenueTotal)}
            </span>
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-1.5 py-0.5 rounded">
              Rescued
            </span>
          </div>
          <p className="text-[11px] text-[#6B6B73] mt-1">From automated patient follow-ups</p>
        </Card>

        {/* Metric 2: Revenue at Risk */}
        <Card className="p-5 hover:border-red-300 transition-all shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#6B6B73] dark:text-[#A1A1AA] uppercase tracking-wider">
              Revenue at Risk
            </span>
            <div className="w-8 h-8 rounded-xl bg-red-50 dark:bg-red-950 text-red-600 flex items-center justify-center shadow-xs">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-red-600 dark:text-red-400">
              {formatCurrencyINR(SEED_ANALYTICS.revenueAtRisk)}
            </span>
            <span className="text-[11px] font-bold text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 px-1.5 py-0.5 rounded">
              Needs action
            </span>
          </div>
          <p className="text-[11px] text-[#6B6B73] mt-1">Unanswered quotes & drop-offs</p>
        </Card>

        {/* Metric 3: Avg Response Time */}
        <Card className="p-5 hover:border-brand-300 transition-all shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#6B6B73] dark:text-[#A1A1AA] uppercase tracking-wider">
              Avg. Response Time
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-brand-500 flex items-center justify-center shadow-xs">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-brand-500">
              {SEED_ANALYTICS.avgResponseTimeMinutes} mins
            </span>
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">
              -88% speedup
            </span>
          </div>
          <p className="text-[11px] text-[#6B6B73] mt-1">Across WhatsApp & Web Chat</p>
        </Card>

        {/* Metric 4: Conversion Rate */}
        <Card className="p-5 hover:border-slate-300 transition-all shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#6B6B73] dark:text-[#A1A1AA] uppercase tracking-wider">
              Conversion Rate
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#0B0B0F] dark:text-white">
              {SEED_ANALYTICS.conversionRate}%
            </span>
            <span className="text-[11px] font-bold text-emerald-600 flex items-center bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">
              +4.2% <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
          <p className="text-[11px] text-[#6B6B73] mt-1">Inquiry to completed chair visit</p>
        </Card>
      </div>

      {/* SECTION: Monthly Revenue & Trend Analysis Area Chart */}
      <Card className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E7E7E3] dark:border-[#27272A] pb-4">
          <div>
            <h3 className="text-base font-bold text-[#0B0B0F] dark:text-white">Monthly Revenue & Recovery Velocity</h3>
            <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Pipeline Valuation vs. Actual Recovered Revenue (INR)</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5 text-brand-500">
              <span className="w-3 h-3 rounded-full bg-brand-500" />
              <span>Pipeline Value</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span>Recovered Revenue</span>
            </div>
          </div>
        </div>

        <div className="h-64 sm:h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SEED_ANALYTICS.revenueByMonth}>
              <defs>
                <linearGradient id="analyticsPipelineGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5B5CE2" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#5B5CE2" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="analyticsRecoveredGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16A34A" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#27272A' : '#F0F0EC'} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B6B73' }} />
              <YAxis
                tick={{ fontSize: 11, fill: '#6B6B73' }}
                tickFormatter={(val) => `₹${val / 1000}k`}
              />
              <Tooltip
                formatter={(val: number) => [formatCurrencyINR(val), '']}
                contentStyle={{
                  backgroundColor: isDark ? '#111114' : '#FFFFFF',
                  borderRadius: '12px',
                  border: isDark ? '1px solid #27272A' : '1px solid #E7E7E3',
                  color: isDark ? '#F4F4F5' : '#0B0B0F',
                  fontSize: '12px',
                  boxShadow: '0 10px 25px -3px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Area
                type="monotone"
                dataKey="estimated"
                stroke="#5B5CE2"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#analyticsPipelineGlow)"
                name="Pipeline Value"
              />
              <Area
                type="monotone"
                dataKey="recovered"
                stroke="#16A34A"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#analyticsRecoveredGlow)"
                name="Recovered Revenue"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* SECTION: Revenue Opportunities & Recovery Queue */}
      <Card className="p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-bold text-[#0B0B0F] dark:text-white">
                Revenue Recovery: {formatCurrencyINR(SEED_ANALYTICS.revenueAtRisk)} at Risk
              </h3>
              <Badge variant="warning">High Priority</Badge>
            </div>
            <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
              High-value patient quotes that will drop off without timely clinical follow-up.
            </p>
          </div>

          <Button
            variant="brand"
            size="sm"
            onClick={() => navigate('/app/followups')}
            leftIcon={<Clock className="w-3.5 h-3.5" />}
            className="shadow-xs text-xs font-bold"
          >
            Launch Follow-up Queue
          </Button>
        </div>

        {/* Opportunity Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] font-semibold rounded-xl">
              <tr>
                <th className="py-3 px-3.5 rounded-l-xl">Patient Name</th>
                <th className="py-3 px-3">Treatment Concern</th>
                <th className="py-3 px-3">Drop-off Reason</th>
                <th className="py-3 px-3">Est. Value</th>
                <th className="py-3 px-3">Risk Level</th>
                <th className="py-3 px-3.5 rounded-r-xl text-right">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] text-slate-700 dark:text-slate-300">
              {SEED_REVENUE_OPPORTUNITIES.map((opp) => (
                <tr key={opp.id} className="hover:bg-[#F7F7F5]/70 dark:hover:bg-[#1A1A1E]/70 transition-colors">
                  <td className="py-3.5 px-3.5 font-bold text-[#0B0B0F] dark:text-white">{opp.customer_name}</td>
                  <td className="py-3.5 px-3 font-semibold text-[#0B0B0F] dark:text-slate-200">{opp.treatment_type}</td>
                  <td className="py-3.5 px-3 text-[#6B6B73]">{opp.reason}</td>
                  <td className="py-3.5 px-3 font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                    {formatCurrencyINR(opp.estimated_value)}
                  </td>
                  <td className="py-3.5 px-3">
                    <Badge variant={opp.risk_level === 'critical' ? 'danger' : 'warning'} size="sm">
                      {opp.risk_level.toUpperCase()}
                    </Badge>
                  </td>

                  <td className="py-3.5 px-3.5 text-right">
                    <button
                      onClick={() => setSelectedOpportunity(opp)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-brand-500 hover:text-white text-brand-600 dark:text-brand-400 font-semibold text-xs border border-indigo-200 dark:border-indigo-800 transition-all cursor-pointer group"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{opp.recommended_action}</span>
                      <ArrowRight className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 pt-3 border-t border-[#E7E7E3] dark:border-[#27272A] flex items-center gap-2 text-[11px] text-[#6B6B73]">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>Values reflect potential chair revenue calculated from clinic treatment catalog benchmarks.</span>
        </div>
      </Card>

      {/* SECTION: Funnel & Channels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <Card className="p-6 space-y-4 shadow-xs">
          <div className="border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
            <h3 className="text-base font-bold text-[#0B0B0F] dark:text-white">Patient Conversion Funnel</h3>
            <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">From initial conversational inquiry to completed chair visit</p>
          </div>

          <div className="space-y-4 pt-1">
            {SEED_ANALYTICS.funnel.map((step, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0B0B0F] dark:text-white">{step.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-[#0B0B0F] dark:text-white text-sm">{step.count}</span>
                    <span className="text-[#6B6B73] font-semibold">({step.percentage})</span>
                  </div>
                </div>
                <div className="w-full bg-[#F7F7F5] dark:bg-[#1A1A1E] rounded-full h-3 overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all',
                      idx === 0
                        ? 'bg-indigo-600'
                        : idx === 1
                        ? 'bg-brand-500'
                        : idx === 2
                        ? 'bg-emerald-500'
                        : 'bg-green-600'
                    )}
                    style={{ width: step.percentage }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Lead Channels Pie Chart */}
        <Card className="p-6 space-y-4 shadow-xs">
          <div className="border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
            <h3 className="text-base font-bold text-[#0B0B0F] dark:text-white">Lead Acquisition Channels</h3>
            <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Distribution of patient inquiries across messaging channels</p>
          </div>

          <div className="h-60 sm:h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SEED_ANALYTICS.leadSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {SEED_ANALYTICS.leadSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: number) => [`${val} Inquiries`, '']}
                  contentStyle={{
                    backgroundColor: isDark ? '#111114' : '#FFFFFF',
                    borderRadius: '12px',
                    border: isDark ? '1px solid #27272A' : '1px solid #E7E7E3',
                    color: isDark ? '#F4F4F5' : '#0B0B0F',
                    fontSize: '12px',
                  }}
                />
                <Legend
                  formatter={(value) => <span className="text-xs text-[#6B6B73] dark:text-[#A1A1AA] font-semibold">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* RECOMMENDED ACTION MODAL */}
      {selectedOpportunity && (
        <Modal
          isOpen={Boolean(selectedOpportunity)}
          onClose={() => setSelectedOpportunity(null)}
          title="Execute Recommended Action"
          description={`Re-engage ${selectedOpportunity.customer_name} to rescue ${formatCurrencyINR(selectedOpportunity.estimated_value)} in revenue.`}
          footer={
            <>
              <Button variant="outline" size="sm" onClick={() => setSelectedOpportunity(null)}>
                Cancel
              </Button>
              <Button
                variant="brand"
                size="sm"
                onClick={handleExecuteRecommendedAction}
                leftIcon={<Send className="w-3.5 h-3.5" />}
                className="shadow-xs font-bold"
              >
                Dispatch Follow-up & Open Chat
              </Button>
            </>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#0B0B0F] dark:bg-[#1A1A1E] text-white flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#A1A1AA] uppercase font-bold">Patient & Procedure</p>
                <p className="font-bold text-white text-sm mt-0.5">
                  {selectedOpportunity.customer_name} — {selectedOpportunity.treatment_type}
                </p>
                <p className="text-[11px] text-amber-400 mt-0.5">
                  Reason: {selectedOpportunity.reason}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-[#A1A1AA] uppercase font-bold">Potential Value</p>
                <p className="font-extrabold text-emerald-400 text-base">
                  {formatCurrencyINR(selectedOpportunity.estimated_value)}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold text-[#0B0B0F] dark:text-white flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                <span>Recommended Message Draft</span>
              </span>
              <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-[#14142B] border border-indigo-200 dark:border-indigo-900 text-xs text-indigo-950 dark:text-indigo-200 leading-relaxed">
                "Hi {selectedOpportunity.customer_name.split(' ')[0]}, Dr. Mehta has reserved priority slots for your {selectedOpportunity.treatment_type} this weekend. Would you like to confirm a 45-min chair visit?"
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 flex items-center gap-2 text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Medical safe draft: Invites patient for in-person clinical evaluation.</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
