import React from "react";
import {
  TrendingUp,
  BarChart3,
  DollarSign,
  Users,
  Target,
  Sparkles,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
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

  return (
    <div className="space-y-8 max-w-7xl mx-auto py-2 animate-in fade-in duration-150">
      {/* Header */}
      <div className="border-b border-[#E7E7E3] dark:border-[#27272A] pb-5">
        <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA]">
          {"FINANCIAL INTELLIGENCE • " + industry.name.toUpperCase()}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight mt-1">
          Revenue Recovery & Conversion Analytics
        </h1>
        <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
          Quantified business impact from automated lead scoring and smart re-engagement.
        </p>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-1">
          <span className="text-xs font-semibold text-[#6B6B73] uppercase">Pipeline Valuation</span>
          <div className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0F] dark:text-white">
            {formatCurrencyINR(seed.estimatedRevenue, true)}
          </div>
          <span className="text-[11px] text-brand-600 dark:text-brand-400 font-semibold block pt-1">
            {"Active " + terminology.opportunityLabel.toLowerCase()}
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-1">
          <span className="text-xs font-semibold text-[#6B6B73] uppercase">Recovered Revenue</span>
          <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {formatCurrencyINR(recoveredRevenueTotal, true)}
          </div>
          <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold block pt-1">
            Rescued from dropped inquiries
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-1">
          <span className="text-xs font-semibold text-[#6B6B73] uppercase">Conversion Velocity</span>
          <div className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
            42.8%
          </div>
          <span className="text-[11px] text-[#6B6B73] font-semibold block pt-1">
            {"Lead to " + terminology.conversion.toLowerCase() + " rate"}
          </span>
        </div>
      </div>

      {/* Main Chart */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#0B0B0F] dark:text-white">
          {"Monthly Revenue Trajectory (" + industry.businessName + ")"}
        </h3>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={seed.revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0EC" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6B6B73" }} />
              <YAxis
                tick={{ fontSize: 10, fill: "#6B6B73" }}
                tickFormatter={(val) => val >= 100000 ? "₹" + (val / 100000).toFixed(1) + "L" : "₹" + Math.round(val / 1000) + "k"}
              />
              <Tooltip formatter={(val: number) => [formatCurrencyINR(val), ""]} />
              <Area type="monotone" dataKey="estimated" stroke="#5B5CE2" fill="#5B5CE2" fillOpacity={0.15} name="Pipeline" />
              <Area type="monotone" dataKey="recovered" stroke="#16A34A" fill="#16A34A" fillOpacity={0.25} name="Recovered" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
