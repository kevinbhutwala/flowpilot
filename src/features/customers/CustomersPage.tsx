import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  Phone,
  Mail,
  Calendar,
  Clock,
  Sparkles,
  MessageSquare,
  FileText,
  Tag,
  Plus,
  ArrowRight,
  TrendingUp,
  MessageCircle,
  ChevronLeft,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScoreBreakdownModal } from '@/components/common/ScoreBreakdownModal';
import { formatCurrencyINR, formatDate, formatRelativeTime, getScoreDetails, cn } from '@/lib/utils';
import type { Customer, Lead } from '@/types';

export function CustomersPage() {
  const navigate = useNavigate();
  const {
    customers,
    leads,
    appointments,
    conversations,
    messages,
    startConversationWithCustomer,
    setSelectedConversationId,
  } = useDataStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(customers[0]?.id || '');
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [selectedLeadForScoreModal, setSelectedLeadForScoreModal] = useState<Lead | null>(null);

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery) ||
    (c.email && c.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const activeCustomer = customers.find((c) => c.id === selectedCustomerId) || customers[0];
  const activeLead = leads.find((l) => l.customer_id === activeCustomer?.id);
  const activeAppointments = appointments.filter((a) => a.customer_id === activeCustomer?.id);
  const activeConversation = conversations.find((c) => c.customer_id === activeCustomer?.id);
  const activeMessages = activeConversation ? messages[activeConversation.id] || [] : [];

  const handleSelectCustomer = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setMobileShowDetail(true);
  };

  const handleOpenChat = () => {
    if (!activeCustomer) return;
    const conv = startConversationWithCustomer(activeCustomer.id);
    setSelectedConversationId(conv.id);
    navigate('/app/inbox');
  };

  return (
    <div className="h-[calc(100vh-5.5rem)] flex flex-col md:flex-row bg-white dark:bg-[#111114] rounded-2xl border border-[#E7E7E3] dark:border-[#27272A] shadow-xs overflow-hidden animate-in fade-in duration-150 transition-colors">
      {/* LEFT LIST: Customer Directory */}
      <div
        className={cn(
          'w-full md:w-80 lg:w-96 border-r border-[#E7E7E3] dark:border-[#27272A] flex flex-col shrink-0 bg-[#F7F7F5] dark:bg-[#111114]',
          mobileShowDetail ? 'hidden md:flex' : 'flex'
        )}
      >
        <div className="p-3.5 border-b border-[#E7E7E3] dark:border-[#27272A] space-y-2 bg-white dark:bg-[#111114]">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#0B0B0F] dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-500" />
              <span>Patient Directory</span>
            </h2>
            <Badge variant="brand" size="sm">
              {customers.length} Patients
            </Badge>
          </div>

          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, email..."
            leftIcon={<Search className="w-3.5 h-3.5 text-[#6B6B73]" />}
            className="h-8 text-xs bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
          />
        </div>

        {/* Patients List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A]">
          {filteredCustomers.length === 0 ? (
            <div className="p-8 text-center text-[#6B6B73] dark:text-[#A1A1AA] text-xs">
              No patients found matching your search.
            </div>
          ) : (
            filteredCustomers.map((cust) => {
              const isSelected = cust.id === activeCustomer?.id;
              const custLead = leads.find((l) => l.customer_id === cust.id);
              const scoreConfig = getScoreDetails(custLead?.score || 70);

              return (
                <div
                  key={cust.id}
                  onClick={() => handleSelectCustomer(cust.id)}
                  className={cn(
                    'p-3.5 transition-all cursor-pointer flex items-start gap-3 text-xs',
                    isSelected
                      ? 'bg-white dark:bg-[#1A1A1E] shadow-2xs border-l-4 border-l-brand-500 font-medium'
                      : 'hover:bg-[#EFEFEA] dark:hover:bg-[#1A1A1E]/60 border-l-4 border-l-transparent text-[#6B6B73] dark:text-[#A1A1AA]'
                  )}
                >
                  {cust.avatar_url ? (
                    <img
                      src={cust.avatar_url}
                      alt={cust.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-[#E7E7E3] dark:ring-[#27272A]"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center shrink-0">
                      {cust.name.charAt(0)}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-[#0B0B0F] dark:text-white truncate">{cust.name}</span>
                      {custLead && (
                        <span
                          className={cn(
                            'text-[10px] font-bold px-1.5 py-0.2 rounded shrink-0 flex items-center gap-0.5',
                            scoreConfig.badgeClass
                          )}
                        >
                          <span>{scoreConfig.emoji}</span>
                          <span>{custLead.score}</span>
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-[#6B6B73] mt-0.5">{cust.phone}</p>

                    <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                      {cust.tags.slice(0, 2).map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] px-1.5 py-0.2 rounded bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] dark:text-[#A1A1AA] font-medium border border-[#E7E7E3] dark:border-[#27272A]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT DETAIL: 360 Patient Profile */}
      {activeCustomer ? (
        <div
          className={cn(
            'flex-1 flex-col h-full overflow-hidden bg-[#F7F7F5]/40 dark:bg-[#09090B]',
            mobileShowDetail ? 'flex' : 'hidden md:flex'
          )}
        >
          {/* Patient Header */}
          <div className="p-4 sm:px-6 bg-white dark:bg-[#111114] border-b border-[#E7E7E3] dark:border-[#27272A] shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  onClick={() => setMobileShowDetail(false)}
                  className="md:hidden p-1.5 -ml-1 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Back to directory"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {activeCustomer.avatar_url ? (
                  <img
                    src={activeCustomer.avatar_url}
                    alt={activeCustomer.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ring-2 ring-brand-100 dark:ring-brand-900 shrink-0 shadow-sm"
                  />
                ) : (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 font-bold text-base sm:text-lg flex items-center justify-center shrink-0">
                    {activeCustomer.name.charAt(0)}
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base sm:text-lg font-bold text-[#0B0B0F] dark:text-white">{activeCustomer.name}</h2>
                    {activeLead && (
                      <button
                        onClick={() => setSelectedLeadForScoreModal(activeLead)}
                        className="cursor-pointer"
                        title="Inspect Score Breakdown"
                      >
                        <Badge variant="danger" size="sm">
                          🔥 Lead Score: {activeLead.score}/100
                        </Badge>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#6B6B73]" />
                      {activeCustomer.phone}
                    </span>
                    {activeCustomer.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-[#6B6B73]" />
                        {activeCustomer.email}
                      </span>
                    )}
                    <span className="hidden sm:inline">•</span>
                    <span className="hidden sm:inline">Patient since {formatDate(activeCustomer.created_at, 'MMM yyyy')}</span>
                  </div>
                </div>
              </div>

              {/* Action: Open Chat with Patient */}
              <div className="flex items-center gap-2">
                <Button
                  variant="brand"
                  size="sm"
                  onClick={handleOpenChat}
                  leftIcon={<MessageCircle className="w-4 h-4" />}
                  className="shadow-xs text-xs font-bold w-full sm:w-auto"
                >
                  Chat with Patient
                </Button>
              </div>
            </div>
          </div>

          {/* 360 Tabs */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="activity">Interaction Memory</TabsTrigger>
                <TabsTrigger value="conversations">Messages ({activeMessages.length})</TabsTrigger>
                <TabsTrigger value="appointments">Appointments ({activeAppointments.length})</TabsTrigger>
              </TabsList>

              {/* TAB 1: Overview */}
              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-4">
                    <span className="text-[11px] font-bold text-[#6B6B73] uppercase tracking-wider block">
                      Active Lead Interest
                    </span>
                    <p className="text-base font-bold text-[#0B0B0F] dark:text-white mt-1">
                      {activeLead?.treatment_type || 'General Consultation'}
                    </p>
                    <p className="text-xs text-brand-500 mt-0.5 font-semibold">
                      Est. Value: {formatCurrencyINR(activeLead?.estimated_value || 2500)}
                    </p>
                  </Card>

                  <Card className="p-4">
                    <span className="text-[11px] font-bold text-[#6B6B73] uppercase tracking-wider block">
                      Appointments Booked
                    </span>
                    <p className="text-base font-bold text-[#0B0B0F] dark:text-white mt-1">
                      {activeAppointments.length} Total Visits
                    </p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5 font-semibold">
                      {activeAppointments.filter((a) => a.status === 'confirmed').length} Upcoming
                    </p>
                  </Card>

                  <Card className="p-4">
                    <span className="text-[11px] font-bold text-[#6B6B73] uppercase tracking-wider block">
                      Channel Source
                    </span>
                    <p className="text-base font-bold text-[#0B0B0F] dark:text-white mt-1 capitalize">
                      {activeConversation?.channel || 'WhatsApp Direct'}
                    </p>
                    <p className="text-xs text-[#6B6B73] mt-0.5">
                      Last active: {formatRelativeTime(activeConversation?.last_message_at || activeCustomer.created_at)}
                    </p>
                  </Card>
                </div>

                {/* Patient Notes */}
                <Card className="p-5 space-y-3">
                  <h3 className="text-xs font-bold text-[#0B0B0F] dark:text-white uppercase tracking-wider">
                    Clinical & Inquiry Notes
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeCustomer.notes ||
                      'New inquiry received. Patient requested consultation details for cosmetic dentistry and available weekend chair timings.'}
                  </p>

                  <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between">
                    <span className="text-[11px] text-[#6B6B73]">
                      Tags: {activeCustomer.tags.join(', ')}
                    </span>
                    <Button variant="outline" size="sm" onClick={handleOpenChat} className="text-xs border-[#E7E7E3] dark:border-[#27272A]">
                      Open in Patient Inbox →
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              {/* TAB 2: Activity Memory Timeline */}
              <TabsContent value="activity">
                <Card className="p-6 space-y-6">
                  <h3 className="text-xs font-bold text-[#0B0B0F] dark:text-white uppercase tracking-wider">
                    Interaction Memory Timeline
                  </h3>

                  <div className="relative pl-6 space-y-6 border-l-2 border-[#E7E7E3] dark:border-[#27272A] text-xs">
                    {/* Event 1 */}
                    <div className="relative space-y-1">
                      <div className="absolute -left-7 top-1 w-3.5 h-3.5 rounded-full bg-brand-500 ring-4 ring-white dark:ring-[#111114]" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#0B0B0F] dark:text-white">Today, 11:30 AM</span>
                        <Badge variant="brand" size="sm">Active Chat</Badge>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300">
                        Patient contacted clinic via WhatsApp inquiring about treatment appointment.
                      </p>
                    </div>

                    {/* Event 2 */}
                    <div className="relative space-y-1">
                      <div className="absolute -left-7 top-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-[#111114]" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#0B0B0F] dark:text-white">Intent Scoring & Valuation</span>
                        <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.2 rounded">
                          Score: {activeLead?.score || 85}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300">
                        FlowPilot evaluated message intent, assigned priority score, and drafted medical-safe reply.
                      </p>
                    </div>

                    {/* Event 3 */}
                    <div className="relative space-y-1">
                      <div className="absolute -left-7 top-1 w-3.5 h-3.5 rounded-full bg-slate-400 ring-4 ring-white dark:ring-[#111114]" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#0B0B0F] dark:text-white">Yesterday</span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300">
                        Staff sent clinic treatment brochure and weekend doctor timings.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* TAB 3: Messages */}
              <TabsContent value="conversations">
                <Card className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0B0B0F] dark:text-white">Recent Messages</span>
                    <Button
                      variant="brand"
                      size="sm"
                      onClick={handleOpenChat}
                      className="h-7 text-xs font-bold"
                    >
                      Open in Patient Inbox
                    </Button>
                  </div>

                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {activeMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={cn(
                          'p-3 rounded-xl text-xs space-y-1',
                          msg.sender_type === 'customer'
                            ? 'bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white'
                            : 'bg-indigo-50 dark:bg-[#14142B] text-brand-950 dark:text-brand-200'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[10px] uppercase">
                            {msg.sender_type === 'customer' ? activeCustomer.name : 'Clinic Staff'}
                          </span>
                          <span className="text-[10px] text-[#6B6B73]">{formatRelativeTime(msg.created_at)}</span>
                        </div>
                        <p>{msg.content}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              {/* TAB 4: Appointments */}
              <TabsContent value="appointments">
                <Card className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-[#0B0B0F] dark:text-white uppercase tracking-wider">
                      Appointment History & Schedule
                    </h3>
                  </div>

                  {activeAppointments.length === 0 ? (
                    <div className="p-8 text-center text-[#6B6B73] text-xs">
                      No appointments booked yet for this patient.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] border border-[#E7E7E3] dark:border-[#27272A] rounded-2xl overflow-hidden text-xs">
                      {activeAppointments.map((apt) => (
                        <div key={apt.id} className="p-3.5 flex items-center justify-between hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E]">
                          <div>
                            <p className="font-bold text-[#0B0B0F] dark:text-white">{apt.title}</p>
                            <p className="text-[11px] text-[#6B6B73] mt-0.5">
                              {formatDate(apt.start_time, 'EEE, d MMM yyyy')} • {formatDate(apt.start_time, 'h:mm a')}
                            </p>
                          </div>
                          <Badge variant={apt.status === 'confirmed' ? 'success' : 'brand'} size="sm">
                            {apt.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      ) : null}

      {/* Score Inspection Modal */}
      <ScoreBreakdownModal
        lead={selectedLeadForScoreModal}
        isOpen={Boolean(selectedLeadForScoreModal)}
        onClose={() => setSelectedLeadForScoreModal(null)}
      />
    </div>
  );
}
