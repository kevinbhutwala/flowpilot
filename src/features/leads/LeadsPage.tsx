import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  MessageSquare,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { ScoreBreakdownModal } from '@/components/common/ScoreBreakdownModal';
import {
  formatCurrencyINR,
  formatRelativeTime,
  getScoreDetails,
  getLeadStatusConfig,
  cn,
} from '@/lib/utils';
import type { Lead, LeadStatus } from '@/types';

export function LeadsPage() {
  const navigate = useNavigate();
  const { leads, customers, updateLeadStatus, setSelectedConversationId } = useDataStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [scoreTierFilter, setScoreTierFilter] = useState<string>('all');
  const [selectedLeadForScoreModal, setSelectedLeadForScoreModal] = useState<Lead | null>(null);

  const handleOpenChat = (lead: Lead) => {
    if (lead.conversation_id) {
      setSelectedConversationId(lead.conversation_id);
      navigate('/app/inbox');
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const cust = customers.find((c) => c.id === lead.customer_id);
    const matchesSearch =
      cust?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.treatment_type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.intent?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust?.phone.includes(searchQuery);

    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;

    let matchesScoreTier = true;
    if (scoreTierFilter === 'hot') matchesScoreTier = lead.score >= 80;
    else if (scoreTierFilter === 'warm') matchesScoreTier = lead.score >= 60 && lead.score < 80;
    else if (scoreTierFilter === 'cold') matchesScoreTier = lead.score < 60;

    return matchesSearch && matchesStatus && matchesScoreTier;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
              Priority Leads
            </h1>
            <Badge variant="brand" size="sm">
              {leads.length} Tracked
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
            Quantified intent scoring across procedure inquiries, booking timeline, and estimated value.
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <Card className="p-4 shadow-xs">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="w-full md:flex-1">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by patient name, procedure, or phone..."
              leftIcon={<Search className="w-4 h-4 text-[#6B6B73]" />}
              className="h-9 text-xs bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 text-xs flex-1 md:w-44 bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
            >
              <option value="all">All Pipeline Stages</option>
              <option value="new">New Inquiries</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="appointment_booked">Appointment Booked</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </Select>

            <Select
              value={scoreTierFilter}
              onChange={(e) => setScoreTierFilter(e.target.value)}
              className="h-9 text-xs flex-1 md:w-40 bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
            >
              <option value="all">All Score Tiers</option>
              <option value="hot">🔥 Hot (&ge; 80)</option>
              <option value="warm">⚡ Warm (60 - 79)</option>
              <option value="cold">❄️ Low Intent (&lt; 60)</option>
            </Select>
          </div>
        </div>
      </Card>

      {/* Leads Table Card */}
      <Card className="overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] font-semibold border-b border-[#E7E7E3] dark:border-[#27272A]">
              <tr>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-3">Treatment Concern</th>
                <th className="py-3 px-3">Lead Score</th>
                <th className="py-3 px-3">Estimated Value</th>
                <th className="py-3 px-3">Pipeline Stage</th>
                <th className="py-3 px-3">Channel Source</th>
                <th className="py-3 px-3">Last Active</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] text-slate-700 dark:text-slate-300">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#6B6B73]">
                    No leads found matching your search and filter criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const cust = customers.find((c) => c.id === lead.customer_id) || {
                    name: 'Unknown Patient',
                    phone: '',
                    avatar_url: null,
                  };
                  const scoreConfig = getScoreDetails(lead.score);
                  const statusConfig = getLeadStatusConfig(lead.status);

                  return (
                    <tr key={lead.id} className="hover:bg-[#F7F7F5]/70 dark:hover:bg-[#1A1A1E]/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          {cust.avatar_url ? (
                            <img
                              src={cust.avatar_url}
                              alt={cust.name}
                              className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-[#E7E7E3] dark:ring-[#27272A]"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                              {cust.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <span className="font-bold text-[#0B0B0F] dark:text-white block">{cust.name}</span>
                            <span className="text-[11px] text-[#6B6B73]">{cust.phone}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-3">
                        <span className="font-semibold text-[#0B0B0F] dark:text-slate-200">
                          {lead.treatment_type || lead.intent}
                        </span>
                      </td>

                      <td className="py-3.5 px-3">
                        <button
                          onClick={() => setSelectedLeadForScoreModal(lead)}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded font-bold text-xs border cursor-pointer hover:scale-105 transition-transform"
                          style={{
                            backgroundColor: lead.score >= 80 ? '#FEF2F2' : '#FFFBEB',
                            color: lead.score >= 80 ? '#DC2626' : '#B45309',
                            borderColor: lead.score >= 80 ? '#FECACA' : '#FDE68A',
                          }}
                        >
                          <span>{scoreConfig.emoji}</span>
                          <span>{lead.score}</span>
                        </button>
                      </td>

                      <td className="py-3.5 px-3 font-extrabold text-[#0B0B0F] dark:text-white">
                        {formatCurrencyINR(lead.estimated_value)}
                      </td>

                      <td className="py-3.5 px-3">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                          className={cn(
                            'text-xs font-semibold px-2 py-1 rounded-lg border cursor-pointer transition-colors bg-white dark:bg-[#1A1A1E]',
                            statusConfig.className
                          )}
                        >
                          <option value="new">New Inquiry</option>
                          <option value="contacted">Contacted</option>
                          <option value="qualified">Qualified</option>
                          <option value="appointment_booked">Appointment Booked</option>
                          <option value="converted">Converted</option>
                          <option value="lost">Lost</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-3 text-[#6B6B73] capitalize font-medium">
                        {lead.source}
                      </td>

                      <td className="py-3.5 px-3 text-[#6B6B73] text-[11px]">
                        {formatRelativeTime(lead.updated_at)}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenChat(lead)}
                          leftIcon={<MessageSquare className="w-3 h-3" />}
                          className="h-7 text-xs font-bold border-[#E7E7E3] dark:border-[#27272A]"
                        >
                          Chat
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Score Inspection Modal */}
      <ScoreBreakdownModal
        lead={selectedLeadForScoreModal}
        isOpen={Boolean(selectedLeadForScoreModal)}
        onClose={() => setSelectedLeadForScoreModal(null)}
      />
    </div>
  );
}
