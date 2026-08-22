import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Flame,
  Filter,
  ArrowUpDown,
  Phone,
  MessageSquare,
  Sparkles,
  Calendar,
  AlertCircle,
  Download,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ScoreBreakdownModal } from "@/components/common/ScoreBreakdownModal";
import { formatCurrencyINR, getScoreDetails, getLeadStatusConfig, cn } from "@/lib/utils";
import type { Lead, LeadStatus } from "@/types";

export function LeadsPage() {
  const navigate = useNavigate();
  const { industry, leads, customers, setSelectedConversationId, updateLeadStatus } = useDataStore();
  const terminology = industry.terminology;

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"score" | "value" | "recent">("score");
  const [selectedLeadForScore, setSelectedLeadForScore] = useState<Lead | null>(null);

  const filteredLeads = leads
    .filter((lead) => {
      const cust = customers.find((c) => c.id === lead.customer_id);
      const matchesSearch =
        cust?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.intent?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.treatment_type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cust?.phone.includes(searchQuery);

      const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "score") return b.score - a.score;
      if (sortBy === "value") return b.estimated_value - a.estimated_value;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  const handleOpenChat = (lead: Lead) => {
    if (lead.conversation_id) {
      setSelectedConversationId(lead.conversation_id);
      navigate("/app/inbox");
    }
  };

  
  const handleExportCSV = () => {
    const headers = ["Customer Name", "Phone", "Intent / Concern", "Score", "Probability %", "Est. Value (INR)", "Stage", "Created Date"];
    const rows = filteredLeads.map((l) => {
      const cust = customers.find((c) => c.id === l.customer_id);
      return [
        `"${cust?.name || "Unknown"}"`,
        `"${cust?.phone || ""}"`,
        `"${l.intent || l.treatment_type || ""}"`,
        l.score,
        l.probability,
        l.estimated_value,
        `"${l.status}"`,
        `"${new Date(l.created_at).toLocaleDateString()}"`
      ].join(",");
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `flowpilot-${industry.id}-leads.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[slate-200] dark:border-[white/[0.08]] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
            {"PIPELINE MANAGEMENT • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[slate-900] dark:text-white tracking-tight mt-1">
            {"Priority " + terminology.customers}
          </h1>
          <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
            {"Transparently scored by AI based on " + terminology.serviceLabel.toLowerCase() + " intent, appointment readiness, and budget."}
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
          <Badge variant="brand" size="md">
            {leads.length + " Total Leads"}
          </Badge>
          <Badge variant="danger" size="md">
            {"🔥 " + leads.filter((l) => l.score >= 80).length + " High Intent"}
          </Badge>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 bg-white dark:bg-[#0F0F16] rounded-2xl border border-[slate-200] dark:border-[white/[0.08]] shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="w-full md:w-80">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={"Search " + terminology.customerPluralLower + ", " + terminology.servicesLabel.toLowerCase() + "..."}
            leftIcon={<Search className="w-3.5 h-3.5 text-[slate-500]" />}
            className="h-9 text-xs bg-[#0C0C12] dark:bg-[#1A1A1E] border-[slate-200] dark:border-[white/[0.08]]"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto overflow-x-auto text-xs">
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 text-xs">
            <option value="all">All Stages</option>
            {industry.leadStages.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.label}
              </option>
            ))}
          </Select>

          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="h-9 text-xs">
            <option value="score">Sort: Highest Score</option>
            <option value="value">Sort: Highest Value</option>
            <option value="recent">Sort: Most Recent</option>
          </Select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white dark:bg-[#0F0F16] rounded-2xl border border-[slate-200] dark:border-[white/[0.08]] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0C0C12] dark:bg-[#1A1A1E] text-[slate-500] font-semibold border-b border-[slate-200] dark:border-[white/[0.08]]">
              <tr>
                <th className="py-3 px-4">{terminology.customer}</th>
                <th className="py-3 px-3">{terminology.serviceLabel}</th>
                <th className="py-3 px-3">Stage</th>
                <th className="py-3 px-3">AI Score</th>
                <th className="py-3 px-3">{"Est. " + terminology.valueLabel}</th>
                <th className="py-3 px-3">Probability</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[slate-200]/60 dark:divide-[white/[0.08]] text-slate-700 dark:text-slate-300">
              {filteredLeads.map((lead) => {
                const cust = customers.find((c) => c.id === lead.customer_id) || {
                  name: terminology.customer,
                  phone: "",
                  avatar_url: null,
                };
                const scoreInfo = getScoreDetails(lead.score);
                const statusCfg = getLeadStatusConfig(lead.status);

                return (
                  <tr key={lead.id} className="hover:bg-[#0C0C12]/80 dark:hover:bg-[#1A1A1E]/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        {cust.avatar_url ? (
                          <img
                            src={cust.avatar_url}
                            alt={cust.name}
                            className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-[slate-200] dark:ring-[white/[0.08]]"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-brand-50 dark:bg-brand-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                            {cust.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <span className="font-bold text-[slate-900] dark:text-white block">{cust.name}</span>
                          <span className="text-[10px] text-[slate-500]">{cust.phone}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="font-semibold text-[slate-900] dark:text-slate-200">
                        {lead.treatment_type || lead.intent}
                      </span>
                    </td>

                    <td className="py-3.5 px-3">
                      <Select
                        value={lead.status}
                        onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                        className="h-7 text-[11px] py-0 px-2 rounded-md font-medium"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="appointment_booked">{terminology.appointment + " Booked"}</option>
                        <option value="converted">{terminology.conversion}</option>
                        <option value="lost">Lost</option>
                      </Select>
                    </td>

                    <td className="py-3.5 px-3">
                      <button
                        onClick={() => setSelectedLeadForScore(lead)}
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-0.5 rounded font-bold text-xs border cursor-pointer hover:scale-105 transition-transform",
                          scoreInfo.badgeClass
                        )}
                        title="Click to view full scoring formula breakdown"
                      >
                        <span>{scoreInfo.emoji}</span>
                        <span>{lead.score}</span>
                      </button>
                    </td>

                    <td className="py-3.5 px-3 font-bold text-[slate-900] dark:text-white">
                      {formatCurrencyINR(lead.estimated_value)}
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-[#0C0C12] dark:bg-[#1A1A1E] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: lead.probability + "%" }}
                          />
                        </div>
                        <span className="text-[11px] font-semibold text-[slate-500]">{lead.probability}%</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenChat(lead)}
                        className="h-7 text-xs text-brand-600 dark:text-brand-400 font-bold"
                      >
                        Chat →
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Score Inspection Modal */}
      <ScoreBreakdownModal
        lead={selectedLeadForScore}
        isOpen={Boolean(selectedLeadForScore)}
        onClose={() => setSelectedLeadForScore(null)}
      />
    </div>
  );
}
