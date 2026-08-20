import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  Flame,
  Users,
  Clock,
  Calendar,
  BarChart3,
  Settings,
  Sparkles,
  PhoneCall,
  Megaphone,
  LifeBuoy,
  LogOut,
  Command,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDataStore } from '@/stores/useDataStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { useCommandPalette } from '@/components/common/CommandPalette';
import { cn } from '@/lib/utils';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export function Sidebar({ onCloseMobile }: SidebarProps) {
  const { user, currentRole, logout } = useAuthStore();
  const { organization, followups, conversations, leads } = useDataStore();
  const { isDark, toggleTheme } = useThemeStore();
  const { setOpen: setOpenCommandPalette } = useCommandPalette();
  const navigate = useNavigate();

  const unreadConversations = conversations.reduce((acc, c) => acc + (c.unread_count || 0), 0);
  const pendingFollowups = followups.filter((f) => f.status === 'pending' || f.status === 'overdue').length;
  const hotLeadsCount = leads.filter((l) => l.score >= 80 && l.status !== 'converted' && l.status !== 'lost').length;

  const coreNavItems = [
    { label: 'Overview', to: '/app/dashboard', icon: LayoutDashboard },
    { label: 'Inbox', to: '/app/inbox', icon: Inbox, badge: unreadConversations > 0 ? unreadConversations : undefined },
    { label: 'Leads', to: '/app/leads', icon: Flame, badge: hotLeadsCount > 0 ? hotLeadsCount : undefined },
    { label: 'Customers', to: '/app/customers', icon: Users },
    { label: 'Follow-ups', to: '/app/followups', icon: Clock, badge: pendingFollowups > 0 ? pendingFollowups : undefined },
    { label: 'Appointments', to: '/app/appointments', icon: Calendar },
    { label: 'Analytics', to: '/app/analytics', icon: BarChart3 },
  ];

  const automationItems = [
    { label: 'Voice Receptionist', to: '/app/voice-agent', icon: PhoneCall },
    { label: 'Recall Campaigns', to: '/app/campaigns', icon: Megaphone },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="w-56 h-full bg-[#FFFFFF] dark:bg-[#111114] text-[#0B0B0F] dark:text-[#F4F4F5] flex flex-col justify-between border-r border-[#E7E7E3] dark:border-[#27272A] select-none transition-colors">
      <div className="overflow-y-auto">
        {/* Brand Logo Header */}
        <div className="p-5 border-b border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-[#0B0B0F] dark:bg-white text-white dark:text-[#0B0B0F] flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-bold tracking-tight text-[#0B0B0F] dark:text-white">
              FLOWPILOT
            </span>
          </Link>

          <button
            onClick={toggleTheme}
            className="p-1 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-md transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Quick Search */}
        <div className="px-3 pt-3">
          <button
            onClick={() => setOpenCommandPalette(true)}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white border border-[#E7E7E3] dark:border-[#27272A] transition-colors text-xs"
          >
            <div className="flex items-center gap-2">
              <Command className="w-3 h-3" />
              <span>Search</span>
            </div>
            <span className="text-[10px] font-mono bg-white dark:bg-[#111114] px-1.5 py-0.5 rounded text-[#6B6B73] border border-[#E7E7E3] dark:border-[#27272A]">
              ⌘K
            </span>
          </button>
        </div>

        {/* Core Navigation List */}
        <nav className="p-3 space-y-0.5 text-xs">
          <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA] block">
            Navigation
          </span>
          {coreNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between px-3 py-2 rounded-lg font-medium transition-colors',
                    isActive
                      ? 'bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F] font-semibold'
                      : 'text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E]'
                  )
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}

          <div className="pt-3 pb-0.5">
            <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA] block">
              Automations
            </span>
          </div>
          {automationItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between px-3 py-2 rounded-lg font-medium transition-colors',
                    isActive
                      ? 'bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F] font-semibold'
                      : 'text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E]'
                  )
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </div>
              </NavLink>
            );
          })}

          <div className="pt-3 pb-0.5">
            <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA] block">
              System
            </span>
          </div>
          <NavLink
            to="/app/settings"
            onClick={onCloseMobile}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-between px-3 py-2 rounded-lg font-medium transition-colors',
                isActive
                  ? 'bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F] font-semibold'
                  : 'text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E]'
              )
            }
          >
            <div className="flex items-center gap-2.5">
              <Settings className="w-3.5 h-3.5 shrink-0" />
              <span>Settings</span>
            </div>
          </NavLink>
        </nav>
      </div>

      {/* Bottom Profile */}
      <div className="p-3 border-t border-[#E7E7E3] dark:border-[#27272A] space-y-1 text-xs">
        <NavLink
          to="/app/help"
          onClick={onCloseMobile}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E] transition-colors"
        >
          <LifeBuoy className="w-3.5 h-3.5" />
          <span>Help & Docs</span>
        </NavLink>

        <div className="p-2 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#0B0B0F] dark:text-white truncate">
              {user?.fullName || 'Dr. Mehta'}
            </p>
            <p className="text-[10px] text-[#6B6B73] capitalize truncate">{organization.name}</p>
          </div>

          <button
            onClick={handleLogout}
            title="Sign out"
            className="text-[#6B6B73] hover:text-red-500 p-1 rounded transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
