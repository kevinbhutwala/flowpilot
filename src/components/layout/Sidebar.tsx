import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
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
  ShieldCheck,
} from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDataStore } from "@/stores/useDataStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { useCommandPalette } from "@/components/common/CommandPalette";
import { IndustryIcon } from "@/components/common/IndustryIcon";
import { cn } from "@/lib/utils";

interface SidebarProps {
  onCloseMobile?: () => void;
}

export function Sidebar({ onCloseMobile }: SidebarProps) {
  const { user, currentRole, logout } = useAuthStore();
  const { industry, organization, followups, conversations, leads } = useDataStore();
  const { isDark, toggleTheme } = useThemeStore();
  const { setOpen: setOpenCommandPalette } = useCommandPalette();
  const navigate = useNavigate();

  const terminology = industry.terminology;
  const unreadConversations = conversations.reduce((acc, c) => acc + (c.unread_count || 0), 0);
  const pendingFollowups = followups.filter((f) => f.status === "pending" || f.status === "overdue").length;
  const hotLeadsCount = leads.filter((l) => l.score >= 80 && l.status !== "converted" && l.status !== "lost").length;

  const coreNavItems = [
    { label: "Overview", to: "/app/dashboard", icon: LayoutDashboard },
    { label: "Inbox", to: "/app/inbox", icon: Inbox, badge: unreadConversations > 0 ? unreadConversations : undefined },
    { label: "Leads", to: "/app/leads", icon: Flame, badge: hotLeadsCount > 0 ? hotLeadsCount : undefined },
    { label: terminology.customers, to: "/app/customers", icon: Users },
    { label: "Follow-ups", to: "/app/followups", icon: Clock, badge: pendingFollowups > 0 ? pendingFollowups : undefined },
    { label: terminology.appointments, to: "/app/appointments", icon: Calendar },
    { label: "Analytics", to: "/app/analytics", icon: BarChart3 },
  ];

  const automationItems = [
    { label: "Voice Copilot", to: "/app/voice-agent", icon: PhoneCall },
    { label: "Promotions & Recall", to: "/app/campaigns", icon: Megaphone },
    { label: "Lead AI Sandbox", to: "/app/sandbox", icon: Sparkles },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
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

        {/* Active Industry Badge */}
        <div className="px-3 pt-2.5">
          <div className="px-2.5 py-1.5 rounded-lg bg-brand-50/70 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-900 flex items-center gap-2">
            <div className="w-4 h-4 rounded text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
              <IndustryIcon name={industry.iconName} className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-bold text-brand-700 dark:text-brand-300 truncate">
              {industry.name}
            </span>
          </div>
        </div>

        {/* Core Navigation Items */}
        <div className="p-3 space-y-1">
          <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#6B6B73] block mb-1">
            Core Workspace
          </span>
          {coreNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                cn(
                  "flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group",
                  isActive
                    ? "bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white font-bold border border-[#E7E7E3] dark:border-[#27272A] shadow-2xs"
                    : "text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-[#F7F7F5]/60 dark:hover:bg-[#1A1A1E]/40"
                )
              }
            >
              <div className="flex items-center gap-2.5 truncate">
                <item.icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-500 text-white">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Automation & Copilots */}
        <div className="p-3 pt-1 space-y-1">
          <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#6B6B73] block mb-1">
            AI Automation
          </span>
          {automationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all group",
                  isActive
                    ? "bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white font-bold border border-[#E7E7E3] dark:border-[#27272A] shadow-2xs"
                    : "text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-[#F7F7F5]/60 dark:hover:bg-[#1A1A1E]/40"
                )
              }
            >
              <item.icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110 text-brand-500" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Footer Profile & Settings */}
      <div className="p-3 border-t border-[#E7E7E3] dark:border-[#27272A] space-y-1">
        <NavLink
          to="/app/settings"
          onClick={onCloseMobile}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors",
              isActive
                ? "bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white font-bold"
                : "text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
            )
          }
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </NavLink>

        <NavLink
          to="/app/help"
          onClick={onCloseMobile}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors",
              isActive
                ? "bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white font-bold"
                : "text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
            )
          }
        >
          <LifeBuoy className="w-4 h-4" />
          <span>Help & Compliance</span>
        </NavLink>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
