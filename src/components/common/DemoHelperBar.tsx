import React from "react";
import {
  Sparkles,
  Zap,
  MessageSquare,
  TrendingUp,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR } from "@/lib/utils";

interface DemoHelperBarProps {
  onOpenIndustryModal: () => void;
}

export function DemoHelperBar({ onOpenIndustryModal }: DemoHelperBarProps) {
  const { industry, conversations, sendMessage, generateAiReply, followups, approveFollowup, resetDemoData } = useDataStore();
  const terminology = industry.terminology;
  const toast = useToast();

  const handleSimulateMessage = () => {
    if (!conversations.length) return;
    const targetConv = conversations[0];
    const samplePrompts = industry.quickPrompts || [
      "Hi, can you share the pricing details for your services?",
      "Do you have open slots available this weekend?",
    ];
    const text = samplePrompts[Math.floor(Math.random() * samplePrompts.length)];

    sendMessage(targetConv.id, text, "customer");
    toast.info(
      `${terminology.customer} Message Inbound`,
      `Simulated incoming message: "${text}"`
    );

    setTimeout(() => {
      const aiReply = generateAiReply(targetConv.id);
      toast.success(
        "AI Copilot Ready",
        `Drafted response for ${terminology.customerSingularLower} with ${terminology.guardrailBadge}.`
      );
    }, 600);
  };

  const handleQuickApproveFollowup = () => {
    const pending = followups.find((f) => f.status === "pending" || f.status === "overdue");
    if (pending) {
      approveFollowup(pending.id, pending.suggested_message);
      toast.success(
        "Follow-up Dispatched",
        `Approved re-engagement message. Rescued estimated revenue!`
      );
    } else {
      toast.info("Queue Clear", "All follow-up opportunities have already been approved!");
    }
  };

  const handleResetData = () => {
    resetDemoData();
    toast.info("Demo Reset", `Reloaded fresh ${industry.name} sample dataset.`);
  };

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#111114] border-b border-[#E7E7E3] dark:border-[#27272A] px-4 sm:px-8 py-2 flex items-center justify-between gap-3 text-xs overflow-x-auto select-none transition-colors">
      <div className="flex items-center gap-2 text-[#6B6B73] shrink-0 font-medium">
        <Sparkles className="w-3.5 h-3.5 text-brand-500" />
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-white">
          Demo Testing Bench:
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleSimulateMessage}
          className="px-2.5 py-1 rounded-lg bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white border border-[#E7E7E3] dark:border-[#27272A] hover:border-brand-400 font-medium flex items-center gap-1.5 transition-colors text-[11px]"
        >
          <MessageSquare className="w-3 h-3 text-brand-500" />
          <span>Simulate {terminology.customer} Message</span>
        </button>

        <button
          onClick={handleQuickApproveFollowup}
          className="px-2.5 py-1 rounded-lg bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white border border-[#E7E7E3] dark:border-[#27272A] hover:border-emerald-400 font-medium flex items-center gap-1.5 transition-colors text-[11px]"
        >
          <TrendingUp className="w-3 h-3 text-emerald-500" />
          <span>Approve Follow-up</span>
        </button>

        <button
          onClick={onOpenIndustryModal}
          className="px-2.5 py-1 rounded-lg bg-brand-50/80 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 font-bold flex items-center gap-1.5 transition-colors text-[11px]"
        >
          <SlidersHorizontal className="w-3 h-3" />
          <span>Switch Industry ({industry.name})</span>
        </button>

        <button
          onClick={handleResetData}
          title="Reset sample dataset"
          className="p-1 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E] transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
