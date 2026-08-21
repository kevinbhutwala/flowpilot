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
      `${terminology.customer} Message Received`,
      `"${text}"`
    );

    setTimeout(() => {
      const aiReply = generateAiReply(targetConv.id);
      toast.success(
        "AI Copilot Ready",
        `Drafted contextual response for ${terminology.customerSingularLower}.`
      );
    }, 500);
  };

  const handleQuickApproveFollowup = () => {
    const pending = followups.find((f) => f.status === "pending" || f.status === "overdue");
    if (pending) {
      approveFollowup(pending.id, pending.suggested_message);
      toast.success("Follow-up Dispatched", "Rescued estimated at-risk revenue!");
    } else {
      toast.info("Queue Clear", "All follow-ups have already been approved.");
    }
  };

  const handleResetData = () => {
    resetDemoData();
    toast.info("Dataset Reset", `Loaded fresh ${industry.name} sample records.`);
  };

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#111114] border-b border-[#E7E7E3] dark:border-[#27272A] px-4 lg:px-8 py-1.5 flex items-center justify-between gap-2 text-xs overflow-x-auto select-none shrink-0 transition-colors z-20">
      <div className="flex items-center gap-1.5 text-[#6B6B73] shrink-0 font-medium">
        <Sparkles className="w-3.5 h-3.5 text-brand-500" />
        <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#0B0B0F] dark:text-white">
          TESTING CONTROLS:
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleSimulateMessage}
          className="px-2.5 py-1 rounded-lg bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white border border-[#E7E7E3] dark:border-[#27272A] hover:border-brand-400 font-medium flex items-center gap-1.5 transition-colors text-[11px]"
        >
          <MessageSquare className="w-3 h-3 text-brand-500" />
          <span>Simulate {terminology.customer} Msg</span>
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
          <span>Industry: {industry.name}</span>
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
