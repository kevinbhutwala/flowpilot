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
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDataStore } from "@/stores/useDataStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { useCommandPalette } from "@/components/common/CommandPalette";
import { IndustryIcon } from "@/components/common/IndustryIcon";
import { cn } from "@/lib/utils";

interface SidebarProps {
  onCloseMobile?: () => void;
  onOpenAskAi?: () => void;
}

export function Sidebar({ onCloseMobile, onOpenAskAi }: SidebarProps) {
  const { user, logout } = useAuthStore();
  const { industry, organization, followups, conversations, leads, appointments } = useDataStore();
  const { isDark, toggleTheme } = useThemeStore();
  const { setOpen: setOpenCommandPalette } = useCommandPalette();
  const navigate = useNavigate();

  const terminology = industry.terminology;
  const unreadConversations = conversations.reduce((acc, c) => acc + (c.unread_count || 0), 0);
  const pendingFollowups = followups.filter((f) => f.status === "pending" || f.status === "overdue").length;
  const hotLeadsCount = leads.filter((l) => l.score >= 80 && l.status !== "converted" && l.status !== "lost").length;

  const workspaceItems = [
    { label: "Overview", to: "/app/dashboard", icon: LayoutDashboard },
    { label: "Inbox", to: "/app/inbox", icon: Inbox, badge: unreadConversations > 0 ? unreadConversations : undefined },
    { label: "Leads", to: "/app/leads", icon: Flame, badge: hotLeadsCount > 0 ? hotLeadsCount : undefined },
    { label: terminology.customers, to: "/app/customers", icon: Users },
  ];

  const convertItems = [
    { label: "Follow-ups", to: "/app/followups", icon: Clock, badge: pendingFollowups > 0 ? pendingFollowups : undefined },
    { label: terminology.appointments, to: "/app/appointments", icon: Calendar },
    { label: "Revenue Recovery", to: "/app/revenue", icon: TrendingUp },
  ];

  const insightItems = [
    { label: "Analytics", to: "/app/analytics", icon: BarChart3 },
  ];

  const automationItems = [
    { label: "Voice Copilot", to: "/app/voice-agent", icon: PhoneCall },
    { label: "Campaigns", to: "/app/campaigns", icon: Megaphone },
    { label: "Lead AI Sandbox", to: "/app/sandbox", icon: Sparkles },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group select-none",
      isActive
        ? "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F] font-bold shadow-2xs"
        : "text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E]"
    );

  return (
    <aside className="w-56 h-full bg-[#FFFFFF] dark:bg-[#111114] text-[#0B0B0F] dark:text-[#F4F4F5] flex flex-col justify-between border-r border-[#E7E7E3] dark:border-[#27272A] select-none transition-colors">
      <div className="overflow-y-auto flex-1">
        {/* Brand Logo Header */}
        <div className="p-4 border-b border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between">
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

        {/* Ask FlowPilot Intelligence Trigger Button */}
        <div className="p-3">
          <button
            onClick={onOpenAskAi}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 hover:scale-[1.02] active:scale-[0.98] transition-all text-xs font-bold shadow-2xs group"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-brand-500 animate-pulse" />
              <span>Ask Intelligence</span>
            </div>
            <span className="text-[10px] font-mono opacity-60">⌘J</span>
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="px-3 py-1 space-y-4">
          {/* WORKSPACE */}
          <div className="space-y-0.5">
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#6B6B73] font-bold block mb-1">
              WORKSPACE
            </span>
            {workspaceItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon className={cn("w-4 h-4", isActive ? "" : "text-[#6B6B73] group-hover:text-[#0B0B0F] dark:group-hover:text-white")} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className={cn(
                          "px-1.5 py-0.2 rounded-full text-[10px] font-bold",
                          isActive ? "bg-white/20 text-white dark:bg-black/20 dark:text-black" : "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* CONVERT */}
          <div className="space-y-0.5">
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#6B6B73] font-bold block mb-1">
              CONVERT
            </span>
            {convertItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon className={cn("w-4 h-4", isActive ? "" : "text-[#6B6B73] group-hover:text-[#0B0B0F] dark:group-hover:text-white")} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className={cn(
                          "px-1.5 py-0.2 rounded-full text-[10px] font-bold",
                          isActive ? "bg-white/20 text-white dark:bg-black/20 dark:text-black" : "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400"
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* INSIGHTS */}
          <div className="space-y-0.5">
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#6B6B73] font-bold block mb-1">
              INSIGHTS
            </span>
            {insightItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <div className="flex items-center gap-2.5">
                      <Icon className={cn("w-4 h-4", isActive ? "" : "text-[#6B6B73] group-hover:text-[#0B0B0F] dark:group-hover:text-white")} />
                      <span>{item.label}</span>
                    </div>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* AUTOMATION */}
          <div className="space-y-0.5">
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-[#6B6B73] font-bold block mb-1">
              AUTOMATION
            </span>
            {automationItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <div className="flex items-center gap-2.5">
                      <Icon className={cn("w-4 h-4", isActive ? "" : "text-[#6B6B73] group-hover:text-[#0B0B0F] dark:group-hover:text-white")} />
                      <span>{item.label}</span>
                    </div>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Profile & System */}
      <div className="p-3 border-t border-[#E7E7E3] dark:border-[#27272A] space-y-2">
        <NavLink to="/app/settings" onClick={onCloseMobile} className={navLinkClass}>
          {({ isActive }) => (
            <div className="flex items-center gap-2.5">
              <Settings className={cn("w-4 h-4", isActive ? "" : "text-[#6B6B73]")} />
              <span>Settings</span>
            </div>
          )}
        </NavLink>

        <NavLink to="/app/help" onClick={onCloseMobile} className={navLinkClass}>
          {({ isActive }) => (
            <div className="flex items-center gap-2.5">
              <LifeBuoy className={cn("w-4 h-4", isActive ? "" : "text-[#6B6B73]")} />
              <span>Help & Safety</span>
            </div>
          )}
        </NavLink>

        <div className="pt-2 border-t border-[#E7E7E3]/60 dark:border-[#27272A] flex items-center justify-between px-2">
          <div className="flex items-center gap-2 min-w-0">
            <IndustryIcon iconName={industry.iconName} className="w-4 h-4 text-brand-500 shrink-0" />
            <span className="text-[11px] font-bold text-[#0B0B0F] dark:text-white truncate">
              {organization.name}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="p-1 text-[#6B6B73] hover:text-red-600 transition-colors"
            title="Sign out"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
