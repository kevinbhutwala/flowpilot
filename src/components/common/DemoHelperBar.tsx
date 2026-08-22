import React from "react";
import {
  Sparkles,
  Zap,
  MessageSquare,
  TrendingUp,
  RefreshCw,
  SlidersHorizontal,
  FlaskConical,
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
    <div className="bg-slate-900 dark:bg-[#0A0A0E] text-slate-200 border-b border-slate-800 dark:border-white/[0.06] px-4 lg:px-8 py-1.5 flex items-center justify-between gap-3 text-xs overflow-x-auto select-none shrink-0 transition-colors z-10">
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-5 h-5 rounded-md bg-brand-500/20 text-brand-400 flex items-center justify-center border border-brand-500/30">
          <FlaskConical className="w-3 h-3 text-brand-400" />
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-white">
          SIMULATION LAB:
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleSimulateMessage}
          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/10 hover:border-brand-400 font-semibold flex items-center gap-1.5 transition-all text-[11px]"
        >
          <MessageSquare className="w-3 h-3 text-brand-400" />
          <span>Simulate {terminology.customer} Inflow</span>
        </button>

        <button
          onClick={handleQuickApproveFollowup}
          className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 hover:border-emerald-400 font-semibold flex items-center gap-1.5 transition-all text-[11px]"
        >
          <TrendingUp className="w-3 h-3 text-emerald-400" />
          <span>Approve 1-Click Follow-up</span>
        </button>

        <button
          onClick={onOpenIndustryModal}
          className="px-2.5 py-1 rounded-lg bg-brand-500/20 hover:bg-brand-500/30 text-brand-300 border border-brand-500/40 font-bold flex items-center gap-1.5 transition-all text-[11px]"
        >
          <SlidersHorizontal className="w-3 h-3" />
          <span>Industry: {industry.name}</span>
        </button>

        <button
          onClick={handleResetData}
          title="Reset sample dataset"
          className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
