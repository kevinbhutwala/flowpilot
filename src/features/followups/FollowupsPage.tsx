import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Send,
  Edit3,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Modal } from '@/components/ui/modal';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/feedback/ToastContext';
import { formatCurrencyINR, getScoreDetails, cn } from '@/lib/utils';
import type { Followup, Customer } from '@/types';

export function FollowupsPage() {
  const { followups, customers, leads, approveFollowup } = useDataStore();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState<'overdue' | 'today' | 'upcoming' | 'completed'>('today');
  const [editingFollowup, setEditingFollowup] = useState<Followup | null>(null);
  const [editedMessage, setEditedMessage] = useState('');

  // Group followups
  const overdueFollowups = followups.filter((f) => f.status === 'overdue');
  const todayFollowups = followups.filter((f) => f.status === 'pending');
  const completedFollowups = followups.filter((f) => f.status === 'completed' || f.status === 'sent');
  const upcomingFollowups = followups.filter((f) => f.status === 'pending' && new Date(f.scheduled_at) > new Date(Date.now() + 24 * 60 * 60 * 1000));

  const handleOpenEdit = (fup: Followup) => {
    setEditingFollowup(fup);
    setEditedMessage(fup.suggested_message);
  };

  const handleSaveAndApprove = () => {
    if (!editingFollowup) return;
    approveFollowup(editingFollowup.id, editedMessage);
    toast.success('Follow-up Approved & Sent', 'Dispatched follow-up message to patient via WhatsApp.');
    setEditingFollowup(null);
  };

  const handleQuickApprove = (fup: Followup) => {
    approveFollowup(fup.id, fup.suggested_message);
    toast.success('Follow-up Sent', 'Patient follow-up successfully sent.');
  };

  const defaultCust: Customer = {
    id: 'unknown',
    organization_id: 'default',
    name: 'Dental Patient',
    phone: '+91 98200 00000',
    tags: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const renderFollowupCard = (fup: Followup) => {
    const cust: Customer = customers.find((c) => c.id === fup.customer_id) || defaultCust;
    const lead = leads.find((l) => l.id === fup.lead_id || l.customer_id === cust.id);
    const scoreConfig = getScoreDetails(lead?.score || 70);

    const isDone = fup.status === 'sent' || fup.status === 'completed';

    return (
      <Card key={fup.id} className="p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          {/* Left info */}
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-3">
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

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">{cust.name}</h3>
                  {lead && (
                    <span
                      className={cn(
                        'text-[11px] font-bold px-2 py-0.5 rounded flex items-center gap-0.5',
                        scoreConfig.badgeClass
                      )}
                    >
                      <span>{scoreConfig.emoji}</span>
                      <span>{lead.score}</span>
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
                  {cust.phone} • {lead?.treatment_type || 'Dental Consultation'} • Est. Value: {formatCurrencyINR(lead?.estimated_value || 8500)}
                </p>
              </div>
            </div>

            {/* Suggested message box */}
            <div className="p-3.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] text-xs text-[#0B0B0F] dark:text-slate-200 leading-relaxed font-normal">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3" />
                <span>AI Recommended Message (WhatsApp)</span>
              </div>
              {fup.suggested_message}
            </div>
          </div>

          {/* Right Action */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 pt-2 md:pt-0 shrink-0">
            {isDone ? (
              <Badge variant="success" size="md">
                ✓ Sent to Patient
              </Badge>
            ) : (
              <>
                <Button
                  variant="brand"
                  size="sm"
                  onClick={() => handleQuickApprove(fup)}
                  leftIcon={<Send className="w-3.5 h-3.5" />}
                  className="font-bold text-xs shadow-xs"
                >
                  Approve & Send
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenEdit(fup)}
                  leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                  className="text-xs border-[#E7E7E3] dark:border-[#27272A]"
                >
                  Edit Draft
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
            Follow-up Queue
          </h1>
          {overdueFollowups.length > 0 && (
            <Badge variant="danger" size="sm">
              {overdueFollowups.length} Overdue
            </Badge>
          )}
        </div>
        <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
          Review, edit, and dispatch automated clinical follow-ups with doctor-in-the-loop control.
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="overdue" badge={<span className="text-[10px] ml-1 bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 px-1.5 py-0.2 rounded-full font-bold">{overdueFollowups.length}</span>}>
            Overdue
          </TabsTrigger>
          <TabsTrigger value="today" badge={<span className="text-[10px] ml-1 bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 px-1.5 py-0.2 rounded-full font-bold">{todayFollowups.length}</span>}>
            Due Today
          </TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed" badge={<span className="text-[10px] ml-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.2 rounded-full font-bold">{completedFollowups.length}</span>}>
            Sent / Completed
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overdue" className="space-y-3 mt-4">
          {overdueFollowups.length === 0 ? (
            <Card className="p-8 text-center text-xs text-[#6B6B73]">
              No overdue follow-ups. All patient inquiries are up to date!
            </Card>
          ) : (
            overdueFollowups.map(renderFollowupCard)
          )}
        </TabsContent>

        <TabsContent value="today" className="space-y-3 mt-4">
          {todayFollowups.length === 0 ? (
            <Card className="p-8 text-center text-xs text-[#6B6B73]">
              No follow-ups due today.
            </Card>
          ) : (
            todayFollowups.map(renderFollowupCard)
          )}
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-3 mt-4">
          {upcomingFollowups.length === 0 ? (
            <Card className="p-8 text-center text-xs text-[#6B6B73]">
              No upcoming scheduled reminders.
            </Card>
          ) : (
            upcomingFollowups.map(renderFollowupCard)
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-3 mt-4">
          {completedFollowups.length === 0 ? (
            <Card className="p-8 text-center text-xs text-[#6B6B73]">
              No completed follow-ups yet.
            </Card>
          ) : (
            completedFollowups.map(renderFollowupCard)
          )}
        </TabsContent>
      </Tabs>

      {/* Edit Modal */}
      {editingFollowup && (
        <Modal
          isOpen={Boolean(editingFollowup)}
          onClose={() => setEditingFollowup(null)}
          title="Edit Follow-up Draft"
          description="Customize the suggested message before sending it to the patient."
          footer={
            <>
              <Button variant="outline" size="sm" onClick={() => setEditingFollowup(null)}>
                Cancel
              </Button>
              <Button variant="brand" size="sm" onClick={handleSaveAndApprove}>
                Save & Dispatch
              </Button>
            </>
          }
        >
          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">
                WhatsApp Message Content
              </label>
              <Textarea
                value={editedMessage}
                onChange={(e) => setEditedMessage(e.target.value)}
                className="min-h-[100px] text-xs bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
              />
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 flex items-center gap-2 text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Medical Safety: Avoid remote diagnosis and invite patient for in-person evaluation.</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
