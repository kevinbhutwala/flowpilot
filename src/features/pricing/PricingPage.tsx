import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Calculator, Sun, Moon } from 'lucide-react';
import { PRICING_TIERS } from '@/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useThemeStore } from '@/stores/useThemeStore';
import { formatCurrencyINR, cn } from '@/lib/utils';

export function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [estimatedMonthlyInquiries, setEstimatedMonthlyInquiries] = useState<number>(150);
  const { isDark, toggleTheme } = useThemeStore();

  // ROI Calculator
  const estimatedMissedLeads = Math.round(estimatedMonthlyInquiries * 0.35);
  const estimatedRescuedConversions = Math.max(3, Math.round(estimatedMissedLeads * 0.25));
  const estimatedRecoveredRevenue = estimatedRescuedConversions * 8500; // avg treatment value

  return (
    <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#09090B] text-[#0B0B0F] dark:text-[#F4F4F5] selection:bg-[#0B0B0F] selection:text-white dark:selection:bg-white dark:selection:text-[#09090B] transition-colors duration-200">
      {/* Top Navbar */}
      <header className="bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-md border-b border-[#E7E7E3] dark:border-[#27272A] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0B0B0F] dark:bg-white flex items-center justify-center text-white dark:text-[#0B0B0F] shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-[#0B0B0F] dark:text-white tracking-tight">FlowPilot</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-1.5 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg transition-colors"
              title="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button variant="brand" size="sm" className="text-xs font-semibold shadow-xs">Start 14-Day Trial</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Header */}
      <div className="py-16 max-w-5xl mx-auto px-4 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA] block mb-2">
          FAIR & TRANSPARENT PRICING
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
          Invest in growth. Eliminate missed revenue.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#6B6B73] dark:text-[#A1A1AA] max-w-2xl mx-auto">
          Start with a 14-day free trial on any plan. Recover just one single high-ticket customer booking and FlowPilot pays for itself for an entire year.
        </p>

        {/* Monthly / Yearly Toggle */}
        <div className="mt-8 inline-flex items-center gap-2 p-1 rounded-xl bg-[#EFEFEA] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={cn(
              'px-4 py-1.5 text-xs font-bold rounded-lg transition-all',
              billingCycle === 'monthly'
                ? 'bg-white dark:bg-[#111114] text-[#0B0B0F] dark:text-white shadow-2xs font-bold'
                : 'text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white'
            )}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={cn(
              'px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5',
              billingCycle === 'yearly'
                ? 'bg-white dark:bg-[#111114] text-[#0B0B0F] dark:text-white shadow-2xs font-bold'
                : 'text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white'
            )}
          >
            <span>Annual Billing</span>
            <span className="text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 font-bold px-1.5 py-0.2 rounded">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {PRICING_TIERS.map((tier) => {
          const price = billingCycle === 'yearly' ? tier.priceYearly : tier.priceMonthly;

          return (
            <Card
              key={tier.id}
              className={cn(
                'p-6 flex flex-col justify-between space-y-6',
                tier.popular ? 'border-2 border-brand-500 shadow-float relative' : ''
              )}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs">
                  Most Popular
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white">{tier.name}</h3>
                  <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA] mt-1">{tier.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-[#0B0B0F] dark:text-white">{formatCurrencyINR(price)}</span>
                  <span className="text-xs text-[#6B6B73] font-medium">/ month</span>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#E7E7E3] dark:border-[#27272A] text-xs">
                  {tier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[#0B0B0F] dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/signup" className="w-full">
                <Button
                  variant={tier.popular ? 'brand' : 'outline'}
                  size="md"
                  className="w-full font-bold text-xs"
                >
                  {tier.ctaText}
                </Button>
              </Link>
            </Card>
          );
        })}
      </div>

      {/* WITHOUT VS WITH FLOWPILOT COMPARISON */}
      <div className="max-w-5xl mx-auto px-4 pb-16">
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA] block mb-1">
            WHY IT IS WORTH IT
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
            The difference FlowPilot makes every day
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* Without FlowPilot */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-red-200 dark:border-red-950/60 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold uppercase tracking-wider text-xs">
              <span>✕ Without FlowPilot</span>
            </div>
            <ul className="space-y-2.5 text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>Manual follow-ups forgotten when staff get busy on-site.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>High-ticket leads drop off into silence with 0 visibility.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>Scattered customer conversations across WhatsApp, Instagram, and web.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>No way to quantify lost revenue opportunities sitting in inboxes.</span>
              </li>
            </ul>
          </div>

          {/* With FlowPilot */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-emerald-200 dark:border-emerald-950/60 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider text-xs">
              <span>✓ With FlowPilot</span>
            </div>
            <ul className="space-y-2.5 text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Every conversation evaluated with transparent purchase intent scoring.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Contextual AI-drafted responses ready for 1-click staff review & dispatch.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Automated smart follow-up queues preventing inquiry drop-offs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Clear revenue intelligence tracking potential and rescued income in INR.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ROI CALCULATOR SECTION */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        <Card className="p-6 sm:p-8 bg-[#0B0B0F] dark:bg-[#111114] text-white shadow-float border-[#27272A]">
          <div className="flex items-center gap-2.5 text-brand-400 font-bold text-xs uppercase tracking-wider mb-2">
            <Calculator className="w-4 h-4" />
            <span>Interactive Clinic ROI Estimator</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
            See how much revenue FlowPilot can recover for your clinic
          </h3>
          <p className="text-xs text-[#A1A1AA] mb-6">
            Drag the slider to match your estimated monthly patient inquiries from WhatsApp, Instagram, and web chat.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
              <span>Monthly Inquiries: {estimatedMonthlyInquiries} leads</span>
              <span className="text-brand-400">~{estimatedMissedLeads} leads normally drop off without follow-up</span>
            </div>

            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={estimatedMonthlyInquiries}
              onChange={(e) => setEstimatedMonthlyInquiries(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
              <span className="text-xs text-[#A1A1AA] font-medium block">Rescued Clinic Visits</span>
              <span className="text-2xl font-black text-white mt-1 block">+{estimatedRescuedConversions} visits/mo</span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-center">
              <span className="text-xs text-emerald-300 font-medium block">Estimated Recovered Revenue</span>
              <span className="text-2xl font-black text-emerald-400 mt-1 block">
                {formatCurrencyINR(estimatedRecoveredRevenue)} / mo
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
