import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Menu,
  RotateCcw,
  Plus,
  Calendar,
  ShieldCheck,
  Command,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDataStore } from '@/stores/useDataStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { useCommandPalette } from '@/components/common/CommandPalette';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useToast } from '@/components/feedback/ToastContext';
import { DENTAL_TREATMENTS } from '@/constants';

interface TopbarProps {
  onToggleMobileMenu: () => void;
}

export function Topbar({ onToggleMobileMenu }: TopbarProps) {
  const navigate = useNavigate();
  const { isDemoMode } = useAuthStore();
  const { resetDemoData, addCustomer, bookAppointment, customers, setSelectedConversationId } = useDataStore();
  const { isDark, toggleTheme } = useThemeStore();
  const { setOpen: setOpenCommandPalette } = useCommandPalette();
  const toast = useToast();

  const [isNewCustModalOpen, setIsNewCustModalOpen] = useState(false);
  const [isNewAptModalOpen, setIsNewAptModalOpen] = useState(false);

  // New Customer Form State
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custNotes, setCustNotes] = useState('');

  // New Appointment Form State
  const [aptCustId, setAptCustId] = useState(customers[0]?.id || '');
  const [aptTreatment, setAptTreatment] = useState(DENTAL_TREATMENTS[0].name);
  const [aptDate, setAptDate] = useState(new Date().toISOString().slice(0, 10));
  const [aptTime, setAptTime] = useState('11:00');

  const handleResetData = () => {
    resetDemoData();
    toast.info('Demo Data Reset', 'Restored 30 realistic Indian dental patients, threaded conversations, and revenue opportunities.');
  };

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custPhone.trim()) {
      toast.error('Missing required fields', 'Please provide at least a patient name and phone number.');
      return;
    }

    const { conversation } = addCustomer({
      name: custName.trim(),
      phone: custPhone.trim(),
      email: custEmail.trim() || null,
      notes: custNotes.trim() || null,
      tags: ['New Patient', 'Consultation Needed'],
      avatar_url: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?w=150&auto=format&fit=crop&q=80`,
    });

    toast.success('Patient Created & Chat Ready', `Opening live inbox for ${custName}.`);
    
    // Automatically select the new conversation and navigate to Inbox
    setSelectedConversationId(conversation.id);
    navigate('/app/inbox');

    setCustName('');
    setCustPhone('');
    setCustEmail('');
    setCustNotes('');
    setIsNewCustModalOpen(false);
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedCust = customers.find((c) => c.id === aptCustId) || customers[0];
    const matchedTreatment = DENTAL_TREATMENTS.find((t) => t.name === aptTreatment) || DENTAL_TREATMENTS[0];
    
    const startTime = new Date(`${aptDate}T${aptTime}:00`).toISOString();
    const endTime = new Date(new Date(startTime).getTime() + (matchedTreatment.durationMins || 45) * 60 * 1000).toISOString();

    bookAppointment({
      customer_id: selectedCust.id,
      title: `${matchedTreatment.name} - ${selectedCust.name}`,
      treatment_type: matchedTreatment.name,
      start_time: startTime,
      end_time: endTime,
      status: 'confirmed',
      notes: `Booked via clinic reception for ${matchedTreatment.name}`,
      estimated_revenue: matchedTreatment.avgValue,
    });

    toast.success('Appointment Scheduled', `Confirmed ${matchedTreatment.name} for ${selectedCust.name} on ${aptDate} at ${aptTime}.`);
    setIsNewAptModalOpen(false);
  };

  return (
    <header className="h-14 bg-white dark:bg-[#111114] border-b border-[#E7E7E3] dark:border-[#27272A] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs transition-colors">
      {/* Left Search & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-1.5 rounded-lg text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Command Search Launcher */}
        <button
          onClick={() => setOpenCommandPalette(true)}
          className="hidden sm:flex items-center justify-between w-64 lg:w-80 h-8 px-3 rounded-lg bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] text-xs text-[#6B6B73] dark:text-[#A1A1AA] hover:border-slate-300 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            <span>Search patients, appointments, leads...</span>
          </div>
          <span className="text-[10px] font-mono bg-white dark:bg-[#111114] px-1.5 py-0.5 rounded text-[#6B6B73] border border-[#E7E7E3] dark:border-[#27272A]">
            ⌘K
          </span>
        </button>
      </div>

      {/* Right Controls & Quick Actions */}
      <div className="flex items-center gap-2.5">
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Dental Safety Active</span>
        </div>

        <button
          onClick={toggleTheme}
          className="p-1.5 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors md:hidden"
          title="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {isDemoMode && (
          <button
            onClick={handleResetData}
            title="Reset to fresh demo dataset"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>
        )}

        {/* Quick New Customer Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsNewCustModalOpen(true)}
          leftIcon={<Plus className="w-3.5 h-3.5" />}
          className="hidden sm:inline-flex text-xs border-[#E7E7E3] dark:border-[#27272A]"
        >
          New Patient
        </Button>

        {/* Quick Book Appointment */}
        <Button
          variant="brand"
          size="sm"
          onClick={() => setIsNewAptModalOpen(true)}
          leftIcon={<Calendar className="w-3.5 h-3.5" />}
          className="text-xs font-semibold shadow-xs"
        >
          Book Slot
        </Button>
      </div>

      {/* Modal: New Patient Profile */}
      <Modal
        isOpen={isNewCustModalOpen}
        onClose={() => setIsNewCustModalOpen(false)}
        title="Add New Patient & Start Chat"
        description="Register a new inquiry or walk-in and automatically open their chat."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsNewCustModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" size="sm" onClick={handleCreateCustomer}>
              Create & Open Chat
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateCustomer} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Patient Full Name *</label>
            <Input
              value={custName}
              onChange={(e) => setCustName(e.target.value)}
              placeholder="e.g. Anand Sharma"
              required
            />
          </div>
          <div>
            <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Phone Number (WhatsApp) *</label>
            <Input
              value={custPhone}
              onChange={(e) => setCustPhone(e.target.value)}
              placeholder="+91 98200 12345"
              required
            />
          </div>
          <div>
            <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Email Address</label>
            <Input
              value={custEmail}
              onChange={(e) => setCustEmail(e.target.value)}
              placeholder="patient@example.com"
              type="email"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Treatment Inquiry / Notes</label>
            <Input
              value={custNotes}
              onChange={(e) => setCustNotes(e.target.value)}
              placeholder="e.g. Inquiring for teeth whitening before family wedding"
            />
          </div>
        </form>
      </Modal>

      {/* Modal: Book Appointment */}
      <Modal
        isOpen={isNewAptModalOpen}
        onClose={() => setIsNewAptModalOpen(false)}
        title="Schedule Dental Appointment"
        description="Reserve a chair slot and register estimated revenue."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsNewAptModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" size="sm" onClick={handleCreateAppointment}>
              Confirm Booking
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateAppointment} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Select Patient *</label>
            <Select value={aptCustId} onChange={(e) => setAptCustId(e.target.value)}>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.phone})
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Dental Treatment *</label>
            <Select value={aptTreatment} onChange={(e) => setAptTreatment(e.target.value)}>
              {DENTAL_TREATMENTS.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name} (~₹{t.avgValue.toLocaleString('en-IN')})
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Date</label>
              <Input
                type="date"
                value={aptDate}
                onChange={(e) => setAptDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Time</label>
              <Input
                type="time"
                value={aptTime}
                onChange={(e) => setAptTime(e.target.value)}
                required
              />
            </div>
          </div>
        </form>
      </Modal>
    </header>
  );
}
