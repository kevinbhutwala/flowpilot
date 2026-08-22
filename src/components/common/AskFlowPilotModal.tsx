import React, { useState } from "react";
import {
  Sparkles,
  Search,
  ArrowRight,
  TrendingUp,
  Flame,
  Clock,
  CheckCircle2,
  DollarSign,
  AlertCircle,
  X,
  Bot,
  User,
} from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDataStore } from "@/stores/useDataStore";
import { formatCurrencyINR } from "@/lib/utils";

interface AskFlowPilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AskFlowPilotModal({ isOpen, onClose }: AskFlowPilotModalProps) {
  const { industry, organization, leads, followups, appointments, customers, recoveredRevenueTotal } = useDataStore();
  const terminology = industry.terminology;

  const [question, setQuestion] = useState("");
  const [conversationHistory, setConversationHistory] = useState<Array<{ role: "user" | "assistant"; text: string; actionText?: string; actionLink?: string }>>([
    {
      role: "assistant",
      text: `Hello! I am your FlowPilot Business Intelligence Copilot for ${organization.name}. I analyze all active ${terminology.customerPluralLower}, lead purchase scores, overdue follow-ups, and revenue at risk in real time. How can I help your operations today?`,
    },
  ]);
  const [isThinking, setIsThinking] = useState(false);

  const sampleQuestions = [
    `Which ${terminology.customerPluralLower} need attention today?`,
    "Show me my highest-value opportunities.",
    "What is our estimated revenue at risk right now?",
    "Summarize today's customer operations activity.",
  ];

  const handleAsk = (queryText?: string) => {
    const q = queryText || question;
    if (!q.trim()) return;

    const userMessage = q.trim();
    setQuestion("");
    setConversationHistory((prev) => [...prev, { role: "user", text: userMessage }]);
    setIsThinking(true);

    setTimeout(() => {
      let reply = "";
      let actionText: string | undefined;
      let actionLink: string | undefined;

      const lowerQ = userMessage.toLowerCase();
      const hotLeads = leads.filter((l) => l.score >= 80 && l.status !== "converted" && l.status !== "lost");
      const pendingFups = followups.filter((f) => f.status === "pending" || f.status === "overdue");

      if (lowerQ.includes("attention") || lowerQ.includes("need") || lowerQ.includes("today")) {
        reply = `Based on your live queue, ${hotLeads.length} high-intent ${terminology.customerPluralLower} and ${pendingFups.length} overdue follow-up reminders require staff attention. Our top priority is ${customers[0]?.name || "your newest lead"} (${hotLeads[0]?.treatment_type || industry.services[0]?.name}) scored at 🔥 ${hotLeads[0]?.score || 92}/100.`;
        actionText = "Review Priority Leads →";
        actionLink = "/app/leads";
      } else if (lowerQ.includes("highest") || lowerQ.includes("value") || lowerQ.includes("opportunities")) {
        const topLead = hotLeads[0];
        reply = `Your highest-value active opportunity is ${customers[0]?.name} interested in ${topLead?.treatment_type || industry.services[0]?.name} with an estimated value of ${formatCurrencyINR(topLead?.estimated_value || 45000)} (Lead Score: ${topLead?.score || 90}/100).`;
        actionText = "Open Lead in Inbox →";
        actionLink = "/app/inbox";
      } else if (lowerQ.includes("risk") || lowerQ.includes("revenue") || lowerQ.includes("lost")) {
        reply = `You currently have approximately ${formatCurrencyINR(industry.heroStats.atRiskRevenue)} in estimated potential revenue at risk across ${hotLeads.length + pendingFups.length} unconfirmed opportunities. Approving the ${pendingFups.length} pending follow-ups is estimated to recover up to ${formatCurrencyINR(Math.round(industry.heroStats.atRiskRevenue * 0.45))}.`;
        actionText = "View Revenue Opportunities →";
        actionLink = "/app/revenue";
      } else {
        reply = `Today ${organization.name} has ${appointments.filter(a => a.status === "confirmed").length} confirmed ${terminology.appointments.toLowerCase()}, ${pendingFups.length} follow-ups pending dispatch, and ${formatCurrencyINR(recoveredRevenueTotal)} in recovered revenue to date. Operations health is running at 82/100.`;
        actionText = "View Operations Overview →";
        actionLink = "/app/dashboard";
      }

      setConversationHistory((prev) => [
        ...prev,
        { role: "assistant", text: reply, actionText, actionLink },
      ]);
      setIsThinking(false);
    }, 450);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Ask FlowPilot Intelligence"
      description={`Instant business answers synthesized from ${organization.name}'s live customer operations.`}
    >
      <div className="space-y-4 text-xs select-none">
        {/* Quick Question Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {sampleQuestions.map((sq, idx) => (
            <button
              key={idx}
              onClick={() => handleAsk(sq)}
              className="px-2.5 py-1 rounded-full bg-[#0C0C12] dark:bg-[#1A1A1E] border border-[slate-200] dark:border-[white/[0.08]] text-[slate-900] dark:text-white hover:border-brand-500 transition-colors text-[11px] shrink-0 font-medium"
            >
              {sq}
            </button>
          ))}
        </div>

        {/* Conversation Stream */}
        <div className="h-64 overflow-y-auto space-y-3 p-3 rounded-2xl bg-[#0C0C12]/50 dark:bg-[#1A1A1E]/50 border border-[slate-200] dark:border-[white/[0.08]]">
          {conversationHistory.map((item, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${item.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {item.role === "assistant" && (
                <div className="w-6 h-6 rounded-lg bg-[slate-900] dark:bg-white text-white dark:text-[slate-900] flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-3 h-3" />
                </div>
              )}

              <div
                className={`p-3 rounded-2xl max-w-sm sm:max-w-md text-xs leading-relaxed ${
                  item.role === "user"
                    ? "bg-[slate-900] dark:bg-white text-white dark:text-[slate-900] font-medium rounded-tr-xs"
                    : "bg-white dark:bg-[#0F0F16] text-[slate-900] dark:text-white border border-[slate-200] dark:border-[white/[0.08]] rounded-tl-xs shadow-2xs"
                }`}
              >
                <p>{item.text}</p>
                {item.actionText && (
                  <a
                    href={item.actionLink}
                    onClick={onClose}
                    className="mt-2.5 inline-flex items-center gap-1 font-bold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    <span>{item.actionText}</span>
                  </a>
                )}
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="flex items-center gap-2 text-[slate-500] italic text-xs">
              <Sparkles className="w-3.5 h-3.5 animate-spin text-brand-500" />
              <span>Analyzing operations data...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk();
          }}
          className="flex items-center gap-2"
        >
          <Input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about leads, revenue, follow-ups, or performance..."
            className="h-9 text-xs bg-white dark:bg-[#0F0F16] border-[slate-200] dark:border-[white/[0.08]] flex-1"
            autoFocus
          />
          <Button
            type="submit"
            variant="brand"
            size="sm"
            disabled={!question.trim()}
            className="h-9 text-xs font-bold shadow-xs px-3.5"
          >
            Ask
          </Button>
        </form>
      </div>
    </Modal>
  );
}
