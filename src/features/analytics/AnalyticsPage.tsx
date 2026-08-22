import React from "react";
import {
  TrendingUp,
  BarChart3,
  DollarSign,
  Users,
  Target,
  Sparkles,
  Download,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { formatCurrencyINR } from "@/lib/utils";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export function AnalyticsPage() {
  const { industry, recoveredRevenueTotal } = useDataStore();
  const terminology = industry.terminology;
  const seed = industry.seedDataset;

  const handleExportReport = () => {
    const headers = ["Month", "Pipeline Valuation (INR)", "Recovered Revenue (INR)"];
    const rows = seed.revenueByMonth.map((r) => [
      `"${r.month}"`,
      r.estimated,
      r.recovered
    ].join(","));

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `flowpilot-${industry.id}-revenue-report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[slate-200] dark:border-[white/[0.08]] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
            {"FINANCIAL INTELLIGENCE • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[slate-900] dark:text-white tracking-tight mt-1">
            Revenue Recovery & Conversion Analytics
          </h1>
          <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
            Quantified business impact from automated lead scoring and smart re-engagement.
          </p>
        </div>

        <div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportReport}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            className="text-xs font-bold"
          >
            Export Financial Report
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1">
          <span className="text-xs font-semibold text-[slate-500] uppercase">Pipeline Valuation</span>
          <div className="text-3xl sm:text-4xl font-extrabold text-[slate-900] dark:text-white">
            {formatCurrencyINR(seed.estimatedRevenue, true)}
          </div>
          <span className="text-[11px] text-brand-600 dark:text-brand-400 font-semibold block pt-1">
            {"Active " + terminology.opportunityLabel.toLowerCase()}
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1">
          <span className="text-xs font-semibold text-[slate-500] uppercase">Recovered Revenue</span>
          <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {formatCurrencyINR(recoveredRevenueTotal, true)}
          </div>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold block pt-1">
            Rescued from dropped inquiries
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1">
          <span className="text-xs font-semibold text-[slate-500] uppercase">Conversion Velocity</span>
          <div className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
            42.8%
          </div>
          <span className="text-[11px] text-[slate-500] font-semibold block pt-1">
            {"Lead to " + terminology.conversion.toLowerCase() + " rate"}
          </span>
        </div>
      </div>

      {/* Main Chart */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[slate-900] dark:text-white">
          {"Monthly Revenue Trajectory (" + terminology.unit + ")"}
        </h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={seed.revenueByMonth}>
              <defs>
                <linearGradient id="colorRec" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorEst" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="slate-200" opacity={0.4} />
              <XAxis dataKey="month" stroke="slate-500" fontSize={11} />
              <YAxis stroke="slate-500" fontSize={11} tickFormatter={(v) => "₹" + (v / 1000) + "k"} />
              <Tooltip formatter={(v: any) => formatCurrencyINR(Number(v))} />
              <Area type="monotone" dataKey="estimated" stroke="#6366F1" fillOpacity={1} fill="url(#colorEst)" name="Pipeline Potential" />
              <Area type="monotone" dataKey="recovered" stroke="#10B981" fillOpacity={1} fill="url(#colorRec)" name="Recovered Actual" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
