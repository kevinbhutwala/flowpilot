import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  Send,
  Sparkles,
  MessageSquare,
  RotateCcw,
  Check,
  Calendar,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR, formatRelativeTime, cn } from "@/lib/utils";
import type { Followup } from "@/types";

export function FollowupsPage() {
  const navigate = useNavigate();
  const {
    industry,
    followups,
    customers,
    leads,
    approveFollowup,
    setSelectedConversationId,
  } = useDataStore();

  const terminology = industry.terminology;
  const toast = useToast();
  const [tab, setTab] = useState<"pending" | "sent" | "all">("pending");

  const filteredFollowups = followups.filter((f) => {
    if (tab === "pending") return f.status === "pending" || f.status === "overdue";
    if (tab === "sent") return f.status === "sent" || f.status === "completed";
    return true;
  });

  const handleApprove = (fup: Followup) => {
    approveFollowup(fup.id);
    const cust = customers.find((c) => c.id === fup.customer_id);
    toast.success("Follow-up Dispatched", "Sent reminder to " + (cust?.name || terminology.customer) + ".");
  };

  const handleOpenChat = (fup: Followup) => {
    if (fup.conversation_id) {
      setSelectedConversationId(fup.conversation_id);
      navigate("/app/inbox");
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E7E3] dark:border-[#27272A] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA]">
            {"REVENUE RECOVERY • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight mt-1">
            Smart Follow-Up Queue
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
            {"Pre-drafted, contextual messages ready for 1-click staff approval to re-engage silent " + terminology.customerPluralLower + "."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="warning" size="md">
            {followups.filter((f) => f.status === "pending" || f.status === "overdue").length + " Pending Approval"}
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E7E7E3] dark:border-[#27272A] pb-3 text-xs">
        <button
          onClick={() => setTab("pending")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg font-bold transition-all",
            tab === "pending"
              ? "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F]"
              : "text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
          )}
        >
          {"Pending Queue (" + followups.filter((f) => f.status === "pending" || f.status === "overdue").length + ")"}
        </button>
        <button
          onClick={() => setTab("sent")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg font-bold transition-all",
            tab === "sent"
              ? "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F]"
              : "text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
          )}
        >
          {"Sent History (" + followups.filter((f) => f.status === "sent" || f.status === "completed").length + ")"}
        </button>
        <button
          onClick={() => setTab("all")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg font-bold transition-all",
            tab === "all"
              ? "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F]"
              : "text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
          )}
        >
          {"All (" + followups.length + ")"}
        </button>
      </div>

      {/* Follow-up Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFollowups.map((fup) => {
          const cust = customers.find((c) => c.id === fup.customer_id) || {
            name: terminology.customer,
            phone: "",
            avatar_url: null,
          };
          const lead = leads.find((l) => l.id === fup.lead_id);
          const isPending = fup.status === "pending" || fup.status === "overdue";

          return (
            <div
              key={fup.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {cust.avatar_url ? (
                      <img src={cust.avatar_url} alt={cust.name} className="w-9 h-9 rounded-full object-cover" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-brand-50 dark:bg-brand-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center">
                        {cust.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h3 className="font-bold text-sm text-[#0B0B0F] dark:text-white">{cust.name}</h3>
                      <span className="text-[11px] text-[#6B6B73]">{lead?.treatment_type || "General Service"}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-600 block">
                      {formatCurrencyINR(lead?.estimated_value || 12000)}
                    </span>
                    <span className="text-[10px] text-[#6B6B73]">{"Potential " + terminology.valueLabel}</span>
                  </div>
                </div>

                {/* Suggested Message Draft */}
                <div className="p-3.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] space-y-1 text-xs leading-relaxed text-[#0B0B0F] dark:text-slate-200">
                  <span className="text-[10px] font-mono text-[#6B6B73] uppercase block font-semibold">
                    AI Re-engagement Draft
                  </span>
                  <p>"{fup.suggested_message}"</p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-2 flex items-center justify-between border-t border-[#E7E7E3]/60 dark:border-[#27272A]">
                <button
                  onClick={() => handleOpenChat(fup)}
                  className="text-xs font-bold text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
                >
                  View Thread →
                </button>

                {isPending ? (
                  <Button
                    variant="brand"
                    size="sm"
                    onClick={() => handleApprove(fup)}
                    leftIcon={<Send className="w-3.5 h-3.5" />}
                    className="text-xs font-bold shadow-xs"
                  >
                    Approve & Dispatch
                  </Button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg">
                    <Check className="w-3.5 h-3.5" />
                    Sent
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
