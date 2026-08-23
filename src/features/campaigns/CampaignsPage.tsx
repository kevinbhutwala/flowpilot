import React, { useState } from "react";
import {
  Megaphone,
  Sparkles,
  Users,
  Send,
  Calendar,
  CheckCircle2,
  Clock,
  TrendingUp,
  MessageSquare,
  Play,
  RotateCcw,
  ArrowRight,
  DollarSign,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDataStore } from "@/stores/useDataStore";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR, cn } from "@/lib/utils";

export function CampaignsPage() {
  const { industry, customers, recoveredRevenueTotal } = useDataStore();
  const terminology = industry.terminology;
  const toast = useToast();

  const [activeTab, setActiveTab] = useState<"templates" | "active" | "history">("templates");
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>("camp-1");
  const [isLaunching, setIsLaunching] = useState(false);

  const s1 = industry.services[0] || { name: "Flagship Service", avgValue: 12000 };
  const s2 = industry.services[1] || { name: "Premium Package", avgValue: 35000 };
  const s3 = industry.services[2] || { name: "Routine Maintenance", avgValue: 5000 };

  const campaignTemplates = [
    {
      id: "camp-1",
      name: `6-Month Routine ${s3.name} Re-engagement`,
      category: "recall",
      targetAudience: `${terminology.customers} whose last ${terminology.appointment.toLowerCase()} was >180 days ago`,
      audienceCount: 38,
      avgTreatmentValue: s3.avgValue,
      potentialRevenue: 38 * s3.avgValue,
      expectedConversionRate: "28–35%",
      templateMessage: `Hi {{CustomerName}}! It has been 6 months since your last ${terminology.appointment.toLowerCase()} with ${industry.businessName}. We have reserved priority morning slots open this Thursday and Saturday. Would you like to lock in a time?`,
      quickReplyButtons: ["Book for Saturday", "Book for Thursday", "Speak to Staff"],
    },
    {
      id: "camp-2",
      name: `Seasonal & Festive ${s1.name} Boost`,
      category: "festive",
      targetAudience: `Inquiries interested in ${s1.name} packages`,
      audienceCount: 24,
      avgTreatmentValue: s1.avgValue,
      potentialRevenue: 24 * s1.avgValue,
      expectedConversionRate: "22–26%",
      templateMessage: `Special announcement from ${industry.businessName}! We are extending complimentary consultation reviews with all ${s1.name} reservations this month. Slots are filling fast—would you like to reserve yours?`,
      quickReplyButtons: ["Yes, send details", "Book Slot", "Not right now"],
    },
    {
      id: "camp-3",
      name: `High-Ticket ${s2.name} Opportunity Rescue`,
      category: "high_ticket",
      targetAudience: `Leads who inquired for ${s2.name} but did not confirm`,
      audienceCount: 16,
      avgTreatmentValue: s2.avgValue,
      potentialRevenue: 16 * s2.avgValue,
      expectedConversionRate: "15–20%",
      templateMessage: `Hi {{CustomerName}}, following up regarding your interest in ${s2.name}. We have unlocked special flexible payment options with zero down payment for this week only. Would you like to schedule a private review?`,
      quickReplyButtons: ["Check Payment Options", "Book Slot", "Speak to Advisor"],
    },
  ];

  const selectedCampaign = campaignTemplates.find((c) => c.id === selectedCampaignId) || campaignTemplates[0];

  const handleLaunchCampaign = () => {
    setIsLaunching(true);
    setTimeout(() => {
      setIsLaunching(false);
      toast.success(
        "Campaign Broadcast Scheduled",
        `Queued broadcast to ${selectedCampaign.audienceCount} ${terminology.customerPluralLower}. Estimated recoverable: ${formatCurrencyINR(selectedCampaign.potentialRevenue)}.`
      );
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200 text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/0.08 pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-[#A1A1AA]">
            OUTBOUND RECOVERY • {industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            Promotions & Recall Campaigns
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A1A1AA] mt-0.5">
            Automated WhatsApp broadcast sequences to re-activate past {terminology.customerPluralLower} and convert seasonal opportunities.
          </p>
        </div>

        <Badge variant="brand" size="md">
          {campaignTemplates.length} Active Templates
        </Badge>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Templates List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {campaignTemplates.map((camp) => {
            const isSelected = camp.id === selectedCampaign.id;
            return (
              <div
                key={camp.id}
                onClick={() => setSelectedCampaignId(camp.id)}
                className={cn(
                  "p-4 rounded-2xl border transition-all cursor-pointer space-y-2 select-none",
                  isSelected
                    ? "bg-white dark:bg-[#1A1A1E] border-brand-500 ring-2 ring-brand-500/20 shadow-xs"
                    : "bg-white dark:bg-[#0F0F16] border-slate-200 dark:border-white/0.08 hover:border-brand-400"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    {camp.name}
                  </span>
                  <Badge variant="brand" size="sm">
                    {camp.audienceCount} {terminology.customers}
                  </Badge>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{camp.targetAudience}</p>
                <div className="pt-2 border-t border-slate-200/60 dark:border-white/0.08 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Potential:</span>
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    {formatCurrencyINR(camp.potentialRevenue)}
                  </strong>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Campaign Preview & Launch (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/0.08 shadow-xs space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {selectedCampaign.name}
                </h3>
                <span className="text-xs font-bold text-brand-600 dark:text-brand-400">
                  Avg: {formatCurrencyINR(selectedCampaign.avgTreatmentValue)}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{selectedCampaign.targetAudience}</p>
            </div>

            {/* Template WhatsApp preview */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] space-y-3">
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase block font-semibold">
                WhatsApp Message Preview
              </span>
              <p className="text-xs text-slate-900 dark:text-slate-200 leading-relaxed font-normal">
                "{selectedCampaign.templateMessage}"
              </p>
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {selectedCampaign.quickReplyButtons.map((btn, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-full bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] text-[10px] font-semibold text-brand-600 dark:text-brand-400 shadow-2xs">
                    [{btn}]
                  </span>
                ))}
              </div>
            </div>

            {/* Expected Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block">Expected Conversion</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400 text-xs mt-0.5 block">{selectedCampaign.expectedConversionRate}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block">Recoverable Valuation</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs mt-0.5 block">{formatCurrencyINR(selectedCampaign.potentialRevenue)}</span>
              </div>
            </div>

            {/* Launch Button */}
            <div className="pt-2">
              <Button
                variant="brand"
                size="md"
                onClick={handleLaunchCampaign}
                isLoading={isLaunching}
                leftIcon={<Send className="w-4 h-4" />}
                className="w-full font-bold shadow-xs text-xs h-10"
              >
                Schedule & Dispatch Broadcast
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
