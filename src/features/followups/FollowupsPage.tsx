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
  Download,
  Plus,
  Flame,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR, formatRelativeTime, cn } from "@/lib/utils";
import type { Followup } from "@/types";
import confetti from "canvas-confetti";

export function FollowupsPage() {
  const navigate = useNavigate();
  const {
    industry,
    followups,
    customers,
    leads,
    approveFollowup,
    scheduleFollowup,
    setSelectedConversationId,
    recoveredRevenueTotal,
  } = useDataStore();

  const terminology = industry.terminology;
  const toast = useToast();

  const [tab, setTab] = useState<"pending" | "sent" | "all">("pending");
  const [isNewFollowupModalOpen, setIsNewFollowupModalOpen] = useState(false);

  // New Follow-up State
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(customers[0]?.id || "");
  const [newDate, setNewDate] = useState<string>(new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  const [newUrgency, setNewUrgency] = useState<"low" | "medium" | "high" | "urgent">("medium");
  const [customMsg, setCustomMsg] = useState<string>("");

  const filteredFollowups = followups.filter((f) => {
    if (tab === "pending") return f.status === "pending" || f.status === "overdue";
    if (tab === "sent") return f.status === "sent" || f.status === "completed";
    return true;
  });

  const pendingCount = followups.filter((f) => f.status === "pending" || f.status === "overdue").length;

  const handleApprove = (fup: Followup) => {
    approveFollowup(fup.id);
    const cust = customers.find((c) => c.id === fup.customer_id);
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch {}
    toast.success("Follow-up Dispatched", "Sent reminder to " + (cust?.name || terminology.customer) + ".");
  };

  const handleApproveAll = () => {
    const pendingList = followups.filter((f) => f.status === "pending" || f.status === "overdue");
    pendingList.forEach((f) => approveFollowup(f.id));
    try {
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
    } catch {}
    toast.success("All Follow-ups Approved!", `Dispatched ${pendingList.length} re-engagement messages.`);
  };

  const handleOpenChat = (fup: Followup) => {
    if (fup.conversation_id) {
      setSelectedConversationId(fup.conversation_id);
      navigate("/app/inbox");
    }
  };

  const handleCreateFollowup = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === selectedCustomerId);
    if (!cust) return;

    const msg = customMsg.trim() || `Hi ${cust.name.split(" ")[0]}, following up regarding your ${industry.services[0]?.name} inquiry with ${industry.businessName}. Are you free for a quick update?`;

    scheduleFollowup({
      customer_id: cust.id,
      scheduled_at: `${newDate}T09:00:00Z`,
      status: "pending",
      suggested_message: msg,
      urgency: newUrgency,
    });

    setIsNewFollowupModalOpen(false);
    toast.success("Follow-up Queued", `Scheduled reminder for ${cust.name}.`);
  };

  const handleExportCSV = () => {
    const headers = ["Customer", "Status", "Scheduled Date", "Urgency", "Suggested Message"];
    const rows = filteredFollowups.map((f) => {
      const cust = customers.find((c) => c.id === f.customer_id);
      return [
        `"${cust?.name || "Client"}"`,
        `"${f.status}"`,
        `"${new Date(f.scheduled_at).toLocaleDateString()}"`,
        `"${f.urgency}"`,
        `"${f.suggested_message.replace(/"/g, '""')}"`
      ].join(",");
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `flowpilot-${industry.id}-followups.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2 animate-in fade-in duration-150 text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[slate-200] dark:border-[white/[0.08]] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
            {"REVENUE RECOVERY • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[slate-900] dark:text-white tracking-tight mt-1">
            Smart Follow-Up Queue
          </h1>
          <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
            {"Pre-drafted, contextual messages ready for 1-click staff approval to re-engage silent " + terminology.customerPluralLower + "."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            className="text-xs font-bold"
          >
            Export CSV
          </Button>

          {pendingCount > 0 && (
            <Button
              variant="brand"
              size="sm"
              onClick={handleApproveAll}
              leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
              className="text-xs font-bold shadow-xs"
            >
              Approve All ({pendingCount})
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsNewFollowupModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            className="text-xs font-bold"
          >
            New Reminder
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[slate-500] uppercase">Pending Follow-ups</span>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{pendingCount} In Queue</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[slate-500] uppercase">Rescued Revenue Total</span>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {formatCurrencyINR(recoveredRevenueTotal)}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1">
          <span className="text-[11px] font-semibold text-[slate-500] uppercase">Guardrail Compliance</span>
          <div className="text-2xl font-extrabold text-brand-600 dark:text-brand-400">100% Verified</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[slate-200] dark:border-[white/[0.08]] pb-3 text-xs">
        <button
          onClick={() => setTab("pending")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg font-bold transition-all",
            tab === "pending"
              ? "bg-[slate-900] text-white dark:bg-white dark:text-[slate-900] shadow-2xs"
              : "text-[slate-500] hover:text-[slate-900] dark:hover:text-white"
          )}
        >
          {"Pending Approval (" + pendingCount + ")"}
        </button>
        <button
          onClick={() => setTab("sent")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg font-bold transition-all",
            tab === "sent"
              ? "bg-[slate-900] text-white dark:bg-white dark:text-[slate-900] shadow-2xs"
              : "text-[slate-500] hover:text-[slate-900] dark:hover:text-white"
          )}
        >
          {"Dispatched (" + followups.filter((f) => f.status === "sent" || f.status === "completed").length + ")"}
        </button>
        <button
          onClick={() => setTab("all")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg font-bold transition-all",
            tab === "all"
              ? "bg-[slate-900] text-white dark:bg-white dark:text-[slate-900] shadow-2xs"
              : "text-[slate-500] hover:text-[slate-900] dark:hover:text-white"
          )}
        >
          {"All (" + followups.length + ")"}
        </button>
      </div>

      {/* Follow-up Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFollowups.length === 0 ? (
          <div className="col-span-full p-12 text-center text-[slate-500] space-y-2">
            <Clock className="w-6 h-6 mx-auto text-brand-500" />
            <p className="font-bold text-xs text-[slate-900] dark:text-white">No follow-ups in this tab</p>
            <p className="text-[11px]">All opportunities are up to date.</p>
          </div>
        ) : (
          filteredFollowups.map((fup) => {
            const cust = customers.find((c) => c.id === fup.customer_id) || {
              name: terminology.customer,
              phone: "",
              avatar_url: null,
            };
            const isPending = fup.status === "pending" || fup.status === "overdue";

            return (
              <div
                key={fup.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {cust.avatar_url ? (
                        <img src={cust.avatar_url} alt={cust.name} className="w-7 h-7 rounded-full object-cover" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-brand-50 dark:bg-brand-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center">
                          {cust.name.charAt(0)}
                        </div>
                      )}
                      <span className="font-bold text-sm text-[slate-900] dark:text-white">{cust.name}</span>
                    </div>

                    <Badge variant={isPending ? "warning" : "brand"} size="sm">
                      {isPending ? "Ready to Send" : "Sent"}
                    </Badge>
                  </div>

                  {/* Pre-drafted WhatsApp message preview */}
                  <div className="p-3 bg-[#0C0C12] dark:bg-[#1A1A1E] rounded-xl border border-[slate-200] dark:border-[white/[0.08]] text-xs leading-relaxed text-[slate-900] dark:text-slate-200 font-normal">
                    "{fup.suggested_message}"
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[slate-500]">
                    <span>Scheduled: {formatRelativeTime(fup.scheduled_at)}</span>
                    <span className="font-mono">{cust.phone}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[slate-200]/60 dark:border-[white/[0.08]] flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenChat(fup)}
                    leftIcon={<MessageSquare className="w-3 h-3" />}
                    className="h-7 text-[11px]"
                  >
                    View Conversation
                  </Button>

                  {isPending && (
                    <Button
                      variant="brand"
                      size="sm"
                      onClick={() => handleApprove(fup)}
                      leftIcon={<Send className="w-3 h-3" />}
                      className="h-7 text-[11px] font-bold shadow-xs px-3"
                    >
                      Approve & Dispatch
                    </Button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: New Follow-up Reminder */}
      <Modal
        isOpen={isNewFollowupModalOpen}
        onClose={() => setIsNewFollowupModalOpen(false)}
        title="Schedule Follow-up Reminder"
        description={`Queue an automated staff follow-up for a ${terminology.customerSingularLower}.`}
      >
        <form onSubmit={handleCreateFollowup} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-[slate-900] dark:text-white mb-1">
              Select {terminology.customer} *
            </label>
            <Select
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
              className="h-9 text-xs"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.phone})
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[slate-900] dark:text-white mb-1">Follow-up Date *</label>
              <Input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="h-9 text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-[slate-900] dark:text-white mb-1">Priority</label>
              <Select value={newUrgency} onChange={(e) => setNewUrgency(e.target.value as any)} className="h-9 text-xs">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </Select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[slate-900] dark:text-white mb-1">Custom Message</label>
            <Textarea
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="Leave blank to use smart AI template..."
              className="h-20 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="ghost" size="sm" onClick={() => setIsNewFollowupModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" size="sm" type="submit" className="font-bold shadow-xs">
              Save Follow-up
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
