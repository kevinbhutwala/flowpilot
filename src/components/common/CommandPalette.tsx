import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Command,
  Search,
  LayoutDashboard,
  Inbox,
  Flame,
  Clock,
  Calendar,
  Users,
  BarChart3,
  Settings,
  RotateCcw,
  Sparkles,
  PhoneCall,
  Megaphone,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { useToast } from '@/components/feedback/ToastContext';

interface CommandPaletteContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextType | undefined>(undefined);

export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { customers, leads, startConversationWithCustomer, setSelectedConversationId, resetDemoData } = useDataStore();
  const toast = useToast();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const runAction = (action: () => void) => {
    action();
    setOpen(false);
    setQuery('');
  };

  const navItems = [
    { label: 'Overview Dashboard', icon: LayoutDashboard, path: '/app/dashboard' },
    { label: 'Patient Inbox & Chat', icon: Inbox, path: '/app/inbox' },
    { label: 'Priority Leads & Scoring', icon: Flame, path: '/app/leads' },
    { label: 'Follow-up Queue', icon: Clock, path: '/app/followups' },
    { label: 'Appointment Schedule', icon: Calendar, path: '/app/appointments' },
    { label: 'Patient Directory & Memory', icon: Users, path: '/app/customers' },
    { label: 'Revenue Analytics', icon: BarChart3, path: '/app/analytics' },
    { label: 'Virtual Voice Receptionist', icon: PhoneCall, path: '/app/voice-agent' },
    { label: 'Recall Campaigns', icon: Megaphone, path: '/app/campaigns' },
    { label: 'Lead Valuation Sandbox', icon: Sparkles, path: '/app/sandbox' },
    { label: 'Settings & Practice Profile', icon: Settings, path: '/app/settings' },
  ];

  const matchingNavs = navItems.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const matchingCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.phone.includes(query) ||
    (c.email && c.email.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 8);

  return (
    <CommandPaletteContext.Provider value={{ open, setOpen }}>
      {children}

      {/* Modal Dialog for Command Palette */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 animate-in fade-in duration-150">
          <div
            className="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-xs transition-opacity"
            onClick={() => setOpen(false)}
          />

          <div className="relative w-full max-w-xl bg-white dark:bg-[#0F0F16] rounded-2xl shadow-2xl border border-slate-200 dark:border-white/[0.08] overflow-hidden z-10 animate-in zoom-in-95 duration-150">
            {/* Search Input Bar */}
            <div className="px-4 py-3.5 border-b border-slate-200 dark:border-white/[0.08] flex items-center gap-3">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any patient name, phone, or command... (ESC to exit)"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
                autoFocus
              />
              <span className="text-[10px] font-semibold bg-slate-100 dark:bg-white/[0.08] text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded border border-slate-200 dark:border-white/[0.08]">
                ESC
              </span>
            </div>

            {/* Results Scrollable */}
            <div className="max-h-96 overflow-y-auto p-2 text-xs divide-y divide-slate-100 dark:divide-white/[0.08]">
              {/* Patient Jump & Start Chat */}
              {matchingCustomers.length > 0 && (
                <div className="pb-2">
                  <span className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 block">
                    Patients & Direct Chat ({matchingCustomers.length})
                  </span>
                  {matchingCustomers.map((cust) => {
                    const lead = leads.find((l) => l.customer_id === cust.id);
                    return (
                      <button
                        key={cust.id}
                        onClick={() =>
                          runAction(() => {
                            const conv = startConversationWithCustomer(cust.id);
                            setSelectedConversationId(conv.id);
                            navigate('/app/inbox');
                            toast.success('Chat Opened', `Opened live conversation with ${cust.name}`);
                          })
                        }
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors text-slate-700 dark:text-slate-300 group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center">
                            {cust.name.charAt(0)}
                          </div>
                          <div className="text-left">
                            <span className="font-bold text-slate-900 dark:text-white">{cust.name}</span>
                            <span className="text-[11px] text-slate-500 ml-2">{cust.phone}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {lead && (
                            <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-1.5 py-0.5 rounded border border-rose-200 dark:border-rose-900/60">
                              🔥 {lead.score}
                            </span>
                          )}
                          <span className="text-[10px] text-brand-500 font-bold group-hover:underline">
                            Chat →
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Navigation Items */}
              <div className="pt-2 pb-2">
                <span className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 block">
                  Quick Navigation
                </span>
                {matchingNavs.map((nav, i) => {
                  const Icon = nav.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => runAction(() => navigate(nav.path))}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors text-slate-700 dark:text-slate-300 group"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-slate-400 group-hover:text-brand-500" />
                        <span className="font-medium">{nav.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">Go to page →</span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions */}
              <div className="pt-2">
                <span className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 block">
                  Quick Actions
                </span>
                <button
                  onClick={() =>
                    runAction(() => {
                      resetDemoData();
                      toast.info('Demo Reset', 'Reset all 30 patients, conversations, and leads.');
                    })
                  }
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-950/40 text-amber-800 dark:text-amber-300 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <RotateCcw className="w-4 h-4 text-amber-600" />
                    <span className="font-medium">Reset Demo Practice Dataset</span>
                  </div>
                  <span className="text-[10px] text-amber-600">Action</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </CommandPaletteContext.Provider>
  );
}

export function useCommandPalette() {
  const context = useContext(CommandPaletteContext);
  if (!context) throw new Error('useCommandPalette must be used within CommandPaletteProvider');
  return context;
}
