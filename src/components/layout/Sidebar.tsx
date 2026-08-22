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
  TrendingUp,
} from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDataStore } from "@/stores/useDataStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { useCommandPalette } from "@/components/common/CommandPalette";
import { IndustryIcon } from "@/components/common/IndustryIcon";
import { ThemeToggle } from "@/components/common/ThemeToggle";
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
    { label: "Inbox", to: "/app/inbox", icon: Inbox, badge: unreadConversations > 0 ? unreadConversations : undefined, badgeColor: "bg-brand-500/10 text-brand-400 border-brand-500/30" },
    { label: "Leads", to: "/app/leads", icon: Flame, badge: hotLeadsCount > 0 ? hotLeadsCount : undefined, badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/30" },
    { label: terminology.customers, to: "/app/customers", icon: Users },
  ];

  const convertItems = [
    { label: "Follow-ups", to: "/app/followups", icon: Clock, badge: pendingFollowups > 0 ? pendingFollowups : undefined, badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30" },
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
      "flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 group select-none border",
      isActive
        ? "bg-slate-900 text-white dark:bg-brand-600 dark:text-white font-bold shadow-glow border-slate-800 dark:border-brand-500/40"
        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] border-transparent"
    );

  return (
    <aside className="w-60 h-full bg-white dark:bg-[#0C0C12] text-slate-900 dark:text-slate-100 flex flex-col justify-between border-r border-slate-200 dark:border-white/[0.08] select-none transition-colors shrink-0">
      <div className="overflow-y-auto flex-1 custom-scrollbar">
        {/* Brand Logo Header */}
        <div className="p-4 border-b border-slate-200 dark:border-white/[0.08] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow-glow group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                FlowPilot
              </span>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400 mt-0.5">
                AI OPERATIONS
              </span>
            </div>
          </Link>

          <ThemeToggle variant="icon" />
        </div>

        {/* Ask FlowPilot Intelligence Trigger Button */}
        <div className="p-3">
          <button
            onClick={onOpenAskAi}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-gradient-to-r from-brand-500/10 via-indigo-500/10 to-brand-500/5 text-brand-600 dark:text-brand-300 border border-brand-500/20 hover:border-brand-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all text-xs font-bold shadow-2xs group"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-brand-500 animate-pulse" />
              <span>Ask Copilot</span>
            </div>
            <span className="text-[10px] font-mono bg-white dark:bg-black/40 px-1.5 py-0.5 rounded border border-brand-500/20">⌘J</span>
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="px-3 py-1 space-y-4">
          {/* WORKSPACE */}
          <div className="space-y-0.5">
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block mb-1">
              WORKSPACE
            </span>
            {workspaceItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white")} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className={cn(
                          "px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold border",
                          isActive ? "bg-white/20 text-white border-white/30" : item.badgeColor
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
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block mb-1">
              CONVERT & SCHEDULE
            </span>
            {convertItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white")} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className={cn(
                          "px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold border",
                          isActive ? "bg-white/20 text-white border-white/30" : item.badgeColor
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
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block mb-1">
              REPORTS & METRICS
            </span>
            {insightItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <div className="flex items-center gap-2.5">
                      <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white")} />
                      <span>{item.label}</span>
                    </div>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* AUTOMATION */}
          <div className="space-y-0.5">
            <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block mb-1">
              AUTOMATION LAB
            </span>
            {automationItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} onClick={onCloseMobile} className={navLinkClass}>
                  {({ isActive }) => (
                    <div className="flex items-center gap-2.5">
                      <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white")} />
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
      <div className="p-3 border-t border-slate-200 dark:border-white/[0.08] space-y-1.5">
        <NavLink to="/app/settings" onClick={onCloseMobile} className={navLinkClass}>
          {({ isActive }) => (
            <div className="flex items-center gap-2.5">
              <Settings className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-400")} />
              <span>Settings</span>
            </div>
          )}
        </NavLink>

        <NavLink to="/app/help" onClick={onCloseMobile} className={navLinkClass}>
          {({ isActive }) => (
            <div className="flex items-center gap-2.5">
              <LifeBuoy className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-400")} />
              <span>Help & Guardrails</span>
            </div>
          )}
        </NavLink>

        <div className="pt-2.5 border-t border-slate-200 dark:border-white/[0.08] flex items-center justify-between px-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-brand-500/10 text-brand-500 flex items-center justify-center border border-brand-500/20 shrink-0">
              <IndustryIcon iconName={industry.iconName} className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-bold text-slate-900 dark:text-white truncate block">
                {organization.name}
              </span>
              <span className="text-[9px] text-slate-500 truncate block">
                {industry.name}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            title="Sign out"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
